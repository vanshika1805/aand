import { places, states } from '@/content/locations';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network — software for businesses across India';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({
    eyebrow: 'Locations · India',
    title: 'Software, apps and AI for businesses across India',
    footer: `${states.length} states and union territories · ${places.length} local guides`,
  });
}
