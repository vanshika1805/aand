/**
 * Solutions catalogue types (D-051 … D-054). A solution is a product we build to order — shown with a
 * live demo (sample data), the problem it solves, an honest result and everything a client can customise.
 *
 * Two shapes share one catalogue:
 * - `Solution` (status 'live'): a full page at /solutions/[slug] with a live demo.
 * - `SolutionStub` (status 'on-request'): listed on the hub and industry pages, opens a short dialog.
 *   Each wave turns stubs into full entries (docs/05-CONTENT-GUIDE.md → "Add a solution").
 *
 * Honesty (D-010, D-052): no client names or claimed results. `result` is an in-house benchmark,
 * a step count on the demo or a structural fact — and says which. No prices anywhere (D-043).
 */
import type { Faq } from '../faqs';
import type { EngineDemo } from './skins';

export type SolutionCategory = 'web' | 'app' | 'software' | 'ai';
export type SolutionKind = 'Software' | 'Web app' | 'Mobile app' | 'AI tool' | 'Website';

/** The nine hand-built demos in src/components/prototypes/demos (D-050). */
export type DemoKey = 'billing' | 'erp' | 'crm' | 'bms' | 'shop' | 'agent' | 'reader' | 'clinic' | 'restaurant';

export type IndustrySlug =
  | 'education'
  | 'healthcare'
  | 'real-estate'
  | 'retail'
  | 'restaurants'
  | 'manufacturing'
  | 'distribution'
  | 'logistics'
  | 'hospitality'
  | 'fitness-beauty'
  | 'professional-services'
  | 'automotive'
  | 'finance'
  | 'facilities';

/** Colour pairs from ./palette — fill colour + text colour with ≥ 4.5:1 contrast on white. */
export type Tone =
  | 'sky'
  | 'cyan'
  | 'teal'
  | 'emerald'
  | 'green'
  | 'lime'
  | 'yellow'
  | 'amber'
  | 'orange'
  | 'red'
  | 'rose'
  | 'pink'
  | 'fuchsia'
  | 'purple'
  | 'violet'
  | 'indigo'
  | 'blue';

interface SolutionBase {
  slug: string;
  name: string;
  /** Short word set huge on posters and stickers ("ERP") */
  system: string;
  category: SolutionCategory;
  /** Group inside the category (see `groups` in ./index) */
  group: string;
  kind: SolutionKind;
  industries: IndustrySlug[];
  /** Who it is for, in words ("Shops, traders & service businesses") */
  audience: string;
  /** The business problem, in the owner's own words */
  pain: string;
  /** One sentence for cards, meta description and llms.txt */
  summary: string;
  tone: Tone;
  modules: string[];
}

export interface SolutionStub extends SolutionBase {
  status: 'on-request';
}

/** The headline number. `basis` says where it comes from — shown on the page as "How we measured". */
export interface SolutionResult {
  /** What is measured ("Time to make one GST invoice") */
  label: string;
  before: string;
  after: string;
  /** timed = in-house benchmark (docs/BENCHMARKS.md) · steps = counted on the demo · fact = how the system works */
  basis: 'timed' | 'steps' | 'fact';
  /** One sentence: how the number was obtained */
  how: string;
}

/** "Your numbers" calculator. Minutes are per task; the visitor can edit every input. */
export interface SolutionCalculator {
  /** The repeated task, singular ("invoice") */
  task: string;
  /** How often it happens ("per day") */
  per: 'day' | 'week' | 'month';
  defaultVolume: number;
  defaultMinutesNow: number;
  /** Our in-house benchmark for the same task with the system */
  minutesWithSystem: number;
}

export interface SolutionCustomise {
  /** Always included */
  core: string[];
  /** Optional modules the visitor can switch on */
  addOns: string[];
  integrations: string[];
  /** Customisations businesses in this industry usually ask for */
  typical: string[];
}

export interface Solution extends SolutionBase {
  status: 'live';
  demo: DemoKey | EngineDemo;
  /** Primary keyword (docs/04-SEO.md keyword map) */
  keyword: string;
  /** ≤ 60 characters, without the brand suffix */
  seoTitle: string;
  /** Question the answer box answers, when "What is {keyword}?" doesn't read well ("What is a …?") */
  question?: string;
  /** 40–60 words answering the question — plain text, quoted by answer engines */
  answer: string;
  /** Page H1 (*accent* words supported) */
  title: string;
  hero: string;
  /** Facts about the demo itself (never claimed results) */
  facts: { value: string; label: string }[];
  scenario: string[];
  costs: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  beforeAfter: { topic: string; before: string; after: string }[];
  flow: { inputs: string[]; engine: string[]; outputs: string[] };
  measures: { title: string; text: string }[];
  stack: string[];
  /** Guided steps shown next to the live demo */
  tryThis: string[];
  /** Service slugs (src/content/services.ts) behind this solution */
  services: string[];
  result: SolutionResult;
  calculator?: SolutionCalculator;
  customise: SolutionCustomise;
  faqs: Faq[];
  /** Real client case studies (work.ts), only with the client's permission */
  realWork?: string[];
  /** Blog post slugs that go deeper */
  posts?: string[];
  /** Fully working tool, not just a demo */
  usable?: boolean;
  updated: string;
}

export type CatalogueEntry = Solution | SolutionStub;
