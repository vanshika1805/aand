import type { MetadataRoute } from 'next';
import { categories, services } from '@/content/services';
import { caseStudies } from '@/content/work';
import { solutions } from '@/content/solutions';
import { industries } from '@/content/industries';
import { countries, countryHref, placeHref, places } from '@/content/locations';
import { toolGroups, tools } from '@/content/tools';
import { SAC_SUB, chapterSub, hsnSubHref, liveChapters } from '@/content/tools/hsn';
import { getAllPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/utils';

/** Generated from content, so new services/posts/case studies are listed automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = '2026-10-13';
  const page = (path: string, lastModified: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page('/', site, 1, 'weekly'),
    page('/services', site, 0.9),
    ...categories.map((c) => page(`/services/${c.slug}`, c.updated, 0.9)),
    ...services.map((s) => page(`/services/${s.slug}`, s.updated, 0.8)),
    page('/portfolio', site, 0.8, 'weekly'),
    ...caseStudies.map((c) => page(`/portfolio/${c.slug}`, c.updated, 0.7)),
    // Solutions (D-051): live pages only — on-request entries live on the hub, not as pages
    page('/solutions', '2026-10-29', 0.9, 'weekly'),
    ...solutions.map((s) => page(`/solutions/${s.slug}`, s.updated, 0.8)),
    // Free tools (D-081): the hub, five group hubs and every live tool
    page('/tools', '2026-11-19', 0.9, 'weekly'),
    ...toolGroups.map((g) => page(`/tools/${g.slug}`, '2026-11-19', 0.8)),
    ...tools.map((t) => page(`/tools/${t.slug}`, t.updated, 0.8)),
    // Video store (D-089): one hub page; products are in-page anchors, not separate URLs
    page('/store', '2026-12-06', 0.8, 'weekly'),
    // HSN chapter pages and the SAC list (D-084)
    ...liveChapters().map((c) => page(hsnSubHref(chapterSub(c.code)), '2026-11-18', 0.5)),
    page(hsnSubHref(SAC_SUB), '2026-11-18', 0.6),
    page('/industries', '2026-10-29', 0.7),
    ...industries.map((i) => page(`/industries/${i.slug}`, i.updated, 0.7)),
    // Locations (D-059): India by state, local guides and country pages
    page('/locations', '2026-10-31', 0.7),
    page('/locations/india', '2026-10-31', 0.7),
    ...places.map((p) => page(placeHref(p), p.updated, 0.6)),
    ...countries.map((c) => page(countryHref(c), c.updated, 0.6)),
    page('/creators', site, 0.7, 'weekly'),
    page('/about', site, 0.6),
    page('/blog', site, 0.7, 'weekly'),
    ...getAllPosts().map((p) => page(`/blog/${p.slug}`, p.updated, 0.6)),
    page('/faq', site, 0.5),
    page('/contact', site, 0.7),
    page('/order-service', site, 0.7),
    page('/join-creator', site, 0.5),
    page('/apply-freelancer', site, 0.4),
    page('/privacy', site, 0.2, 'yearly'),
    page('/terms', site, 0.2, 'yearly'),
  ];
}
