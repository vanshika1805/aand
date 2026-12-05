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

/**
 * Security headers (D-088). The CSP sets only the rules that can't break the site — no framing by other sites, no
 * plugins, no <base> hijacking, forms post only to this site. Scripts and styles are left to the defaults because
 * the pages use inline JSON-LD and Next's inline bootstrap; HSTS is browser-ignored on http://localhost.
 */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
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
