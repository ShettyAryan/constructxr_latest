import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuickQuote } from '@/components/Client';
import { Cards, Contact, CtaBand, Faq, Packages, SecHead } from '@/components/sections';
import { Arrow, Head } from '@/components/ui';
import JsonLd from '@/components/JsonLd';
import { bySlug, pad, services } from '@/lib/data';
import { breadcrumbLd, faqLd, keywords, pageMeta, serviceLd, serviceTitles, snippet } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = bySlug[(await params).slug];
  if (!s) return {};
  return {
    ...pageMeta({ title: serviceTitles[s.slug] ?? s.name, description: snippet(s.intro), path: `/services/${s.slug}` }),
    keywords: [s.name, `${s.name} for real estate`, ...s.idealFor, ...keywords.slice(0, 6)],
  };
}

const galleryCols: Record<number, string> = {
  2: 'md:grid-cols-[1.7fr_1fr]',
  3: 'md:grid-cols-[1.6fr_1fr_0.7fr]',
  4: 'md:grid-cols-3 md:[&>figure:first-child]:col-span-3',
};

export default async function ServicePage({ params }: Props) {
  const s = bySlug[(await params).slug];
  if (!s) notFound();
  const i = services.indexOf(s);
  const n = pad(i + 1);
  const total = pad(services.length);
  const next = services[(i + 1) % services.length];

  return (
    <>
      {/* Hero */}
      <section className="on-dark bg-forest pt-[calc(var(--hdr)+clamp(28px,5vw,64px))] pb-[clamp(48px,7vw,96px)]" data-dark>
        <div className="wrap grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-[1.05fr_1fr]">
          <div className="grid justify-items-start gap-5">
            <p className="label rv flex gap-2.5 !text-cream/55">
              <Link className="hover:text-sand" href="/">
                Home
              </Link>
              <span>/</span>
              <Link className="hover:text-sand" href="/#services">
                Services
              </Link>
              <span>/</span>
              {n}
            </p>
            <p className="rv flex items-center gap-3.5 text-[clamp(20px,2vw,26px)] font-medium">
              <span className="text-sand">{n}</span>
              <i className="h-px w-7 bg-sand" />
              {s.name}
            </p>
            <h1 className="h1 rv [&_em]:block">
              <Head parts={s.headline} />
            </h1>
            {s.kicker && <p className="label rv">{s.kicker}</p>}
            <p className="lede rv">{s.intro}</p>
            <div className="rv mt-2 flex flex-wrap gap-2.5">
              <a className="btn btn-sand" href="#contact">
                Get a custom quote <Arrow />
              </a>
              <a className="btn btn-ghost" href="#process">
                How it works
              </a>
            </div>
          </div>
          <figure className="rv relative aspect-[4/3.4] overflow-hidden rounded-[18px] bg-forest-d shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] md:aspect-[4/4.4]">
            {s.hero?.device ? (
              <>
                <img className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl" src={`/img/${s.hero.img}`} alt="" aria-hidden="true" />
                <div className="relative grid h-full place-items-center p-[8%]">
                  <img
                    className="max-h-full w-auto max-w-[min(100%,380px)] -rotate-3 rounded-[22px] border-[9px] border-[#0f1512] shadow-[0_0_0_1.5px_#53615a,0_40px_70px_-20px_rgba(0,0,0,0.7)]"
                    src={`/img/${s.hero.img}`}
                    alt={`${s.name} — ConstructXR`}
                  />
                </div>
              </>
            ) : (
              <img className="h-full w-full object-cover" src={`/img/${s.hero?.img ?? s.img}`} alt={`${s.name} — ConstructXR`} style={{ objectPosition: s.hero?.pos ?? s.imgPos }} />
            )}
            <figcaption className="tag absolute top-4 left-4">
              Service {n} / {total}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Capabilities */}
      <section className="sec">
        <div className="wrap grid items-start gap-[clamp(28px,6vw,96px)] md:grid-cols-[1fr_1.1fr]">
          <div className="rv">
            <p className="label mb-[18px]">{s.capsLabel}</p>
            <h2 className="h2">
              {s.short.replace(/\.$/, '')}
              <em>.</em>
            </h2>
            {s.quote && (
              <p className="quote mt-7 max-w-[22em] text-mute">
                <Head parts={s.quote} />
              </p>
            )}
            <div className="mt-9 max-w-[30em] border-t border-line pt-[18px]">
              <p className="label">Ideal for</p>
              <ul className="mt-3 grid gap-2">
                {s.idealFor.map((x) => (
                  <li key={x} className="relative pl-5 text-[16px] before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-forest">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="border-t border-line">
            {s.caps.map((c, k) => (
              <li key={c} className="rv grid grid-cols-[36px_1fr] items-baseline border-b border-line py-5 font-serif text-[clamp(22px,2.3vw,30px)] leading-[1.15] md:grid-cols-[56px_1fr]">
                <span className="font-mono text-xs text-mute">{pad(k + 1)}</span>
                {c}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery */}
      {s.gallery && (
        <section className="pb-[clamp(64px,8vw,104px)]">
          <div className={`wrap grid grid-cols-2 items-start gap-4 [&>figure:first-child]:col-span-2 md:[&>figure:first-child]:col-span-1 ${galleryCols[s.gallery.length]}`}>
            {s.gallery.map((g) => (
              <figure key={g.img} className="rv">
                <img className="w-full rounded-xl bg-paper" src={`/img/${g.img}`} alt={g.cap} loading="lazy" />
                <figcaption className="label mt-2.5 flex items-center gap-2">
                  <i className="h-1.5 w-1.5 rounded-full bg-sky" />
                  {g.cap}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="sec bg-paper">
        <div className="wrap">
          <SecHead
            label="Why it works"
            title={
              <>
                What {s.name} does for your <em>sales.</em>
              </>
            }
          />
          <Cards items={s.benefits} />
        </div>
      </section>

      <CtaBand
        pick={s.name}
        title={
          <>
            See what {s.name} could do for <em>your project.</em>
          </>
        }
        text="Share a few details and we’ll recommend a scope and send a quote tailored to your project."
      />

      {/* Process */}
      <section className="sec" id="process">
        <div className="wrap">
          <SecHead big label="Process" title={<Head parts={s.processHead} />} lede={s.processIntro} />
          <ol className="border-t border-line">
            {s.steps.map(([title, text], k) => (
              <li key={title} className="rv grid grid-cols-[32px_1fr] items-baseline gap-x-4 gap-y-2 border-b border-line py-[26px] md:grid-cols-[56px_0.8fr_1.6fr]">
                <span className="font-mono text-xs text-mute">{pad(k + 1)}</span>
                <h3 className="font-serif text-[clamp(26px,2.6vw,34px)] leading-[1.1]">{title}</h3>
                <p className="col-start-2 text-mute md:col-start-auto">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Get a quote — prices are never shown; this is where we ask for the enquiry */}
      <section className="pb-[clamp(64px,8vw,104px)]" id="quote">
        <div className="wrap">
          <div className="on-dark rv grid items-center gap-[clamp(28px,5vw,64px)] overflow-hidden rounded-[20px] bg-forest p-[clamp(20px,4.5vw,60px)] lg:grid-cols-[1.15fr_1fr]">
            <div className="grid content-start gap-5">
              <p className="label">Get a quote</p>
              <h2 className="font-serif text-[clamp(40px,4.8vw,68px)] leading-[0.98] tracking-[-0.01em]">
                What would {s.name} cost for <em className="text-sand">your project?</em>
              </h2>
              <p className="max-w-[46ch] text-[16px] text-cream/75">
                No two projects are the same, so we don’t do one-size price lists. Share a few details and we’ll come back with:
              </p>
              <ol className="grid gap-3.5 border-t border-line-d pt-5">
                {[
                  ['A recommended scope', `Exactly what ${s.name} should cover for your project — nothing you don’t need.`],
                  ['Clear deliverables & timeline', 'What you receive, and when — mapped to your launch.'],
                  ['A tailored quote', 'Priced for your project. No obligation.'],
                ].map(([t, d], k) => (
                  <li key={t} className="grid grid-cols-[36px_1fr] items-baseline">
                    <span className="font-mono text-xs text-sand">{pad(k + 1)}</span>
                    <span>
                      <strong className="block font-serif text-[22px] leading-tight font-normal">{t}</strong>
                      <span className="text-[14.5px] text-cream/65">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <QuickQuote service={s.name} />
          </div>
        </div>
      </section>

      <Packages highlight={s.slug} />
      <Faq items={s.faqs} title={[s.name + ',', 'explained.']} />

      {/* Next service */}
      <section className="border-t border-line bg-paper">
        <Link href={`/services/${next.slug}`} className="wrap group grid gap-3 py-[clamp(48px,7vw,96px)]">
          <span className="label">
            Next service — {pad(services.indexOf(next) + 1)} / {total}
          </span>
          <span className="flex items-center gap-[0.2em] font-serif text-[clamp(48px,8vw,112px)] leading-none transition-[color,gap] duration-300 group-hover:gap-[0.35em] group-hover:text-forest">
            {next.name} <Arrow className="!h-[0.5em] !w-[0.5em]" />
          </span>
          <span className="text-mute">{next.short}</span>
        </Link>
      </section>

      <Contact selected={s.name} />
      <JsonLd
        data={[
          serviceLd(s),
          breadcrumbLd([
            ['Home', '/'],
            ['Services', '/#services'],
            [s.name, `/services/${s.slug}`],
          ]),
          faqLd(s.faqs),
        ]}
      />
    </>
  );
}
