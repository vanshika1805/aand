import { getIndustry, industries } from '@/content/industries';
import { entriesFor } from '@/content/solutions';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network industry solutions';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  return renderOg({
    eyebrow: `Industries · ${ind?.name ?? ''}`,
    title: ind ? ind.h1.replace(/\*/g, '') : 'Industry software',
    footer: ind ? `${entriesFor(ind.slug).length} solutions, built around you` : undefined,
  });
}
