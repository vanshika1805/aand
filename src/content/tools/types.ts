/**
 * Free tools (D-081): every tool page and group hub is generated from these records.
 * One record = one indexable page at /tools/{slug}. Several pages can share one engine
 * (`component`) with different `props` — e.g. the document maker powers invoices, quotations,
 * challans and receipts.
 */
import type { Faq } from '@/content/faqs';

export type ToolGroupSlug = 'gst-tax-payroll' | 'invoices-documents' | 'business-operations' | 'website-marketing' | 'creators';

export interface ToolGroup {
  slug: ToolGroupSlug;
  /** Menu and card name */
  name: string;
  /** Hub H1; supports *accent* words */
  title: string;
  seoTitle: string;
  /** Meta description, ≤ 160 characters */
  description: string;
  intro: string;
  /** Who the group is for, one line */
  audience: string;
  /** Where its visitors go next: a service or solution page */
  cta: ToolCta;
}

export interface ToolCta {
  title: string;
  text: string;
  label: string;
  href: string;
}

/** Engines in src/components/tools/impl, loaded one chunk per page by ToolLoader. */
export type ToolComponentKey =
  | 'gst-calc'
  | 'doc-maker'
  | 'thumbnail'
  | 'upi-qr'
  | 'wa-link'
  | 'words-time'
  | 'char-count'
  | 'discount'
  | 'margin'
  | 'hourly'
  | 'gratuity'
  | 'epf-esi'
  | 'gstin'
  | 'msme'
  | 'utm'
  | 'contrast'
  | 'teleprompter'
  | 'review-qr'
  | 'barcode'
  // D-082
  | 'letter'
  | 'salary-slip'
  | 'rent-receipt'
  | 'fee-receipt'
  | 'certificate'
  | 'id-card'
  | 'report-card'
  | 'timetable'
  | 'price-list'
  | 'food-cost'
  | 'reorder'
  | 'fuel-cost'
  | 'favicon'
  | 'schema'
  | 'robots'
  | 'safe-zone'
  | 'ig-grid'
  | 'media-kit'
  | 'ypp'
  // D-083
  | 'income-tax'
  | 'hra'
  | 'ctc'
  | 'tds'
  | 'gst-late-fee'
  | 'gst-due-dates'
  | 'einvoice'
  | 'paycheck'
  | 'se-tax'
  | 'sales-tax'
  // D-084
  | 'hsn'
  // D-085
  | 'yt-tags'
  | 'yt-channel'
  | 'yt-comments'
  | 'pagespeed'
  // D-086
  | 'palette'
  | 'msme-interest'
  | 'construction'
  | 'yt-earnings'
  // D-087
  | 'vat'
  | 'ca-sales-tax'
  | 'uae-gratuity'
  | 'uk-salary';

/** Which country a tool is built for. Drives the schema's currency and areaServed, and the hub's country lists. */
export type ToolMarket = 'IN' | 'US' | 'UK' | 'CA' | 'AE' | 'AU' | 'Global';

export interface Tool {
  slug: string;
  group: ToolGroupSlug;
  /** Short name for cards, breadcrumbs and schema */
  name: string;
  /** H1; supports *accent* words */
  title: string;
  /** ≤ 60 characters (checked in index.ts) */
  seoTitle: string;
  /** Meta description, ≤ 160 characters */
  description: string;
  keyword: string;
  keywords: string[];
  intro: string;
  /** The question the answer box answers (also the first FAQ) */
  question: string;
  /** 40–60 words, quoted by answer engines */
  answer: string;
  steps: string[];
  formula?: { title: string; lines: string[]; example?: string[] };
  faqs: Faq[];
  related: string[];
  cta: ToolCta;
  sources?: { name: string; url: string }[];
  market: ToolMarket;
  updated: string;
  component: ToolComponentKey;
  props?: Record<string, string>;
  /** true: needs the browser (restores saved details) — rendered client-only with reserved space */
  clientOnly?: boolean;
  /** Minimum height while the tool's code loads, so nothing jumps */
  reserve?: string;
  /** Shown under the tool. Defaults to "Runs in your browser — nothing is uploaded." */
  privacy?: string;
}
