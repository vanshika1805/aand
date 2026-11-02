import { countries, getCountry, gapTo } from '@/content/locations';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network — software built in India for businesses abroad';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCountry(slug);
  return renderOg({
    eyebrow: c ? `Locations · ${c.name}` : 'Locations',
    title: c ? c.h1.replace(/\*/g, '') : 'Software built in India',
    footer: c ? `India is ${gapTo(c.zone.offset, c.zone.city)} · Calls in your hours` : undefined,
  });
}
