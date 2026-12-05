'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, CopyButton, Field, NumberInput, Panel, ResultRow, ToolFrame, inr, num, round2 } from '../kit';

/** GST 2.0 slabs (since 22 Sep 2025) plus the special rates for gold/silver and rough diamonds. */
const RATES = [0, 0.25, 3, 5, 18, 40];
const OLD_RATES = [12, 28];

type Mode = 'add' | 'remove';
type Supply = 'intra' | 'inter';

function compute(amount: number, rate: number, mode: Mode) {
  const base = mode === 'add' ? amount : (amount * 100) / (100 + rate);
  const gst = mode === 'add' ? (amount * rate) / 100 : amount - base;
  return { base: round2(base), gst: round2(gst), total: round2(base + gst) };
}

export default function GstCalculator() {
  const [amount, setAmount] = useState('10000');
  const [rate, setRate] = useState(18);
  const [custom, setCustom] = useState('');
  const [mode, setMode] = useState<Mode>('add');
  const [supply, setSupply] = useState<Supply>('intra');
  const [compareOld, setCompareOld] = useState<number | null>(null);

  const activeRate = custom ? num(custom) : rate;
  const r = compute(num(amount), activeRate, mode);
  const half = round2(r.gst / 2);
  const old = compareOld === null ? null : compute(mode === 'add' ? num(amount) : r.base, compareOld, 'add');

  const summary =
    `${mode === 'add' ? 'Amount' : 'Price incl. GST'}: ${inr(num(amount))}\n` +
    `GST @ ${activeRate}%: ${inr(r.gst)}` +
    (supply === 'intra' ? ` (CGST ${inr(half)} + SGST ${inr(round2(r.gst - half))})` : ' (IGST)') +
    `\nTaxable value: ${inr(r.base)}\nTotal: ${inr(r.total)}`;

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Your numbers">
          <div className="grid gap-3.5">
            <Field label="Amount (₹)">
              <NumberInput value={amount} onChange={setAmount} prefix="₹" aria-label="Amount in rupees" />
            </Field>
            <div className="flex flex-wrap items-center gap-2">
              <Segmented
                label="Amount type"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'add', label: 'Add GST' },
                  { value: 'remove', label: 'Price includes GST' },
                ]}
              />
              <Segmented
                label="Type of supply"
                value={supply}
                onChange={setSupply}
                options={[
                  { value: 'intra', label: 'Within state' },
                  { value: 'inter', label: 'Between states' },
                ]}
              />
            </div>
            <div>
              <p className="mb-1.5 text-[0.7rem] font-semibold text-fg-3">GST rate</p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="GST rate">
                {RATES.map((x) => (
                  <button
                    key={x}
                    type="button"
                    aria-pressed={!custom && rate === x}
                    onClick={() => {
                      setRate(x);
                      setCustom('');
                    }}
                    className="ui-chip !px-3 !py-1.5 !text-[0.78rem] aria-pressed:!bg-[var(--brand-ink)] aria-pressed:!text-white"
                  >
                    {x}%
                  </button>
                ))}
                <span className="flex w-28 items-center">
                  <NumberInput value={custom} onChange={setCustom} suffix="%" placeholder="Other" aria-label="Other GST rate" />
                </span>
              </div>
              <p className="mt-1.5 text-[0.68rem] text-fg-3">5% and 18% are the main slabs since 22 Sep 2025; 40% for luxury and sin goods; 3% gold and silver; 0.25% rough diamonds.</p>
            </div>
            <Field label="Compare with the old slab (before 22 Sep 2025)">
              <select className="ui-input" value={compareOld ?? ''} onChange={(e) => setCompareOld(e.target.value ? Number(e.target.value) : null)}>
                <option value="">Don’t compare</option>
                {OLD_RATES.map((x) => (
                  <option key={x} value={x}>
                    Old {x}% slab
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Panel>

        <Panel title="Result" actions={<CopyButton text={summary} label="Copy result" ghost />}>
          <div className="grid gap-3">
            <BigResult label={mode === 'add' ? 'Total with GST' : 'Price without GST'} value={inr(mode === 'add' ? r.total : r.base)} sub={`GST @ ${activeRate}% = ${inr(r.gst)}`} />
            <dl className="text-[0.85rem]">
              <ResultRow label="Taxable value" value={inr(r.base)} />
              {supply === 'intra' ? (
                <>
                  <ResultRow label={`CGST @ ${activeRate / 2}%`} value={inr(half)} />
                  <ResultRow label={`SGST / UTGST @ ${activeRate / 2}%`} value={inr(round2(r.gst - half))} />
                </>
              ) : (
                <ResultRow label={`IGST @ ${activeRate}%`} value={inr(r.gst)} />
              )}
              <ResultRow label="Total GST" value={inr(r.gst)} />
              <ResultRow label="Total amount" value={inr(r.total)} strong />
            </dl>
            {old && (
              <div className="rounded-[0.7rem] border border-line bg-bg p-3 text-[0.8rem]">
                <p className="font-semibold">Old {compareOld}% slab vs new {activeRate}%</p>
                <p className="mt-1 text-fg-2">
                  On a taxable value of {inr(r.base)}, GST was {inr(old.gst)} and is now {inr(r.gst)} —{' '}
                  <strong className={old.gst >= r.gst ? 'ui-ok' : 'ui-bad'}>
                    {old.gst >= r.gst ? `${inr(round2(old.gst - r.gst))} less` : `${inr(round2(r.gst - old.gst))} more`}
                  </strong>
                  .
                </p>
              </div>
            )}
          </div>
        </Panel>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[0.85rem] border border-line bg-surface" role="region" aria-label="This amount at every GST rate" tabIndex={0}>
        <table className="w-full min-w-[28rem] text-[0.78rem] tabular-nums">
          <caption className="px-4 pt-3 text-left text-[0.7rem] font-semibold text-fg-3">
            {mode === 'add' ? `${inr(num(amount))} plus GST at every rate` : `${inr(num(amount))} including GST, at every rate`}
          </caption>
          <thead>
            <tr className="text-left text-[0.68rem] uppercase tracking-[0.06em] text-fg-3">
              <th className="px-4 py-2 font-semibold">Rate</th>
              <th className="px-4 py-2 text-right font-semibold">Taxable value</th>
              <th className="px-4 py-2 text-right font-semibold">GST</th>
              <th className="px-4 py-2 text-right font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {[0.25, 3, 5, 18, 40].map((x) => {
              const row = compute(num(amount), x, mode);
              return (
                <tr key={x} className="border-t border-line">
                  <td className="px-4 py-1.5 font-semibold">{x}%</td>
                  <td className="px-4 py-1.5 text-right">{inr(row.base)}</td>
                  <td className="px-4 py-1.5 text-right">{inr(row.gst)}</td>
                  <td className="px-4 py-1.5 text-right">{inr(row.total)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ToolFrame>
  );
}
