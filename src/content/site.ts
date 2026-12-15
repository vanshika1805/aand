/**
 * Company facts, contact details, navigation and headline numbers.
 * ─────────────────────────────────────────────────────────────────
 * ⚠ VERIFY: values marked "VERIFY" were inconsistent on the old site
 *   (see docs/01-AUDIT.md §2). Change them here — nowhere else.
 */
import { SITE_URL } from '@/lib/utils';

const instagramUrl = 'https://www.instagram.com/arcadealliancenetwork/';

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

  /** The one business email, everywhere on the site (owner, 3 Nov 2026, D-074). */
  email: 'contact@arcadealliancenetwork.com',
  /** Grievance / data-protection contact for DPDP & privacy requests (privacy policy). Create this mailbox. */
  privacyEmail: 'privacy@arcadealliancenetwork.com',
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
    { label: 'Instagram', href: instagramUrl, icon: 'instagram' },
    { label: 'YouTube', href: 'https://www.youtube.com/@arcadealliancenetwork', icon: 'youtube' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/arcade-alliance', icon: 'linkedin' },
    { label: 'X (Twitter)', href: 'https://x.com/Arcadealliance_', icon: 'x' },
    { label: 'Discord', href: 'https://discord.gg/p7f7fgHBvb', icon: 'discord' },
  ] as const,

  /** Google Business Profile (the owner's share link, D-074): footer, contact page, About, Organization schema. */
  googleBusiness: 'https://share.google/Uqsh5oYgc0V4EnUMN',

  /** The founder, on /about, /creators and in the Organization schema (D-074). `photo`: square avatar for the
   *  founder card (initials show without it); `portrait`: the founder image (D-077: at YouTube Creator Collective). */
  founder: {
    name: 'Divy Agrawal',
    role: 'Founder',
    linkedin: 'https://www.linkedin.com/in/agrawaldivy/',
    photo: '/team/divy-agrawal.jpg' as string | null,
    portrait: {
      src: '/team/creator-collective.jpg',
      width: 627,
      height: 401,
      caption: 'at YouTube Creator Collective',
    } as { src: string; width: number; height: number; caption: string } | null,
  },

  /** Thin promo bar above the header: its messages scroll in a loop, each with its own link (D-071).
   *  Set enabled: false to hide the bar; a message with an empty href is not shown. */
  announcement: {
    enabled: true,
    items: [
      {
        icon: 'sparkles',
        text: 'New: AI agents, automations & AI-powered apps',
        cta: 'Explore AI services',
        href: '/services/ai-solutions',
      },
      { icon: 'instagram', text: 'Follow us on Instagram', cta: '@arcadealliancenetwork', href: instagramUrl },
      {
        icon: 'whatsapp',
        text: 'Join our WhatsApp Channel for updates',
        cta: 'Join now',
        href: 'https://whatsapp.com/channel/0029VbBkwhWCXC3Lo0A1zY44',
      },
    ],
  },

  /**
   * Headline numbers, all the owner's figures: projects and clients confirmed on 3 Nov 2026 (D-074; the old site
   * had shown 500–5000+ and 80–150+); reach and creatorsInTouch are the network-wide creator figures (D-068).
   */
  stats: {
    projects: { value: 780, suffix: '+', label: 'Projects delivered' },
    clients: { value: 100, suffix: '+', label: 'Clients worked with' },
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
  { label: 'Free tools', href: '/tools' },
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
