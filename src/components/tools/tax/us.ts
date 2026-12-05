/**
 * US federal figures for tax year 2026 (IRS Rev. Proc. 2025-32 via IR-2025-103 and Tax Foundation; SSA wage base).
 * D-083. Used by the paycheck and self-employment tax calculators.
 */

export type Filing = 'single' | 'mfj' | 'hoh';
export const TAX_YEAR_US = 2026;

export const FILING_LABEL: Record<Filing, string> = { single: 'Single', mfj: 'Married filing jointly', hoh: 'Head of household' };

export const STD_DEDUCTION_2026: Record<Filing, number> = { single: 16_100, mfj: 32_200, hoh: 24_150 };

/** [upper limit, rate] — 2026 ordinary income brackets */
export const BRACKETS_2026: Record<Filing, [number, number][]> = {
  single: [
    [12_400, 0.1],
    [50_400, 0.12],
    [105_700, 0.22],
    [201_775, 0.24],
    [256_225, 0.32],
    [640_600, 0.35],
    [Infinity, 0.37],
  ],
  mfj: [
    [24_800, 0.1],
    [100_800, 0.12],
    [211_400, 0.22],
    [403_550, 0.24],
    [512_450, 0.32],
    [768_700, 0.35],
    [Infinity, 0.37],
  ],
  hoh: [
    [17_700, 0.1],
    [67_450, 0.12],
    [105_700, 0.22],
    [201_750, 0.24],
    [256_200, 0.32],
    [640_600, 0.35],
    [Infinity, 0.37],
  ],
};

export const SS_WAGE_BASE_2026 = 184_500;
export const SS_RATE = 0.062;
export const MEDICARE_RATE = 0.0145;
export const ADDITIONAL_MEDICARE = 0.009;
/** Additional Medicare tax applies above these (not indexed). Employers withhold it on wages over $200,000. */
export const ADDITIONAL_MEDICARE_THRESHOLD: Record<Filing, number> = { single: 200_000, mfj: 250_000, hoh: 200_000 };
export const QBI_THRESHOLD_2026: Record<Filing, number> = { single: 201_775, mfj: 403_500, hoh: 201_775 };
export const CHILD_TAX_CREDIT_2026 = 2_200;
export const OTHER_DEPENDENT_CREDIT = 500;

export function federalTax(taxable: number, filing: Filing): { tax: number; marginal: number; bands: { from: number; to: number; rate: number; tax: number }[] } {
  let prev = 0;
  let tax = 0;
  let marginal = 0.1;
  const bands: { from: number; to: number; rate: number; tax: number }[] = [];
  const t = Math.max(0, taxable);
  for (const [limit, rate] of BRACKETS_2026[filing]) {
    const part = Math.max(0, Math.min(t, limit) - prev);
    if (part > 0 || bands.length === 0) {
      bands.push({ from: prev, to: limit, rate, tax: part * rate });
      tax += part * rate;
      marginal = rate;
    }
    prev = limit;
    if (t <= limit) break;
  }
  return { tax, marginal, bands };
}
