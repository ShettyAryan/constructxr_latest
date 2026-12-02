// Branded link-preview images (1200×630) for WhatsApp, LinkedIn, X, Facebook and Google.
// Generated once at build time for every page.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { MARK_PATHS } from '@/components/ui';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const C = { forest: '#24332c', forestD: '#1a2620', cream: '#f6f2ea', sand: '#d9c9a8' };
// Images are rendered at build time, so the server bundle doesn't need to trace these files.
const asset = (...p: string[]) => readFile(join(/* turbopackIgnore: true */ process.cwd(), ...p));

export async function ogImage({ eyebrow, title, img, pos = '50% 50%' }: { eyebrow: string; title: string; img: string; pos?: string }) {
  const [serif, brand, mono, photo] = await Promise.all([
    asset('assets/fonts/InstrumentSerif-Regular.ttf'),
    asset('assets/fonts/Poppins-Bold.ttf'),
    asset('assets/fonts/DMMono-Regular.ttf'),
    asset('public/img', img),
  ]);
  const src = `data:image/jpeg;base64,${photo.toString('base64')}`;
  const size = title.length > 70 ? 54 : title.length > 44 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: C.forest, color: C.cream }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 690, padding: '56px 56px 52px 64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width="34" height="39" viewBox="0 0 574 652" fill={C.cream}>
              <path d={MARK_PATHS.outer} />
              {MARK_PATHS.inner.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
            <span style={{ fontFamily: 'Poppins', fontSize: 30, letterSpacing: -0.3 }}>ConstructXR</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span style={{ fontFamily: 'DM Mono', fontSize: 19, letterSpacing: 3.5, textTransform: 'uppercase', color: C.sand }}>{eyebrow}</span>
            <span style={{ fontFamily: 'Instrument Serif', fontSize: size, lineHeight: 1.04, letterSpacing: -0.5 }}>{title}</span>
          </div>
          <span style={{ fontFamily: 'DM Mono', fontSize: 17, letterSpacing: 2.5, color: 'rgba(246,242,234,0.6)' }}>WWW.CONSTRUCTXR.IN</span>
        </div>
        <div style={{ display: 'flex', flex: 1, padding: '28px 28px 28px 0' }}>
          <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, borderRadius: 22 }} />
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Instrument Serif', data: serif, style: 'normal', weight: 400 },
        { name: 'Poppins', data: brand, style: 'normal', weight: 700 },
        { name: 'DM Mono', data: mono, style: 'normal', weight: 400 },
      ],
    }
  );
}
