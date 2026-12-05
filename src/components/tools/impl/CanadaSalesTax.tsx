'use client';

import { useState } from 'react';
import { ArrowDownUp } from 'lucide-react';
import { cx } from '@/lib/utils';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num } from '../kit';

/**
 * Canadian sales tax calculator (D-087): GST, HST, PST, RST and QST by province and territory, added to a price or
 * taken out of a total. HST includes the 5% federal part; QST and PST are charged on the price before GST.
 * Rates for 2026 (Nova Scotia HST 14% since 1 April 2025).
 */

interface Province {
  code: string;
  name: string;
  gst: number;
  pst: number;
  pstName?: 'PST' | 'RST' | 'QST';
  hst: number;
}

const PROVINCES: Province[] = [
  { code: 'AB', name: 'Alberta', gst: 5, pst: 0, hst: 0 },
  { code: 'BC', name: 'British Columbia', gst: 5, pst: 7, pstName: 'PST', hst: 0 },
  { code: 'MB', name: 'Manitoba', gst: 5, pst: 7, pstName: 'RST', hst: 0 },
  { code: 'NB', name: 'New Brunswick', gst: 0, pst: 0, hst: 15 },
  { code: 'NL', name: 'Newfoundland and Labrador', gst: 0, pst: 0, hst: 15 },
  { code: 'NT', name: 'Northwest Territories', gst: 5, pst: 0, hst: 0 },
  { code: 'NS', name: 'Nova Scotia', gst: 0, pst: 0, hst: 14 },
  { code: 'NU', name: 'Nunavut', gst: 5, pst: 0, hst: 0 },
  { code: 'ON', name: 'Ontario', gst: 0, pst: 0, hst: 13 },
  { code: 'PE', name: 'Prince Edward Island', gst: 0, pst: 0, hst: 15 },
  { code: 'QC', name: 'Quebec', gst: 5, pst: 9.975, pstName: 'QST', hst: 0 },
  { code: 'SK', name: 'Saskatchewan', gst: 5, pst: 6, pstName: 'PST', hst: 0 },
  { code: 'YT', name: 'Yukon', gst: 5, pst: 0, hst: 0 },
];

const total = (p: Province) => p.hst || p.gst + p.pst;
const cad = (n: number) => money(n, 'CAD');

export default function CanadaSalesTax() {
  const [code, setCode] = useState('ON');
  const [amount, setAmount] = useState('100');
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const p = PROVINCES.find((x) => x.code === code)!;
  const rate = total(p);
  const a = num(amount);
  const net = mode === 'add' ? a : a / (1 + rate / 100);
  const gst = (net * (p.hst ? 0 : p.gst)) / 100;
  const pst = (net * p.pst) / 100;
  const hst = (net * p.hst) / 100;
  const gross = net + gst + pst + hst;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <div className="grid content-start gap-4">
          <Panel title="Calculate sales tax">
            <div className="grid gap-3">
              <div className="grid gap-3 @md:grid-cols-2">
                <Field label="Province or territory">
                  <select className="ui-input" value={code} onChange={(e) => setCode(e.target.value)}>
                    {PROVINCES.map((x) => (
                      <option key={x.code} value={x.code}>
                        {x.name} ({total(x)}%)
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={mode === 'add' ? 'Price before tax' : 'Total including tax'}>
                  <NumberInput value={amount} onChange={setAmount} prefix="$" />
                </Field>
              </div>
              <button type="button" className="ui-btn ui-btn-ghost justify-self-start" onClick={() => setMode((m) => (m === 'add' ? 'remove' : 'add'))}>
                <ArrowDownUp size={14} aria-hidden="true" /> {mode === 'add' ? 'Take the tax out of a total instead' : 'Add tax to a price instead'}
              </button>
            </div>
          </Panel>
          <Panel title="Result">
            <BigResult label={mode === 'add' ? 'Total with tax' : 'Price before tax'} value={cad(mode === 'add' ? gross : net)} sub={`${p.name}: ${p.hst ? `${p.hst}% HST` : p.pst ? `5% GST + ${p.pst}% ${p.pstName}` : '5% GST only'}`} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Price before tax" value={cad(net)} />
              {p.hst > 0 ? (
                <ResultRow label={`HST (${p.hst}%)`} value={cad(hst)} hint={`5% federal + ${p.hst - 5}% provincial`} />
              ) : (
                <>
                  <ResultRow label="GST (5%)" value={cad(gst)} />
                  {p.pst > 0 && <ResultRow label={`${p.pstName} (${p.pst}%)`} value={cad(pst)} hint={p.pstName === 'QST' ? 'Paid to Revenu Québec' : 'Provincial sales tax'} />}
                </>
              )}
              <ResultRow label="Total" value={cad(gross)} strong />
            </dl>
          </Panel>
        </div>
        <Panel title="Sales tax by province (2026)">
          <table className="w-full text-[0.8rem] tabular-nums">
            <thead>
              <tr className="text-left text-[0.64rem] uppercase tracking-[0.08em] text-fg-3">
                <th className="pb-1.5 font-semibold">Province</th>
                <th className="pb-1.5 text-right font-semibold">GST</th>
                <th className="pb-1.5 text-right font-semibold">PST / QST</th>
                <th className="pb-1.5 text-right font-semibold">HST</th>
                <th className="pb-1.5 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {PROVINCES.map((x) => (
                <tr key={x.code} className={cx('cursor-pointer border-t border-line hover:bg-bg', x.code === code && 'bg-[color-mix(in_oklab,var(--brand)_9%,#fff)] font-[700]')} onClick={() => setCode(x.code)}>
                  <td className="py-1.5">
                    <button type="button" className="text-left hover:underline" onClick={() => setCode(x.code)}>
                      {x.name}
                    </button>
                  </td>
                  <td className="py-1.5 text-right">{x.hst ? '—' : `${x.gst}%`}</td>
                  <td className="py-1.5 text-right">{x.pst ? `${x.pst}%` : '—'}</td>
                  <td className="py-1.5 text-right">{x.hst ? `${x.hst}%` : '—'}</td>
                  <td className="py-1.5 text-right font-[750]">{total(x)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[0.68rem] text-fg-3">Some goods are zero-rated or exempt (basic groceries, prescription drugs), and provinces exempt different items from PST. Businesses register for GST/HST once revenue passes $30,000 in four consecutive quarters.</p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
