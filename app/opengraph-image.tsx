// Shared-link preview for every page (pages without their own image inherit this one).
import { logoImage, ogAlt, ogContentType, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = ogAlt;

export default function Image() {
  return logoImage();
}
