import { getSolution, solutions } from '@/content/solutions';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network solution';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSolution(slug);
  return renderOg({
    eyebrow: `${s?.usable ? 'Free tool' : 'Live demo'} · ${s?.name ?? ''}`,
    title: s ? `“${s.pain}”` : 'Solution',
    footer: s ? `${s.kind} · built around your business` : undefined,
  });
}
