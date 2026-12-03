import Link from 'next/link';
import { bySlug, company, packages, pad, services, tel } from '@/lib/data';
import { EnquiryForm } from './Client';
import { Arrow, Brand, Head, Mark } from './ui';

/** Section heading: label + serif title on the left, optional lede on the right. */
export function SecHead({ label, title, lede, big = false }: { label: string; title: React.ReactNode; lede?: string; big?: boolean }) {
  return (
    <div className="rv mb-[clamp(36px,5vw,72px)] grid items-end gap-x-[clamp(24px,6vw,96px)] gap-y-6 md:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="label mb-[18px]">{label}</p>
        <h2 className={big ? 'h1' : 'h2'}>{title}</h2>
      </div>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

export function Cards({ items }: { items: string[][] }) {
  const cols = items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';
  return (
    <div className={`grid gap-4 md:grid-cols-2 ${cols}`}>
      {items.map(([title, text], k) => (
        <article key={title} className="card rv">
          <span className="label mb-2 md:mb-[26px]">{['i', 'ii', 'iii', 'iv'][k]}</span>
          <h3 className="font-serif text-[27px] leading-[1.08]">{title}</h3>
          <p className="text-[14.5px] leading-[1.6] opacity-80">{text}</p>
        </article>
      ))}
    </div>
  );
}

export function Faq({ items, title = ['Questions,', 'answered.'] }: { items: string[][]; title?: string[] }) {
  return (
    <section className="sec" id="faq">
      <div className="wrap faq grid items-start gap-[clamp(28px,6vw,96px)] md:grid-cols-[1fr_1.3fr]">
        <div className="rv">
          <p className="label mb-[18px]">FAQ</p>
          <h2 className="h2 mb-[18px]">
            <Head parts={title} />
          </h2>
          <p className="lede">
            Something else on your mind?{' '}
            <a className="lnk" href="#contact">
              Ask us directly
            </a>{' '}
            — call, WhatsApp or email.
          </p>
        </div>
        <div className="rv border-t border-line">
          {items.map(([q, a], i) => (
            <details key={q} open={i === 0} className="border-b border-line">
              <summary className="flex cursor-pointer items-center justify-between gap-5 py-[22px] font-serif text-[clamp(21px,2vw,26px)] leading-[1.2]">
                <span>{q}</span>
                <i />
              </summary>
              <p className="max-w-[62ch] pb-6 text-mute md:pr-[50px]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Package deals. Pass `highlight` (a service slug) to show only kits containing that service. */
export function Packages({ highlight }: { highlight?: string }) {
  const list = highlight ? packages.filter((p) => p.items.includes(highlight)) : packages;
  if (!list.length) return null;
  return (
    <section className="sec on-dark bg-forest" id="packages" data-dark>
      <div className="wrap">
        <SecHead
          label="Bundled services"
          title={
            highlight ? (
              <>
                Better as a <em>Bundle.</em>
              </>
            ) : (
              <>
                Package <em>Deals.</em>
              </>
            )
          }
          lede={
            highlight
              ? `${bySlug[highlight].name} is part of ${list.length === 1 ? 'this kit' : 'these kits'} — connected services, quoted together for your project.`
              : 'Services that work harder together — three kits built around how projects are launched, sold and experienced. Each is quoted to your project.'
          }
        />
        <div className="border-t border-line-d">
          {list.map((p) => (
            <article key={p.name} className="rv grid grid-cols-[32px_1fr] items-center gap-x-[clamp(20px,4vw,56px)] gap-y-6 border-b border-line-d py-8 md:grid-cols-[56px_1fr_auto]">
              <span className="self-start pt-3.5 font-mono text-xs text-sand">{pad(packages.indexOf(p) + 1)}</span>
              <div>
                <h3 className="font-serif text-[clamp(30px,3.6vw,46px)] leading-none">{p.name}</h3>
                <p className="mt-2 mb-4 text-[15px] text-cream/70">{p.blurb}</p>
                <div className="flex flex-wrap gap-2">
                  {p.items.map((s) => (
                    <Link key={s} href={`/services/${s}`} className={`chip ${s === highlight ? 'chip-on' : ''}`}>
                      {bySlug[s].name}
                    </Link>
                  ))}
                </div>
              </div>
              <a className="btn btn-sand btn-sm col-start-2 justify-self-start md:col-start-auto" href="#contact" data-pick={p.name}>
                Get kit pricing <Arrow />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Mid-page call to action. */
export function CtaBand({ title, text, pick }: { title: React.ReactNode; text: string; pick?: string }) {
  return (
    <section className="bg-sand text-forest-d">
      <div className="wrap rv grid items-center gap-6 py-[clamp(40px,6vw,72px)] md:grid-cols-[1.4fr_auto]">
        <div>
          <h2 className="font-serif text-[clamp(32px,3.8vw,52px)] leading-[1.02] [&_em]:text-forest">{title}</h2>
          <p className="mt-3 max-w-[56ch] text-[16px] text-forest-d/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a className="btn" href="#contact" data-pick={pick}>
            Get a custom quote <Arrow />
          </a>
          <a className="btn btn-ghost" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hi ConstructXR, I would like to discuss a project.')}`} target="_blank" rel="noopener">
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}

export function Contact({ selected }: { selected: string }) {
  const row = 'flex flex-wrap justify-between gap-4 border-b border-line-d py-3.5';
  const dt = 'pt-1 font-mono text-[11px] tracking-[0.18em] text-sand uppercase';
  return (
    <section className="sec on-dark bg-forest-d" id="contact" data-dark>
      <div className="wrap grid items-start gap-[clamp(32px,6vw,96px)] lg:grid-cols-2">
        <div className="rv">
          <p className="label mb-[18px]">Get a custom quote</p>
          <h2 className="h1">
            Let’s plan your <em>project.</em>
          </h2>
          <p className="lede mt-[22px]">Every project is different, so every quote is too. Tell us a little about yours and we’ll recommend the right mix of services — no obligation.</p>
          <ol className="mt-9 grid gap-4">
            {[
              ['Tell us about the project', 'Where it is, and what you want buyers to experience.'],
              ['We recommend a scope', 'The services that fit your launch, sales office or campaign.'],
              ['You get a tailored quote', 'Clear deliverables and timelines, priced for your project.'],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[36px_1fr] items-baseline">
                <span className="font-mono text-xs text-sand">{pad(i + 1)}</span>
                <span>
                  <strong className="font-serif text-2xl font-normal">{t}</strong>
                  <span className="block text-[15px] text-cream/70">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <dl className="mt-9 border-t border-line-d">
            <div className={row}>
              <dt className={dt}>Phone</dt>
              <dd className="flex gap-2">
                {company.phones.map((p, i) => (
                  <span key={p} className="flex gap-2">
                    {i > 0 && <span className="opacity-40">/</span>}
                    <a className="hover:text-sand" href={`tel:${tel(p)}`}>
                      +91 {p}
                    </a>
                  </span>
                ))}
              </dd>
            </div>
            <div className={row}>
              <dt className={dt}>Email</dt>
              <dd>
                <a className="hover:text-sand" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </dd>
            </div>
            <div className={row}>
              <dt className={dt}>Web</dt>
              <dd>
                <a className="hover:text-sand" href={company.url}>
                  www.constructxr.in
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <EnquiryForm selected={selected} />
      </div>
    </section>
  );
}

export function Footer() {
  const col = 'grid content-start gap-[9px] text-[14.5px] [&_a]:justify-self-start [&_a]:text-cream/80 [&_a:hover]:text-sand';
  return (
    <footer className="on-dark border-t border-line-d bg-forest-d pt-16 pb-7">
      <div className="wrap grid gap-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
        <div>
          <Brand />
          <p className="mt-4 max-w-[34ch] text-[14.5px] text-cream/65">Transforming ideas into immersive reality. A proptech &amp; visualization studio for developers, architects and property brands.</p>
        </div>
        <div className={col}>
          <p className="label mb-2">Services</p>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </div>
        <div className={col}>
          <p className="label mb-2">Studio</p>
          <Link href="/#about">About</Link>
          <Link href="/#packages">Package deals</Link>
          <Link href="/#process">How we work</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/blog">Blog</Link>
        </div>
        <div className={col}>
          <p className="label mb-2">Contact</p>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          {company.phones.map((p) => (
            <a key={p} href={`tel:${tel(p)}`}>
              +91 {p}
            </a>
          ))}
          <a href={company.url}>www.constructxr.in</a>
        </div>
      </div>
      <div className="wrap mt-14 flex items-center gap-[2.2vw] overflow-hidden text-cream/10" aria-hidden="true">
        <Mark className="h-[clamp(48px,11.5vw,150px)] w-auto flex-none fill-current" />
        <span className="font-brand text-[clamp(48px,12.6vw,164px)] leading-none font-bold tracking-[-0.03em] whitespace-nowrap">ConstructXR</span>
      </div>
      <div className="wrap mt-7 flex flex-wrap justify-between gap-4 border-t border-line-d pt-[18px] font-mono text-[11px] tracking-[0.16em] text-cream/55 uppercase">
        <span>© {new Date().getFullYear()} ConstructXR</span>
        <span>Experience before you build.</span>
      </div>
    </footer>
  );
}
