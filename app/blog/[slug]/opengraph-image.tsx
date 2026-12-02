import { postBySlug, sortedPosts } from '@/lib/blog';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ConstructXR blog article on real estate visualization and marketing';
export const generateStaticParams = () => sortedPosts().map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug[(await params).slug];
  return ogImage({ eyebrow: `Blog · ${p.category}`, title: p.title, img: p.img, pos: p.imgPos });
}
