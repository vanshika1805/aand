'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num, pct, round2, useLocalCurrency } from '../kit';

const CURRENCIES = ['USD', 'INR', 'GBP', 'EUR', 'AED', 'CAD', 'AUD'];
type Mode = 'price' | 'margin' | 'markup';

export default function MarginCalculator() {
  const [currency, setCurrency] = useLocalCurrency('USD', CURRENCIES);
  const [mode, setMode] = useState<Mode>('margin');
  const [cost, setCost] = useState('45');
  const [price, setPrice] = useState('75');
  const [target, setTarget] = useState('35');
  const fmt = (n: number) => money(n, currency);

  const c = num(cost);
  const t = Math.min(num(target), 99.99);
  const sell = mode === 'price' ? num(price) : mode === 'margin' ? (t < 100 ? c / (1 - t / 100) : 0) : c * (1 + num(target) / 100);
  const profit = round2(sell - c);
  const margin = sell > 0 ? (profit / sell) * 100 : 0;
  const markup = c > 0 ? (profit / c) * 100 : 0;

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Panel title="What do you know?">
          <div className="grid gap-3">
            <Segmented
              label="Calculation"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'margin', label: 'Cost + target margin' },
                { value: 'markup', label: 'Cost + markup' },
                { value: 'price', label: 'Cost + price' },
              ]}
            />
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label="Cost">
                <NumberInput value={cost} onChange={setCost} />
              </Field>
              <Field label="Currency">
                <select className="ui-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  {CURRENCIES.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </Field>
              {mode === 'price' ? (
                <Field label="Selling price (before tax)" className="@md:col-span-2">
                  <NumberInput value={price} onChange={setPrice} />
                </Field>
              ) : (
                <Field label={mode === 'margin' ? 'Target margin (%)' : 'Markup (%)'} className="@md:col-span-2" hint={mode === 'margin' ? 'Margin = profit as a share of the price.' : 'Markup = profit as a share of cost.'}>
                  <NumberInput value={target} onChange={setTarget} suffix="%" />
                </Field>
              )}
            </div>
          </div>
        </Panel>
        <Panel title="Result">
          <BigResult label={mode === 'price' ? 'Profit per unit' : 'Selling price'} value={mode === 'price' ? fmt(profit) : fmt(round2(sell))} tone={profit < 0 ? 'bad' : undefined} />
          <dl className="mt-3 text-[0.85rem]">
            <ResultRow label="Cost" value={fmt(c)} />
            <ResultRow label="Selling price" value={fmt(round2(sell))} />
            <ResultRow label="Profit" value={<span className={profit < 0 ? 'ui-bad' : undefined}>{fmt(profit)}</span>} />
            <ResultRow label="Gross margin" value={pct(margin)} strong />
            <ResultRow label="Markup" value={pct(markup)} />
          </dl>
          <p className="mt-3 text-[0.72rem] text-fg-3">Use prices before sales tax, VAT or GST — tax is not your revenue.</p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
