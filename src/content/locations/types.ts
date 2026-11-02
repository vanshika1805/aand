/**
 * Location hubs (/locations, D-059). One page per market we can say something useful about — never one page per
 * town with the name swapped (Google's doorway-page policy). Every page carries its own local trades, rules and FAQs.
 * We are based in Lucknow and work remotely everywhere else: never imply a local office, local staff or local clients.
 */
import type { Faq } from '../faqs';
import type { IndustrySlug, Tone } from '../solutions/types';

export interface Note {
  title: string;
  text: string;
}

/** A real local trade, what slows it down, and the solutions that fit it */
export interface Cluster {
  name: string;
  text: string;
  /** Live solution slugs (checked at build time) */
  fits: string[];
}

export interface Place {
  slug: string;
  /** A region spans several cities (Delhi NCR) */
  kind: 'city' | 'region' | 'state';
  name: string;
  /** The state a city sits in; for a state page, the state itself */
  state: string;
  /** Neighbouring towns the page also covers, e.g. Tiruppur on the Coimbatore page */
  alsoCovers?: string[];
  /** Page H1 (*accent* words supported) */
  h1: string;
  keyword: string;
  /** ≤ 60 characters with the brand suffix (see seoTitle()) */
  seoTitle: string;
  /** Meta description, 140–160 characters */
  description: string;
  /** 40–60 words: what we build for businesses here (answer box) */
  answer: string;
  clusters: Cluster[];
  /** Working with businesses here: language, local rules, seasons */
  notes: Note[];
  industries: IndustrySlug[];
  faqs: Faq[];
  /** Other place slugs to link to */
  nearby: string[];
  /** State pages: district products and the software that fits them */
  districts?: { district: string; product: string; fits: string[] }[];
  tone: Tone;
  updated: string;
}

export type Region = 'North' | 'West' | 'Central' | 'South' | 'East' | 'Northeast';

/** One row of the state-by-state table on /locations/india */
export interface StateRow {
  name: string;
  ut?: boolean;
  region: Region;
  /** The trades the state is known for */
  trades: string;
  fits: string[];
}

export interface Country {
  slug: string;
  name: string;
  /** For sentences: "the UK", "Singapore" */
  the: string;
  region: 'Americas' | 'Europe' | 'Middle East' | 'Asia-Pacific';
  /** Other countries the page also covers */
  alsoCovers?: string[];
  h1: string;
  keyword: string;
  seoTitle: string;
  description: string;
  answer: string;
  /** Main business time zone, as hours from UTC (standard and summer time) */
  zone: { city: string; name: string; offset: number; summer?: number };
  /** What businesses there ask an Indian team to build */
  demand: Note[];
  fits: string[];
  /** Data, tax, invoicing, accessibility and payment rules a build takes care of */
  rules: Note[];
  faqs: Faq[];
  tone: Tone;
  updated: string;
}
