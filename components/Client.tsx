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
        <div className="loader__name">
          Construct<b>XR</b>
        </div>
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

/** Enquiry form — opens a pre-filled WhatsApp chat or email. No backend required. */
export function EnquiryForm({ selected }: { selected: string }) {
  const [service, setService] = useState(selected);
  const [error, setError] = useState(false);
  const options = [...services.map((s) => s.name), ...packages.map((p) => p.name), 'Not sure yet'];

  // "Enquire" buttons on package rows preselect that package
  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-pick]');
      if (el?.dataset.pick) setService(el.dataset.pick);
    };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const name = (f.name || '').trim();
    const phone = (f.phone || '').trim();
    if (!name || phone.replace(/\D/g, '').length < 8) {
      setError(true);
      (form.elements.namedItem(name ? 'phone' : 'name') as HTMLElement).focus();
      return;
    }
    setError(false);
    const lines = [
      `Hi ConstructXR, I'm ${name}${f.company?.trim() ? ' from ' + f.company.trim() : ''}.`,
      `I'm interested in: ${service}`,
      f.message?.trim() ? `Project: ${f.message.trim()}` : '',
      `Phone: ${phone}`,
    ].filter(Boolean);
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLElement | null)?.dataset.send;
    if (via === 'email') {
      location.href = `mailto:${company.email}?subject=${encodeURIComponent('Enquiry — ' + service)}&body=${encodeURIComponent(lines.join('\n\n'))}`;
    } else {
      window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    }
  };

  const label = 'grid gap-2 font-mono text-[11px] tracking-[0.16em] text-sand uppercase';
  return (
    <form onSubmit={submit} noValidate className="rv grid gap-[18px] rounded-[18px] border border-line-d bg-forest p-5 md:p-9">
      <div className="grid gap-4 md:grid-cols-2">
        <label className={label}>
          Your name
          <input className="field" name="name" type="text" autoComplete="name" required placeholder="Full name" />
        </label>
        <label className={label}>
          Company
          <input className="field" name="company" type="text" autoComplete="organization" placeholder="Developer / firm" />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className={label}>
          Phone
          <input className="field" name="phone" type="tel" autoComplete="tel" required placeholder="+91" />
        </label>
        <label className={label}>
          I’m interested in
          <select className="field" name="service" value={service} onChange={(e) => setService(e.target.value)}>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>
      <label className={label}>
        About the project
        <textarea className="field min-h-[110px] resize-y" name="message" rows={4} placeholder="Location, number of towers / units, launch timeline…" />
      </label>
      {error && <p className="text-sm text-[#ffb4a2]">Please add your name and phone number so we can get back to you.</p>}
      <div className="flex flex-wrap gap-2.5">
        <button className="btn btn-sand flex-[1_1_200px]" type="submit" data-send="whatsapp">
          <WhatsAppIcon className="h-[19px] w-[19px]" /> Send on WhatsApp
        </button>
        <button className="btn btn-ghost flex-[1_1_200px]" type="submit" data-send="email">
          Send by email <Arrow />
        </button>
      </div>
      <p className="text-[12.5px] text-cream/55">Your enquiry opens in WhatsApp or your email app, ready to send — nothing is stored on this site.</p>
    </form>
  );
}
