'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { services, pad } from '@/lib/data';
import { Arrow, Brand } from './ui';
import PageLink from './PageLink';

const links = [
  ['Packages', '/#packages'],
  ['Process', '/#process'],
  ['About', '/#about'],
  ['FAQ', '/#faq'],
  ['Blog', '/blog'],
];

export default function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true); // every page opens on a dark hero
  const [open, setOpen] = useState(false);
  const [dropShut, setDropShut] = useState(false);

  // light text while the header sits over a dark section
  useEffect(() => {
    const check = () => {
      const y = 36;
      setDark(
        [...document.querySelectorAll('[data-dark]')].some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= y && r.bottom > y;
        })
      );
    };
    check();
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    return () => {
      removeEventListener('scroll', check);
      removeEventListener('resize', check);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  const onDark = dark || open;
  const underline =
    'relative py-2 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] h-[var(--hdr)] border-b backdrop-blur-md transition-colors duration-300 ${
          onDark ? 'border-transparent bg-forest-d/45 text-cream' : 'border-line bg-cream/90 text-forest'
        }`}
      >
        <div className="mx-auto flex h-full w-[min(100%-2*var(--gut),1320px)] items-center gap-7">
          <Brand />
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-7 text-[14.5px] font-medium lg:flex">
            {/* After picking a service the menu stays shut until the pointer leaves it. */}
            <div className={`relative ${dropShut ? '' : 'group'}`} onMouseLeave={() => setDropShut(false)}>
              <Link href="/#services" className={underline}>
                Services
              </Link>
              <div className="invisible absolute top-full -left-5 min-w-[250px] translate-y-2 rounded-[14px] border border-line bg-cream p-2.5 text-forest opacity-0 shadow-[0_24px_60px_-20px_rgba(26,38,32,0.35)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {services.map((s, i) => (
                  <PageLink
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={() => setDropShut(true)}
                    className="flex items-baseline gap-3.5 rounded-lg px-3 py-2 hover:bg-paper"
                  >
                    <i className="font-mono text-[11px] text-mute not-italic">{pad(i + 1)}</i>
                    {s.name}
                  </PageLink>
                ))}
              </div>
            </div>
            {links.map(([label, href]) => (
              <Link key={href} href={href} className={underline}>
                {label}
              </Link>
            ))}
          </nav>
          <a href="#contact" className={`btn btn-sm hidden lg:inline-flex ${onDark ? 'btn-sand' : ''}`}>
            Get a quote <Arrow />
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="relative ml-auto h-11 w-11 lg:hidden"
          >
            <span className={`absolute inset-x-2.5 h-[1.5px] bg-current transition-all duration-300 ${open ? 'top-[21.5px] rotate-45' : 'top-[17px]'}`} />
            <span className={`absolute inset-x-2.5 h-[1.5px] bg-current transition-all duration-300 ${open ? 'top-[21.5px] -rotate-45' : 'top-[26px]'}`} />
          </button>
        </div>
      </header>

      {open && (
        <div className="on-dark fixed inset-0 z-[90] overflow-auto bg-forest px-[var(--gut)] pt-[calc(var(--hdr)+24px)] pb-8 lg:hidden">
          <p className="label mb-2.5">Services</p>
          {services.map((s, i) => (
            <PageLink key={s.slug} href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="flex items-baseline gap-3.5 border-b border-line-d py-2.5 font-serif text-[34px] leading-[1.1]">
              <i className="font-mono text-[11px] text-sand not-italic">{pad(i + 1)}</i>
              {s.name}
            </PageLink>
          ))}
          <div className="my-6 flex flex-wrap gap-x-6 gap-y-2 font-medium">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </div>
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-sand w-full">
            Get a quote <Arrow />
          </a>
        </div>
      )}
    </>
  );
}
