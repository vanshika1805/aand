import { categories, getCategory, getService, priceLabel, services } from '@/content/services';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Arcade Alliance Network service';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return [...categories.map((c) => ({ slug: c.slug })), ...services.map((s) => ({ slug: s.slug }))];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (category) return renderOg({ eyebrow: `Services · ${category.name}`, title: category.h1, footer: category.tagline });
  const service = getService(slug);
  const parent = service ? getCategory(service.category) : undefined;
  return renderOg({
    eyebrow: `${parent?.name ?? 'Services'} · ${service?.name ?? ''}`,
    title: service?.h1 ?? 'Services',
    footer: service ? [priceLabel(service), `Typical timeline ${service.timeline}`].filter(Boolean).join(' · ') : undefined,
  });
}
