'use client';

import { useRef, type ChangeEvent, type ReactNode } from 'react';
import { Check, FilePlus, ImagePlus, Plus, Printer, RotateCcw, Trash, TriangleAlert, X } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import {
  GST_RATES,
  GST_STATES,
  amountInWords,
  checkGstin,
  financialYear,
  gstinCheckChar,
  invoiceTotals,
  lineTotals,
  stateName,
  type GstinCheck,
} from '@/components/prototypes/demos/gst';
import { cx } from '@/lib/utils';
import { Field, NumberInput, ToolFrame, addDays, formatDocDate, inr, money, num, printNode, round2, todayIso, useStoredState } from '../kit';

/**
 * Document maker (D-081): one engine for invoices, quotations, proformas, challans, purchase orders, credit/debit
 * notes and cash memos (India, GST) and invoices, estimates and receipts (US and other currencies).
 * Everything runs in the browser; the business profile and each document's draft are saved on this device.
 */

type Market = 'in' | 'us';

interface KindConfig {
  title: string;
  /** Second title for kinds with a variant (debit note, quote) */
  altTitle?: string;
  prefix: string;
  altPrefix?: string;
  party: string;
  date2?: string;
  date2Days?: number;
  tax: boolean;
  words?: boolean;
  hsnSummary?: boolean;
  /** Prices shown without a rate column (challan shows value only) */
  valueOnly?: boolean;
  note: string;
  terms: string;
}

const KINDS: Record<string, KindConfig> = {
  'tax-invoice': {
    title: 'TAX INVOICE',
    prefix: 'INV',
    party: 'Bill to',
    date2: 'Due date',
    date2Days: 15,
    tax: true,
    words: true,
    hsnSummary: true,
    note: 'This is a computer-generated invoice.',
    terms: 'Payment due within 15 days of the invoice date.',
  },
  quotation: {
    title: 'QUOTATION',
    prefix: 'QTN',
    party: 'Quotation for',
    date2: 'Valid until',
    date2Days: 30,
    tax: true,
    words: true,
    note: 'This is a quotation, not a tax invoice.',
    terms: '1. Prices are valid until the date above.\n2. 50% advance with the order, balance before delivery.\n3. Delivery within 7 working days of the order.',
  },
  proforma: {
    title: 'PROFORMA INVOICE',
    prefix: 'PI',
    party: 'Bill to',
    date2: 'Expected delivery',
    date2Days: 15,
    tax: true,
    words: true,
    note: 'This is a proforma invoice, not a tax invoice. A tax invoice will be issued on supply.',
    terms: 'Full advance payment before dispatch. Goods remain our property until paid for.',
  },
  challan: {
    title: 'DELIVERY CHALLAN',
    prefix: 'DC',
    party: 'Consignee',
    tax: false,
    valueOnly: true,
    note: 'Goods sent under a delivery challan — this is not a sale.',
    terms: '',
  },
  'purchase-order': {
    title: 'PURCHASE ORDER',
    prefix: 'PO',
    party: 'Vendor',
    date2: 'Deliver by',
    date2Days: 14,
    tax: true,
    words: true,
    note: 'Please quote this purchase order number on your invoice and delivery challan.',
    terms: '1. Deliver to the address above by the date shown.\n2. Goods are subject to inspection on receipt.\n3. Payment within 30 days of receiving the goods and a correct tax invoice.',
  },
  'credit-note': {
    title: 'CREDIT NOTE',
    altTitle: 'DEBIT NOTE',
    prefix: 'CN',
    altPrefix: 'DN',
    party: 'Issued to',
    tax: true,
    words: true,
    hsnSummary: true,
    note: 'Issued under section 34 of the CGST Act, 2017.',
    terms: '',
  },
  'cash-memo': {
    title: 'CASH MEMO',
    prefix: 'CM',
    party: 'Customer',
    tax: false,
    words: true,
    note: 'Received with thanks.',
    terms: 'Goods once sold will be exchanged only with the bill, within 7 days.',
  },
  invoice: {
    title: 'INVOICE',
    prefix: 'INV-',
    party: 'Bill to',
    date2: 'Due date',
    date2Days: 30,
    tax: true,
    note: 'Thank you for your business.',
    terms: 'Payment is due within 30 days of the invoice date.',
  },
  estimate: {
    title: 'ESTIMATE',
    altTitle: 'QUOTE',
    prefix: 'EST-',
    altPrefix: 'QTE-',
    party: 'Prepared for',
    date2: 'Valid until',
    date2Days: 30,
    tax: true,
    note: 'Prices may change if the scope of work changes.',
    terms: 'A 30% deposit is due on acceptance; the balance is due on completion.',
  },
  receipt: {
    title: 'RECEIPT',
    prefix: 'RCPT-',
    party: 'Received from',
    tax: true,
    note: 'Thank you for your payment.',
    terms: '',
  },
};

const CURRENCIES = ['USD', 'CAD', 'GBP', 'EUR', 'AUD', 'AED', 'SGD', 'NZD', 'INR'] as const;
const TAX_LABEL: Record<string, string> = { USD: 'Sales tax', CAD: 'GST/HST', AUD: 'GST', SGD: 'GST', NZD: 'GST', INR: 'GST', GBP: 'VAT', EUR: 'VAT', AED: 'VAT' };
const TAX_ID_LABEL: Record<string, string> = {
  USD: 'EIN (optional)',
  CAD: 'GST/HST number',
  AUD: 'ABN',
  SGD: 'GST reg. number',
  NZD: 'GST number',
  INR: 'GSTIN',
  GBP: 'VAT number',
  EUR: 'VAT number',
  AED: 'TRN',
};
const UNITS = ['Nos', 'Pcs', 'Kg', 'Mtr', 'Ltr', 'Box', 'Bag', 'Hrs', 'Month'];
const CHALLAN_REASONS = ['Job work', 'Supply on approval', 'Stock / branch transfer', 'Supply of liquid gas (quantity not known)', 'Exhibition or demonstration', 'Other'];
const NOTE_REASONS = ['Sales return', 'Discount after sale', 'Rate difference', 'Deficient service', 'Other'];
const METHODS = ['Card', 'Cash', 'Bank transfer', 'Check', 'PayPal', 'Zelle', 'Other'];
const COPIES = ['Original for consignee', 'Duplicate for transporter', 'Triplicate for consignor'];

interface Profile {
  v: 1;
  name: string;
  address: string;
  taxId: string;
  state: string;
  email: string;
  phone: string;
  payment: string;
  logo: string;
}

interface Party {
  name: string;
  address: string;
  taxId: string;
  state: string;
}

interface Line {
  id: number;
  name: string;
  hsn: string;
  qty: string;
  unit: string;
  rate: string;
  discount: string;
  gst: number;
  taxable: boolean;
}

interface Draft {
  v: 1;
  seq: number;
  date: string;
  date2: string;
  party: Party;
  lines: Line[];
  terms: string;
  extras: Record<string, string>;
  variant: 'main' | 'alt';
  currency: string;
  taxRate: string;
  shipping: string;
  paid: string;
  nextId: number;
  /** Canada (D-087): the province picked, the first tax's name (GST or HST) and an optional second tax (PST, RST, QST) */
  province?: string;
  taxName?: string;
  tax2Name?: string;
  tax2Rate?: string;
}

/** Canadian sales tax by province for the invoice's tax lines (D-087). Rates for 2026. */
const CA_TAX: { code: string; name: string; tax: [string, number]; second?: [string, number] }[] = [
  { code: 'AB', name: 'Alberta', tax: ['GST', 5] },
  { code: 'BC', name: 'British Columbia', tax: ['GST', 5], second: ['PST', 7] },
  { code: 'MB', name: 'Manitoba', tax: ['GST', 5], second: ['RST', 7] },
  { code: 'NB', name: 'New Brunswick', tax: ['HST', 15] },
  { code: 'NL', name: 'Newfoundland and Labrador', tax: ['HST', 15] },
  { code: 'NT', name: 'Northwest Territories', tax: ['GST', 5] },
  { code: 'NS', name: 'Nova Scotia', tax: ['HST', 14] },
  { code: 'NU', name: 'Nunavut', tax: ['GST', 5] },
  { code: 'ON', name: 'Ontario', tax: ['HST', 13] },
  { code: 'PE', name: 'Prince Edward Island', tax: ['HST', 15] },
  { code: 'QC', name: 'Quebec', tax: ['GST', 5], second: ['QST', 9.975] },
  { code: 'SK', name: 'Saskatchewan', tax: ['GST', 5], second: ['PST', 6] },
  { code: 'YT', name: 'Yukon', tax: ['GST', 5] },
];

function caTaxPatch(code: string): Partial<Draft> {
  const p = CA_TAX.find((x) => x.code === code);
  if (!p) return { province: undefined, taxName: undefined, tax2Name: undefined, tax2Rate: undefined };
  return { province: code, taxName: p.tax[0], taxRate: String(p.tax[1]), tax2Name: p.second?.[0], tax2Rate: p.second ? String(p.second[1]) : undefined };
}

const SAMPLE_GSTIN = `09ABCDE1234F1Z${gstinCheckChar('09ABCDE1234F1Z')}`;

function line(id: number, name: string, hsn: string, qty: string, unit: string, rate: string, gst = 18, taxable = false, discount = '0'): Line {
  return { id, name, hsn, qty, unit, rate, discount, gst, taxable };
}

function sampleLines(kind: string): Line[] {
  switch (kind) {
    case 'proforma':
      return [line(1, 'Split air conditioner 1.5 ton, 5-star', '8415', '5', 'Nos', '32000'), line(2, 'Installation kit and copper piping', '8415', '5', 'Nos', '2500')];
    case 'challan':
      return [line(1, 'Cotton fabric for stitching (job work)', '5208', '200', 'Mtr', '150', 0), line(2, 'Buttons and thread', '9606', '20', 'Box', '120', 0)];
    case 'purchase-order':
      return [line(1, 'OPC 53 grade cement, 50 kg bag', '2523', '200', 'Bag', '380'), line(2, 'TMT steel bar 12 mm', '7214', '1500', 'Kg', '62')];
    case 'credit-note':
      return [line(1, 'Returned: LED TV 43-inch (damaged in transit)', '8528', '1', 'Nos', '28000')];
    case 'cash-memo':
      return [line(1, 'Toothpaste 150 g', '', '3', 'Pcs', '99', 0), line(2, 'Bath soap, pack of 4', '', '2', 'Pcs', '180', 0), line(3, 'Shampoo 340 ml', '', '1', 'Pcs', '299', 0)];
    case 'invoice':
      return [line(1, 'Website design and build (5 pages)', '', '1', '', '2400'), line(2, 'Logo and brand kit', '', '1', '', '650'), line(3, 'Hosting setup and launch (hours)', '', '3', '', '85')];
    case 'estimate':
      return [line(1, 'Interior painting — living room (sq ft)', '', '420', '', '2.75'), line(2, 'Primer and premium paint (gallons)', '', '6', '', '48', 0, true)];
    case 'receipt':
      return [line(1, 'Single-origin coffee beans, 1 lb', '', '2', '', '16.50', 0, true), line(2, 'Ceramic mug', '', '1', '', '18', 0, true)];
    default:
      return [
        line(1, 'Website design & development', '998314', '1', 'Nos', '45000', 18, false, '10'),
        line(2, 'Hosting & domain — 1 year', '998315', '1', 'Nos', '6500'),
        line(3, 'Monthly maintenance', '998313', '3', 'Month', '2500'),
      ];
  }
}

/**
 * Country versions of the invoice (D-087): currency, VAT/GST rate, sample customer and business, and the title the
 * local rules expect ("TAX INVOICE" in the UAE and Australia). Each keeps its own draft and profile on the device.
 */
interface LocaleConfig {
  currency: string;
  taxRate: string;
  title?: string;
  party: Party;
  profile: Omit<Profile, 'v' | 'logo'>;
}

const LOCALES: Record<string, LocaleConfig> = {
  uk: {
    currency: 'GBP',
    taxRate: '20',
    party: { name: 'Thames Digital Ltd', address: '10 Finsbury Square, London EC2A 1AF', taxId: '', state: '' },
    profile: { name: 'Your Business Ltd', address: '1 High Street, Manchester M1 1AA', taxId: 'GB123456789', state: '', email: 'accounts@yourbusiness.co.uk', phone: '+44 161 000 0000', payment: 'Bank transfer: Sort code 00-00-00 · Account 00000000\nPlease use the invoice number as the payment reference.' },
  },
  ae: {
    currency: 'AED',
    taxRate: '5',
    title: 'TAX INVOICE',
    party: { name: 'Gulf Trading LLC', address: 'Office 1203, Business Bay, Dubai, UAE', taxId: '100000000000003', state: '' },
    profile: { name: 'Your Company LLC', address: 'Office 501, Al Barsha 1, Dubai, UAE', taxId: '100123456700003', state: '', email: 'accounts@yourcompany.ae', phone: '+971 4 000 0000', payment: 'Bank transfer: Your Bank · IBAN AE00 0000 0000 0000 0000 000' },
  },
  ca: {
    currency: 'CAD',
    taxRate: '13',
    party: { name: 'Maple Studio Inc.', address: '100 King St W, Toronto, ON M5X 1A9', taxId: '', state: '' },
    profile: { name: 'Your Business Inc.', address: '200 Bay St, Toronto, ON M5J 2J5', taxId: '123456789 RT0001', state: '', email: 'accounts@yourbusiness.ca', phone: '(416) 555-0142', payment: 'Interac e-Transfer: accounts@yourbusiness.ca\nBank transfer: Institution 000 · Transit 00000 · Account 0000000' },
  },
  au: {
    currency: 'AUD',
    taxRate: '10',
    title: 'TAX INVOICE',
    party: { name: 'Harbour Creative Pty Ltd', address: '1 Martin Place, Sydney NSW 2000', taxId: '', state: '' },
    profile: { name: 'Your Business Pty Ltd', address: '100 Collins St, Melbourne VIC 3000', taxId: '12 345 678 901', state: '', email: 'accounts@yourbusiness.com.au', phone: '+61 3 0000 0000', payment: 'Bank transfer: BSB 000-000 · Account 00000000' },
  },
};

function sampleDraft(kind: string, market: Market, seq = 1, locale?: string): Draft {
  const cfg = KINDS[kind] ?? KINDS.invoice!;
  const date = todayIso();
  const loc = locale ? LOCALES[locale] : undefined;
  if (loc) {
    return {
      v: 1,
      seq,
      date,
      date2: cfg.date2Days ? addDays(date, cfg.date2Days) : '',
      party: { ...loc.party },
      lines: sampleLines(kind).map((l) => ({ ...l, taxable: true })),
      terms: cfg.terms,
      extras: kind === 'receipt' ? { method: METHODS[0]! } : {},
      variant: 'main',
      currency: loc.currency,
      taxRate: loc.taxRate,
      shipping: '0',
      paid: kind === 'receipt' ? 'auto' : '0',
      nextId: 10,
      ...(loc.currency === 'CAD' ? caTaxPatch('ON') : {}),
    };
  }
  const usTax = kind === 'estimate' ? '8.25' : kind === 'receipt' ? '7' : '0';
  return {
    v: 1,
    seq,
    date,
    date2: cfg.date2Days ? addDays(date, cfg.date2Days) : '',
    party:
      market === 'in'
        ? { name: kind === 'purchase-order' ? 'Sample Supplier Traders' : 'Sample Buyer Pvt. Ltd.', address: 'Gomti Nagar, Lucknow 226010', taxId: '', state: '09' }
        : { name: kind === 'receipt' ? 'Jordan Lee' : 'Northwind Studio Inc.', address: '500 Market St, San Francisco, CA 94105', taxId: '', state: '' },
    lines: sampleLines(kind),
    terms: cfg.terms,
    extras:
      kind === 'challan'
        ? { reason: CHALLAN_REASONS[0]!, vehicle: 'UP32 AB 1234', transporter: '', copy: COPIES[0]! }
        : kind === 'credit-note'
          ? { refInvoice: 'INV/2026-27/0042', refDate: addDays(date, -12), reason: NOTE_REASONS[0]! }
          : kind === 'purchase-order'
            ? { shipTo: 'Site office, Sushant Golf City, Lucknow 226030' }
            : kind === 'receipt'
              ? { method: METHODS[0]! }
              : {},
    variant: 'main',
    currency: market === 'in' ? 'INR' : 'USD',
    taxRate: usTax,
    shipping: '0',
    paid: kind === 'receipt' ? 'auto' : '0',
    nextId: 10,
  };
}

function sampleProfile(market: Market, locale?: string): Profile {
  const loc = locale ? LOCALES[locale] : undefined;
  if (loc) return { v: 1, logo: '', ...loc.profile };
  return market === 'in'
    ? {
        v: 1,
        name: 'Your Business Name',
        address: 'Hazratganj, Lucknow 226001',
        taxId: SAMPLE_GSTIN,
        state: '09',
        email: 'accounts@yourbusiness.in',
        phone: '+91 98765 43210',
        payment: 'UPI: yourbusiness@bank\nBank: Your Bank · A/c 1234567890 · IFSC ABCD0001234',
        logo: '',
      }
    : {
        v: 1,
        name: 'Your Business LLC',
        address: '123 Main St, Austin, TX 78701',
        taxId: '',
        state: '',
        email: 'billing@yourbusiness.com',
        phone: '(512) 555-0142',
        payment: 'Bank transfer: Your Bank · Routing 000000000 · Account 0000000000\nCard payments: pay link sent on request',
        logo: '',
      };
}

const isDraft = (v: unknown) => {
  const d = v as Draft;
  return Boolean(d && d.v === 1 && Array.isArray(d.lines) && d.party && typeof d.date === 'string');
};
const isProfile = (v: unknown) => Boolean(v && (v as Profile).v === 1 && typeof (v as Profile).name === 'string');

function GstinStatus({ check }: { check: GstinCheck }) {
  if (check.status === 'empty') return null;
  if (check.status === 'valid')
    return (
      <span className="ui-ok flex items-center gap-1 text-[0.68rem] font-semibold">
        <Check size={12} aria-hidden="true" /> Valid GSTIN · {stateName(check.state)}
      </span>
    );
  return (
    <span className={cx('flex items-center gap-1 text-[0.68rem] font-semibold', check.status === 'invalid' ? 'ui-bad' : 'text-fg-3')}>
      {check.status === 'invalid' && <TriangleAlert size={12} aria-hidden="true" />} {check.message}
    </span>
  );
}

function Section({ title, aside, children, open = true }: { title: string; aside?: ReactNode; children: ReactNode; open?: boolean }) {
  return (
    <details className="ui-panel group p-4" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-[750] [&::-webkit-details-marker]:hidden">
        {title}
        {aside && <span className="truncate text-[0.72rem] font-medium text-fg-3">{aside}</span>}
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

export default function DocumentMaker({ kind, market, locale: localeProp }: { kind: string; market: Market; locale?: string }) {
  const cfg = KINDS[kind] ?? KINDS.invoice!;
  const locale = localeProp && LOCALES[localeProp] ? localeProp : undefined;
  const place = locale ?? market;
  const [profile, setProfile] = useStoredState<Profile>(`aan-tools-profile-${place}`, () => sampleProfile(market, locale), isProfile);
  const [draft, setDraft] = useStoredState<Draft>(`aan-tools-doc-${place}-${kind}`, () => sampleDraft(kind, market, 1, locale), isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const logoInput = useRef<HTMLInputElement>(null);

  const isIn = market === 'in';
  const currency = isIn ? 'INR' : draft.currency;
  const fmt = (n: number) => (isIn ? inr(n) : money(n, currency));
  const alt = draft.variant === 'alt';
  // "TAX INVOICE" (UAE, Australia) only while tax is charged — an unregistered seller issues a plain invoice
  const localeTitle = locale && kind === 'invoice' && num(draft.taxRate) > 0 ? LOCALES[locale]!.title : undefined;
  const title = alt && cfg.altTitle ? cfg.altTitle : (localeTitle ?? cfg.title);
  const prefix = alt && cfg.altPrefix ? cfg.altPrefix : cfg.prefix;
  const number = isIn ? `${prefix}/${financialYear(draft.date)}/${String(draft.seq).padStart(4, '0')}` : `${prefix}${String(draft.seq).padStart(4, '0')}`;
  const dateLocale = isIn || currency !== 'USD' ? 'en-IN' : 'en-US';
  const isCa = !isIn && currency === 'CAD';
  const taxLabel = (isCa && draft.taxName) || (TAX_LABEL[currency] ?? 'Tax');
  const tax2Rate = isCa && draft.tax2Name ? num(draft.tax2Rate ?? '0') : 0;

  // ── Totals ──
  const interState = isIn && profile.state !== draft.party.state;
  const gstTotals = isIn && cfg.tax ? invoiceTotals(draft.lines, interState) : null;
  const plainLines = draft.lines.map((l) => lineTotals({ ...l, gst: 0 }));
  const plainTotal = round2(plainLines.reduce((s, t) => s + t.taxable, 0));
  const usSubtotal = plainTotal;
  const usTaxable = round2(draft.lines.reduce((s, l, i) => s + (l.taxable ? plainLines[i]!.taxable : 0), 0));
  const usTax = round2((usTaxable * num(draft.taxRate)) / 100);
  // Canada: PST/RST/QST is charged on the price before GST, not on top of it
  const usTax2 = round2((usTaxable * tax2Rate) / 100);
  const usTotal = round2(usSubtotal + usTax + usTax2 + num(draft.shipping));
  const usPaid = kind === 'receipt' && draft.paid === 'auto' ? usTotal : num(draft.paid);
  const usBalance = round2(usTotal - usPaid);
  const grandTotal = isIn ? (gstTotals ? gstTotals.total : plainTotal) : usTotal;
  const discountTotal = round2(plainLines.reduce((s, t) => s + t.discount, 0));

  // ── Updates ──
  const patch = (p: Partial<Draft>) => setDraft((d) => ({ ...d, ...p }));
  const setExtra = (key: string, value: string) => setDraft((d) => ({ ...d, extras: { ...d.extras, [key]: value } }));
  const setParty = (field: keyof Party, value: string) =>
    setDraft((d) => {
      const party = { ...d.party, [field]: field === 'taxId' && isIn ? value.toUpperCase().replace(/\s+/g, '') : value };
      if (isIn && field === 'taxId') {
        const c = checkGstin(party.taxId);
        if (c.status === 'valid') party.state = c.state;
      }
      return { ...d, party };
    });
  const setProfileField = (field: keyof Profile, value: string) =>
    setProfile((p) => {
      const next = { ...p, [field]: field === 'taxId' && isIn ? value.toUpperCase().replace(/\s+/g, '') : value };
      if (isIn && field === 'taxId') {
        const c = checkGstin(next.taxId);
        if (c.status === 'valid') next.state = c.state;
      }
      return next;
    });
  const setLine = (id: number, p: Partial<Line>) => setDraft((d) => ({ ...d, lines: d.lines.map((l) => (l.id === id ? { ...l, ...p } : l)) }));
  const addLine = () =>
    setDraft((d) => ({ ...d, nextId: d.nextId + 1, lines: [...d.lines, line(d.nextId, '', '', '1', isIn ? 'Nos' : '', '', cfg.tax && isIn ? 18 : 0, !isIn && num(d.taxRate) > 0)] }));
  const removeLine = (id: number) => setDraft((d) => ({ ...d, lines: d.lines.filter((l) => l.id !== id) }));
  const newDocument = () =>
    setDraft((d) => {
      const date = todayIso();
      return {
        ...d,
        seq: d.seq + 1,
        date,
        date2: cfg.date2Days ? addDays(date, cfg.date2Days) : '',
        party: { name: '', address: '', taxId: '', state: isIn ? profile.state : '' },
        lines: [line(d.nextId, '', '', '1', isIn ? 'Nos' : '', '', cfg.tax && isIn ? 18 : 0, false)],
        nextId: d.nextId + 1,
        paid: kind === 'receipt' ? 'auto' : '0',
      };
    });
  const onLogo = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 400_000) {
      window.alert?.('Please use a logo under 400 KB (PNG, JPG or SVG).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === 'string' && setProfileField('logo', reader.result);
    reader.readAsDataURL(file);
  };

  const sellerCheck = isIn ? checkGstin(profile.taxId) : null;
  const partyCheck = isIn ? checkGstin(draft.party.taxId) : null;

  // ── Editor ──
  const editor = (
    <div className="min-w-0 space-y-4">
      <Section title="Your business" aside={`${profile.name || 'Add your details'}${isIn ? ` · ${stateName(profile.state)}` : ''}`} open={!profile.name || profile.name.startsWith('Your Business')}>
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Business name" className="@md:col-span-2">
            <input className="ui-input" value={profile.name} onChange={(e) => setProfileField('name', e.target.value)} />
          </Field>
          <Field label="Address" className="@md:col-span-2">
            <textarea className="ui-input !min-h-[3.2rem] resize-y" value={profile.address} onChange={(e) => setProfileField('address', e.target.value)} />
          </Field>
          <Field label={isIn ? 'GSTIN' : (TAX_ID_LABEL[currency] ?? 'Tax ID')}>
            <input
              className={cx('ui-input', isIn && 'font-mono uppercase')}
              value={profile.taxId}
              maxLength={isIn ? 15 : 40}
              onChange={(e) => setProfileField('taxId', e.target.value)}
              aria-invalid={sellerCheck?.status === 'invalid' || undefined}
              spellCheck={false}
            />
            {sellerCheck && <GstinStatus check={sellerCheck} />}
          </Field>
          {isIn ? (
            <Field label="State">
              <select className="ui-input" value={profile.state} onChange={(e) => setProfileField('state', e.target.value)}>
                {GST_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} · {s.name}
                  </option>
                ))}
              </select>
            </Field>
          ) : (
            <Field label="Phone">
              <input className="ui-input" value={profile.phone} onChange={(e) => setProfileField('phone', e.target.value)} />
            </Field>
          )}
          <Field label="Email">
            <input className="ui-input" type="email" value={profile.email} onChange={(e) => setProfileField('email', e.target.value)} />
          </Field>
          {isIn && (
            <Field label="Phone">
              <input className="ui-input" value={profile.phone} onChange={(e) => setProfileField('phone', e.target.value)} />
            </Field>
          )}
          <Field label="Payment details (bank, UPI, PayPal…)" className="@md:col-span-2">
            <textarea className="ui-input !min-h-[3.2rem] resize-y" value={profile.payment} onChange={(e) => setProfileField('payment', e.target.value)} />
          </Field>
          <div className="flex flex-wrap items-center gap-2 @md:col-span-2">
            <input ref={logoInput} type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" className="sr-only" onChange={onLogo} aria-label="Upload logo" />
            <button type="button" className="ui-btn ui-btn-ghost" onClick={() => logoInput.current?.click()}>
              <ImagePlus size={14} aria-hidden="true" /> {profile.logo ? 'Change logo' : 'Add logo'}
            </button>
            {profile.logo && (
              <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setProfileField('logo', '')}>
                <X size={14} aria-hidden="true" /> Remove logo
              </button>
            )}
            <span className="text-[0.68rem] text-fg-3">Saved on this device for every document.</span>
          </div>
        </div>
      </Section>

      <Section title={cfg.party}>
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Name" className="@md:col-span-2">
            <input className="ui-input" value={draft.party.name} onChange={(e) => setParty('name', e.target.value)} placeholder="Name" />
          </Field>
          <Field label="Address" className="@md:col-span-2">
            <textarea className="ui-input !min-h-[3.2rem] resize-y" value={draft.party.address} onChange={(e) => setParty('address', e.target.value)} />
          </Field>
          <Field label={isIn ? 'GSTIN (if registered)' : (TAX_ID_LABEL[currency] ?? 'Tax ID')}>
            <input
              className={cx('ui-input', isIn && 'font-mono uppercase')}
              value={draft.party.taxId}
              maxLength={isIn ? 15 : 40}
              onChange={(e) => setParty('taxId', e.target.value)}
              aria-invalid={partyCheck?.status === 'invalid' || undefined}
              spellCheck={false}
            />
            {partyCheck && <GstinStatus check={partyCheck} />}
          </Field>
          {isIn && (
            <Field label={kind === 'purchase-order' ? 'Vendor state' : 'State (place of supply)'}>
              <select className="ui-input" value={draft.party.state} onChange={(e) => setParty('state', e.target.value)}>
                {GST_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} · {s.name}
                  </option>
                ))}
              </select>
            </Field>
          )}
        </div>
      </Section>

      {(kind === 'challan' || kind === 'credit-note' || kind === 'purchase-order' || kind === 'receipt' || kind === 'estimate' || !isIn) && (
        <section className="ui-panel p-4">
          <h3 className="mb-3 text-sm font-[750]">Details</h3>
          <div className="grid gap-3 @md:grid-cols-2">
            {kind === 'credit-note' && (
              <>
                <div className="@md:col-span-2">
                  <Segmented
                    label="Note type"
                    value={draft.variant}
                    onChange={(v) => patch({ variant: v })}
                    options={[
                      { value: 'main', label: 'Credit note (value goes down)' },
                      { value: 'alt', label: 'Debit note (value goes up)' },
                    ]}
                  />
                </div>
                <Field label="Original invoice number">
                  <input className="ui-input font-mono" value={draft.extras.refInvoice ?? ''} onChange={(e) => setExtra('refInvoice', e.target.value)} />
                </Field>
                <Field label="Original invoice date">
                  <input className="ui-input" type="date" value={draft.extras.refDate ?? ''} onChange={(e) => setExtra('refDate', e.target.value)} />
                </Field>
                <Field label="Reason" className="@md:col-span-2">
                  <select className="ui-input" value={draft.extras.reason ?? ''} onChange={(e) => setExtra('reason', e.target.value)}>
                    {NOTE_REASONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Field>
              </>
            )}
            {kind === 'challan' && (
              <>
                <Field label="Reason for transport" className="@md:col-span-2">
                  <select className="ui-input" value={draft.extras.reason ?? ''} onChange={(e) => setExtra('reason', e.target.value)}>
                    {CHALLAN_REASONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Vehicle number">
                  <input className="ui-input uppercase" value={draft.extras.vehicle ?? ''} onChange={(e) => setExtra('vehicle', e.target.value.toUpperCase())} />
                </Field>
                <Field label="Transporter">
                  <input className="ui-input" value={draft.extras.transporter ?? ''} onChange={(e) => setExtra('transporter', e.target.value)} />
                </Field>
                <Field label="Print copy" className="@md:col-span-2" hint="Print once for each copy: original, duplicate and triplicate.">
                  <select className="ui-input" value={draft.extras.copy ?? COPIES[0]} onChange={(e) => setExtra('copy', e.target.value)}>
                    {COPIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
              </>
            )}
            {kind === 'purchase-order' && (
              <Field label="Deliver to" className="@md:col-span-2">
                <textarea className="ui-input !min-h-[3.2rem] resize-y" value={draft.extras.shipTo ?? ''} onChange={(e) => setExtra('shipTo', e.target.value)} />
              </Field>
            )}
            {kind === 'estimate' && (
              <div className="@md:col-span-2">
                <Segmented
                  label="Document type"
                  value={draft.variant}
                  onChange={(v) => patch({ variant: v })}
                  options={[
                    { value: 'main', label: 'Estimate (approximate)' },
                    { value: 'alt', label: 'Quote (fixed price)' },
                  ]}
                />
              </div>
            )}
            {!isIn && (
              <>
                <Field label="Currency">
                  <select className="ui-input" value={draft.currency} onChange={(e) => patch({ currency: e.target.value, ...(e.target.value === 'CAD' ? {} : caTaxPatch('')) })}>
                    {CURRENCIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                {isCa && (
                  <Field label="Customer’s province" hint="Sets GST, HST, PST or QST for where the customer is.">
                    <select className="ui-input" value={draft.province ?? ''} onChange={(e) => patch(caTaxPatch(e.target.value))}>
                      <option value="">Choose…</option>
                      {CA_TAX.map((p) => (
                        <option key={p.code} value={p.code}>
                          {p.name} — {p.second ? `${p.tax[1]}% ${p.tax[0]} + ${p.second[1]}% ${p.second[0]}` : `${p.tax[1]}% ${p.tax[0]}`}
                        </option>
                      ))}
                    </select>
                  </Field>
                )}
                <Field label={`${taxLabel} rate`} hint="Applied to lines marked taxable.">
                  <NumberInput value={draft.taxRate} onChange={(v) => patch({ taxRate: v })} suffix="%" />
                </Field>
                {isCa && draft.tax2Name && (
                  <Field label={`${draft.tax2Name} rate`} hint={draft.tax2Name === 'QST' ? 'Add your QST number in the notes.' : 'Charged on the price before GST.'}>
                    <NumberInput value={draft.tax2Rate ?? ''} onChange={(v) => patch({ tax2Rate: v })} suffix="%" />
                  </Field>
                )}
                <Field label="Shipping">
                  <NumberInput value={draft.shipping} onChange={(v) => patch({ shipping: v })} />
                </Field>
                {kind === 'receipt' ? (
                  <Field label="Payment method">
                    <select className="ui-input" value={draft.extras.method ?? METHODS[0]} onChange={(e) => setExtra('method', e.target.value)}>
                      {METHODS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </Field>
                ) : null}
                {kind !== 'estimate' && (
                  <Field label="Amount paid" hint={kind === 'receipt' ? 'Leave as the total for a full payment.' : undefined}>
                    <NumberInput value={draft.paid === 'auto' ? String(usTotal) : draft.paid} onChange={(v) => patch({ paid: v })} />
                  </Field>
                )}
              </>
            )}
          </div>
        </section>
      )}

      <section className="ui-panel p-4" aria-labelledby="doc-items">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 id="doc-items" className="text-sm font-[750]">
            Items <span className="font-medium text-fg-3">({draft.lines.length})</span>
          </h3>
          <button type="button" className="ui-btn" onClick={addLine}>
            <Plus size={14} aria-hidden="true" /> Add item
          </button>
        </div>
        <ul className="space-y-3">
          {draft.lines.map((l, i) => (
            <li key={l.id} className="rounded-[0.7rem] border border-line bg-bg p-3">
              <div className="flex items-end gap-2">
                <Field label={`Item ${i + 1}`} className="flex-1">
                  <input className="ui-input" value={l.name} onChange={(e) => setLine(l.id, { name: e.target.value })} placeholder="Description" />
                </Field>
                <button type="button" className="ui-icon-btn" onClick={() => removeLine(l.id)} aria-label={`Remove item ${i + 1}`}>
                  <Trash size={15} aria-hidden="true" />
                </button>
              </div>
              <div className={cx('mt-2 grid grid-cols-3 gap-2', isIn ? '@md:grid-cols-6' : '@md:grid-cols-4')}>
                {isIn && kind !== 'cash-memo' && (
                  <Field label="HSN / SAC">
                    <input className="ui-input font-mono" inputMode="numeric" value={l.hsn} onChange={(e) => setLine(l.id, { hsn: e.target.value.replace(/[^0-9]/g, '').slice(0, 8) })} />
                  </Field>
                )}
                <Field label="Qty">
                  <NumberInput value={l.qty} onChange={(v) => setLine(l.id, { qty: v })} />
                </Field>
                {isIn && (
                  <Field label="Unit">
                    <select className="ui-input" value={l.unit} onChange={(e) => setLine(l.id, { unit: e.target.value })}>
                      {UNITS.map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  </Field>
                )}
                <Field label={cfg.valueOnly ? 'Value per unit' : 'Rate'}>
                  <NumberInput value={l.rate} onChange={(v) => setLine(l.id, { rate: v })} />
                </Field>
                {!cfg.valueOnly && (
                  <Field label="Disc. %">
                    <NumberInput value={l.discount} onChange={(v) => setLine(l.id, { discount: v })} />
                  </Field>
                )}
                {isIn && cfg.tax && (
                  <Field label="GST %">
                    <select className="ui-input" value={l.gst} onChange={(e) => setLine(l.id, { gst: Number(e.target.value) })}>
                      {[...GST_RATES, 0.25, 28, 12].sort((a, b) => a - b).map((r) => (
                        <option key={r} value={r}>
                          {r}%{r === 12 || r === 28 ? ' (old)' : ''}
                        </option>
                      ))}
                    </select>
                  </Field>
                )}
                {!isIn && cfg.tax && (
                  <label className="flex items-end gap-2 pb-2 text-[0.75rem] text-fg-2">
                    <input type="checkbox" checked={l.taxable} onChange={(e) => setLine(l.id, { taxable: e.target.checked })} className="size-4 accent-[var(--brand-ink)]" />
                    Taxable
                  </label>
                )}
              </div>
            </li>
          ))}
        </ul>
        {draft.lines.length === 0 && <p className="py-4 text-center text-fg-3">No items yet — add one to start.</p>}
      </section>

      <section className="ui-panel p-4">
        <Field label={kind === 'credit-note' ? 'Notes' : 'Terms & notes'}>
          <textarea className="ui-input !min-h-[4.5rem] resize-y" value={draft.terms} onChange={(e) => patch({ terms: e.target.value })} />
        </Field>
      </section>
    </div>
  );

  // ── Paper ──
  const th = 'px-2 py-1.5 text-left font-semibold';
  const td = 'px-2 py-1.5 align-top';
  const label = 'text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-[#63636b]';
  const rows: [string, number][] = [];
  if (gstTotals) {
    rows.push(['Taxable value', gstTotals.taxable]);
    if (interState) rows.push(['IGST', gstTotals.igst]);
    else rows.push(['CGST', gstTotals.cgst], ['SGST', gstTotals.sgst]);
    rows.push(['Round off', gstTotals.roundOff]);
  } else if (!isIn) {
    rows.push(['Subtotal', usSubtotal]);
    if (cfg.tax && num(draft.taxRate) > 0) rows.push([`${taxLabel} (${draft.taxRate}%)`, usTax]);
    if (cfg.tax && tax2Rate > 0) rows.push([`${draft.tax2Name} (${draft.tax2Rate}%)`, usTax2]);
    if (num(draft.shipping) > 0) rows.push(['Shipping', num(draft.shipping)]);
  }

  const paper = (
    <div ref={paperRef} className="inv-paper relative overflow-hidden rounded-[0.5rem] border border-line bg-white p-5 text-[0.7rem] leading-snug text-[#0e0e12] shadow-[var(--shadow-md)] @md:p-7">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[var(--brand)]" />
      {kind === 'receipt' && usBalance <= 0 && grandTotal > 0 && (
        <span aria-hidden="true" className="absolute right-8 top-24 rotate-[-14deg] rounded-md border-[3px] border-[#16a34a] px-3 py-1 text-[1.4rem] font-[900] tracking-[0.2em] text-[#16a34a] opacity-80">
          PAID
        </span>
      )}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex max-w-[62%] items-start gap-3">
          {profile.logo && (
            // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
            <img src={profile.logo} alt="" className="max-h-14 max-w-[7rem] object-contain" />
          )}
          <div>
            <p className="text-[1.05rem] font-[800] leading-tight tracking-[-0.02em]">{profile.name || 'Your business name'}</p>
            {profile.address && <p className="mt-1 whitespace-pre-line text-[#4a4a52]">{profile.address}</p>}
            <p className="mt-1 text-[#4a4a52]">
              {profile.taxId && (
                <>
                  {isIn ? 'GSTIN' : (TAX_ID_LABEL[currency] ?? 'Tax ID').replace(' (optional)', '')} <span className="font-mono">{profile.taxId}</span>
                </>
              )}
              {isIn && (
                <>
                  {profile.taxId ? ' · ' : ''}
                  {stateName(profile.state)} ({profile.state})
                </>
              )}
            </p>
            {(profile.email || profile.phone) && <p className="text-[#4a4a52]">{[profile.phone, profile.email].filter(Boolean).join(' · ')}</p>}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[0.95rem] font-[800] tracking-[0.08em] text-[var(--brand-ink)]">{title}</p>
          {kind === 'challan' && <p className="text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[#63636b]">{draft.extras.copy ?? COPIES[0]}</p>}
          <p className="mt-1 font-mono">{number}</p>
          <p className="text-[#4a4a52]">Date: {formatDocDate(draft.date, dateLocale)}</p>
          {cfg.date2 && draft.date2 && (
            <p className="text-[#4a4a52]">
              {cfg.date2}: {formatDocDate(draft.date2, dateLocale)}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-3 border-y border-[rgb(14_14_18/0.12)] py-3 sm:grid-cols-2">
        <div>
          <p className={label}>{cfg.party}</p>
          <p className="mt-1 font-[700]">{draft.party.name || '—'}</p>
          {draft.party.address && <p className="whitespace-pre-line text-[#4a4a52]">{draft.party.address}</p>}
          {draft.party.taxId && (
            <p className="text-[#4a4a52]">
              {isIn ? 'GSTIN' : (TAX_ID_LABEL[currency] ?? 'Tax ID').replace(' (optional)', '')} <span className="font-mono">{draft.party.taxId}</span>
            </p>
          )}
        </div>
        <div className="sm:text-right">
          {isIn && cfg.tax && (
            <>
              <p className={label}>{kind === 'purchase-order' ? 'Vendor state' : 'Place of supply'}</p>
              <p className="mt-1 font-[700]">
                {stateName(draft.party.state)} ({draft.party.state})
              </p>
              <p className="text-[#4a4a52]">{interState ? 'Inter-state · IGST' : 'Intra-state · CGST + SGST'}</p>
            </>
          )}
          {kind === 'challan' && (
            <>
              <p className={label}>Reason for transport</p>
              <p className="mt-1 font-[700]">{draft.extras.reason}</p>
              {draft.extras.vehicle && <p className="text-[#4a4a52]">Vehicle {draft.extras.vehicle}</p>}
              {draft.extras.transporter && <p className="text-[#4a4a52]">Transporter: {draft.extras.transporter}</p>}
            </>
          )}
          {kind === 'credit-note' && (
            <p className="mt-2 text-[#4a4a52]">
              Against invoice <span className="font-mono">{draft.extras.refInvoice || '—'}</span>
              {draft.extras.refDate && <> dated {formatDocDate(draft.extras.refDate)}</>} · Reason: {draft.extras.reason}
            </p>
          )}
          {kind === 'purchase-order' && draft.extras.shipTo && (
            <>
              <p className={cx(label, 'mt-2')}>Deliver to</p>
              <p className="whitespace-pre-line text-[#4a4a52]">{draft.extras.shipTo}</p>
            </>
          )}
          {kind === 'receipt' && (
            <>
              <p className={label}>Payment</p>
              <p className="mt-1 font-[700]">{draft.extras.method ?? METHODS[0]}</p>
              <p className="text-[#4a4a52]">Paid {fmt(usPaid)}</p>
            </>
          )}
        </div>
      </div>

      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Items">
        <table className="w-full min-w-[22rem] border-collapse tabular-nums">
          <thead>
            <tr className="bg-[#f1efe9] text-[0.62rem] uppercase tracking-[0.06em] text-[#4a4a52]">
              <th className={th}>#</th>
              <th className={th}>{isIn ? 'Item' : 'Description'}</th>
              {isIn && kind !== 'cash-memo' && <th className={th}>HSN/SAC</th>}
              <th className={cx(th, 'text-right')}>Qty</th>
              <th className={cx(th, 'text-right')}>{cfg.valueOnly ? 'Value/unit' : 'Rate'}</th>
              {gstTotals ? (
                <>
                  <th className={cx(th, 'text-right')}>Taxable</th>
                  <th className={cx(th, 'text-right')}>GST</th>
                </>
              ) : (
                <th className={cx(th, 'text-right')}>{cfg.valueOnly ? 'Value' : 'Amount'}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {draft.lines.map((l, i) => {
              const t = plainLines[i]!;
              return (
                <tr key={l.id} className="border-b border-[rgb(14_14_18/0.08)]">
                  <td className={td}>{i + 1}</td>
                  <td className={cx(td, 'font-medium')}>
                    {l.name || '—'}
                    {!isIn && l.taxable && num(draft.taxRate) > 0 && <span className="text-[#63636b]"> *</span>}
                    {t.discount > 0 && <span className="block text-[0.6rem] font-normal text-[#63636b]">Less {num(l.discount)}% discount ({fmt(t.discount)})</span>}
                  </td>
                  {isIn && kind !== 'cash-memo' && <td className={cx(td, 'font-mono')}>{l.hsn || '—'}</td>}
                  <td className={cx(td, 'text-right')}>
                    {l.qty || 0}
                    {l.unit ? ` ${l.unit}` : ''}
                  </td>
                  <td className={cx(td, 'text-right')}>{fmt(num(l.rate))}</td>
                  <td className={cx(td, 'text-right')}>{fmt(t.taxable)}</td>
                  {gstTotals && <td className={cx(td, 'text-right')}>{l.gst}%</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {!isIn && cfg.tax && num(draft.taxRate) > 0 && <p className="mt-1 text-[0.6rem] text-[#63636b]">* Taxable item</p>}

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        {isIn && (cfg.words || gstTotals) ? (
          <p className="max-w-[55%] pt-1 text-[#4a4a52]">
            <span className={cx(label, 'block')}>Amount in words</span>
            <span className="font-medium text-[#0e0e12]">{amountInWords(grandTotal)}</span>
          </p>
        ) : (
          <span />
        )}
        <dl className="ml-auto w-full max-w-[16rem] space-y-1 tabular-nums">
          {discountTotal > 0 && (
            <div className="flex justify-between gap-4 text-[#4a4a52]">
              <dt>Includes discounts of</dt>
              <dd>{fmt(discountTotal)}</dd>
            </div>
          )}
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="text-[#4a4a52]">{k}</dt>
              <dd>{fmt(v)}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4 border-t border-[rgb(14_14_18/0.2)] pt-1.5 text-[0.85rem] font-[800]">
            <dt>{kind === 'challan' ? 'Total value' : alt && kind === 'credit-note' ? 'Total debit' : kind === 'credit-note' ? 'Total credit' : 'Total'}</dt>
            <dd>{fmt(grandTotal)}</dd>
          </div>
          {!isIn && kind !== 'estimate' && usPaid > 0 && (
            <>
              <div className="flex justify-between gap-4 text-[#4a4a52]">
                <dt>Amount paid</dt>
                <dd>−{fmt(usPaid)}</dd>
              </div>
              <div className="flex justify-between gap-4 font-[800]">
                <dt>Balance due</dt>
                <dd>{fmt(Math.max(0, usBalance))}</dd>
              </div>
            </>
          )}
        </dl>
      </div>

      {cfg.hsnSummary && gstTotals && gstTotals.hsn.length > 0 && (
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="HSN / SAC summary">
          <p className={cx(label, 'mb-1')}>HSN / SAC summary</p>
          <table className="w-full min-w-[24rem] border-collapse tabular-nums">
            <thead>
              <tr className="bg-[#f1efe9] text-[0.62rem] uppercase tracking-[0.06em] text-[#4a4a52]">
                <th className={th}>HSN/SAC</th>
                <th className={cx(th, 'text-right')}>Taxable</th>
                <th className={cx(th, 'text-right')}>Rate</th>
                {interState ? (
                  <th className={cx(th, 'text-right')}>IGST</th>
                ) : (
                  <>
                    <th className={cx(th, 'text-right')}>CGST</th>
                    <th className={cx(th, 'text-right')}>SGST</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {gstTotals.hsn.map((r) => (
                <tr key={`${r.hsn}-${r.rate}`} className="border-b border-[rgb(14_14_18/0.08)]">
                  <td className={cx(td, 'font-mono')}>{r.hsn}</td>
                  <td className={cx(td, 'text-right')}>{inr(r.taxable)}</td>
                  <td className={cx(td, 'text-right')}>{r.rate}%</td>
                  {interState ? (
                    <td className={cx(td, 'text-right')}>{inr(r.igst)}</td>
                  ) : (
                    <>
                      <td className={cx(td, 'text-right')}>{inr(r.cgst)}</td>
                      <td className={cx(td, 'text-right')}>{inr(r.sgst)}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="space-y-2 text-[#4a4a52]">
          {draft.terms && (
            <div>
              <p className={label}>{kind === 'credit-note' ? 'Notes' : 'Terms'}</p>
              <p className="whitespace-pre-line">{draft.terms}</p>
            </div>
          )}
          {profile.payment && kind !== 'challan' && kind !== 'purchase-order' && kind !== 'receipt' && (
            <div>
              <p className={label}>Payment details</p>
              <p className="whitespace-pre-line">{profile.payment}</p>
            </div>
          )}
        </div>
        <div className="text-right">
          <p className="font-[700]">For {profile.name || 'Your business name'}</p>
          <p className="mt-8 border-t border-[rgb(14_14_18/0.25)] pt-1 text-[#63636b]">Authorised signatory</p>
        </div>
      </div>
      <p className="mt-4 text-center text-[0.6rem] text-[#63636b]">{cfg.note}</p>
    </div>
  );

  return (
    <ToolFrame className="!p-0">
      <div className="sticky top-[4.5rem] z-10 flex flex-wrap items-center gap-2 rounded-t-[var(--radius-lg)] border-b border-line bg-surface px-4 py-2.5">
        <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] text-fg-3">
          No.
          <input
            className="ui-input !min-h-0 w-16 py-1 tabular-nums"
            inputMode="numeric"
            value={draft.seq}
            onChange={(e) => patch({ seq: Math.max(1, Number.parseInt(e.target.value.replace(/\D/g, ''), 10) || 1) })}
            aria-label="Document number"
          />
        </label>
        <span className="ui-chip ui-brand font-mono">{number}</span>
        <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] text-fg-3">
          Date
          <input type="date" className="ui-input !min-h-0 w-auto py-1" value={draft.date} onChange={(e) => e.target.value && patch({ date: e.target.value })} />
        </label>
        {cfg.date2 && (
          <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] text-fg-3">
            {cfg.date2}
            <input type="date" className="ui-input !min-h-0 w-auto py-1" value={draft.date2} onChange={(e) => patch({ date2: e.target.value })} />
          </label>
        )}
        <div className="ml-auto flex flex-wrap gap-2">
          <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setDraft((d) => sampleDraft(kind, market, d.seq, locale))}>
            <RotateCcw size={14} aria-hidden="true" /> Sample
          </button>
          <button type="button" className="ui-btn ui-btn-ghost" onClick={newDocument}>
            <FilePlus size={14} aria-hidden="true" /> New
          </button>
          <button type="button" className="ui-btn" onClick={() => printNode(paperRef.current)}>
            <Printer size={14} aria-hidden="true" /> Print / Save PDF
          </button>
        </div>
      </div>
      <div className="grid gap-5 p-3 sm:p-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @4xl:p-5">
        {editor}
        <div className="min-w-0">
          <div className="@container @4xl:sticky @4xl:top-32">
            <p className="mb-2 flex items-center justify-between text-[0.72rem] text-fg-3">
              <span className="font-semibold">Live preview</span>
              <span>Saved on this device only</span>
            </p>
            {paper}
          </div>
        </div>
      </div>
    </ToolFrame>
  );
}
