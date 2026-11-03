import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/utils';

/**
 * All crawlers — including AI assistants (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) —
 * may read the site (D-024). To opt a bot out, add e.g. { userAgent: 'GPTBot', disallow: '/' }.
 * No `host`: it emits a Yandex-only `Host:` line that Bing's robots.txt tester reports as an error (D-078);
 * the preferred domain comes from canonical tags and the sitemap instead.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/thank-you'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
