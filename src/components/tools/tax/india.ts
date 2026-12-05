/**
 * Indian income tax for tax year 2026-27 (the first year under the Income-tax Act, 2025; Budget 2026 left the slabs
 * unchanged). D-083. Used by the income tax, CTC-to-in-hand and HRA calculators.
 *
 * New regime: 0–4L nil, 5% to 8L, 10% to 12L, 15% to 16L, 20% to 20L, 25% to 24L, 30% above; rebate up to ₹60,000
 * when total income ≤ ₹12 lakh, with marginal relief just above; standard deduction ₹75,000; surcharge capped at 25%.
 * Old regime: exemption ₹2.5L (₹3L at 60–79, ₹5L at 80+), 5% to 5L, 20% to 10L, 30% above; rebate up to ₹12,500
 * when total income ≤ ₹5 lakh; standard deduction ₹50,000. Surcharge 10% / 15% / 25% / 37% above ₹50L / 1Cr / 2Cr /
 * 5Cr (new regime stops at 25%), with marginal relief. Health & education cess 4%.
 */

export type Regime = 'new' | 'old';
export type AgeGroup = 'below60' | '60to79' | '80plus';

export const TAX_YEAR = '2026-27';
export const STD_DEDUCTION: Record<Regime, number> = { new: 75_000, old: 50_000 };
export const REBATE_LIMIT: Record<Regime, { income: number; max: number }> = { new: { income: 12_00_000, max: 60_000 }, old: { income: 5_00_000, max: 12_500 } };

/** [upper limit of the band, rate] */
export type Slab = [number, number];

export const NEW_SLABS: Slab[] = [
  [4_00_000, 0],
  [8_00_000, 0.05],
  [12_00_000, 0.1],
  [16_00_000, 0.15],
  [20_00_000, 0.2],
  [24_00_000, 0.25],
  [Infinity, 0.3],
];

export function oldSlabs(age: AgeGroup): Slab[] {
  const exempt = age === '80plus' ? 5_00_000 : age === '60to79' ? 3_00_000 : 2_50_000;
  return [
    [exempt, 0],
    [5_00_000, 0.05],
    [10_00_000, 0.2],
    [Infinity, 0.3],
  ];
}

export function slabsFor(regime: Regime, age: AgeGroup): Slab[] {
  return regime === 'new' ? NEW_SLABS : oldSlabs(age);
}

export interface Band {
  from: number;
  to: number;
  rate: number;
  tax: number;
}

export function slabTax(income: number, slabs: Slab[]): { tax: number; bands: Band[] } {
  let prev = 0;
  let tax = 0;
  const bands: Band[] = [];
  for (const [limit, rate] of slabs) {
    if (limit <= prev) continue; // zero-width band (e.g. the 5% band for 80+ in the old regime)
    const taxable = Math.max(0, Math.min(income, limit) - prev);
    const t = taxable * rate;
    bands.push({ from: prev, to: limit, rate, tax: t });
    tax += t;
    prev = limit;
    if (income <= limit) break;
  }
  return { tax, bands };
}

export interface TaxResult {
  income: number;
  slab: number;
  bands: Band[];
  /** Rebate, or marginal relief just above the rebate limit (new regime) */
  rebate: number;
  rebateLabel: string;
  surcharge: number;
  surchargeRate: number;
  cess: number;
  total: number;
}

function baseAfterRebate(income: number, regime: Regime, age: AgeGroup) {
  const { tax, bands } = slabTax(income, slabsFor(regime, age));
  const limit = REBATE_LIMIT[regime];
  let rebate = 0;
  let rebateLabel = 'Rebate';
  if (income <= limit.income) rebate = Math.min(tax, limit.max);
  else if (regime === 'new' && tax > income - limit.income) {
    // Marginal relief: tax cannot exceed the income above ₹12 lakh.
    rebate = tax - (income - limit.income);
    rebateLabel = 'Marginal relief';
  }
  return { slab: tax, bands, rebate, rebateLabel, after: tax - rebate };
}

const SURCHARGE: { above: number; rate: number }[] = [
  { above: 5_00_00_000, rate: 0.37 },
  { above: 2_00_00_000, rate: 0.25 },
  { above: 1_00_00_000, rate: 0.15 },
  { above: 50_00_000, rate: 0.1 },
];

function surchargeRate(income: number, regime: Regime): number {
  const s = SURCHARGE.find((x) => income > x.above);
  if (!s) return 0;
  return regime === 'new' ? Math.min(s.rate, 0.25) : s.rate;
}

/** Income tax on total income (after deductions) for an individual. Special-rate income (capital gains) is not covered. */
export function incomeTax(income: number, regime: Regime, age: AgeGroup = 'below60'): TaxResult {
  const inc = Math.max(0, Math.round(income));
  const base = baseAfterRebate(inc, regime, age);
  const rate = surchargeRate(inc, regime);
  let surcharge = base.after * rate;
  if (rate > 0) {
    // Marginal relief: tax + surcharge may not exceed the tax at the threshold plus the income above it.
    const threshold = SURCHARGE.find((x) => inc > x.above && (regime === 'old' || x.rate <= 0.25))!.above;
    const atT = baseAfterRebate(threshold, regime, age).after;
    const capped = atT * (1 + surchargeRate(threshold, regime)) + (inc - threshold);
    if (base.after + surcharge > capped) surcharge = Math.max(0, capped - base.after);
  }
  const cess = (base.after + surcharge) * 0.04;
  return {
    income: inc,
    slab: base.slab,
    bands: base.bands,
    rebate: base.rebate,
    rebateLabel: base.rebateLabel,
    surcharge,
    surchargeRate: rate,
    cess,
    total: Math.round(base.after + surcharge + cess),
  };
}

/** The 50% HRA cities from tax year 2026-27 (Income-tax Rules, 2026); before that only the first four. */
export const HRA_METROS_2026 = ['Mumbai', 'Delhi', 'Kolkata', 'Chennai', 'Bengaluru', 'Hyderabad', 'Pune', 'Ahmedabad'];
export const HRA_METROS_OLD = ['Mumbai', 'Delhi', 'Kolkata', 'Chennai'];

/** HRA exemption (old regime): the least of HRA received, rent − 10% of salary, and 50% / 40% of salary. Annual figures. */
export function hraExemption(salary: number, hra: number, rent: number, metro: boolean) {
  const a = Math.max(0, hra);
  const b = Math.max(0, rent - 0.1 * salary);
  const c = (metro ? 0.5 : 0.4) * salary;
  const exempt = Math.max(0, Math.min(a, b, c));
  return { a, b, c, exempt, taxable: Math.max(0, hra - exempt) };
}
