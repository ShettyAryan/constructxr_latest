import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cards, Contact, Faq, Packages, SecHead } from '@/components/sections';
import { Arrow, Head } from '@/components/ui';
import { bySlug, pad, services } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = bySlug[(await params).slug];
  if (!s) return {};
  return {
    title: `${s.name} — ${s.short.replace(/\.$/, '')}`,
    description: s.intro.slice(0, 155).replace(/\s+\S*$/, '') + '…',
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: [`/img/${s.img}`] },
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
                Get a quote <Arrow />
              </a>
              <a className="btn btn-ghost" href="#pricing">
                From {s.price} <small>{s.unit}</small>
              </a>
            </div>
          </div>
          <figure className="rv relative aspect-[4/3.4] overflow-hidden rounded-[18px] bg-forest-d shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] md:aspect-[4/4.4]">
            <img className="h-full w-full object-cover" src={`/img/${s.img}`} alt={`${s.name} — ConstructXR`} style={{ objectPosition: s.imgPos }} />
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

      {/* Pricing */}
      <section className="pb-[clamp(64px,8vw,104px)]" id="pricing">
        <div className="wrap">
          <div className="on-dark rv grid gap-[clamp(28px,5vw,72px)] rounded-[20px] bg-forest p-[clamp(24px,4.5vw,60px)] md:grid-cols-2">
            <div className="grid content-start justify-items-start gap-2.5">
              <p className="label">Starting from</p>
              <p className="font-serif text-[clamp(64px,9vw,120px)] leading-[0.95] tracking-[-0.02em]">{s.price}</p>
              <p className="label">{s.unit}</p>
              <p className="mt-[22px] mb-3.5 max-w-[40ch] text-[15px] text-cream/75">{s.priceNote}</p>
              <a className="btn btn-sand" href="#contact">
                Request a detailed quote <Arrow />
              </a>
            </div>
            <div>
              <p className="label">{s.includesLabel}</p>
              <ol className="mt-3.5 border-t border-line-d">
                {s.includes.map((c, k) => (
                  <li key={c} className="grid grid-cols-[40px_1fr] items-baseline border-b border-line-d py-4 text-[17px]">
                    <span className="font-mono text-xs text-sand">{pad(k + 1)}</span>
                    {c}
                  </li>
                ))}
              </ol>
            </div>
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
    </>
  );
}
