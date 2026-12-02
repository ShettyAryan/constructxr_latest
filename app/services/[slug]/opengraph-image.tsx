import { bySlug, pad, services } from '@/lib/data';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ConstructXR real estate visualization service';
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = bySlug[(await params).slug];
  const photo = s.hero?.img && !s.hero.device ? s.hero : { img: s.img, pos: s.imgPos };
  return ogImage({ eyebrow: `Service ${pad(services.indexOf(s) + 1)} · ${s.name}`, title: s.short, img: photo.img, pos: photo.pos });
}
