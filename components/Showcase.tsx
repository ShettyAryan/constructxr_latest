'use client';

/* Home showcase.
   Hero: six devices orbit the headline. Scrolling enlarges the ring until the
   viewer sits at its lowest point, where each service arrives as a large image
   with its details underneath. Further scrolling turns the ring: the current
   image rotates out of frame and the next one swings down into place.        */

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { services, pad } from '@/lib/data';
import { Arrow, Head } from './ui';

const N = services.length;
const STEP = 360 / N;
const DWELL = 0.45; // share of each scroll step spent resting on a service
const TAIL = 0.6; // extra rest on the last service (matches the 6.6 in globals.css)

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t: number) => t * t * (3 - 2 * t);
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

/* The six orbiting devices, in catalog order. */
const devices = [
  // 01 VR headset
  <svg key="vr" viewBox="0 0 200 160">
    <path d="M30 78C30 18 170 18 170 78" fill="none" stroke="#d9c9a8" strokeWidth="9" strokeLinecap="round" />
    <path d="M100 30v30" stroke="#d9c9a8" strokeWidth="9" strokeLinecap="round" />
    <rect x="14" y="58" width="172" height="78" rx="36" fill="#f6f2ea" />
    <path d="M84 136q16-16 32 0Z" fill="#24332c" />
    <rect x="26" y="70" width="148" height="50" rx="25" fill="#e6dfd0" />
    <rect x="40" y="80" width="34" height="30" rx="15" fill="#1a2620" />
    <rect x="126" y="80" width="34" height="30" rx="15" fill="#1a2620" />
    <circle cx="51" cy="95" r="4" fill="#4a82f7" />
    <circle cx="64" cy="95" r="4" fill="#52605a" />
    <circle cx="137" cy="95" r="4" fill="#52605a" />
    <circle cx="150" cy="95" r="4" fill="#4a82f7" />
    <circle cx="100" cy="95" r="5" fill="#1a2620" />
  </svg>,
  // 02 tablet — PropXR archviz
  <div key="tablet" className="dv dv-tablet">
    <div className="dv__scr">
      <img src="/img/building.jpg" alt="" />
      <span className="dv__pin" />
      <span className="dv__ui">
        <i />
        <i />
        <i />
      </span>
    </div>
  </div>,
  // 03 laptop — digital tour
  <div key="laptop" className="dv dv-laptop">
    <div className="dv__scr">
      <img src="/img/dsk-desktop.jpg" alt="" />
      <span className="dv__360">360°</span>
    </div>
    <div className="dv__base" />
  </div>,
  // 04 drone
  <svg key="drone" viewBox="0 0 220 160">
    <path d="M110 78 44 50M110 78 176 50M110 82 62 104M110 82 158 104" stroke="#d9c9a8" strokeWidth="7" strokeLinecap="round" />
    <path d="M88 96v26M132 96v26M78 124h22M120 124h22" stroke="#d9c9a8" strokeWidth="5" strokeLinecap="round" />
    <rect x="80" y="62" width="60" height="36" rx="16" fill="#f6f2ea" />
    <rect x="94" y="92" width="32" height="22" rx="8" fill="#1a2620" />
    <circle cx="110" cy="103" r="6" fill="#4a82f7" />
    <g fill="#f6f2ea">
      <rect x="38" y="40" width="12" height="14" rx="4" />
      <rect x="170" y="40" width="12" height="14" rx="4" />
      <rect x="56" y="96" width="12" height="12" rx="4" />
      <rect x="152" y="96" width="12" height="12" rx="4" />
    </g>
    <g fill="#f6f2ea" opacity=".55">
      <ellipse className="rotor" cx="44" cy="38" rx="34" ry="5" />
      <ellipse className="rotor" cx="176" cy="38" rx="34" ry="5" />
      <ellipse className="rotor" cx="62" cy="94" rx="30" ry="4.5" />
      <ellipse className="rotor" cx="158" cy="94" rx="30" ry="4.5" />
    </g>
  </svg>,
  // 05 screen — video walkthrough
  <div key="screen" className="dv dv-screen">
    <div className="dv__scr">
      <img src="/img/video-main.jpg" alt="" />
      <span className="dv__play" />
      <span className="dv__tc">00:01:24</span>
    </div>
    <div className="dv__neck" />
    <div className="dv__foot" />
  </div>,
  // 06 brochure
  <div key="book" className="dv dv-book">
    <div className="dv__pg" />
    <div className="dv__cover">
      <span className="dv__ttl">Residences</span>
      <img src="/img/building.jpg" alt="" />
      <span className="dv__ln" />
      <span className="dv__ln dv__ln--s" />
    </div>
  </div>,
];

export default function Showcase() {
  const rootRef = useRef<HTMLElement>(null);
  const goRef = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const root = rootRef.current!;
    const sticky = root.querySelector<HTMLElement>('.sc__sticky')!;
    const ring = root.querySelector<HTMLElement>('.sc__ring')!;
    const devs = [...root.querySelectorAll<HTMLElement>('.sc__dev')];
    const photos = [...root.querySelectorAll<HTMLElement>('.sc__photo')];
    const infos = [...root.querySelectorAll<HTMLElement>('.sc__panel')];
    const pager = [...root.querySelectorAll<HTMLElement>('.sc__pager button')];
    const wa = document.querySelector<HTMLElement>('[data-wa]');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let L = { vw: 0, vh: 0, dev: 0, pw: 0, ph: 0, rx: 0, ry: 0, hx: 0, hy: 0, R: 0, sy: 0 };
    let unit = 1; // px of scroll per step
    let target = 0; // scroll position, in steps
    let cur: number | null = null; // smoothed position
    let auto = 0; // idle orbit angle (deg)
    let last = performance.now();
    let active = -1;
    let visible = true;
    let raf = 0;

    const read = () => {
      target = clamp((scrollY - root.offsetTop) / unit, 0, N + TAIL);
    };

    const measure = () => {
      const vw = sticky.clientWidth;
      const vh = sticky.clientHeight;
      const mobile = vw <= 760;
      const hdr = mobile ? 62 : 72;
      const dev = mobile ? clamp(vw * 0.21, 72, 92) : clamp(vh * 0.18, 116, 170);
      const gut = mobile ? 16 : 48;
      const pw = Math.min(vw - gut * 2, 1200);
      const ph = mobile ? Math.round(vh * 0.36) : Math.round(Math.min(vh * 0.52, pw * 0.5));
      const top = hdr + (mobile ? 10 : 14);
      L = {
        vw, vh, dev, pw, ph,
        rx: mobile ? vw * 0.32 : Math.min(vw * 0.37, 580),
        ry: mobile ? Math.min(vh * 0.33, 290) : Math.min(vh * 0.33, 320),
        hx: vw / 2,
        hy: vh / 2 + (mobile ? 6 : 8),
        R: mobile ? vw * 1.6 : Math.max(vw, vh * 1.2) * 1.15,
        sy: top + ph / 2,
      };
      root.style.setProperty('--dev', dev + 'px');
      root.style.setProperty('--pw', pw + 'px');
      root.style.setProperty('--ph', ph + 'px');
      root.style.setProperty('--info-top', top + ph + (mobile ? 18 : 28) + 'px');
      unit = (root.offsetHeight - vh) / (N + TAIL);
      read();
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      cur = cur === null || Math.abs(target - cur) < 0.0004 ? target : lerp(cur, target, 1 - Math.pow(0.0015, dt));

      const tRaw = clamp(cur);
      const t = ease(tRaw);
      const raw = clamp(cur - 1, 0, N - 1 + TAIL);
      const k = Math.floor(raw);
      const p = Math.min(N - 1, k + smooth(clamp((raw - k - DWELL) / (1 - DWELL))));

      if (tRaw < 0.002 && !reduce) auto += dt * 7;
      const phi = wrap(auto) * (1 - t) - p * STEP;

      // ring geometry: small ellipse around the headline → huge circle whose lowest point is the stage
      const cx = L.hx;
      const cy = lerp(L.hy, L.sy - L.R, t);
      const rx = lerp(L.rx, L.R, t);
      const ry = lerp(L.ry, L.R, t);

      root.style.setProperty('--t', tRaw.toFixed(4));
      root.classList.toggle('is-stage', tRaw > 0.55);
      if (wa) wa.style.opacity = tRaw > 0.5 && cur < N + TAIL - 0.05 ? '0' : '';
      ring.style.width = rx * 2 + 'px';
      ring.style.height = ry * 2 + 'px';
      ring.style.transform = `translate3d(${cx - rx}px,${cy - ry}px,0)`;

      const devO = clamp(1 - tRaw * 2.4);
      const phO = clamp((tRaw - 0.22) / 0.4);
      for (let i = 0; i < N; i++) {
        const deg = phi + i * STEP;
        const a = (deg * Math.PI) / 180;
        const x = cx + rx * Math.sin(a);
        const y = cy + ry * Math.cos(a);
        const tilt = -wrap(deg) * t;
        const depth = lerp(0.84 + 0.24 * (Math.cos(a) * 0.5 + 0.5), 1, t);

        const d = devs[i];
        if (devO <= 0) d.style.visibility = 'hidden';
        else {
          d.style.visibility = 'visible';
          d.style.opacity = String(devO);
          d.style.zIndex = String(5 + Math.round(Math.cos(a) * 3));
          d.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg) scale(${depth * (1 + t * 1.6)})`;
        }

        const ph = photos[i];
        if (phO <= 0 || Math.abs(wrap(deg)) > STEP * 1.05) ph.style.visibility = 'hidden';
        else {
          ph.style.visibility = 'visible';
          ph.style.opacity = String(phO);
          ph.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg) scale(${lerp((L.dev / L.pw) * 1.1, 1, t)})`;
        }

        const dist = Math.abs(i - p);
        const inf = infos[i];
        inf.classList.toggle('is-on', dist < 0.6);
        inf.style.opacity = String(clamp(1 - dist * 2.6));
        inf.style.transform = `translate3d(0,${(i - p) * 46}px,0)`;
        inf.style.pointerEvents = dist < 0.5 ? 'auto' : 'none';
      }

      const idx = Math.round(p);
      if (idx !== active) {
        active = idx;
        pager.forEach((b, i) => b.classList.toggle('is-on', i === idx));
      }
    };

    const top = (i: number) => root.offsetTop + unit * (1 + i + 0.12);
    goRef.current = (i) => scrollTo({ top: top(i), behavior: reduce ? 'auto' : 'smooth' });

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(root);
    addEventListener('scroll', read, { passive: true });
    addEventListener('resize', measure);
    measure();

    // deep link: /#s3 opens on the third service
    const m = /^#s(\d(?:\.\d+)?)$/.exec(location.hash);
    if (m) {
      const html = document.documentElement;
      html.style.scrollBehavior = 'auto';
      scrollTo(0, top(clamp(parseFloat(m[1]) - 1, 0, N - 1)));
      html.style.scrollBehavior = '';
      read();
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('scroll', read);
      removeEventListener('resize', measure);
      if (wa) wa.style.opacity = '';
    };
  }, []);

  const go = (i: number) => () => goRef.current(i);

  return (
    <section className="sc" ref={rootRef} data-dark aria-label="Our services">
      <div className="sc__sticky">
        <div className="sc__ring" />

        <div className="sc__hero">
          <p className="label">Proptech &amp; Visualization Studio</p>
          <h1>
            Experience it <em>before it’s built.</em>
          </h1>
          <p className="sc__sub">
            VR walkthroughs, interactive archviz, digital sales kits, drone films and brochures — six connected services that help developers sell spaces that don’t exist yet.
          </p>
          <div className="sc__cta">
            <a className="btn btn-sand" href="#contact">
              Get a quote <Arrow />
            </a>
            <button className="btn btn-ghost" type="button" onClick={go(0)}>
              Explore services
            </button>
          </div>
        </div>

        {services.map((s, i) => (
          <button key={s.slug} className="sc__dev" type="button" onClick={go(i)} aria-label={s.name}>
            <span className="sc__art">{devices[i]}</span>
            <span className="sc__lab">
              <i>{pad(i + 1)}</i>
              {s.name}
            </span>
          </button>
        ))}

        {services.map((s, i) => (
          <figure key={s.slug} className={`sc__photo sc__photo--${s.fit}`}>
            <img className="sc__bg" src={`/img/${s.img}`} alt="" aria-hidden="true" />
            <img className="sc__fg" src={`/img/${s.img}`} alt={s.name} style={{ objectPosition: s.imgPos }} />
            <figcaption>
              <span className="tag">
                Service {pad(i + 1)} / {pad(N)}
              </span>
              <span className="sc__capt">
                <Head parts={s.headline} />
              </span>
            </figcaption>
          </figure>
        ))}

        <div className="sc__info">
          {services.map((s, i) => (
            <article key={s.slug} className="sc__panel">
              <div className="sc__ttl">
                <span className="sc__num">{pad(i + 1)}</span>
                <h2>{s.name}</h2>
                <p>{s.short}</p>
              </div>
              <p className="sc__desc">{s.intro}</p>
              <div className="sc__buy">
                <span className="label">Starting from</span>
                <strong>{s.price}</strong>
                <span className="label">{s.unit}</span>
                <Link className="btn btn-sand btn-sm" href={`/services/${s.slug}`}>
                  Explore service <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="sc__pager">
          {services.map((s, i) => (
            <button key={s.slug} type="button" onClick={go(i)} aria-label={`Go to ${s.name}`}>
              <i>{pad(i + 1)}</i>
              <span>{s.name}</span>
            </button>
          ))}
        </div>

        <div className="sc__cue">
          <span />
          Scroll to explore
        </div>
      </div>
    </section>
  );
}
