import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ConstructXR — Experience it before it’s built. VR walkthroughs and real estate visualization.';

export default function Image() {
  return ogImage({ eyebrow: 'Real estate visualization studio', title: 'Experience it before it’s built.', img: 'vr-headset.jpg', pos: '50% 30%' });
}
