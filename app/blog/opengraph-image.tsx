import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'ConstructXR Blog — ideas for projects that sell';

export default function Image() {
  return ogImage({ eyebrow: 'ConstructXR Blog', title: 'Ideas for projects that sell.', img: 'studio-desk.jpg', pos: '50% 40%' });
}
