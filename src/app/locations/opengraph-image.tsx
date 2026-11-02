import { countries } from '@/content/locations';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network locations';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({
    eyebrow: 'Locations',
    title: 'From Lucknow to the world',
    footer: ['India', ...countries.map((c) => c.name)].join(' · '),
  });
}
