import type { NextConfig } from 'next';

/**
 * Redirect map: docs/04-SEO.md §8. All are permanent (308, treated like 301 by Google).
 */
const redirects = [
  { source: '/careers', destination: '/apply-freelancer' },
  { source: '/work', destination: '/portfolio' },
  // The product lab became /solutions (D-051) — same slugs
  { source: '/portfolio/prototypes', destination: '/solutions' },
  { source: '/portfolio/prototypes/:slug', destination: '/solutions/:slug' },
  { source: '/temp-cards-preview', destination: '/' },
  { source: '/blog/future-of-influencer-marketing-2025', destination: '/blog/influencer-marketing-trends' },
  { source: '/blog/power-of-ugc-2025', destination: '/blog/user-generated-content-guide' },
  { source: '/blog/digital-marketing-strategies-startups-2025', destination: '/blog/digital-marketing-strategies-for-startups' },
  { source: '/blog/video-marketing-essential-2025', destination: '/blog/video-marketing-for-brands' },
  { source: '/blog/website-development-trends-2025', destination: '/blog/website-development-trends' },
];

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return redirects.map((r) => ({ ...r, permanent: true }));
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        // Review videos and posters never change name → cache for a year
        source: '/media/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
