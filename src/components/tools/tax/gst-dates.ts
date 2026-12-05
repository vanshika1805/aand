/**
 * GST return due dates (D-083) — the dates in the CGST Act and rules as they stand; the government sometimes extends
 * them by notification, and dates on holidays are not moved automatically.
 *
 * Monthly filers: GSTR-1 on the 11th and GSTR-3B on the 20th of the next month.
 * QRMP (turnover up to ₹5 crore, quarterly): IFF (optional) on the 13th and PMT-06 tax payment on the 25th after
 * months 1 and 2; GSTR-1 on the 13th and GSTR-3B on the 22nd or 24th (by state) after the quarter.
 * Composition: CMP-08 on the 18th after the quarter; GSTR-4 on 30 April after the year.
 * Annual: GSTR-9 (required above ₹2 crore turnover) and GSTR-9C (above ₹5 crore) by 31 December after the year.
 */

export type Scheme = 'monthly' | 'qrmp' | 'composition';

/** States whose QRMP GSTR-3B is due on the 22nd; all others file by the 24th. */
export const QRMP_22: string[] = ['22', '23', '24', '25', '26', '27', '29', '30', '31', '32', '33', '34', '35', '36', '37'];

export interface DueItem {
  date: string; // YYYY-MM-DD
  form: string;
  period: string;
  what: string;
  optional?: boolean;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
/** Financial year label for a month: (2026, 4) → "2026-27" */
export const fyOf = (y: number, m: number) => {
  const s = m >= 4 ? y : y - 1;
  return `${s}-${String((s + 1) % 100).padStart(2, '0')}`;
};
const quarterLabel = (y: number, m: number) => {
  // m = last month of the quarter
  const start = ((m - 3 + 12) % 12) + 1;
  return `${MONTHS[start - 1]}–${MONTHS[m - 1]} ${y}`;
};

/** Every due date falling in the given month (y, m), for the chosen setup. */
export function dueInMonth(y: number, m: number, scheme: Scheme, state: string, aato: number): DueItem[] {
  const out: DueItem[] = [];
  const py = m === 1 ? y - 1 : y;
  const pm = m === 1 ? 12 : m - 1; // the return period (previous month)
  const periodName = `${MONTHS[pm - 1]} ${py}`;
  const quarterEnd = pm === 3 || pm === 6 || pm === 9 || pm === 12;
  if (scheme === 'monthly') {
    out.push({ date: iso(y, m, 11), form: 'GSTR-1', period: periodName, what: 'Outward supplies (sales) for the month' });
    out.push({ date: iso(y, m, 20), form: 'GSTR-3B', period: periodName, what: 'Summary return and tax payment for the month' });
  } else if (scheme === 'qrmp') {
    if (quarterEnd) {
      out.push({ date: iso(y, m, 13), form: 'GSTR-1', period: quarterLabel(py, pm), what: 'Outward supplies for the quarter' });
      out.push({ date: iso(y, m, QRMP_22.includes(state) ? 22 : 24), form: 'GSTR-3B', period: quarterLabel(py, pm), what: 'Quarterly summary return and tax payment' });
    } else {
      out.push({ date: iso(y, m, 13), form: 'IFF', period: periodName, what: 'B2B invoices for the month (optional)', optional: true });
      out.push({ date: iso(y, m, 25), form: 'PMT-06', period: periodName, what: 'Tax payment for the month' });
    }
  } else if (quarterEnd) {
    out.push({ date: iso(y, m, 18), form: 'CMP-08', period: quarterLabel(py, pm), what: 'Composition tax statement and payment' });
  }
  if (scheme === 'composition' && m === 4) out.push({ date: iso(y, 4, 30), form: 'GSTR-4', period: `FY ${fyOf(y - 1, 4)}`, what: 'Annual return for composition dealers' });
  if (scheme !== 'composition' && m === 12) {
    const fy = fyOf(y - 1, 4);
    out.push({ date: iso(y, 12, 31), form: 'GSTR-9', period: `FY ${fy}`, what: aato > 2 ? 'Annual return' : 'Annual return (optional up to ₹2 crore turnover)', optional: aato <= 2 });
    if (aato > 5) out.push({ date: iso(y, 12, 31), form: 'GSTR-9C', period: `FY ${fy}`, what: 'Reconciliation statement (above ₹5 crore)' });
  }
  return out;
}

/** Due dates from `fromIso` for the next `months` months, in date order. */
export function upcoming(fromIso: string, months: number, scheme: Scheme, state: string, aato: number): DueItem[] {
  const [y0, m0] = fromIso.split('-').map(Number) as [number, number];
  const items: DueItem[] = [];
  for (let i = 0; i <= months; i++) {
    const t = m0 - 1 + i;
    const y = y0 + Math.floor(t / 12);
    const m = (t % 12) + 1;
    items.push(...dueInMonth(y, m, scheme, state, aato));
  }
  return items.filter((d) => d.date >= fromIso).sort((a, b) => a.date.localeCompare(b.date));
}

/** Default due date for one return period, used by the late fee calculator. */
export function dueDateFor(form: 'GSTR-3B' | 'GSTR-1' | 'GSTR-9' | 'GSTR-4', periodYm: string, quarterly: boolean, state: string): string {
  const [y, m] = periodYm.split('-').map(Number) as [number, number];
  if (form === 'GSTR-9') {
    // periodYm is any month in the financial year
    const fyStart = m >= 4 ? y : y - 1;
    return iso(fyStart + 1, 12, 31);
  }
  if (form === 'GSTR-4') {
    const fyStart = m >= 4 ? y : y - 1;
    return iso(fyStart + 1, 4, 30);
  }
  // Month after the period (or after the quarter's last month)
  let pm = m;
  if (quarterly) pm = Math.ceil(m / 3) * 3;
  const ny = pm === 12 ? y + 1 : y;
  const nm = pm === 12 ? 1 : pm + 1;
  if (form === 'GSTR-1') return iso(ny, nm, quarterly ? 13 : 11);
  return iso(ny, nm, quarterly ? (QRMP_22.includes(state) ? 22 : 24) : 20);
}
