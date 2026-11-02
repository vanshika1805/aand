/**
 * Solutions catalogue (D-051 … D-054): every product sample we show, live or on request.
 * One source for /solutions, /solutions/[slug], /industries, the Problem desk, service pages,
 * the mega-menu, sitemap, llms.txt and JSON-LD. See docs/05-CONTENT-GUIDE.md → "Add a solution".
 */
import { web } from './web';
import { apps } from './apps';
import { software } from './software';
import { ai } from './ai';
import { toneColors } from './palette';
import type { CatalogueEntry, IndustrySlug, Solution, SolutionCategory, SolutionResult } from './types';

export type * from './types';
export { toneColors } from './palette';

export interface CategoryInfo {
  slug: SolutionCategory;
  /** Tab and heading name */
  name: string;
  /** What we call the service ("Web development") */
  label: string;
  /** The service page behind this category */
  service: string;
  intro: string;
  groups: string[];
}

export const solutionCategories: CategoryInfo[] = [
  {
    slug: 'software',
    name: 'Business software',
    label: 'Software development',
    service: 'software-solutions',
    intro: 'Billing, inventory, ERP, CRM, HR and industry software — built around how your business already works.',
    groups: ['Billing & accounting', 'Inventory & supply chain', 'ERP', 'CRM & sales', 'HR & operations', 'Facility management', 'Industry software', 'SaaS & dashboards'],
  },
  {
    slug: 'ai',
    name: 'AI & automation',
    label: 'AI development',
    service: 'ai-solutions',
    intro: 'Chatbots, voice agents, document AI, forecasting and AI apps — grounded in your own data, with a person in the loop.',
    groups: ['AI agents & chatbots', 'AI automation', 'Custom AI & ML', 'AI-powered apps'],
  },
  {
    slug: 'app',
    name: 'Mobile apps',
    label: 'App development',
    service: 'app-development',
    intro: 'Android and iPhone apps for shopping, delivery, bookings, health, education and field teams.',
    groups: ['Shopping & delivery', 'Bookings & mobility', 'Health & fitness', 'Education', 'Business & community'],
  },
  {
    slug: 'web',
    name: 'Websites',
    label: 'Web development',
    service: 'web-development',
    intro: 'Company sites, online stores, industry websites and portals — fast, findable and easy to update.',
    groups: ['Business websites', 'E-commerce', 'Industry websites', 'Portals & platforms'],
  },
];

const categoryIndex = new Map(solutionCategories.map((c, i) => [c.slug, i]));
const groupIndex = (entry: CatalogueEntry) => solutionCategories[categoryIndex.get(entry.category)!]!.groups.indexOf(entry.group);

/** Every entry, ordered by category, then group, then file order (live entries first within a group). */
export const catalogue: CatalogueEntry[] = [...software, ...ai, ...apps, ...web].sort(
  (a, b) => categoryIndex.get(a.category)! - categoryIndex.get(b.category)! || groupIndex(a) - groupIndex(b),
);

export const isLive = (entry: CatalogueEntry): entry is Solution => entry.status === 'live';

/** Entries with a full page and a live demo. */
export const solutions: Solution[] = catalogue.filter(isLive);

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

export function getEntry(slug: string): CatalogueEntry | undefined {
  return catalogue.find((e) => e.slug === slug);
}

export function getCategoryInfo(slug: SolutionCategory): CategoryInfo {
  return solutionCategories[categoryIndex.get(slug)!]!;
}

export function entriesIn(category: SolutionCategory): CatalogueEntry[] {
  return catalogue.filter((e) => e.category === category);
}

export function entriesFor(industry: IndustrySlug): CatalogueEntry[] {
  return catalogue.filter((e) => e.industries.includes(industry));
}

/** Service page → the part of the catalogue it delivers (the "Solutions we build" row). */
const serviceScope: Record<string, { category: SolutionCategory; group?: string }> = {
  'web-development': { category: 'web' },
  'app-development': { category: 'app' },
  'software-solutions': { category: 'software' },
  'ai-agents': { category: 'ai', group: 'AI agents & chatbots' },
  'ai-automation': { category: 'ai', group: 'AI automation' },
  'custom-ai': { category: 'ai', group: 'Custom AI & ML' },
  'ai-apps': { category: 'ai', group: 'AI-powered apps' },
  development: { category: 'software' },
  'ai-solutions': { category: 'ai' },
};

export function entriesForService(serviceSlug: string): CatalogueEntry[] {
  const scope = serviceScope[serviceSlug];
  const scoped = scope ? catalogue.filter((e) => e.category === scope.category && (!scope.group || e.group === scope.group)) : [];
  const linked = solutions.filter((s) => s.services.includes(serviceSlug) && !scoped.includes(s));
  // Live demos first: they are the proof.
  return [...scoped, ...linked].sort((a, b) => Number(isLive(b)) - Number(isLive(a)));
}

/** Related entries for a solution page: same group first, then shared industries. */
export function relatedTo(solution: Solution, limit = 6): CatalogueEntry[] {
  const others = catalogue.filter((e) => e.slug !== solution.slug);
  const sameGroup = others.filter((e) => e.group === solution.group);
  const shared = others.filter((e) => !sameGroup.includes(e) && e.industries.some((i) => solution.industries.includes(i)));
  return [...sameGroup, ...shared].sort((a, b) => Number(isLive(b)) - Number(isLive(a))).slice(0, limit);
}

/** Where a headline result comes from (shown as "How we measured", D-052). */
export const BASIS_LABEL: Record<SolutionResult['basis'], string> = {
  timed: 'In-house benchmark',
  steps: 'Counted on the demo',
  fact: 'How the system works',
};

/** The question the answer box answers (AEO). */
export function questionFor(s: Solution): string {
  return s.question ?? `What is ${s.keyword}?`;
}

export function entryColors(entry: CatalogueEntry) {
  return toneColors(entry.tone);
}

export function entryHref(entry: CatalogueEntry): string | null {
  return isLive(entry) ? `/solutions/${entry.slug}` : null;
}

const aiGroupService: Record<string, string> = {
  'AI agents & chatbots': 'ai-agents',
  'AI automation': 'ai-automation',
  'Custom AI & ML': 'custom-ai',
  'AI-powered apps': 'ai-apps',
};

/** The service the "Start a project" form preselects for an entry. */
export function serviceFor(entry: CatalogueEntry): string {
  if (isLive(entry) && entry.services[0]) return entry.services[0];
  if (entry.category === 'ai') return aiGroupService[entry.group] ?? 'ai-agents';
  return getCategoryInfo(entry.category).service;
}

/** "Start a project" link that carries the solution (and an optional brief) into the form. */
export function orderHref(entry: CatalogueEntry, brief?: string): string {
  const params = new URLSearchParams({ service: serviceFor(entry), solution: entry.slug });
  if (brief) params.set('brief', brief);
  return `/order-service?${params.toString()}`;
}

// ─── Content checks (fail the build instead of shipping a broken page) ───
{
  const seen = new Set<string>();
  for (const e of catalogue) {
    if (seen.has(e.slug)) throw new Error(`solutions: duplicate slug "${e.slug}"`);
    seen.add(e.slug);
    if (groupIndex(e) < 0) throw new Error(`solutions: "${e.slug}" has unknown group "${e.group}" for category "${e.category}"`);
    if (isLive(e) && e.seoTitle.length > 60) throw new Error(`solutions: seoTitle of "${e.slug}" is over 60 characters`);
  }
}
