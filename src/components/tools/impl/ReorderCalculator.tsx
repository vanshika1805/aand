'use client';

import { useEffect, useRef, useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, guessLocale, money, num, plain } from '../kit';

/**
 * Reorder point & EOQ calculator (D-082): economic order quantity, reorder point and safety stock by three
 * methods (max–average, service level, days of cover), with a stock chart over two order cycles.
 */

type SafetyMethod = 'maxavg' | 'service' | 'days';
const Z: Record<string, number> = { '90': 1.2816, '95': 1.6449, '97.5': 1.96, '99': 2.3263 };
const CURRENCIES = ['USD', 'GBP', 'EUR', 'CAD', 'AUD', 'AED', 'INR'];

function StockChart({ eoq, rop, safety, daily, lead }: { eoq: number; rop: number; safety: number; daily: number; lead: number }) {
  if (!(eoq > 0 && daily > 0)) return null;
  const cycle = eoq / daily; // days for one order to be used up
  const days = cycle * 2.2;
  const top = safety + eoq;
  const W = 520;
  const H = 200;
  const pad = { l: 44, r: 12, t: 12, b: 26 };
  const x = (dd: number) => pad.l + (dd / days) * (W - pad.l - pad.r);
  const y = (q: number) => pad.t + (1 - q / (top * 1.08)) * (H - pad.t - pad.b);
  // Sawtooth: stock falls from safety + EOQ to safety, the order arrives, repeat.
  const pts: string[] = [];
  for (let c = 0; c * cycle < days; c++) {
    const start = c * cycle;
    const end = Math.min(days, start + cycle);
    pts.push(`${x(start)},${y(top)}`, `${x(end)},${y(top - (end - start) * daily)}`);
  }
  const orderAt = cycle - lead;
  return (
    <figure className="mt-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Stock falls from ${plain(top, 0)} to ${plain(safety, 0)} units each cycle; reorder at ${plain(rop, 0)} units.`}>
        <line x1={pad.l} x2={W - pad.r} y1={y(0)} y2={y(0)} stroke="rgb(14 14 18 / 0.25)" />
        {[0, safety, rop, top].map((q, i) => (
          <text key={i} x={pad.l - 6} y={y(q) + 3.5} textAnchor="end" fontSize="10" fill="#63636b">
            {plain(q, 0)}
          </text>
        ))}
        <line x1={pad.l} x2={W - pad.r} y1={y(rop)} y2={y(rop)} stroke="#b45309" strokeDasharray="5 4" strokeWidth="1.5" />
        <text x={pad.l + 6} y={y(rop) - 6} textAnchor="start" fontSize="10.5" fontWeight="700" fill="#92400e">
          Reorder point
        </text>
        {safety > 0 && (
          <>
            <rect x={pad.l} y={y(safety)} width={W - pad.l - pad.r} height={y(0) - y(safety)} fill="rgb(0 174 239 / 0.08)" />
            <text x={pad.l + 6} y={y(safety / 2) + 3.5} fontSize="10" fill="#006A94">
              Safety stock
            </text>
          </>
        )}
        <polyline points={pts.join(' ')} fill="none" stroke="#006A94" strokeWidth="2" strokeLinejoin="round" />
        {orderAt > 0 && (
          <g>
            <circle cx={x(orderAt)} cy={y(rop)} r="4.5" fill="#fff" stroke="#b45309" strokeWidth="2" />
            <text x={x(orderAt)} y={y(rop) + 16} textAnchor="middle" fontSize="10" fill="#92400e">
              order
            </text>
          </g>
        )}
        {[0, 1, 2].map((c) => (
          <text key={c} x={x(c * cycle)} y={H - 8} textAnchor="middle" fontSize="10" fill="#63636b">
            day {plain(c * cycle, 0)}
          </text>
        ))}
      </svg>
      <figcaption className="text-[0.7rem] text-fg-3">Stock level over two order cycles: order when stock reaches the reorder point; the delivery arrives as stock reaches the safety level.</figcaption>
    </figure>
  );
}

export default function ReorderCalculator() {
  const [currency, setCurrencyRaw] = useState('USD');
  const [daily, setDaily] = useState('40');
  const [days, setDays] = useState('360');
  const [orderCost, setOrderCost] = useState('75');
  const [unitCost, setUnitCost] = useState('12');
  const touched = useRef(false);
  const setCurrency = (c: string) => {
    touched.current = true;
    setCurrencyRaw(c);
  };
  // After loading: the visitor's currency, with rupee-scale sample costs for visitors in India.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (touched.current) return;
      const local = guessLocale().currency;
      if (local === 'INR') {
        setOrderCost('1500');
        setUnitCost('250');
      }
      if (CURRENCIES.includes(local)) setCurrencyRaw(local);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const [holdPct, setHoldPct] = useState('20');
  const [lead, setLead] = useState('7');
  const [method, setMethod] = useState<SafetyMethod>('maxavg');
  const [maxDaily, setMaxDaily] = useState('55');
  const [maxLead, setMaxLead] = useState('10');
  const [sd, setSd] = useState('8');
  const [service, setService] = useState('95');
  const [cover, setCover] = useState('3');
  const fmt = (n: number) => money(n, currency, 0);

  const d = num(daily);
  const annual = d * num(days);
  const S = num(orderCost);
  const H = (num(unitCost) * num(holdPct)) / 100;
  const eoq = H > 0 && annual > 0 ? Math.sqrt((2 * annual * S) / H) : 0;
  const L = num(lead);
  const safety = Math.max(0, method === 'maxavg' ? num(maxDaily) * num(maxLead) - d * L : method === 'service' ? (Z[service] ?? 1.6449) * num(sd) * Math.sqrt(L) : d * num(cover));
  const rop = d * L + safety;
  const orders = eoq > 0 ? annual / eoq : 0;
  const cycleDays = d > 0 ? eoq / d : 0;
  const orderingCost = orders * S;
  const holdingCost = (eoq / 2 + safety) * H;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="Demand and costs">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Average daily usage (units)">
              <NumberInput value={daily} onChange={setDaily} />
            </Field>
            <Field label="Selling days a year">
              <NumberInput value={days} onChange={setDays} />
            </Field>
            <Field label="Cost per order" hint="Delivery, paperwork, handling.">
              <NumberInput value={orderCost} onChange={setOrderCost} />
            </Field>
            <Field label="Cost per unit">
              <NumberInput value={unitCost} onChange={setUnitCost} />
            </Field>
            <Field label="Holding cost per year" hint="Storage, capital, damage — often 15–30% of the unit cost.">
              <NumberInput value={holdPct} onChange={setHoldPct} suffix="%" />
            </Field>
            <Field label="Supplier lead time">
              <NumberInput value={lead} onChange={setLead} suffix="days" />
            </Field>
            <Field label="Currency">
              <select className="ui-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {CURRENCIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>
          <div className="mt-4 grid gap-3 border-t border-line pt-3">
            <span className="text-[0.7rem] font-semibold text-fg-3">Safety stock</span>
            <Segmented
              label="Safety stock method"
              value={method}
              onChange={setMethod}
              options={[
                { value: 'maxavg', label: 'Worst case' },
                { value: 'service', label: 'Service level' },
                { value: 'days', label: 'Days of cover' },
              ]}
            />
            <div className="grid gap-3 @md:grid-cols-2">
              {method === 'maxavg' && (
                <>
                  <Field label="Highest daily usage">
                    <NumberInput value={maxDaily} onChange={setMaxDaily} />
                  </Field>
                  <Field label="Longest lead time">
                    <NumberInput value={maxLead} onChange={setMaxLead} suffix="days" />
                  </Field>
                </>
              )}
              {method === 'service' && (
                <>
                  <Field label="Daily usage varies by (std. deviation)">
                    <NumberInput value={sd} onChange={setSd} suffix="units" />
                  </Field>
                  <Field label="Chance of not running out">
                    <select className="ui-input" value={service} onChange={(e) => setService(e.target.value)}>
                      {Object.keys(Z).map((k) => (
                        <option key={k} value={k}>
                          {k}%
                        </option>
                      ))}
                    </select>
                  </Field>
                </>
              )}
              {method === 'days' && (
                <Field label="Extra days of stock">
                  <NumberInput value={cover} onChange={setCover} suffix="days" />
                </Field>
              )}
            </div>
          </div>
        </Panel>
        <Panel title="When and how much to order">
          <div className="grid gap-3 @md:grid-cols-2">
            <BigResult label="Reorder point" value={`${plain(Math.ceil(rop), 0)} units`} sub={`Order when stock falls to this level`} />
            <BigResult label="Order quantity (EOQ)" value={`${plain(Math.round(eoq), 0)} units`} sub={`About every ${plain(cycleDays, 0)} days`} />
          </div>
          <dl className="mt-3 text-[0.85rem]">
            <ResultRow label="Safety stock" value={`${plain(Math.ceil(safety), 0)} units`} />
            <ResultRow label="Usage during lead time" value={`${plain(d * L, 0)} units`} />
            <ResultRow label="Yearly demand" value={`${plain(annual, 0)} units`} />
            <ResultRow label="Orders a year" value={plain(orders, 1)} />
            <ResultRow label="Yearly ordering cost" value={fmt(orderingCost)} />
            <ResultRow label="Yearly holding cost" value={fmt(holdingCost)} />
            <ResultRow label="Total yearly stock cost" value={fmt(orderingCost + holdingCost)} strong />
          </dl>
          <StockChart eoq={eoq} rop={rop} safety={safety} daily={d} lead={L} />
        </Panel>
      </div>
    </ToolFrame>
  );
}
