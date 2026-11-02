import { catalogue, solutions } from '@/content/solutions';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network solutions';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({
    eyebrow: 'Solutions',
    title: 'Software, apps & AI — built around you.',
    footer: `${catalogue.length} solutions · ${solutions.length} live demos`,
  });
}
