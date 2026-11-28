import Link from 'next/link';
import { Loader } from '@/components/Client';
import Showcase from '@/components/Showcase';
import { Cards, Contact, Faq, Packages, SecHead } from '@/components/sections';
import { Arrow } from '@/components/ui';
import { homeFaqs, pad, services } from '@/lib/data';

const why = [
  ['Sell before you build', 'Launch with a complete, explorable version of the project — apartments, amenities, towers and surroundings — while the site is still a plot.'],
  ['Shorter conversations', 'When customers can walk a room in VR or tap through a tower on a touch display, the questions about size, view and layout answer themselves.'],
  ['Reach buyers anywhere', 'Web-based tours and sales kits travel on a single link, so the customer who can’t visit the site still gets the full experience.'],
  ['One studio, one look', 'Renders, film, VR, brochure and aerials produced together — consistent materials, lighting and story across every touchpoint.'],
];

const steps = [
  ['Drawings', 'We take the DWG file of the area you want visualised — or, for aerial work, understand your entire land parcel.'],
  ['Your taste', 'We sit with you and your architect to understand materials, mood and the story the project should tell.'],
  ['Modelling & production', 'We model the property according to your taste — interiors, amenities, exteriors and the important locations in the vicinity.'],
  ['Delivery', 'You receive the finished experience: a VR build on a headset, an interactive web link, an edited film or a printed brochure.'],
];

const facts = [
  ['06', 'Connected visualization services'],
  ['03', 'Bundled kits, from ₹4 Lakh'],
  ['04', 'Clear steps from drawings to delivery'],
  ['01', 'Link to share the whole project'],
];

const audiences = [
  ['Real estate developers', 'Launch, market and sell projects with a complete visual toolkit — from the brochure on the table to the headset in the experience centre.', 'See package deals', '/#packages'],
  ['Architects', 'Present design intent the way you see it. Walk clients through spaces, materials and variations before a single wall goes up.', 'VR Walkthroughs', '/services/vr-walkthroughs'],
  ['Property brands', 'Give channel partners and sales teams one link that carries the whole project — tours, films, plans and brochures.', 'Digital Sales Kit', '/services/digital-sales-kit'],
];

export default function Home() {
  return (
    <>
      <Loader />
      <Showcase />

      {/* About */}
      <section className="sec" id="about">
        <div className="wrap grid items-end gap-[clamp(28px,6vw,88px)] md:grid-cols-[1.15fr_1fr]">
          <div className="grid gap-7">
            <p className="label rv -mb-2">About ConstructXR</p>
            <h2 className="h1 rv">
              Transforming Spaces into <em>Immersive Digital Experiences.</em>
            </h2>
            <p className="lede rv">
              At ConstructXR, we transform spaces into immersive digital experiences. We help real estate developers, architects and businesses bring their projects to life through cutting-edge VR Walkthroughs, PropXR, Digital Sales Kits and Drone Cinematography.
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
        <div className="wrap rv mt-[clamp(48px,7vw,96px)] grid grid-cols-2 border-t border-line md:grid-cols-4">
          {facts.map(([n, text], i) => (
            <div key={n} className={`grid gap-1.5 pt-[22px] pr-5 ${i % 2 ? 'border-l border-line pl-5' : ''} ${i > 1 ? 'mt-[22px] border-t border-line md:mt-0 md:border-t-0' : ''} ${i === 2 ? 'md:border-l md:pl-5' : ''}`}>
              <strong className="font-serif text-[clamp(44px,5vw,68px)] leading-none font-normal text-forest">{n}</strong>
              <span className="max-w-[20ch] text-sm text-mute">{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services index */}
      <section className="sec bg-paper" id="services">
        <div className="wrap">
          <SecHead
            big
            label="The portfolio"
            title={
              <>
                Our <em>Services.</em>
              </>
            }
            lede="From the first render to the final sale — six connected visualization services for developers, architects and property brands."
          />
          <div className="border-t border-line">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rv grid grid-cols-[32px_1fr_24px] items-center gap-3 border-b border-line py-[22px] transition-[padding,color] duration-300 hover:pl-3.5 hover:text-forest md:grid-cols-[40px_1fr_auto_24px] md:gap-5 md:py-[26px] lg:grid-cols-[56px_1.25fr_1fr_auto_120px_24px]"
              >
                <span className="font-mono text-xs text-mute">{pad(i + 1)}</span>
                <span className="font-serif text-[clamp(30px,3.8vw,52px)] leading-none tracking-[-0.01em]">
                  {s.name}
                  {s.sub && <small className="mt-2 block font-mono text-[10.5px] tracking-[0.16em] text-mute uppercase">{s.sub}</small>}
                </span>
                <span className="hidden max-w-[30ch] text-[15px] text-mute lg:block">{s.short}</span>
                <span className="hidden text-right text-sm font-medium whitespace-nowrap md:block">
                  From {s.price}
                  <small className="mt-2 block font-mono text-[10.5px] font-normal tracking-[0.16em] text-mute uppercase">{s.unit}</small>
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

      {/* Why it works */}
      <section className="sec" id="why">
        <div className="wrap">
          <SecHead
            label="Why it works"
            title={
              <>
                Buyers commit to what they can <em>see.</em>
              </>
            }
            lede="A floor plan asks customers to imagine. We remove the imagining — so your sales team spends less time explaining and more time closing."
          />
          <Cards items={why} />
        </div>
      </section>

      <Packages />

      {/* Process */}
      <section className="sec bg-paper" id="process">
        <div className="wrap grid items-start gap-[clamp(28px,6vw,96px)] md:grid-cols-[1fr_1.15fr]">
          <div className="rv grid gap-[18px] md:sticky md:top-[calc(var(--hdr)+28px)]">
            <p className="label">How we work</p>
            <h2 className="h2">
              From Drawings to <em>Delivered.</em>
            </h2>
            <p className="lede">Every engagement follows the same four steps. You stay in control of the taste; we handle the build.</p>
            <img className="mt-3.5 aspect-[16/10] w-full rounded-[14px] object-cover" src="/img/studio-desk.jpg" alt="Architectural drawings on a studio workstation" loading="lazy" />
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

      {/* Who we work with */}
      <section className="sec" id="who">
        <div className="wrap">
          <SecHead
            label="Who we work with"
            title={
              <>
                Built for the people who <em>build.</em>
              </>
            }
          />
          <div className="grid border-t border-line md:grid-cols-3">
            {audiences.map(([title, text, cta, href], i) => (
              <article key={title} className={`rv grid content-start gap-3 py-6 md:pt-7 md:pr-7 md:pb-2 ${i ? 'border-t border-line md:border-t-0 md:border-l md:pl-7' : ''}`}>
                <h3 className="font-serif text-3xl leading-[1.1]">{title}</h3>
                <p className="text-[15px] text-mute">{text}</p>
                <Link className="lnk justify-self-start text-[14.5px] font-semibold" href={href}>
                  {cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq items={homeFaqs} />
      <Contact selected="Not sure yet" />
    </>
  );
}
