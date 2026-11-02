import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getCategory, getService, services } from '@/content/services';
import { reviews } from '@/content/reviews';
import { pageMetadata } from '@/lib/seo';
import { getChannels } from '@/lib/youtube';
import { postsForService } from '@/lib/blog';
import { CategoryView } from '@/components/pages/CategoryView';
import { ServiceView } from '@/components/pages/ServiceView';

/**
 * One template for all 4 categories and 17 services (D-006).
 * URLs are unchanged from the old site: /services/<slug>.
 */
export const dynamicParams = false;
export const revalidate = 86400;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [...categories.map((c) => ({ slug: c.slug })), ...services.map((s) => ({ slug: s.slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCategory(slug) ?? getService(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.seo.title,
    description: item.seo.description,
    keywords: item.seo.keywords,
    path: `/services/${slug}`,
  });
}

/** Video reviews that prove a given service. */
function reviewIdsFor(slug: string): string[] {
  const match = slug === 'organic-growth' ? 'social-media-marketing' : slug;
  return reviews.filter((r) => r.serviceSlug === match).map((r) => r.id);
}

export default async function ServiceOrCategoryPage({ params }: Props) {
  const { slug } = await params;

  const category = getCategory(slug);
  if (category) return <CategoryView category={category} />;

  const service = getService(slug);
  if (!service) notFound();

  const reviewIds = reviewIdsFor(service.slug);
  const handles = reviews.filter((r) => reviewIds.includes(r.id) && r.handle).map((r) => r.handle!);
  const channels = handles.length ? await getChannels(handles) : {};

  return <ServiceView service={service} channels={channels} reviewIds={reviewIds} posts={postsForService(service.slug)} />;
}
