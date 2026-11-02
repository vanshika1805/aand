/**
 * Sample data ("skins") for the reusable demo engines in src/components/solutions/engines (D-053).
 * A solution's `demo` is either a bespoke DemoKey or one of these. Skins are plain, JSON-serialisable
 * data (no functions, no RegExp — patterns are strings), passed from the server page to the engine,
 * so a page ships only its own sample data. Names and brands are placeholders (D-050).
 */
import type { Tone } from './types';

export type ChipTone = 'blue' | 'pink' | 'green' | 'grey' | 'amber' | 'red' | 'brand';

// ─── workspace: a small business app — tables, tiles, a scripted run, a document ───────────
export interface WsColumn {
  key: string;
  label: string;
  align?: 'right';
  format?: 'inr' | 'num';
}

export interface WsTableView {
  kind: 'table';
  id: string;
  label: string;
  title: string;
  hint?: string;
  columns: WsColumn[];
  /** Column whose value names the row in messages ("Aarav S.") */
  nameKey: string;
  rows: { id: string; cells: Record<string, string | number>; status: string }[];
  statuses: Record<string, { label: string; tone: ChipTone }>;
  /** One-click action on a row; `toast` may contain {name} */
  rowAction?: { label: string; when: string[]; to: string; toast: string; log?: string };
  /** Action on every row in `when` at once; `toast` may contain {count} */
  bulk?: { label: string; when: string[]; to: string; toast: string };
}

export interface WsTilesView {
  kind: 'tiles';
  id: string;
  label: string;
  title: string;
  hint?: string;
  groups: { label: string; tiles: { id: string; label: string; sub?: string; state: string }[] }[];
  /** Clicking a tile moves it to the next state in this order */
  states: { id: string; label: string; tone: ChipTone }[];
}

export interface WsRunView {
  kind: 'run';
  id: string;
  label: string;
  title: string;
  hint?: string;
  button: string;
  /** Shown one by one with a tick, as the system works */
  steps: string[];
  result: { title: string; columns: WsColumn[]; rows: Record<string, string | number>[]; total?: { label: string; value: string } };
  toast: string;
}

export interface WsDocView {
  kind: 'doc';
  id: string;
  label: string;
  title: string;
  hint?: string;
  doc: {
    heading: string;
    sub: string;
    meta: [string, string][];
    lines: { label: string; value: string; strong?: boolean }[];
    footer?: string;
  };
}

export interface WsChartView {
  kind: 'chart';
  id: string;
  label: string;
  title: string;
  hint?: string;
  categories: string[];
  /** One or two series (this period and last), drawn as bars */
  series: { label: string; values: number[] }[];
  format?: 'inr' | 'num';
  note?: string;
}

export type WsView = WsTableView | WsTilesView | WsRunView | WsDocView | WsChartView;

export interface WorkspaceSkin {
  engine: 'workspace';
  address: string;
  /** Default organisation name in the sidebar (replaced by the visitor's business name) */
  org: string;
  kpis: { label: string; value: string; hint?: string; tone?: 'red' | 'amber' | 'green' | 'blue'; count?: { view: string; status: string[] } }[];
  views: WsView[];
}

// ─── pipeline: a kanban of leads, tickets, jobs or samples ─────────────────────────────────
export interface PipelineCard {
  id: string;
  title: string;
  subtitle: string;
  value?: number;
  tag: string;
  owner: string;
  stage: string;
  /** Days (or hours, see `dueUnit`) until due; negative = overdue */
  due: number;
  log: string[];
  priority?: 'High' | 'Medium' | 'Low';
}

export interface PipelineSkin {
  engine: 'pipeline';
  address: string;
  title: string;
  hint: string;
  stages: { id: string; label: string }[];
  /** The final stage: cards here are closed */
  doneStage: string;
  noun: [singular: string, plural: string];
  tags: { label: string; tone: ChipTone }[];
  owners: string[];
  cards: PipelineCard[];
  incoming: Omit<PipelineCard, 'owner' | 'stage' | 'due' | 'log'>[];
  newLabel: string;
  value?: { label: string; format: 'lakh' | 'inr' };
  dueUnit: 'd' | 'h';
  overdueLabel: string;
  actions: { label: string; icon: 'message' | 'phone' | 'check' | 'file' | 'user'; log: string; toast: string; due?: number; toStage?: string }[];
}

// ─── booking: resources × time slots ────────────────────────────────────────────────────────
export interface BookingSkin {
  engine: 'booking';
  address: string;
  title: string;
  day: string;
  resources: { id: string; name: string; role: string }[];
  slots: string[];
  services: { id: string; name: string; slots: number; price: number }[];
  bookings: { id: string; resource: string; start: number; service: string; client: string; status: 'booked' | 'arrived' | 'done' | 'no-show' }[];
  clients: string[];
  reminder: string;
  noun: [singular: string, plural: string];
  /** Slots are 30-minute times by default; 'night' for hotels, 'day' for rentals (slots are dates) */
  unit?: 'night' | 'day';
  /** Label for the share of slots booked ("Occupancy") */
  useLabel?: string;
}

// ─── pos: a billing counter ─────────────────────────────────────────────────────────────────
export interface PosSkin {
  engine: 'pos';
  store: string;
  categories: string[];
  products: { id: string; name: string; barcode: string; price: number; gst: number; category: string; stock: number }[];
  /** Barcodes the "scanner" reads, in order */
  scans: string[];
  offer?: { label: string; minTotal: number; percent: number };
}

// ─── chat: website widget, internal assistant or document Q&A ───────────────────────────────
export interface ChatStep {
  icon: 'intent' | 'tool' | 'source' | 'guard' | 'handoff';
  text: string;
}

export interface ChatIntent {
  id: string;
  /** Case-insensitive regular expression source */
  match: string;
  confidence: number;
  steps: ChatStep[];
  reply: string;
  quick?: string[];
  handoff?: boolean;
  /** Fields saved to the CRM by this reply (lead capture) */
  capture?: { label: string; value: string }[];
}

export interface ChatSkin {
  engine: 'chat';
  /** widget = a chat bubble on a website · assistant = an internal tool with a document list */
  mode: 'widget' | 'assistant';
  address: string;
  assistant: string;
  greeting: string;
  start: string[];
  intents: ChatIntent[];
  fallback: ChatIntent;
  human: { name: string; reply: string };
  /** For the website widget: the page behind it */
  site?: { brand: string; title: string; text: string; cta?: string };
  /** For the assistant: the documents it answers from */
  docs?: { title: string; pages: number; updated: string }[];
  /** Line under the document list (default: access note) */
  docsNote?: string;
  /** Heading over captured fields (default "Saved to your CRM") */
  captureLabel?: string;
}

// ─── voice: an AI phone agent ───────────────────────────────────────────────────────────────
export interface VoiceTurn {
  agent: string;
  /** What the caller can say next; the chosen reply and action follow */
  choices?: { label: string; reply?: string; action?: string }[];
}

export interface VoiceScenario {
  id: string;
  label: string;
  direction: 'inbound' | 'outbound';
  who: string;
  context: string;
  turns: VoiceTurn[];
  summary: string[];
}

export interface VoiceSkin {
  engine: 'voice';
  business: string;
  scenarios: VoiceScenario[];
}

// ─── extract: documents in, fields / scores out ─────────────────────────────────────────────
export interface ExtractDoc {
  id: string;
  name: string;
  kind: string;
  preview: string[];
  fields: { label: string; value: string; confidence: number }[];
  checks: { label: string; ok: boolean; note?: string }[];
  score?: number;
  reasons?: string[];
  verdict: string;
}

export interface ExtractSkin {
  engine: 'extract';
  mode: 'rank' | 'fields';
  address: string;
  title: string;
  button: string;
  job?: { title: string; mustHave: string[]; niceToHave: string[] };
  docs: ExtractDoc[];
  /** Rank-mode wording when the items are not CVs; {count} in `sent` is the number picked */
  labels?: Partial<Record<'items' | 'brief' | 'must' | 'nice' | 'score' | 'met' | 'pick' | 'picked' | 'send' | 'sent', string>>;
}

// ─── askdata: plain-language questions → SQL → answer ───────────────────────────────────────
export interface AskQuestion {
  q: string;
  /** Case-insensitive regular expression source for typed questions */
  match: string;
  sql: string;
  columns: string[];
  rows: (string | number)[][];
  /** Draw bars from one numeric column */
  chart?: { label: number; value: number };
  answer: string;
}

export interface AskDataSkin {
  engine: 'askdata';
  address: string;
  source: string;
  tables: { name: string; columns: string[] }[];
  questions: AskQuestion[];
  fallback: string;
}

// ─── site: a sample website in a browser, with device sizes ─────────────────────────────────
/** Icon drawn in a hero or on listing cards */
export type SiteArt =
  | 'factory'
  | 'store'
  | 'building'
  | 'chart'
  | 'school'
  | 'hospital'
  | 'hotel'
  | 'doctor'
  | 'notice'
  | 'person'
  | 'salon'
  | 'cause'
  | 'job'
  | 'news'
  | 'ticket';

export type SiteSection =
  | { kind: 'hero'; eyebrow: string; title: string; text: string; cta: string; cta2?: string; art: SiteArt }
  | { kind: 'strip'; items: string[] }
  | { kind: 'features'; title: string; items: { title: string; text: string }[] }
  | { kind: 'products'; title: string; items: { id: string; name: string; price: number; tag?: string; tone: Tone }[] }
  | {
      kind: 'listings';
      title: string;
      filters: string[];
      items: { id: string; title: string; place: string; price: string; facts: string; filter: string; tone: Tone }[];
      /** Button on each card (default "Book a visit"); {title} in the toast is the card's title */
      cta?: string;
      ctaToast?: string;
      /** Card picture (default building) */
      art?: SiteArt;
    }
  | { kind: 'steps'; title: string; items: string[] }
  | { kind: 'form'; title: string; text: string; fields: string[]; button: string; success: string }
  | { kind: 'cta'; title: string; button: string };

export interface SiteSkin {
  engine: 'site';
  address: string;
  /** Placeholder brand (replaced by the visitor's business name) */
  brand: string;
  pages: { id: string; label: string; sections: SiteSection[] }[];
}

// ─── app: a customer app with a partner app beside it ───────────────────────────────────────
export interface AppSkin {
  engine: 'app';
  app: string;
  list: { title: string; hint: string; multi: boolean; items: { id: string; name: string; sub: string; price: number; tag?: string; tone: Tone }[] };
  slots?: { title: string; options: string[] };
  /** `confirm` labels the final button (default "Pay") */
  checkout: { title: string; fees: { label: string; amount: number }[]; pay: string[]; confirm?: string };
  track: { title: string; steps: { label: string; partner: string }[] };
  /** The partner's idle screen shows these (e.g. "Orders today · 18") while waiting for a job */
  partner: { title: string; name: string; detail: string; stats?: { label: string; value: string }[] };
  /** A banner on the customer app's home screen */
  promo?: { title: string; text: string };
  finish: { title: string; lines: string[]; button: string };
}

// ─── generate: AI drafts a message or a document from a source and a few choices ────────────
export interface GenerateSkin {
  engine: 'generate';
  address: string;
  title: string;
  hint: string;
  /** What the AI starts from: an enquiry, yesterday's numbers… */
  source: { label: string; lines: string[] };
  inputs: { id: string; label: string; options: string[] }[];
  button: string;
  format: 'message' | 'document';
  output: {
    title: string;
    /** Lines by the chosen option of `linesBy` (or under 'default'); "- " starts a bullet; {inputId} is replaced */
    linesBy?: string;
    lines: Record<string, string[]>;
    /** Priced lines for a quotation; an input with id "discount" ("5%") applies to the total */
    items?: { name: string; qty: number; unit: string; rate: number }[];
    gst?: number;
    footer?: string;
  };
  actions: { label: string; toast: string }[];
  /** Shown after the first action (default "Approved and sent") */
  sentLabel?: string;
}

// ─── vision: a camera checks each item and draws what it found ──────────────────────────────
export interface VisionBox {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  confidence: number;
  kind: 'ok' | 'defect';
}

export interface VisionSkin {
  engine: 'vision';
  address: string;
  title: string;
  camera: string;
  /** Each frame is one item passing the camera; at the gate, `plate` and `color` draw the vehicle */
  frames: { id: string; label: string; boxes: VisionBox[]; note: string; plate?: string; color?: string }[];
  button: string;
  /** 'part' (default): parts on a conveyor, rejected for defects · 'gate': vehicles at a barrier, held for the guard */
  scene?: 'part' | 'gate';
}

// ─── forecast: history, a forecast band and what-ifs ────────────────────────────────────────
export interface ForecastSkin {
  engine: 'forecast';
  address: string;
  title: string;
  hint: string;
  periods: { history: string[]; forecast: string[] };
  items: { id: string; name: string; unit: string; history: number[]; forecast: number[]; stock: number; leadPeriods: number }[];
  /** Festival or season effects inside the forecast window; `lift` is a fraction (0.35 = +35%) */
  events: { label: string; index: number; lift: number }[];
  whatIf: { label: string; min: number; max: number; step: number; unit: string; elasticity: number };
}

// ─── studio: a plain product photo becomes catalogue shots ──────────────────────────────────
export interface StudioSkin {
  engine: 'studio';
  address: string;
  title: string;
  hint: string;
  /** Drawn products: the shape picks the drawing, the colour paints it */
  products: { id: string; name: string; shape: 'mug' | 'bottle' | 'perfume'; color: string }[];
  /** `background` and `floor` are CSS backgrounds */
  scenes: { id: string; label: string; background: string; floor: string }[];
  /** `ratio` is a CSS aspect-ratio, e.g. "4 / 5" */
  sizes: { id: string; label: string; ratio: string }[];
  /** Shown one by one; {size} is replaced by the chosen size */
  steps: string[];
  button: string;
  actions: { label: string; toast: string }[];
}

export type EngineDemo =
  | WorkspaceSkin
  | PipelineSkin
  | BookingSkin
  | PosSkin
  | ChatSkin
  | VoiceSkin
  | ExtractSkin
  | AskDataSkin
  | SiteSkin
  | AppSkin
  | GenerateSkin
  | VisionSkin
  | ForecastSkin
  | StudioSkin;
export type EngineKey = EngineDemo['engine'];
