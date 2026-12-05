'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num, pct, round2, useLocalCurrency } from '../kit';

const CURRENCIES = ['USD', 'GBP', 'EUR', 'CAD', 'AUD', 'AED', 'INR'];

export default function DiscountCalculator() {
  const [currency, setCurrency] = useLocalCurrency('USD', CURRENCIES);
  const [price, setPrice] = useState('120');
  const [type, setType] = useState<'pct' | 'flat'>('pct');
  const [d1, setD1] = useState('25');
  const [d2, setD2] = useState('10');
  const [cost, setCost] = useState('66');
  const fmt = (n: number) => money(n, currency);

  const p = num(price);
  const afterFirst = type === 'pct' ? p * (1 - Math.min(num(d1), 100) / 100) : Math.max(0, p - num(d1));
  const sale = round2(afterFirst * (1 - Math.min(num(d2), 100) / 100));
  const saved = round2(p - sale);
  const totalPct = p > 0 ? (saved / p) * 100 : 0;
  const c = num(cost);
  const margin = sale > 0 && c > 0 ? ((sale - c) / sale) * 100 : null;

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Panel title="Price and discount">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Original price">
              <NumberInput value={price} onChange={setPrice} />
            </Field>
            <Field label="Currency">
              <select className="ui-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {CURRENCIES.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <div className="@md:col-span-2">
              <Segmented
                label="Discount type"
                value={type}
                onChange={setType}
                options={[
                  { value: 'pct', label: 'Percent off' },
                  { value: 'flat', label: 'Amount off' },
                ]}
              />
            </div>
            <Field label={type === 'pct' ? 'Discount (%)' : 'Discount (amount)'}>
              <NumberInput value={d1} onChange={setD1} suffix={type === 'pct' ? '%' : undefined} />
            </Field>
            <Field label="Extra discount on top (%)" hint="Optional, applied after the first.">
              <NumberInput value={d2} onChange={setD2} suffix="%" placeholder="0" />
            </Field>
            <Field label="Your cost (sellers, optional)" className="@md:col-span-2">
              <NumberInput value={cost} onChange={setCost} placeholder="What it costs you" />
            </Field>
          </div>
        </Panel>
        <Panel title="Result">
          <BigResult label="Sale price" value={fmt(sale)} sub={`You save ${fmt(saved)} · ${pct(totalPct)} off in total`} />
          <dl className="mt-3 text-[0.85rem]">
            <ResultRow label="Original price" value={fmt(p)} />
            <ResultRow label="After first discount" value={fmt(round2(afterFirst))} />
            {num(d2) > 0 && <ResultRow label={`After extra ${num(d2)}%`} value={fmt(sale)} />}
            <ResultRow label="Total discount" value={`${fmt(saved)} (${pct(totalPct)})`} strong />
            {margin !== null && (
              <ResultRow
                label="Your margin after discount"
                value={<span className={margin < 0 ? 'ui-bad' : margin < 15 ? 'ui-text-amber' : 'ui-ok'}>{pct(margin)}</span>}
                hint={margin < 0 ? 'Below cost — you lose money on each sale.' : `Profit ${fmt(round2(sale - c))} per sale`}
              />
            )}
          </dl>
        </Panel>
      </div>
    </ToolFrame>
  );
}
