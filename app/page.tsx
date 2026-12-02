import type { Metadata } from 'next';
import Link from 'next/link';
import { Loader } from '@/components/Client';
import JsonLd from '@/components/JsonLd';
import Showcase from '@/components/Showcase';
import { Cards, Contact, CtaBand, Faq, Packages, SecHead } from '@/components/sections';
import { Arrow } from '@/components/ui';
import { homeFaqs, pad, services } from '@/lib/data';
import { DEFAULT_DESCRIPTION, faqLd, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'ConstructXR — VR Walkthroughs & Real Estate Visualization',
  absolute: true, // the brand is already in the title
  description: DEFAULT_DESCRIPTION,
  path: '/',
});

/* Who it's for — each audience, the outcome they want, and how we deliver it. */
const audiences = [
  {
    who: 'Real estate developers',
    outcome: 'Sell with confidence before construction catches up.',
    points: ['Launch with a complete, explorable project — not just a floor plan', 'Give your sales team tools that answer buyer questions on the spot', 'Reach NRI and out-of-town buyers who can’t visit the site'],
    cta: ['See the kits for developers', '/#packages'],
  },
  {
    who: 'Architects & designers',
    outcome: 'Get clients to see the design the way you do.',
    points: ['Walk clients through spaces in VR before a wall goes up', 'Compare interior and layout variations side by side', 'Present materials, light and scale with no guesswork'],
    cta: ['VR Walkthroughs', '/services/vr-walkthroughs'],
  },
  {
    who: 'Property brands & channel partners',
    outcome: 'One link that sells the whole project.',
    points: ['3D tours, films, floor plans and brochure in one place', 'Share it on WhatsApp or email in seconds', 'Opens on any phone, tablet or laptop'],
    cta: ['Digital Sales Kit', '/services/digital-sales-kit'],
  },
];

const benefits = [
  ['Buyers understand it instantly', 'Room sizes, views and finishes are seen, not imagined — so the questions a floor plan can’t answer get answered in seconds.'],
  ['Your sales team spends less time explaining', 'Immersive tours, films and one shareable link do the heavy lifting, so conversations move to the decision faster.'],
  ['Sell from day one of launch', 'Present a finished-looking project — apartments, amenities, towers and surroundings — while the site is still a plot.'],
  ['One studio, one consistent look', 'VR, interactive 3D, film, aerials and brochure produced together, with the same materials, lighting and story everywhere.'],
];

const steps = [
  ['Tell us about your project', 'Share your drawings (DWG) and goals — or, for aerial work, your land parcel and the locations worth highlighting.'],
  ['We shape it to your taste', 'We sit with you and your architect to understand materials, mood and the story your project should tell.'],
  ['We build it', 'Interiors, amenities, exteriors and the surrounding vicinity — modelled, filmed or designed to your specification.'],
  ['You start selling', 'A VR build on a headset, an interactive web link, an edited film or a printed brochure — ready for buyers.'],
];

export default function Home() {
  return (
    <>
      <Loader />
      {/* WHAT we do — the six services, one by one */}
      <Showcase />

      {/* WHO it's for */}
      <section className="sec" id="who">
        <div className="wrap">
          <SecHead
            big
            label="Who we work with"
            title={
              <>
                Built for the people who <em>build.</em>
              </>
            }
            lede="ConstructXR is a proptech and visualization studio. We help the people who create and sell property show it — long before it exists."
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {audiences.map((a) => (
              <article key={a.who} className="card rv content-between">
                <div className="grid gap-3">
                  <p className="label">{a.who}</p>
                  <h3 className="font-serif text-[clamp(28px,2.6vw,34px)] leading-[1.08]">{a.outcome}</h3>
                  <ul className="mt-2 grid gap-2.5 text-[15px] opacity-85">
                    {a.points.map((p) => (
                      <li key={p} className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-current">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link className="lnk mt-6 justify-self-start text-[14.5px] font-semibold" href={a.cta[1]}>
                  {a.cta[0]}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The BENEFIT */}
      <section className="sec bg-paper" id="why">
        <div className="wrap">
          <SecHead
            label="What you get"
            title={
              <>
                Buyers commit to what they can <em>see.</em>
              </>
            }
            lede="A floor plan asks customers to imagine. We remove the imagining — so your project is understood, remembered and chosen."
          />
          <Cards items={benefits} />
        </div>
      </section>

      <CtaBand
        title={
          <>
            Planning a launch or a sales office? <em>Let’s talk.</em>
          </>
        }
        text="Tell us about your project and we’ll recommend the right mix of services, with a quote tailored to it."
      />

      {/* Services index */}
      <section className="sec" id="services">
        <div className="wrap">
          <SecHead
            big
            label="What we do"
            title={
              <>
                Our <em>Services.</em>
              </>
            }
            lede="From the first render to the final sale — six connected visualization services. Use one, or combine them into a kit."
          />
          <div className="border-t border-line">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rv grid grid-cols-[32px_1fr_24px] items-center gap-3 border-b border-line py-[22px] transition-[padding,color] duration-300 hover:pl-3.5 hover:text-forest md:grid-cols-[40px_1fr_1fr_24px] md:gap-5 md:py-[26px] lg:grid-cols-[56px_1.2fr_1fr_120px_24px]"
              >
                <span className="font-mono text-xs text-mute">{pad(i + 1)}</span>
                <span className="font-serif text-[clamp(30px,3.8vw,52px)] leading-none tracking-[-0.01em]">
                  {s.name}
                  {s.sub && <small className="mt-2 block font-mono text-[10.5px] tracking-[0.16em] text-mute uppercase">{s.sub}</small>}
                </span>
                <span className="hidden text-[15px] text-mute md:block">
                  {s.short}
                  <small className="mt-1.5 block font-mono text-[10.5px] tracking-[0.14em] uppercase opacity-80">For: {s.idealFor[0]}</small>
                </span>
                <span className="hidden h-[72px] scale-90 -rotate-3 overflow-hidden rounded-lg opacity-0 transition duration-500 group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100 lg:block">
                  <img className="h-full w-full object-cover" src={`/img/${s.img}`} alt="" loading="lazy" />
                </span>
                <Arrow className="group-hover:translate-x-1.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Packages />

      {/* Process */}
      <section className="sec bg-paper" id="process">
        <div className="wrap grid items-start gap-[clamp(28px,6vw,96px)] md:grid-cols-[1fr_1.15fr]">
          <div className="rv grid gap-[18px] md:sticky md:top-[calc(var(--hdr)+28px)]">
            <p className="label">How it works</p>
            <h2 className="h2">
              From drawings to <em>sales-ready.</em>
            </h2>
            <p className="lede">Four clear steps. You stay in control of the taste; we handle the build.</p>
            <img className="mt-3.5 aspect-[16/10] w-full rounded-[14px] object-cover" src="/img/studio-desk.jpg" alt="Architectural drawings on a studio workstation" loading="lazy" />
            <a className="btn justify-self-start" href="#contact">
              Start with step one <Arrow />
            </a>
          </div>
          <ol className="border-b border-line">
            {steps.map(([title, text], i) => (
              <li key={title} className="rv grid grid-cols-[36px_1fr] gap-y-1.5 border-t border-line py-7 md:grid-cols-[56px_1fr]">
                <span className="row-span-2 pt-2.5 font-mono text-xs text-mute">{pad(i + 1)}</span>
                <h3 className="font-serif text-[clamp(26px,2.6vw,34px)] leading-[1.1]">{title}</h3>
                <p className="max-w-[48ch] text-mute">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section className="sec" id="about">
        <div className="wrap grid items-end gap-[clamp(28px,6vw,88px)] md:grid-cols-[1.15fr_1fr]">
          <div className="grid gap-7">
            <p className="label rv -mb-2">About ConstructXR</p>
            <h2 className="h1 rv">
              Transforming Spaces into <em>Immersive Digital Experiences.</em>
            </h2>
            <p className="lede rv">
              We help real estate developers, architects and businesses bring their projects to life through VR Walkthroughs, PropXR, Digital Sales Kits, Drone Cinematography, Video Walkthroughs and Brochure Design.
            </p>
            <div className="rv max-w-[30em] border-t border-line pt-[18px]">
              <p className="label">Our goal</p>
              <p className="quote mt-2.5">
                To bridge the gap between imagination and reality — helping people experience spaces <em>before they are built.</em>
              </p>
            </div>
          </div>
          <figure className="rv">
            <img className="aspect-[4/5] w-full rounded-[14px] object-cover" src="/img/sales-office.jpg" alt="A developer sales office with a scale model and project display" loading="lazy" />
          </figure>
        </div>
      </section>

      <Faq items={homeFaqs} />
      <Contact selected="" />
      <JsonLd data={faqLd(homeFaqs)} />
    </>
  );
}
