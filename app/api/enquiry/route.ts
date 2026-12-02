// Receives website enquiries and forwards them to wherever you want leads to land.
// Configure one or both in .env.local (see .env.example):
//   LEAD_WEBHOOK_URL  → any URL that accepts JSON: a Google Apps Script web app writing to a
//                       Google Sheet, Zapier / Make / Pabbly, or your CRM's webhook.
//   RESEND_API_KEY + LEAD_EMAIL_TO → an email per lead via resend.com.
// With neither set, this returns 503 and the form falls back to opening WhatsApp.

const FIELDS = ['name', 'phone', 'email', 'company', 'location', 'message', 'page'] as const;
const clean = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ ok: false, error: 'bad-request' }, { status: 400 });

  // Honeypot: bots fill the hidden "website" field. Pretend success, drop the lead.
  if (clean(body.website)) return Response.json({ ok: true });

  const lead: Record<string, string> = {};
  for (const k of FIELDS) lead[k] = clean(body[k], k === 'message' ? 2000 : 200);
  lead.interests = Array.isArray(body.interests) ? body.interests.map((x) => clean(x, 80)).filter(Boolean).join(', ') : '';
  lead.submittedAt = new Date().toISOString();

  if (!lead.name || lead.phone.replace(/\D/g, '').length < 8) {
    return Response.json({ ok: false, error: 'missing-contact' }, { status: 422 });
  }

  // Each job resolves to true once the lead has landed.
  const jobs: Promise<boolean>[] = [];

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    const secret = process.env.LEAD_WEBHOOK_SECRET;
    jobs.push(
      fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(secret ? { ...lead, secret } : lead) }).then(
        async (r) => {
          if (!r.ok) return false;
          // Google Apps Script always answers 200, so it reports a rejected lead as {"ok": false}.
          const data = await r.json().catch(() => null);
          return !(data && typeof data === 'object' && (data as { ok?: unknown }).ok === false);
        }
      )
    );
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL_TO;
  if (key && to) {
    const text = [
      `New enquiry from ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
      '',
      `Interested in: ${lead.interests || '—'}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email || '—'}`,
      `Project location: ${lead.location || '—'}`,
      '',
      lead.message || '(no message)',
      '',
      `Sent from ${lead.page || '/'} at ${lead.submittedAt}`,
    ].join('\n');
    jobs.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.LEAD_EMAIL_FROM || 'ConstructXR Website <onboarding@resend.dev>',
          to: to.split(',').map((s) => s.trim()),
          subject: `New enquiry: ${lead.name}${lead.interests ? ' — ' + lead.interests : ''}`,
          text,
          ...(lead.email ? { reply_to: lead.email } : {}),
        }),
      }).then((r) => r.ok)
    );
  }

  if (!jobs.length) return Response.json({ ok: false, error: 'not-configured' }, { status: 503 });

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value);
  if (!delivered) {
    console.error('Lead delivery failed', results.map((r) => (r.status === 'fulfilled' ? 'rejected by destination' : String(r.reason))));
    return Response.json({ ok: false, error: 'delivery-failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
