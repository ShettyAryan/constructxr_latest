'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { company, packages, services } from '@/lib/data';
import { Arrow, Mark, WhatsAppIcon } from './ui';

/** Fades `.rv` elements in as they enter the viewport. Mounted once in the layout. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('.rv:not(.in)')];
    const io = new IntersectionObserver(
      (entries) => {
        let k = 0;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).style.setProperty('--d', k++ * 0.07 + 's');
          e.target.classList.add('in');
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

/** Intro loader — home page, once per browser session, skipped on deep links. */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains('skip-loader')) return setGone(true);
    const MIN = 2100; // lets the logo animation finish
    const MAX = 5000; // never hold the page hostage
    const t0 = performance.now();
    let loaded = document.readyState === 'complete';
    const onLoad = () => (loaded = true);
    addEventListener('load', onLoad);
    html.style.overflow = 'hidden';
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = (now: number) => {
      const el = now - t0;
      let p = Math.min(1, el / MIN);
      if (!loaded && el < MAX) p = Math.min(p, 0.92);
      const eased = 1 - Math.pow(1 - p, 2.2);
      if (bar.current) bar.current.style.width = eased * 100 + '%';
      if (num.current) num.current.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      if (p < 1) return (raf = requestAnimationFrame(tick));
      ref.current?.classList.add('is-done');
      html.style.overflow = '';
      try {
        sessionStorage.setItem('cxr-loaded', '1');
      } catch {}
      timer = setTimeout(() => {
        html.classList.add('skip-loader');
        setGone(true);
      }, 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      removeEventListener('load', onLoad);
      html.style.overflow = '';
    };
  }, []);

  if (gone) return null;
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="loader__c">
        <Mark />
        <div className="loader__name">ConstructXR</div>
        <div className="loader__bar">
          <span ref={bar} />
        </div>
        <div className="loader__meta">
          <span>Proptech &amp; Visualization Studio</span>
          <span ref={num}>000</span>
        </div>
      </div>
    </div>
  );
}

/* ── Lead form ───────────────────────────────────────────────
   Posts to /api/enquiry, which forwards the lead to email and/or a webhook
   (Google Sheets, Zapier, CRM). If that isn't configured or fails, the same
   details open in WhatsApp so no enquiry is lost.                          */
const whatsappUrl = (text: string) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

/** Short quote form for service pages: name + phone gets them a quote. Same /api/enquiry pipeline. */
export function QuickQuote({ service }: { service: string }) {
  const pathname = usePathname();
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const [summary, setSummary] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = (f.name || '').trim();
    const phone = (f.phone || '').trim();
    if (!name || phone.replace(/\D/g, '').length < 8) {
      setError('Please add your name and a phone number.');
      (form.elements.namedItem(name ? 'phone' : 'name') as HTMLElement).focus();
      return;
    }
    setError('');
    const text = [
      `Hi ConstructXR, I'm ${name}. I'd like a quote for ${service}.`,
      f.location?.trim() ? `Project location: ${f.location.trim()}` : '',
      `Phone: ${phone}`,
    ]
      .filter(Boolean)
      .join('\n');
    setSummary(text);
    setState('sending');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, name, phone, interests: [service], page: pathname, message: 'Quick quote request' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      (window as unknown as { dataLayer?: object[] }).dataLayer?.push({ event: 'generate_lead', interests: service });
      setState('sent');
    } catch {
      setState('idle');
      window.open(whatsappUrl(text), '_blank', 'noopener');
    }
  };

  if (state === 'sent') {
    return (
      <div className="grid content-center gap-4 rounded-[16px] bg-cream p-6 text-forest-d md:p-8" role="status">
        <p className="label !text-mute">Request received</p>
        <p className="font-serif text-[clamp(30px,3vw,40px)] leading-[1.05]">
          Thank you — we’ll call you <em className="text-forest">shortly.</em>
        </p>
        <p className="text-[15px] text-forest-d/75">We’ll discuss your project and send a tailored quote for {service}.</p>
        <a className="btn justify-self-start" href={whatsappUrl(summary)} target="_blank" rel="noopener">
          <WhatsAppIcon className="h-[19px] w-[19px]" /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  const label = 'grid gap-2 font-mono text-[11px] tracking-[0.16em] text-mute uppercase';
  const field = 'w-full rounded-[10px] border border-line bg-white/60 px-3.5 py-3 font-sans text-base tracking-normal text-ink normal-case transition focus:border-forest focus:bg-white focus:outline-none';
  return (
    <form onSubmit={submit} noValidate className="relative grid content-start gap-4 rounded-[16px] bg-cream p-6 text-forest-d md:p-8">
      <p className="font-serif text-[28px] leading-[1.1]">Get your {service} quote</p>
      <label className={label}>
        Your name *
        <input className={field} name="name" type="text" autoComplete="name" required placeholder="Full name" />
      </label>
      <label className={label}>
        Phone / WhatsApp *
        <input className={field} name="phone" type="tel" autoComplete="tel" required placeholder="+91" />
      </label>
      <label className={label}>
        Project location
        <input className={field} name="location" type="text" placeholder="City / area" />
      </label>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-px w-px opacity-0" />
      {error && (
        <p className="text-sm text-[#b3261e]" role="alert">
          {error}
        </p>
      )}
      <button className="btn mt-1 w-full disabled:opacity-60" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? (
          'Sending…'
        ) : (
          <>
            Get my quote <Arrow />
          </>
        )}
      </button>
      <p className="text-center text-[13px] text-forest-d/65">
        or{' '}
        <a className="lnk font-semibold" href={whatsappUrl(`Hi ConstructXR, I'd like a quote for ${service}.`)} target="_blank" rel="noopener">
          ask on WhatsApp
        </a>{' '}
        · call{' '}
        <a className="lnk font-semibold whitespace-nowrap" href={`tel:+91${company.phones[0].replace(/\s/g, '')}`}>
          +91 {company.phones[0]}
        </a>
      </p>
    </form>
  );
}

export function EnquiryForm({ selected }: { selected: string }) {
  const pathname = usePathname();
  const options = [...services.map((s) => s.name), ...packages.map((p) => p.name)];
  const [picked, setPicked] = useState<string[]>(options.includes(selected) ? [selected] : []);
  const [error, setError] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [summary, setSummary] = useState('');

  const toggle = (o: string) => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));

  // "Get a quote" / "Enquire" buttons elsewhere on the page add that service or kit
  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const v = (e.target as HTMLElement).closest<HTMLElement>('[data-pick]')?.dataset.pick;
      if (v) setPicked((p) => (p.includes(v) ? p : [...p, v]));
    };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = (f.name || '').trim();
    const phone = (f.phone || '').trim();
    if (!name || phone.replace(/\D/g, '').length < 8) {
      setError('Please add your name and a phone number so we can get back to you.');
      (form.elements.namedItem(name ? 'phone' : 'name') as HTMLElement).focus();
      return;
    }
    setError('');
    const text = [
      `Hi ConstructXR, I'm ${name}${f.company?.trim() ? ' from ' + f.company.trim() : ''}.`,
      picked.length ? `Interested in: ${picked.join(', ')}` : '',
      f.location?.trim() ? `Project location: ${f.location.trim()}` : '',
      f.message?.trim() ? `About the project: ${f.message.trim()}` : '',
      `Phone: ${phone}${f.email?.trim() ? ' · Email: ' + f.email.trim() : ''}`,
    ]
      .filter(Boolean)
      .join('\n');
    setSummary(text);
    setState('sending');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, name, phone, interests: picked, page: pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      (window as unknown as { dataLayer?: object[] }).dataLayer?.push({ event: 'generate_lead', interests: picked.join(', ') });
      setState('sent');
    } catch {
      // lead capture not configured or unreachable: hand the enquiry over on WhatsApp instead
      setState('idle');
      window.open(whatsappUrl(text), '_blank', 'noopener');
    }
  };

  if (state === 'sent') {
    return (
      <div className="grid content-start gap-4 rounded-[18px] border border-line-d bg-forest p-6 md:p-9" role="status">
        <p className="label">Enquiry received</p>
        <p className="font-serif text-[clamp(32px,3.4vw,44px)] leading-[1.05]">
          Thank you — we’ll be in <em className="text-sand">touch shortly.</em>
        </p>
        <p className="text-cream/75">We’ll review your project and come back with ideas and a tailored quote. Want a faster reply? Send the same details on WhatsApp.</p>
        <a className="btn btn-sand justify-self-start" href={whatsappUrl(summary)} target="_blank" rel="noopener">
          <WhatsAppIcon className="h-[19px] w-[19px]" /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  const label = 'grid gap-2 font-mono text-[11px] tracking-[0.16em] text-sand uppercase';
  return (
    <form onSubmit={submit} noValidate className="rv relative grid gap-[18px] rounded-[18px] border border-line-d bg-forest p-5 md:p-9">
      <fieldset className="grid gap-2.5">
        <legend className={`${label} mb-2.5`}>What are you interested in?</legend>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button key={o} type="button" aria-pressed={picked.includes(o)} onClick={() => toggle(o)} className={`chip ${picked.includes(o) ? 'chip-on' : ''}`}>
              {o}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 md:grid-cols-2">
        <label className={label}>
          Your name *
          <input className="field" name="name" type="text" autoComplete="name" required placeholder="Full name" />
        </label>
        <label className={label}>
          Phone / WhatsApp *
          <input className="field" name="phone" type="tel" autoComplete="tel" required placeholder="+91" />
        </label>
        <label className={label}>
          Email
          <input className="field" name="email" type="email" autoComplete="email" placeholder="you@company.com" />
        </label>
        <label className={label}>
          Company
          <input className="field" name="company" type="text" autoComplete="organization" placeholder="Developer / firm" />
        </label>
        <label className={`${label} md:col-span-2`}>
          Project location
          <input className="field" name="location" type="text" placeholder="City / area" />
        </label>
      </div>
      <label className={label}>
        About the project
        <textarea className="field min-h-[96px] resize-y" name="message" rows={3} placeholder="Towers / units, launch date, what you want buyers to experience…" />
      </label>
      {/* spam trap — invisible to people, filled in by bots */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      {error && (
        <p className="text-sm text-[#ffb4a2]" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2.5">
        <button className="btn btn-sand flex-[1_1_220px] disabled:opacity-60" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? (
            'Sending…'
          ) : (
            <>
              Get my custom quote <Arrow />
            </>
          )}
        </button>
        <a className="btn btn-ghost flex-[1_1_180px]" href={whatsappUrl('Hi ConstructXR, I would like to discuss a project.')} target="_blank" rel="noopener">
          <WhatsAppIcon className="h-[19px] w-[19px]" /> WhatsApp us
        </a>
      </div>
      <p className="text-[12.5px] text-cream/55">No obligation. We use your details only to respond to your enquiry.</p>
    </form>
  );
}
