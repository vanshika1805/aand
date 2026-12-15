import { formatINR, PRICE_INR } from '@/content/store';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = `Viral Shorts & Reels for ${formatINR(PRICE_INR)} each`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({
    eyebrow: 'Video store',
    title: `Viral Shorts & Reels — ${formatINR(PRICE_INR)} each`,
    footer: 'Ready to upload · emailed within hours',
  });
}
