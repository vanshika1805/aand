/**
 * GST rules for the billing prototype: state codes, GSTIN check, tax split, amount in words.
 * Pure functions — no React — so they are easy to test.
 */

/** GST state / UT codes (first two digits of a GSTIN). */
export const GST_STATES: { code: string; name: string }[] = [
  { code: '01', name: 'Jammu and Kashmir' },
  { code: '02', name: 'Himachal Pradesh' },
  { code: '03', name: 'Punjab' },
  { code: '04', name: 'Chandigarh' },
  { code: '05', name: 'Uttarakhand' },
  { code: '06', name: 'Haryana' },
  { code: '07', name: 'Delhi' },
  { code: '08', name: 'Rajasthan' },
  { code: '09', name: 'Uttar Pradesh' },
  { code: '10', name: 'Bihar' },
  { code: '11', name: 'Sikkim' },
  { code: '12', name: 'Arunachal Pradesh' },
  { code: '13', name: 'Nagaland' },
  { code: '14', name: 'Manipur' },
  { code: '15', name: 'Mizoram' },
  { code: '16', name: 'Tripura' },
  { code: '17', name: 'Meghalaya' },
  { code: '18', name: 'Assam' },
  { code: '19', name: 'West Bengal' },
  { code: '20', name: 'Jharkhand' },
  { code: '21', name: 'Odisha' },
  { code: '22', name: 'Chhattisgarh' },
  { code: '23', name: 'Madhya Pradesh' },
  { code: '24', name: 'Gujarat' },
  { code: '26', name: 'Dadra and Nagar Haveli and Daman and Diu' },
  { code: '27', name: 'Maharashtra' },
  { code: '29', name: 'Karnataka' },
  { code: '30', name: 'Goa' },
  { code: '31', name: 'Lakshadweep' },
  { code: '32', name: 'Kerala' },
  { code: '33', name: 'Tamil Nadu' },
  { code: '34', name: 'Puducherry' },
  { code: '35', name: 'Andaman and Nicobar Islands' },
  { code: '36', name: 'Telangana' },
  { code: '37', name: 'Andhra Pradesh' },
  { code: '38', name: 'Ladakh' },
  { code: '97', name: 'Other Territory' },
];

export function stateName(code: string): string {
  return GST_STATES.find((s) => s.code === code)?.name ?? '—';
}

/** GST slabs in use since 22 Sep 2025 (plus 3% for gold and silver). */
export const GST_RATES = [0, 3, 5, 18, 40];

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

/** The 15th character of a GSTIN, computed from the first 14 (Luhn mod 36). */
export function gstinCheckChar(first14: string): string {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const product = CHARS.indexOf(first14[i]!) * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(product / 36) + (product % 36);
  }
  return CHARS[(36 - (sum % 36)) % 36]!;
}

export type GstinCheck =
  | { status: 'empty' }
  | { status: 'typing'; message: string }
  | { status: 'invalid'; message: string }
  | { status: 'valid'; state: string };

export function checkGstin(raw: string): GstinCheck {
  const value = raw.trim().toUpperCase();
  if (!value) return { status: 'empty' };
  if (value.length < 15) return { status: 'typing', message: `${15 - value.length} more characters` };
  if (value.length > 15) return { status: 'invalid', message: 'A GSTIN has 15 characters' };
  if (!GSTIN_PATTERN.test(value)) return { status: 'invalid', message: 'Format: state code, PAN, entity number, Z, check digit' };
  const state = value.slice(0, 2);
  if (!GST_STATES.some((s) => s.code === state)) return { status: 'invalid', message: `${state} is not a GST state code` };
  if (gstinCheckChar(value.slice(0, 14)) !== value[14]) return { status: 'invalid', message: 'Check digit doesn’t match — a typo?' };
  return { status: 'valid', state };
}

/** Financial year label for a date: 2026-10-15 → "2026-27" (the year starts on 1 April). */
export function financialYear(isoDate: string): string {
  const [y, m] = isoDate.split('-').map(Number) as [number, number];
  const start = m >= 4 ? y : y - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`;
}

export interface LineInput {
  qty: string;
  rate: string;
  discount: string;
  gst: number;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const toNum = (s: string) => {
  const n = Number.parseFloat(s);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export interface LineTotals {
  gross: number;
  discount: number;
  taxable: number;
  tax: number;
  total: number;
}

export function lineTotals(line: LineInput): LineTotals {
  const gross = round2(toNum(line.qty) * toNum(line.rate));
  const discount = round2((gross * Math.min(toNum(line.discount), 100)) / 100);
  const taxable = round2(gross - discount);
  const tax = round2((taxable * line.gst) / 100);
  return { gross, discount, taxable, tax, total: round2(taxable + tax) };
}

export interface HsnRow {
  hsn: string;
  rate: number;
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
}

export interface InvoiceTotals {
  lines: LineTotals[];
  taxable: number;
  discount: number;
  cgst: number;
  sgst: number;
  igst: number;
  roundOff: number;
  total: number;
  hsn: HsnRow[];
}

/** Totals for a whole invoice. Same state → CGST + SGST (half each); different states → IGST. */
export function invoiceTotals(lines: (LineInput & { hsn: string })[], interState: boolean): InvoiceTotals {
  const per = lines.map(lineTotals);
  const hsn = new Map<string, HsnRow>();
  let taxable = 0;
  let discount = 0;
  let cgst = 0;
  let sgst = 0;
  let igst = 0;
  per.forEach((t, i) => {
    const line = lines[i]!;
    const half = round2(t.tax / 2);
    const c = interState ? 0 : half;
    const s = interState ? 0 : round2(t.tax - half);
    const g = interState ? t.tax : 0;
    taxable += t.taxable;
    discount += t.discount;
    cgst += c;
    sgst += s;
    igst += g;
    const key = `${line.hsn.trim() || '—'}|${line.gst}`;
    const row = hsn.get(key) ?? { hsn: line.hsn.trim() || '—', rate: line.gst, taxable: 0, cgst: 0, sgst: 0, igst: 0 };
    row.taxable = round2(row.taxable + t.taxable);
    row.cgst = round2(row.cgst + c);
    row.sgst = round2(row.sgst + s);
    row.igst = round2(row.igst + g);
    hsn.set(key, row);
  });
  const exact = round2(taxable + cgst + sgst + igst);
  const total = Math.round(exact);
  return {
    lines: per,
    taxable: round2(taxable),
    discount: round2(discount),
    cgst: round2(cgst),
    sgst: round2(sgst),
    igst: round2(igst),
    roundOff: round2(total - exact),
    total,
    hsn: [...hsn.values()].filter((r) => r.taxable > 0),
  };
}

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigits(n: number): string {
  if (n < 20) return ONES[n]!;
  return TENS[Math.floor(n / 10)]! + (n % 10 ? ` ${ONES[n % 10]}` : '');
}

function threeDigits(n: number): string {
  const h = Math.floor(n / 100);
  const rest = n % 100;
  return [h ? `${ONES[h]} Hundred` : '', rest ? twoDigits(rest) : ''].filter(Boolean).join(' ');
}

/** Whole number in Indian words: 1234567 → "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven". */
export function indianWords(value: number): string {
  let n = Math.floor(Math.abs(value));
  if (n === 0) return 'Zero';
  const crore = Math.floor(n / 1e7);
  n %= 1e7;
  const lakh = Math.floor(n / 1e5);
  n %= 1e5;
  const thousand = Math.floor(n / 1e3);
  n %= 1e3;
  return [
    crore ? `${indianWords(crore)} Crore` : '',
    lakh ? `${twoDigits(lakh)} Lakh` : '',
    thousand ? `${twoDigits(thousand)} Thousand` : '',
    n ? threeDigits(n) : '',
  ]
    .filter(Boolean)
    .join(' ');
}

/** 125000.5 → "Rupees One Lakh Twenty Five Thousand and Fifty Paise Only" */
export function amountInWords(amount: number): string {
  const rupees = Math.floor(amount);
  const paise = Math.round((amount - rupees) * 100);
  return `Rupees ${indianWords(rupees)}${paise ? ` and ${twoDigits(paise)} Paise` : ''} Only`;
}
