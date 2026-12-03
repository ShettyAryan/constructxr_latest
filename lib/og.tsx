// The link-preview image (1200×630) shown when any page is shared on WhatsApp, LinkedIn,
// X, Facebook etc.: the ConstructXR logo on the brand green. Generated at build time.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { MARK_PATHS } from '@/components/ui';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';
export const ogAlt = 'ConstructXR logo';

export async function logoImage() {
  const poppins = await readFile(join(/* turbopackIgnore: true */ process.cwd(), 'assets/fonts/Poppins-Bold.ttf'));
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', gap: 40, background: '#24332c', color: '#f6f2ea' }}>
        <svg width="156" height="177" viewBox="0 0 574 652" fill="#f6f2ea">
          <path d={MARK_PATHS.outer} />
          {MARK_PATHS.inner.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <span style={{ fontFamily: 'Poppins', fontSize: 112, letterSpacing: -1.5 }}>ConstructXR</span>
      </div>
    ),
    { ...ogSize, fonts: [{ name: 'Poppins', data: poppins, style: 'normal', weight: 700 }] }
  );
}
