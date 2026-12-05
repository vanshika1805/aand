'use client';

import { useState } from 'react';
import { ArrowDownUp } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num } from '../kit';
import { SALES_TAX_DATE, US_STATES } from '../tax/us-states';

/**
 * Sales tax calculator, US (D-083): add or remove sales tax using a state's rate, its average combined state + local
 * rate (Tax Foundation, 1 January 2026) or your exact local rate, plus a sortable table of all 50 states and DC.
 */

type Basis = 'combined' | 'state' | 'custom';
type Sort = 'name' | 'combined';
const usd = (n: number) => money(n, 'USD');
const p = (n: number) => `${Number(n.toFixed(3))}%`;

export default function SalesTaxCalculator() {
  const [code, setCode] = useState('TX');
  const [basis, setBasis] = useState<Basis>('combined');
  const [custom, setCustom] = useState('8.25');
  const [amount, setAmount] = useState('250');
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [sort, setSort] = useState<Sort>('name');

  const st = US_STATES.find((s) => s.code === code)!;
  const rate = basis === 'custom' ? num(custom) : basis === 'state' ? st.state : st.combined;
  const a = num(amount);
  const before = mode === 'add' ? a : a / (1 + rate / 100);
  const tax = before * (rate / 100);
  const after = before + tax;
  const sorted = [...US_STATES].sort((x, y) => (sort === 'name' ? x.name.localeCompare(y.name) : y.combined - x.combined));

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <div className="grid content-start gap-4">
          <Panel title="Calculate sales tax">
            <div className="grid gap-3">
              <div className="grid gap-3 @md:grid-cols-2">
                <Field label="State">
                  <select className="ui-input" value={code} onChange={(e) => setCode(e.target.value)}>
                    {US_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={mode === 'add' ? 'Price before tax' : 'Total including tax'}>
                  <NumberInput value={amount} onChange={setAmount} prefix="$" />
                </Field>
              </div>
              <div className="grid gap-1">
                <span className="text-[0.7rem] font-semibold text-fg-3">Rate to use</span>
                <Segmented
                  label="Rate to use"
                  value={basis}
                  onChange={setBasis}
                  options={[
                    { value: 'combined', label: `State + avg. local ${p(st.combined)}` },
                    { value: 'state', label: `State only ${p(st.state)}` },
                    { value: 'custom', label: 'My exact rate' },
                  ]}
                />
              </div>
              {basis === 'custom' && (
                <Field label="Your local rate (state + county + city)" hint="Find it on your state revenue department’s rate lookup.">
                  <NumberInput value={custom} onChange={setCustom} suffix="%" />
                </Field>
              )}
              <button type="button" className="ui-btn ui-btn-ghost justify-self-start" onClick={() => setMode((m) => (m === 'add' ? 'remove' : 'add'))}>
                <ArrowDownUp size={14} aria-hidden="true" /> {mode === 'add' ? 'I have a total — take the tax out' : 'I have a price — add the tax'}
              </button>
            </div>
          </Panel>
          <Panel title="Result">
            <BigResult label={mode === 'add' ? 'Total with tax' : 'Price before tax'} value={usd(mode === 'add' ? after : before)} sub={`${p(rate)} in ${st.name}`} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Price before tax" value={usd(before)} />
              <ResultRow label={`Sales tax (${p(rate)})`} value={usd(tax)} />
              <ResultRow label="Total" value={usd(after)} strong />
            </dl>
            {st.note && <p className="mt-2 text-[0.72rem] text-fg-3">{st.note}</p>}
            <p className="mt-2 text-[0.7rem] text-fg-3">Average local rates are weighted by population; your city or county rate can be higher or lower. Groceries, clothing and medicine have lower or zero rates in many states.</p>
          </Panel>
        </div>
        <Panel
          title={`Sales tax by state (${SALES_TAX_DATE})`}
          actions={
            <div className="ui-seg" role="group" aria-label="Sort">
              <button type="button" aria-pressed={sort === 'name'} onClick={() => setSort('name')}>
                A–Z
              </button>
              <button type="button" aria-pressed={sort === 'combined'} onClick={() => setSort('combined')}>
                Highest
              </button>
            </div>
          }
        >
          <div className="max-h-[36rem] overflow-y-auto">
            <table className="w-full text-[0.78rem] tabular-nums">
              <thead className="sticky top-0 bg-surface">
                <tr className="text-left text-[0.64rem] uppercase tracking-[0.08em] text-fg-3">
                  <th className="pb-1.5 font-semibold">State</th>
                  <th className="pb-1.5 text-right font-semibold">State</th>
                  <th className="pb-1.5 text-right font-semibold">Avg. local</th>
                  <th className="pb-1.5 text-right font-semibold">Combined</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((s) => (
                  <tr key={s.code} className={cx('cursor-pointer border-t border-line hover:bg-bg', s.code === code && 'bg-[color-mix(in_oklab,var(--brand)_9%,#fff)] font-[700]')} onClick={() => setCode(s.code)}>
                    <td className="py-1.5">
                      <button type="button" className="text-left hover:underline" onClick={() => setCode(s.code)}>
                        {s.name}
                      </button>
                    </td>
                    <td className="py-1.5 text-right">{p(s.state)}</td>
                    <td className="py-1.5 text-right text-fg-2">{p(Math.max(0, s.local))}</td>
                    <td className="py-1.5 text-right font-[700]">{p(s.combined)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[0.68rem] text-fg-3">Source: Tax Foundation, State and Local Sales Tax Rates, {SALES_TAX_DATE}.</p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
