import { toolGroups } from './groups';
import { taxTools } from './list-tax';
import { documentTools } from './list-documents';
import { businessTools } from './list-business';
import { webTools } from './list-web';
import { creatorTools } from './list-creators';
import { docHrTools } from './list-docs-hr';
import { taxTools2 } from './list-tax-2';
import { apiTools } from './list-api';
import { miscTools } from './list-misc';
import { businessTools2 } from './list-business-2';
import { webTools2 } from './list-web-2';
import { creatorTools2 } from './list-creators-2';
import { intlTools } from './list-intl';
import type { Tool, ToolGroup, ToolGroupSlug } from './types';

export type { Tool, ToolGroup, ToolGroupSlug, ToolComponentKey, ToolCta, ToolMarket } from './types';
export { toolGroups };

/** Every live tool, in group order. Only built tools are listed — no "coming soon" pages (roadmap, part E). */
export const tools: Tool[] = [
  ...taxTools2.slice(0, 3),
  ...taxTools,
  ...taxTools2.slice(3),
  ...intlTools.slice(0, 6),
  ...documentTools,
  ...intlTools.slice(6),
  ...docHrTools,
  ...businessTools,
  ...businessTools2,
  ...webTools,
  ...webTools2,
  ...apiTools.slice(3),
  ...creatorTools2.slice(0, 1),
  ...creatorTools,
  ...creatorTools2.slice(1),
  ...apiTools.slice(0, 3),
  ...miscTools,
];

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolGroup(slug: string): ToolGroup | undefined {
  return toolGroups.find((g) => g.slug === slug);
}

export function toolsIn(group: ToolGroupSlug): Tool[] {
  return tools.filter((t) => t.group === group);
}

export function relatedTools(tool: Tool): Tool[] {
  return tool.related.map(getTool).filter((t): t is Tool => Boolean(t));
}

export const toolHref = (slug: string) => `/tools/${slug}`;

/** Market label shown on cards and in the hero. */
export const marketLabel: Record<Tool['market'], string> = {
  IN: 'India',
  US: 'United States',
  UK: 'United Kingdom',
  CA: 'Canada',
  AE: 'UAE',
  AU: 'Australia',
  Global: 'Worldwide',
};

/**
 * Countries shown in the hub's "Tools by country" section, in order (D-087). `short` reads after "for" ("for the UK"),
 * `also` adds worldwide tools that suit the country and `location` is that country's services page.
 */
export const toolCountries: { market: Tool['market']; name: string; short: string; also?: string[]; location: string }[] = [
  { market: 'US', name: 'United States', short: 'the US', also: ['invoice-generator', 'estimate-generator', 'receipt-maker', 'hourly-to-salary-calculator'], location: '/locations/usa' },
  { market: 'UK', name: 'United Kingdom', short: 'the UK', location: '/locations/uk' },
  { market: 'CA', name: 'Canada', short: 'Canada', location: '/locations/canada' },
  { market: 'AE', name: 'UAE & Dubai', short: 'the UAE', location: '/locations/uae' },
  { market: 'AU', name: 'Australia', short: 'Australia', location: '/locations/australia' },
  { market: 'IN', name: 'India', short: 'India', location: '/locations/india' },
];

export function toolsFor(market: Tool['market']): Tool[] {
  return tools.filter((t) => t.market === market);
}

/** A country's own tools first, then the worldwide tools that suit it. */
export function countryTools(c: (typeof toolCountries)[number]): Tool[] {
  const extra = (c.also ?? []).map(getTool).filter((t): t is Tool => Boolean(t));
  return [...toolsFor(c.market), ...extra];
}

/** Free tools to show on a country services page (/locations/…); countries without their own tools get the worldwide ones. */
export function toolsForLocation(path: string): Tool[] {
  const c = toolCountries.find((x) => x.location === path);
  if (c) return countryTools(c);
  return ['vat-calculator', 'invoice-generator', 'estimate-generator', 'profit-margin-calculator'].map(getTool).filter((t): t is Tool => Boolean(t));
}

// ─── Build-time checks (same rules as the solutions catalogue, docs/04-SEO.md §3) ───────────────────────────
{
  const slugs = new Set<string>();
  for (const g of toolGroups) slugs.add(g.slug);
  for (const t of tools) {
    if (slugs.has(t.slug)) throw new Error(`Duplicate tool or group slug: ${t.slug}`);
    slugs.add(t.slug);
    if (t.seoTitle.length > 60) throw new Error(`Tool "${t.slug}": seoTitle is ${t.seoTitle.length} characters (max 60)`);
    if (t.description.length > 160) throw new Error(`Tool "${t.slug}": description is ${t.description.length} characters (max 160)`);
    for (const r of t.related) if (!tools.some((x) => x.slug === r)) throw new Error(`Tool "${t.slug}": related tool "${r}" does not exist`);
  }
  for (const g of toolGroups) {
    if (g.seoTitle.length > 60) throw new Error(`Tool group "${g.slug}": seoTitle too long`);
    if (g.description.length > 160) throw new Error(`Tool group "${g.slug}": description is ${g.description.length} characters (max 160)`);
  }
}
