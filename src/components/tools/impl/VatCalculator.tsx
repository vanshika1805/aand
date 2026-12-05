'use client';

import { useState } from 'react';
import { ArrowDownUp } from 'lucide-react';
import { cx } from '@/lib/utils';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num } from '../kit';

/**
 * VAT calculator (D-087): add or remove VAT/GST at a country's standard or reduced rate — UK, UAE, Saudi Arabia,
 * Gulf states, major EU countries, Australia, New Zealand, Singapore, South Africa, Switzerland and Japan — with
 * the registration threshold where it helps. Rates as of November 2026.
 */

interface Country {
  code: string;
  name: string;
  tax: string;
  currency: string;
  standard: number;
  reduced: { rate: number; note: string }[];
  threshold?: string;
}

export const VAT_COUNTRIES: Country[] = [
  { code: 'GB', name: 'United Kingdom', tax: 'VAT', currency: 'GBP', standard: 20, reduced: [{ rate: 5, note: 'Home energy, children’s car seats' }, { rate: 0, note: 'Most food, books, children’s clothes' }], threshold: 'Register once taxable turnover passes £90,000 in 12 months.' },
  { code: 'AE', name: 'United Arab Emirates', tax: 'VAT', currency: 'AED', standard: 5, reduced: [{ rate: 0, note: 'Exports, international transport, some education and healthcare' }], threshold: 'Registration is mandatory above AED 375,000 of taxable supplies a year (voluntary from AED 187,500).' },
  { code: 'SA', name: 'Saudi Arabia', tax: 'VAT', currency: 'SAR', standard: 15, reduced: [{ rate: 0, note: 'Exports, international transport, some medicines' }], threshold: 'Registration is mandatory above SAR 375,000 of taxable supplies a year.' },
  { code: 'BH', name: 'Bahrain', tax: 'VAT', currency: 'BHD', standard: 10, reduced: [{ rate: 0, note: 'Basic food items, exports' }] },
  { code: 'OM', name: 'Oman', tax: 'VAT', currency: 'OMR', standard: 5, reduced: [{ rate: 0, note: 'Basic food, healthcare, education' }] },
  { code: 'IE', name: 'Ireland', tax: 'VAT', currency: 'EUR', standard: 23, reduced: [{ rate: 13.5, note: 'Building services, repairs, some fuels' }, { rate: 9, note: 'Restaurant and catering food, hairdressing (from 1 July 2026), gas and electricity, newspapers' }, { rate: 0, note: 'Most food, children’s clothes, books' }] },
  { code: 'DE', name: 'Germany', tax: 'VAT (MwSt)', currency: 'EUR', standard: 19, reduced: [{ rate: 7, note: 'Food — including restaurant meals since 1 January 2026, not drinks — books, public transport' }] },
  { code: 'FR', name: 'France', tax: 'VAT (TVA)', currency: 'EUR', standard: 20, reduced: [{ rate: 10, note: 'Restaurants, transport' }, { rate: 5.5, note: 'Food, books, energy' }] },
  { code: 'NL', name: 'Netherlands', tax: 'VAT (BTW)', currency: 'EUR', standard: 21, reduced: [{ rate: 9, note: 'Food, medicines, books' }] },
  { code: 'ES', name: 'Spain', tax: 'VAT (IVA)', currency: 'EUR', standard: 21, reduced: [{ rate: 10, note: 'Restaurants, transport' }, { rate: 4, note: 'Bread, milk, books, medicines' }] },
  { code: 'IT', name: 'Italy', tax: 'VAT (IVA)', currency: 'EUR', standard: 22, reduced: [{ rate: 10, note: 'Restaurants, hotels' }, { rate: 4, note: 'Basic food, books' }] },
  { code: 'AU', name: 'Australia', tax: 'GST', currency: 'AUD', standard: 10, reduced: [{ rate: 0, note: 'Basic food, health, education' }], threshold: 'Register once GST turnover reaches A$75,000 a year.' },
  { code: 'NZ', name: 'New Zealand', tax: 'GST', currency: 'NZD', standard: 15, reduced: [], threshold: 'Register once turnover passes NZ$60,000 in 12 months.' },
  { code: 'SG', name: 'Singapore', tax: 'GST', currency: 'SGD', standard: 9, reduced: [], threshold: 'Register once taxable turnover exceeds S$1 million a year.' },
  { code: 'ZA', name: 'South Africa', tax: 'VAT', currency: 'ZAR', standard: 15, reduced: [{ rate: 0, note: 'Basic foods, exports' }] },
  { code: 'CH', name: 'Switzerland', tax: 'VAT (MWST)', currency: 'CHF', standard: 8.1, reduced: [{ rate: 3.8, note: 'Accommodation' }, { rate: 2.6, note: 'Food, books, medicines' }] },
  { code: 'JP', name: 'Japan', tax: 'Consumption tax', currency: 'JPY', standard: 10, reduced: [{ rate: 8, note: 'Food and drink (not eating in), newspapers' }] },
];

export default function VatCalculator({ country: initial }: { country?: string }) {
  const [code, setCode] = useState(VAT_COUNTRIES.some((c) => c.code === initial) ? initial! : 'GB');
  const c = VAT_COUNTRIES.find((x) => x.code === code)!;
  const [rate, setRate] = useState(String(c.standard));
  const [amount, setAmount] = useState('1000');
  const [mode, setMode] = useState<'add' | 'remove'>('add');

  const choose = (next: string) => {
    setCode(next);
    setRate(String(VAT_COUNTRIES.find((x) => x.code === next)!.standard));
  };
  const r = num(rate);
  const a = num(amount);
  const net = mode === 'add' ? a : a / (1 + r / 100);
  const vat = net * (r / 100);
  const gross = net + vat;
  const digits = c.currency === 'JPY' ? 0 : 2;
  const fmt = (n: number) => money(n, c.currency, digits);
  const rates = [c.standard, ...c.reduced.map((x) => x.rate)];

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <div className="grid content-start gap-4">
          <Panel title={`Calculate ${c.tax}`}>
            <div className="grid gap-3">
              <div className="grid gap-3 @md:grid-cols-2">
                <Field label="Country">
                  <select className="ui-input" value={code} onChange={(e) => choose(e.target.value)}>
                    {VAT_COUNTRIES.map((x) => (
                      <option key={x.code} value={x.code}>
                        {x.name} ({x.standard}%)
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={mode === 'add' ? `Price before ${c.tax}` : `Price including ${c.tax}`}>
                  <NumberInput value={amount} onChange={setAmount} />
                </Field>
              </div>
              <div className="grid gap-1">
                <span className="text-[0.7rem] font-semibold text-fg-3">{c.tax} rate</span>
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`${c.tax} rate`}>
                  {rates.map((x, i) => (
                    <button key={x} type="button" className="ui-chip" aria-pressed={r === x} onClick={() => setRate(String(x))}>
                      {x}%{i === 0 ? ' standard' : ''}
                    </button>
                  ))}
                  <span className="w-24">
                    <NumberInput value={rate} onChange={setRate} suffix="%" aria-label="Custom rate" />
                  </span>
                </div>
              </div>
              <button type="button" className="ui-btn ui-btn-ghost justify-self-start" onClick={() => setMode((m) => (m === 'add' ? 'remove' : 'add'))}>
                <ArrowDownUp size={14} aria-hidden="true" /> {mode === 'add' ? `Remove ${c.tax} from a total instead` : `Add ${c.tax} to a price instead`}
              </button>
            </div>
          </Panel>
          <Panel title="Result">
            <BigResult label={mode === 'add' ? `Total including ${c.tax}` : `Price excluding ${c.tax}`} value={fmt(mode === 'add' ? gross : net)} sub={`${c.tax} at ${r}% in ${c.name}`} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label={`Net (excluding ${c.tax})`} value={fmt(net)} />
              <ResultRow label={`${c.tax} (${r}%)`} value={fmt(vat)} />
              <ResultRow label={`Gross (including ${c.tax})`} value={fmt(gross)} strong />
            </dl>
            <p className="mt-3 text-[0.72rem] text-fg-3">
              {mode === 'add' ? `Gross = net × ${(1 + r / 100).toFixed(r % 1 ? 3 : 2)}` : `Net = gross ÷ ${(1 + r / 100).toFixed(r % 1 ? 3 : 2)}`} · {c.tax} = net × {r}%
            </p>
          </Panel>
        </div>
        <div className="grid content-start gap-4">
          <Panel title={`${c.name}: ${c.tax} rates`}>
            <ul className="space-y-2 text-[0.82rem]">
              <li className="flex justify-between gap-3 border-b border-line pb-2">
                <span className="font-[700]">Standard rate</span>
                <span className="font-[800] tabular-nums">{c.standard}%</span>
              </li>
              {c.reduced.map((x) => (
                <li key={x.rate} className="flex justify-between gap-3 border-b border-line pb-2 last:border-0">
                  <span className="text-fg-2">{x.note}</span>
                  <span className="shrink-0 font-[700] tabular-nums">{x.rate}%</span>
                </li>
              ))}
            </ul>
            {c.threshold && <p className="mt-3 rounded-[0.6rem] bg-bg px-3 py-2 text-[0.75rem] text-fg-2">{c.threshold}</p>}
          </Panel>
          <Panel title="Standard rates at a glance">
            <ul className="grid grid-cols-2 gap-x-4 text-[0.78rem] @md:grid-cols-3">
              {VAT_COUNTRIES.map((x) => (
                <li key={x.code}>
                  <button type="button" onClick={() => choose(x.code)} className={cx('flex w-full justify-between gap-2 border-b border-line py-1.5 text-left hover:text-fg', x.code === code ? 'font-[750]' : 'text-fg-2')}>
                    <span className="truncate">{x.name}</span>
                    <span className="tabular-nums">{x.standard}%</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.68rem] text-fg-3">Rates as of November 2026. Which rate applies depends on the exact goods or service — check the tax authority’s guidance. Canada uses GST/HST/PST: see the Canadian sales tax calculator.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
