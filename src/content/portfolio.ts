/**
 * Portfolio (decision D-035) — everything shown on /portfolio, by kind of work.
 *
 * Three ways to add work:
 * 1. Drop an image into public/portfolio/<folder>/ (folders below). It appears automatically,
 *    titled from the file name: "01-acme-store.webp" → "Acme Store" (the number only sets the order).
 *    Thumbnails: 16:9 · Websites & software: a full-page screenshot · Apps: a phone screenshot ·
 *    Branding: any artwork (shown square).
 * 2. Add an entry to `portfolioItems` to give that image a client, year, description, tags or a
 *    live link (use the same `image` path).
 * 3. Sponsored videos come from the case studies in work.ts; video editing from reviews.ts.
 * YouTube covers are self-hosted: run `pnpm thumbs` after adding YouTube links.
 * Rule (D-010): real work only. A kind without items shows "samples on request" instead.
 */
export type PortfolioKind = 'sponsored' | 'editing' | 'thumbnail' | 'website' | 'app' | 'software' | 'branding';
export type PortfolioFolder = 'thumbnails' | 'websites' | 'apps' | 'software' | 'branding';

export interface PortfolioKindInfo {
  kind: PortfolioKind;
  /** Section anchor: /portfolio#<id> */
  id: string;
  label: string;
  /** Section heading (*accent* words supported) */
  title: string;
  intro: string;
  /** One line used on the "samples on request" card */
  pitch: string;
  /** Related service page */
  service: string;
  /** Drop-in folder under public/portfolio */
  folder?: PortfolioFolder;
}

export const portfolioKinds: PortfolioKindInfo[] = [
  {
    kind: 'sponsored',
    id: 'sponsored',
    label: 'Sponsored videos',
    title: 'Brand deals that *feel native.*',
    intro: 'Sponsored videos we cast, briefed and delivered for global brands — real integrations inside channels their audiences already trust.',
    pitch: 'Brand integrations with creators from our network.',
    service: 'influencer-marketing',
  },
  {
    kind: 'editing',
    id: 'editing',
    label: 'Video editing',
    title: 'Edits for channels with *millions of subscribers.*',
    intro: 'Creators we edit for and grow, reviewing our work on camera. Hover or tap to preview — click for sound.',
    pitch: 'Shorts and long-form edits in each channel’s own style.',
    service: 'vfx-video-editing',
  },
  {
    kind: 'thumbnail',
    id: 'thumbnails',
    label: 'Thumbnails',
    title: 'Thumbnails made to be *clicked.*',
    intro: 'Custom thumbnails for YouTube channels and brand videos — bold, readable at phone size and true to the channel.',
    pitch: 'Bold, readable thumbnails designed for each channel.',
    service: 'gfx-thumbnail-design',
    folder: 'thumbnails',
  },
  {
    kind: 'website',
    id: 'websites',
    label: 'Websites',
    title: 'Websites that load fast and *sell.*',
    intro: 'Marketing sites, stores and web apps — designed, built and launched by our development team. Hover a screen to scroll it.',
    pitch: 'Fast, SEO-ready websites, stores and web apps.',
    service: 'web-development',
    folder: 'websites',
  },
  {
    kind: 'app',
    id: 'apps',
    label: 'Mobile apps',
    title: 'Apps people *keep opening.*',
    intro: 'iOS and Android apps, from first prototype to store launch.',
    pitch: 'iOS and Android apps, from prototype to store launch.',
    service: 'app-development',
    folder: 'apps',
  },
  {
    kind: 'software',
    id: 'software',
    label: 'Software',
    title: 'Software that *runs the business.*',
    intro: 'ERP systems, billing software, dashboards and internal tools built around how a team actually works.',
    pitch: 'ERP systems, billing software, dashboards and internal tools.',
    service: 'software-solutions',
    folder: 'software',
  },
  {
    kind: 'branding',
    id: 'branding',
    label: 'Branding & design',
    title: 'Identities people *remember.*',
    intro: 'Logos, identities and the graphics that carry them across every channel.',
    pitch: 'Logos, identities and social graphics.',
    service: 'branding-design',
    folder: 'branding',
  },
];

export interface PortfolioItem {
  kind: Exclude<PortfolioKind, 'sponsored' | 'editing'>;
  title: string;
  client?: string;
  year?: string;
  description?: string;
  tags?: string[];
  /** Image in /public, e.g. "/portfolio/websites/acme.webp" */
  image?: string;
  /** Websites: a phone screenshot shown next to the browser frame */
  mobileImage?: string;
  /** Live website, store listing or video link */
  url?: string;
}

/** Details for portfolio images (optional — dropped-in images appear without an entry). */
export const portfolioItems: PortfolioItem[] = [
  {
    kind: 'website',
    title: 'Integral University',
    client: 'Integral University, Lucknow',
    description: 'The university’s official website — programmes and faculties, admissions, research, campus life and student services in one place.',
    tags: ['Education', 'Admissions', 'Large content site'],
    image: '/portfolio/websites/iul-ac-in.webp',
    mobileImage: '/media/sites/iul-mobile.webp',
    url: 'https://iul.ac.in',
  },
  {
    kind: 'website',
    title: 'Daksh Healthcare',
    client: 'Daksh Healthcare Pvt. Ltd.',
    description: 'Website for a supplier of medical equipment and healthcare products to hospitals and clinical labs — product areas, service and support.',
    tags: ['Healthcare', 'Product catalogue', 'Next.js'],
    image: '/portfolio/websites/dakshhealthcare-in.webp',
    mobileImage: '/media/sites/daksh-mobile.webp',
    url: 'https://www.dakshhealthcare.in',
  },
  {
    kind: 'website',
    title: 'TecARC',
    client: 'TecARC',
    description: 'An AI creative studio for creators and builders: AI tools for scripts, channel intelligence and title generation, plus free developer utilities.',
    tags: ['AI platform', 'SaaS', 'Next.js'],
    image: '/portfolio/websites/tecarc-in.webp',
    mobileImage: '/media/sites/tecarc-mobile.webp',
    url: 'https://www.tecarc.in',
  },
  {
    kind: 'website',
    title: 'Arcade Alliance Network',
    client: 'Our own website',
    year: '2026',
    description: 'The site you are on: designed and built in-house with Next.js, motion design and SEO from the first line of code.',
    tags: ['Next.js', 'Motion design', 'SEO'],
    image: '/portfolio/websites/arcade-alliance-network.webp',
  },
];

export function getPortfolioKind(kind: PortfolioKind): PortfolioKindInfo {
  return portfolioKinds.find((k) => k.kind === kind)!;
}
