import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/utils';

/**
 * Search engines and AI assistants that can send traffic back — Googlebot, Bingbot, and the AI search bots
 * GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended — may read the whole site (D-024).
 * They fall under the `*` rule, which is kept permissive on purpose.
 *
 * BLOCKED lists crawlers that hammer the ~800 generated pages (every page plus its OG image, across many regions)
 * while returning nothing — SEO backlink scrapers and training-only/data bots. Each blocked bot saved is fewer
 * Vercel ISR reads and less origin transfer (D-088). Re-enable Ahrefs/Semrush here if the team uses them for
 * its own SEO. llms.txt / llms-full.txt still serve AI readers cheaply, so AI visibility is unaffected.
 *
 * No `host`: it emits a Yandex-only `Host:` line that Bing's robots.txt tester reports as an error (D-078);
 * the preferred domain comes from canonical tags and the sitemap instead.
 */
const BLOCKED = [
  // SEO backlink / analytics scrapers — not search engines, send no traffic
  'AhrefsBot',
  'SemrushBot',
  'MJ12bot',
  'DotBot',
  'DataForSeoBot',
  'BLEXBot',
  'rogerbot',
  'Barkrowler',
  'spbot',
  'serpstatbot',
  'SeekportBot',
  'SEOkicks',
  'BacklinkCrawler',
  'cognitiveSEO',
  'Screaming Frog SEO Spider',
  // Data brokers / media-monitoring / ad-context scrapers
  'ZoominfoBot',
  'VelenPublicWebCrawler',
  'MauiBot',
  'Nimbostratus-Bot',
  'trendictionbot',
  'magpie-crawler',
  'GrapeshotCrawler',
  'peer39_crawler',
  'SurdotlyBot',
  'AspiegelBot',
  // Training-only / niche scrapers that return nothing
  'Bytespider',
  'Amazonbot',
  'meta-externalagent',
  'ImagesiftBot',
  'Diffbot',
  'PetalBot',
  'Timpibot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/thank-you'] },
      ...BLOCKED.map((userAgent) => ({ userAgent, disallow: '/' })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
