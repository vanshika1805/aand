import { caseStudies, getCaseStudy } from '@/content/work';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network case study';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return renderOg({
    eyebrow: `Case study · ${study?.client.split(',')[0] ?? ''}`,
    title: study?.title ?? 'Case study',
    footer: study?.stats.slice(0, 2).map((s) => `${s.value} ${s.label}`).join(' · '),
  });
}
