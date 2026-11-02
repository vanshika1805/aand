import 'server-only';
import files from '@/content/generated/portfolio-files.json';
import { caseStudies } from '@/content/work';
import { portfolioItems, portfolioKinds, type PortfolioItem, type PortfolioKindInfo } from '@/content/portfolio';
import { reviews } from '@/content/reviews';
import { youtubeId } from '@/lib/utils';

/** Files found in public/portfolio at build time (scripts/portfolio-manifest.mjs). */
const manifest = files as Record<string, string[]>;
const youtubeCovers = new Set(manifest.youtube ?? []);
const IMAGE = /\.(avif|webp|png|jpe?g|gif)$/i;

/** Self-hosted YouTube thumbnail (if `pnpm thumbs` downloaded it). */
export function youtubeCover(id: string | null | undefined): string | undefined {
  return id && youtubeCovers.has(id) ? `/portfolio/youtube/${id}.webp` : undefined;
}

/** "01-acme-store_home.webp" → "Acme Store Home" */
function titleFromFile(file: string): string {
  return file
    .replace(IMAGE, '')
    .replace(/^\d+[-_ .]*/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** One playable/linkable video tile. */
export interface VideoTile {
  key: string;
  title: string;
  creator: string;
  platform: 'YouTube' | 'Instagram';
  format: string;
  date: string;
  vertical: boolean;
  url: string;
  youtubeId?: string;
  cover?: string;
}

export interface SponsoredGroup {
  client: string;
  caseSlug: string;
  accent: string;
  years: string;
  creators: string[];
  videos: VideoTile[];
}

/** Sponsored campaign videos, grouped by brand (from the case studies). */
export function sponsoredGroups(): SponsoredGroup[] {
  return caseStudies
    .filter((c) => c.deliverables.length > 0)
    .map((c) => ({
      client: c.client,
      caseSlug: c.slug,
      accent: c.accent,
      years: c.years,
      creators: Array.from(new Set(c.deliverables.map((d) => d.creator))),
      videos: c.deliverables.map((d) => {
        const id = d.platform === 'YouTube' ? youtubeId(d.url) : null;
        return {
          key: d.url,
          title: d.title,
          creator: d.creator,
          platform: d.platform,
          format: d.format,
          date: d.date,
          vertical: d.format !== 'Video',
          url: d.url,
          youtubeId: id ?? undefined,
          cover: youtubeCover(id),
        };
      }),
    }));
}

/** Image kinds: entries from portfolio.ts plus any image dropped into the kind's folder. */
export function portfolioImages(info: PortfolioKindInfo): PortfolioItem[] {
  if (!info.folder) return [];
  const folder = info.folder;
  const onDisk = new Set((manifest[folder] ?? []).map((f) => `/portfolio/${folder}/${f}`));
  const explicit = portfolioItems.filter((i) => i.kind === info.kind && (!i.image || onDisk.has(i.image)));
  const described = new Set(explicit.map((i) => i.image));
  const dropped = [...onDisk]
    .filter((src) => !described.has(src))
    .map((src): PortfolioItem => ({ kind: info.kind as PortfolioItem['kind'], title: titleFromFile(src.split('/').pop()!), image: src }));
  return [...explicit, ...dropped];
}

export interface PortfolioSummary {
  info: PortfolioKindInfo;
  count: number;
}

/** Every kind with how many items it has (0 → shown as "samples on request"). */
export function portfolioSummary(): PortfolioSummary[] {
  const sponsored = sponsoredGroups().reduce((n, g) => n + g.videos.length, 0);
  return portfolioKinds.map((info) => ({
    info,
    count: info.kind === 'sponsored' ? sponsored : info.kind === 'editing' ? reviews.length : portfolioImages(info).length,
  }));
}
