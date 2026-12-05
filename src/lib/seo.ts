/**
 * Metadata + JSON-LD helpers. Every page builds its <head> through these, so the
 * rules in docs/04-SEO.md (self-canonical, one brand suffix, OG/Twitter, schema)
 * are applied consistently.
 */
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { categories, servicesIn, type Service, type ServiceCategory } from '@/content/services';
import type { Faq } from '@/content/faqs';
import type { CaseStudy } from '@/content/work';
import { solutionCategories, solutions, type Solution } from '@/content/solutions';
import { countries, type Country, type Place } from '@/content/locations';
import type { Creator } from '@/content/creators';
import type { Tool } from '@/content/tools/types';
import { channelUrl } from '@/content/creators';
import { absoluteUrl, SITE_URL } from './utils';

// ─── Metadata ─────────────────────────────────────────────────────────────
interface PageMetaInput {
  /** Title without the brand suffix (the root layout template adds it once). */
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  noindex?: boolean;
  /** Use the title as-is, without "| Arcade Alliance Network" (home page). */
  absoluteTitle?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

/** Search results show about 60 characters of a title */
const MAX_TITLE = 60;
const BRAND_SHORT = 'Arcade Alliance';

/**
 * The title tag: keyword first, then the brand only while the whole title still fits — the full name, else the
 * short one, else none (Google shows the site name separately, from the WebSite schema).
 */
export function seoTitle(title: string): string {
  return [`${title} | ${site.name}`, `${title} | ${BRAND_SHORT}`].find((t) => t.length <= MAX_TITLE) ?? title;
}

export function pageMetadata(input: PageMetaInput): Metadata {
  const fullTitle = input.absoluteTitle ? input.title : seoTitle(input.title);
  return {
    title: { absolute: fullTitle },
    description: input.description,
    keywords: input.keywords,
    // The blog feed is announced on every page so crawlers that follow feeds find new posts
    alternates: { canonical: input.path, types: { 'application/rss+xml': [{ url: '/blog/rss.xml', title: `${site.name} — Blog` }] } },
    openGraph: {
      type: input.type ?? 'website',
      url: input.path,
      title: fullTitle,
      description: input.description,
      siteName: site.name,
      locale: site.locale,
      // The site-wide card; routes with their own opengraph-image file override it (file metadata wins)
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: site.name }],
      ...(input.type === 'article'
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime, authors: [site.name] }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: input.description,
    },
    robots: input.noindex ? { index: false, follow: true } : undefined,
  };
}

// ─── JSON-LD ──────────────────────────────────────────────────────────────
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

const INDIA = { '@type': 'Country', name: 'India' };

/** A country page's market as schema.org places (Europe is a region, not a country) */
export function countryArea(c: Country): Json[] {
  return [
    c.slug === 'europe' ? { '@type': 'Place', name: 'European Union' } : { '@type': 'Country', name: c.name },
    ...(c.slug === 'europe' ? [] : (c.alsoCovers ?? []).map((name) => ({ '@type': 'Country', name }))),
  ];
}

/** An India place page's area: the city, region or state inside India, plus the towns it also covers */
export function placeArea(p: Place): Json[] {
  const state = { '@type': 'State', name: p.state, containedInPlace: INDIA };
  const main =
    p.kind === 'state'
      ? state
      : { '@type': p.kind === 'region' ? 'AdministrativeArea' : 'City', name: p.name, containedInPlace: state };
  return [main, ...(p.alsoCovers ?? []).map((name) => ({ '@type': 'City', name, containedInPlace: state }))];
}

// India, every market with a location page (src/content/locations), then the rest of the world
const areaServed = [INDIA, ...countries.map((c) => countryArea(c)[0]!), { '@type': 'Place', name: 'Worldwide' }];

export function organizationJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: site.name,
    alternateName: site.shortName,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png'), width: 512, height: 512 },
    image: absoluteUrl('/logo.png'),
    description: site.description,
    slogan: site.tagline,
    foundingDate: String(site.foundingYear),
    founder: {
      '@type': 'Person',
      name: site.founder.name,
      jobTitle: site.founder.role,
      sameAs: [site.founder.linkedin],
      ...(site.founder.portrait ? { image: absoluteUrl(site.founder.portrait.src) } : {}),
    },
    email: site.email,
    telephone: site.phone.replace(/\s/g, ''),
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed,
    sameAs: [...site.socials.map((s) => s.href), site.googleBusiness],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: site.email,
        telephone: site.phone.replace(/\s/g, ''),
        areaServed: 'Worldwide',
        availableLanguage: ['English'],
      },
    ],
    // Services, solution groups and every solution's search keyword: what the business is an authority on
    knowsAbout: [
      ...new Set([
        ...categories.flatMap((c) => servicesIn(c.slug).map((s) => s.name)),
        ...solutionCategories.flatMap((c) => c.groups),
        ...solutions.map((s) => s.keyword),
      ]),
    ],
  };
}

/** Full service catalogue — emitted on /services only, so it isn't repeated on every page. */
export function offerCatalogJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${site.name} services`,
    url: absoluteUrl('/services'),
    provider: { '@id': ORG_ID },
    itemListElement: categories.map((c) => ({
      '@type': 'OfferCatalog',
      name: c.name,
      url: absoluteUrl(`/services/${c.slug}`),
      itemListElement: servicesIn(c.slug).map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
        ...(s.priceFrom
          ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: s.priceFrom, priceCurrency: 'USD' } }
          : {}),
      })),
    })),
  };
}

export function websiteJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceJsonLd(service: Service, category: ServiceCategory): Json {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url,
    category: category.name,
    provider: { '@id': ORG_ID },
    areaServed,
    ...(service.priceFrom
      ? {
          offers: {
            '@type': 'Offer',
            url: absoluteUrl(`/order-service?service=${service.slug}`),
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: service.priceFrom,
              priceCurrency: 'USD',
            },
          },
        }
      : {}),
  };
}

export function categoryJsonLd(category: ServiceCategory): Json {
  const url = absoluteUrl(`/services/${category.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: category.name,
    serviceType: category.name,
    description: category.summary,
    url,
    provider: { '@id': ORG_ID },
    areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: category.name,
      itemListElement: servicesIn(category.slug).map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
      })),
    },
  };
}

export function articleJsonLd(post: {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  category: string;
  tags: string[];
}): Json {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    datePublished: post.date,
    dateModified: post.updated,
    image: `${url}/opengraph-image`,
    articleSection: post.category,
    keywords: post.tags.join(', '),
    inLanguage: 'en',
    author: { '@type': 'Organization', '@id': ORG_ID, name: site.name, url: SITE_URL },
    publisher: { '@id': ORG_ID },
  };
}

export function caseStudyJsonLd(study: CaseStudy): Json {
  const url = absoluteUrl(`/portfolio/${study.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#work`,
    name: study.title,
    description: study.summary,
    url,
    dateModified: study.updated,
    genre: study.category,
    creator: { '@id': ORG_ID },
    about: study.client,
  };
}

/** A solution's live demo (D-050, D-051): a CreativeWork by us, about the problem it solves — no offers or ratings. */
export function solutionDemoJsonLd(s: Solution): Json {
  const url = absoluteUrl(`/solutions/${s.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#demo`,
    name: `${s.name} — live demo`,
    headline: s.title.replace(/\*/g, ''),
    description: s.summary,
    url,
    genre: `${s.kind} demo with sample data`,
    keywords: [s.keyword, s.system, s.kind, s.audience, ...s.modules].join(', '),
    about: s.audience,
    dateModified: s.updated,
    isAccessibleForFree: true,
    creator: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

/** What we sell behind a solution page: building it to order (no price, D-043). */
export function solutionServiceJsonLd(s: Solution, industryNames: string[]): Json {
  const url = absoluteUrl(`/solutions/${s.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `Custom ${s.name}`,
    serviceType: s.keyword,
    description: s.answer,
    url,
    provider: { '@id': ORG_ID },
    areaServed,
    audience: { '@type': 'BusinessAudience', audienceType: [s.audience, ...industryNames].join(', ') },
    subjectOf: { '@id': `${url}#demo` },
  };
}

/** A location page: what we build for businesses in one market (no price, D-043). */
export function locationServiceJsonLd(input: {
  name: string;
  path: string;
  description: string;
  area: Json[];
  items: { name: string; path: string }[];
}): Json {
  const url = absoluteUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    serviceType: 'Custom software, app and AI development',
    description: input.description,
    url,
    provider: { '@id': ORG_ID },
    areaServed: input.area,
    ...(input.items.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${input.name}: solutions`,
            itemListElement: input.items.map((item) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: item.name, url: absoluteUrl(item.path) },
            })),
          },
        }
      : {}),
  };
}

/** Free, fully working tools (e.g. GST billing) are real web applications. */
export function webApplicationJsonLd(s: Solution): Json {
  const url = absoluteUrl(`/solutions/${s.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name: s.name,
    description: s.summary,
    url,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any (web browser)',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
    publisher: { '@id': ORG_ID },
  };
}

/** A hub page that lists other pages (solutions, industries). */
export function collectionJsonLd(input: { name: string; path: string; description: string; items: { name: string; path?: string }[] }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: input.items.length,
      itemListElement: input.items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        ...(item.path ? { url: absoluteUrl(item.path) } : {}),
      })),
    },
  };
}

export function creatorsJsonLd(list: Creator[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${site.name} creator network`,
    url: absoluteUrl('/creators'),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: list.length,
      itemListElement: list.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Person', name: c.name, url: channelUrl(c.handle), sameAs: channelUrl(c.handle) },
      })),
    },
  };
}

/** `dateModified` tells answer engines how fresh the page is; `mainEntity` points at the page's main schema node. */
export function webPageJsonLd(
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage',
  path: string,
  name: string,
  extra: { dateModified?: string; mainEntity?: string } = {},
): Json {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    url: absoluteUrl(path),
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(extra.dateModified ? { dateModified: extra.dateModified } : {}),
    ...(extra.mainEntity ? { mainEntity: { '@id': extra.mainEntity } } : {}),
  };
}

/** A free tool page (D-081): a WebApplication anyone can use for free, published by us. */
const toolCategory: Record<Tool['group'], string> = {
  'gst-tax-payroll': 'FinanceApplication',
  'invoices-documents': 'BusinessApplication',
  'business-operations': 'BusinessApplication',
  'website-marketing': 'DeveloperApplication',
  creators: 'MultimediaApplication',
};

/** Each tool market's currency and the country it serves (D-087). Global tools serve everyone, so no areaServed. */
const toolMarket: Record<Tool['market'], { currency: string; country?: string }> = {
  IN: { currency: 'INR', country: 'India' },
  US: { currency: 'USD', country: 'United States' },
  UK: { currency: 'GBP', country: 'United Kingdom' },
  CA: { currency: 'CAD', country: 'Canada' },
  AE: { currency: 'AED', country: 'United Arab Emirates' },
  AU: { currency: 'AUD', country: 'Australia' },
  Global: { currency: 'USD' },
};

export function toolJsonLd(t: Tool): Json {
  const url = absoluteUrl(`/tools/${t.slug}`);
  const m = toolMarket[t.market];
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name: t.name,
    description: t.description,
    url,
    applicationCategory: toolCategory[t.group],
    operatingSystem: 'Any (web browser)',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'en',
    isAccessibleForFree: true,
    keywords: t.keywords.join(', '),
    dateModified: t.updated,
    offers: { '@type': 'Offer', price: 0, priceCurrency: m.currency },
    ...(m.country ? { areaServed: { '@type': 'Country', name: m.country } } : {}),
    featureList: t.steps.join(' '),
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}
