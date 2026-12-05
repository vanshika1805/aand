/**
 * US states (D-083): sales tax rates as of 1 January 2026 (Tax Foundation, "State and Local Sales Tax Rates, 2026":
 * state rate, population-weighted average local rate, combined) and whether the state taxes wages.
 * No income tax on wages in 2026: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas,
 * Washington and Wyoming.
 */

export interface UsState {
  code: string;
  name: string;
  state: number;
  local: number;
  combined: number;
  noWageTax?: boolean;
  note?: string;
}

export const SALES_TAX_DATE = '1 January 2026';

export const US_STATES: UsState[] = [
  { code: 'AL', name: 'Alabama', state: 4, local: 5.46, combined: 9.46 },
  { code: 'AK', name: 'Alaska', state: 0, local: 1.82, combined: 1.82, noWageTax: true, note: 'No state sales tax; some cities and boroughs charge local tax (up to 7.85%).' },
  { code: 'AZ', name: 'Arizona', state: 5.6, local: 2.92, combined: 8.52 },
  { code: 'AR', name: 'Arkansas', state: 6.5, local: 2.96, combined: 9.46 },
  { code: 'CA', name: 'California', state: 7.25, local: 1.74, combined: 8.99, note: 'The 7.25% state rate includes a 1.25% statewide local add-on.' },
  { code: 'CO', name: 'Colorado', state: 2.9, local: 4.99, combined: 7.89 },
  { code: 'CT', name: 'Connecticut', state: 6.35, local: 0, combined: 6.35 },
  { code: 'DE', name: 'Delaware', state: 0, local: 0, combined: 0, note: 'No sales tax.' },
  { code: 'DC', name: 'District of Columbia', state: 6, local: 0, combined: 6 },
  { code: 'FL', name: 'Florida', state: 6, local: 0.98, combined: 6.98, noWageTax: true },
  { code: 'GA', name: 'Georgia', state: 4, local: 3.49, combined: 7.49 },
  { code: 'HI', name: 'Hawaii', state: 4, local: 0.5, combined: 4.5, note: 'Hawaii’s general excise tax is charged on businesses and usually passed on.' },
  { code: 'ID', name: 'Idaho', state: 6, local: 0.03, combined: 6.03 },
  { code: 'IL', name: 'Illinois', state: 6.25, local: 2.71, combined: 8.96 },
  { code: 'IN', name: 'Indiana', state: 7, local: 0, combined: 7 },
  { code: 'IA', name: 'Iowa', state: 6, local: 0.94, combined: 6.94 },
  { code: 'KS', name: 'Kansas', state: 6.5, local: 2.19, combined: 8.69 },
  { code: 'KY', name: 'Kentucky', state: 6, local: 0, combined: 6 },
  { code: 'LA', name: 'Louisiana', state: 5, local: 5.11, combined: 10.11 },
  { code: 'ME', name: 'Maine', state: 5.5, local: 0, combined: 5.5 },
  { code: 'MD', name: 'Maryland', state: 6, local: 0, combined: 6 },
  { code: 'MA', name: 'Massachusetts', state: 6.25, local: 0, combined: 6.25 },
  { code: 'MI', name: 'Michigan', state: 6, local: 0, combined: 6 },
  { code: 'MN', name: 'Minnesota', state: 6.875, local: 1.26, combined: 8.14 },
  { code: 'MS', name: 'Mississippi', state: 7, local: 0.06, combined: 7.06 },
  { code: 'MO', name: 'Missouri', state: 4.225, local: 4.22, combined: 8.44 },
  { code: 'MT', name: 'Montana', state: 0, local: 0, combined: 0, note: 'No general sales tax; some resort areas charge local taxes.' },
  { code: 'NE', name: 'Nebraska', state: 5.5, local: 1.48, combined: 6.98 },
  { code: 'NV', name: 'Nevada', state: 6.85, local: 1.39, combined: 8.24, noWageTax: true },
  { code: 'NH', name: 'New Hampshire', state: 0, local: 0, combined: 0, noWageTax: true, note: 'No general sales tax (meals and rooms are taxed separately).' },
  { code: 'NJ', name: 'New Jersey', state: 6.625, local: -0.02, combined: 6.6, note: 'Salem County collects a reduced rate.' },
  { code: 'NM', name: 'New Mexico', state: 4.875, local: 2.79, combined: 7.67, note: 'New Mexico charges a gross receipts tax rather than a sales tax.' },
  { code: 'NY', name: 'New York', state: 4, local: 4.54, combined: 8.54 },
  { code: 'NC', name: 'North Carolina', state: 4.75, local: 2.25, combined: 7 },
  { code: 'ND', name: 'North Dakota', state: 5, local: 2.09, combined: 7.09 },
  { code: 'OH', name: 'Ohio', state: 5.75, local: 1.54, combined: 7.29 },
  { code: 'OK', name: 'Oklahoma', state: 4.5, local: 4.56, combined: 9.06 },
  { code: 'OR', name: 'Oregon', state: 0, local: 0, combined: 0, note: 'No sales tax.' },
  { code: 'PA', name: 'Pennsylvania', state: 6, local: 0.34, combined: 6.34 },
  { code: 'RI', name: 'Rhode Island', state: 7, local: 0, combined: 7 },
  { code: 'SC', name: 'South Carolina', state: 6, local: 1.49, combined: 7.49 },
  { code: 'SD', name: 'South Dakota', state: 4.2, local: 1.91, combined: 6.11, noWageTax: true },
  { code: 'TN', name: 'Tennessee', state: 7, local: 2.61, combined: 9.61, noWageTax: true },
  { code: 'TX', name: 'Texas', state: 6.25, local: 1.95, combined: 8.2, noWageTax: true },
  { code: 'UT', name: 'Utah', state: 6.1, local: 1.32, combined: 7.42, note: 'The state rate includes a 1.25% statewide local add-on.' },
  { code: 'VT', name: 'Vermont', state: 6, local: 0.39, combined: 6.39 },
  { code: 'VA', name: 'Virginia', state: 5.3, local: 0.47, combined: 5.77, note: 'The state rate includes a 1% statewide local add-on.' },
  { code: 'WA', name: 'Washington', state: 6.5, local: 3.01, combined: 9.51, noWageTax: true },
  { code: 'WV', name: 'West Virginia', state: 6, local: 0.59, combined: 6.59 },
  { code: 'WI', name: 'Wisconsin', state: 5, local: 0.72, combined: 5.72 },
  { code: 'WY', name: 'Wyoming', state: 4, local: 1.56, combined: 5.56, noWageTax: true },
];
