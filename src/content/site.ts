/**
 * Company facts, contact details, navigation and headline numbers.
 * ─────────────────────────────────────────────────────────────────
 * ⚠ VERIFY: values marked "VERIFY" were inconsistent on the old site
 *   (see docs/01-AUDIT.md §2). Change them here — nowhere else.
 */
import { SITE_URL } from '@/lib/utils';

export const site = {
  name: 'Arcade Alliance Network',
  shortName: 'AAN',
  legalNote: 'MSME-registered firm in India',
  tagline: 'Build. Grow. Amplify.',
  /** One-sentence description used in metadata, schema and llms.txt */
  description:
    'Arcade Alliance Network is a web, app & AI development company and creator-marketing studio in Lucknow, India — building websites, apps and automations and amplifying brands through a network of Indian YouTube creators.',
  url: SITE_URL,
  foundingYear: 2020,
  locale: 'en_IN',

  // VERIFY: the old site used support@, business@ and contact@ in different places.
  email: 'support@arcadealliancenetwork.com',
  businessEmail: 'sales@arcadealliancenetwork.com',
  phone: '+91 91610 98406',
  phoneHref: 'tel:+919161098406',
  whatsappNumber: '919161098406',

  address: {
    locality: 'Lucknow',
    region: 'Uttar Pradesh',
    country: 'India',
    countryCode: 'IN',
  },

  // VERIFY: social URLs differed between the footer and the structured data on the old site.
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/arcadealliancenetwork/', icon: 'instagram' },
    { label: 'YouTube', href: 'https://www.youtube.com/@arcadealliancenetwork', icon: 'youtube' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/arcade-alliance', icon: 'linkedin' },
    { label: 'X (Twitter)', href: 'https://x.com/Arcadealliance_', icon: 'x' },
    { label: 'Discord', href: 'https://discord.gg/p7f7fgHBvb', icon: 'discord' },
  ] as const,

  /** Thin promo bar above the header. Set enabled: false to hide it. */
  announcement: {
    enabled: true,
    text: 'New: AI agents, automations & AI-powered apps',
    cta: 'Explore AI services',
    href: '/services/ai-solutions',
  },

  /**
   * Headline numbers. ⚠ VERIFY before launch.
   * The old site showed 500+ / 5000+ / 150+ projects and 80+ / 150+ clients.
   * We use the most conservative values. The listed-creator and brand counts are
   * computed from real data elsewhere and need no editing; reach and creatorsInTouch
   * are the owner's network-wide figures.
   */
  stats: {
    projects: { value: 500, suffix: '+', label: 'Projects delivered' },
    clients: { value: 80, suffix: '+', label: 'Clients served' },
    /** Owner's figures (2 Nov 2026, D-068): the whole creator network we work with, not only the creators
     *  listed on /creators — so they replace the live YouTube total and the listed count in headline stats. */
    reach: { value: 100_000_000, suffix: '+', label: 'Combined subscribers' },
    creatorsInTouch: { value: 1740, suffix: '+', label: 'Creators in touch' },
  },

  /** Typical first-response time promised on forms and the thank-you page. */
  responseTime: 'within 24 hours',
} as const;

export type SocialIcon = (typeof site.socials)[number]['icon'];

export const mainNav = [
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Creators', href: '/creators' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Prefilled WhatsApp link. */
export function whatsappHref(message = 'Hi Arcade Alliance! I would like to discuss a project.'): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
