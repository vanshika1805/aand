import { getPlace, places } from '@/content/locations';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network — software for businesses in India';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = getPlace(slug);
  return renderOg({
    eyebrow: place ? `Locations · ${place.kind === 'state' ? 'India' : place.state}` : 'Locations · India',
    title: place ? place.h1.replace(/\*/g, '') : 'Software for businesses in India',
    footer: place ? place.clusters.map((c) => c.name).join(' · ') : undefined,
  });
}
