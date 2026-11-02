'use client';

import { useId, useState } from 'react';
import { PackageCheck, Sparkles, TrendingUp } from 'lucide-react';
import type { ForecastSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { num, useToast } from '@/components/prototypes/hooks';
import { DemoToast, Kpi, Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, type EngineProps } from './shared';

/**
 * Forecast engine (D-053): sales history, a forecast with its likely range, festival effects that can be
 * switched on and off, and a what-if (price or promotion). The order suggestion follows: forecast demand
 * over the supplier's lead time plus a safety margin, minus stock in hand. Sample numbers, not a live model.
 */

const W = 560;
const H = 200;
const PAD = { l: 34, r: 10, t: 12, b: 26 };

export default function ForecastEngine({ skin, slug }: EngineProps<ForecastSkin>) {
  const [itemId, setItemId] = useState(skin.items[0]!.id);
  const [events, setEvents] = useState(true);
  const [what, setWhat] = useState(0);
  const [toast, showToast] = useToast();
  const sliderId = useId();
  const item = skin.items.find((i) => i.id === itemId)!;

  const lift = (i: number) => (events ? skin.events.filter((e) => e.index === i).reduce((s, e) => s + e.lift, 0) : 0);
  const forecast = item.forecast.map((v, i) => Math.round(v * (1 + lift(i)) * (1 + skin.whatIf.elasticity * what)));
  const all = [...item.history, ...forecast];
  const max = Math.max(...all.map((v) => v * 1.18)) || 1;
  const n = all.length;
  const x = (i: number) => PAD.l + (i / (n - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
  const h0 = item.history.length - 1;
  const histPath = item.history.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ');
  const fcPath = [`M${x(h0)},${y(item.history[h0]!)}`, ...forecast.map((v, i) => `L${x(h0 + 1 + i)},${y(v)}`)].join(' ');
  const band = [
    `M${x(h0)},${y(item.history[h0]!)}`,
    ...forecast.map((v, i) => `L${x(h0 + 1 + i)},${y(v * (1.08 + i * 0.015))}`),
    ...forecast.map((_, i) => i).reverse().map((i) => `L${x(h0 + 1 + i)},${y(forecast[i]! * (0.92 - i * 0.015))}`),
    'Z',
  ].join(' ');

  const lead = forecast.slice(0, item.leadPeriods).reduce((s, v) => s + v, 0);
  const safety = Math.round(lead * 0.15);
  const order = Math.max(0, lead + safety - item.stock);
  let cover = 0;
  let left = item.stock;
  for (const v of forecast) {
    if (left < v) break;
    left -= v;
    cover++;
  }
  const total = forecast.reduce((s, v) => s + v, 0);
  const labels = [...skin.periods.history, ...skin.periods.forecast];

  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[40rem]">
      <div className="flex h-full flex-col p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[0.95rem] font-[800]">{skin.title}</h3>
            <p className="text-[0.72rem] text-fg-3">{skin.hint}</p>
          </div>
          <Segmented label="Item" value={itemId} onChange={setItemId} options={skin.items.map((i) => ({ value: i.id, label: i.name }))} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 @xl:grid-cols-4">
          <Kpi label={`Expected demand · next ${forecast.length}`} value={`${num(total)} ${item.unit}`} tone="blue" />
          <Kpi label="In stock" value={`${num(item.stock)} ${item.unit}`} />
          <Kpi label="Stock lasts" value={`${cover} of ${forecast.length} periods`} tone={cover < item.leadPeriods ? 'red' : 'green'} />
          <Kpi label="Suggested order" value={`${num(order)} ${item.unit}`} tone={order ? 'amber' : 'green'} hint={`Lead time ${item.leadPeriods} · +15% safety`} />
        </div>

        <div className="mt-3 grid min-h-0 flex-1 gap-3 @3xl:grid-cols-[minmax(0,1fr)_15rem]">
          <figure className="ui-panel flex min-h-0 flex-col justify-center p-3">
            <svg viewBox={`0 0 ${W} ${H}`} className="h-full max-h-[19rem] w-full" role="img" aria-label={`${item.name}: sales history and forecast`}>
              {[0.25, 0.5, 0.75, 1].map((f) => (
                <g key={f}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y(max * f / 1.18)} y2={y(max * f / 1.18)} stroke="rgb(14 14 18 / 0.08)" />
                  <text x={PAD.l - 5} y={y(max * f / 1.18) + 3} fontSize="8.5" textAnchor="end" fill="#63636b">
                    {num(Math.round(max * f / 1.18))}
                  </text>
                </g>
              ))}
              <rect x={x(h0)} y={PAD.t} width={W - PAD.r - x(h0)} height={H - PAD.t - PAD.b} fill="color-mix(in oklab, var(--brand) 6%, transparent)" />
              <path d={band} fill="color-mix(in oklab, var(--brand) 20%, transparent)" className="fc-anim" />
              <path d={histPath} fill="none" stroke="#0e0e12" strokeWidth="2" />
              <path d={fcPath} fill="none" stroke="var(--brand-ink)" strokeWidth="2.4" strokeDasharray="5 4" className="fc-anim" />
              {events &&
                skin.events.map((e) => (
                  <g key={e.label}>
                    <line x1={x(h0 + 1 + e.index)} x2={x(h0 + 1 + e.index)} y1={PAD.t} y2={H - PAD.b} stroke="var(--brand-ink)" strokeOpacity="0.4" strokeDasharray="2 3" />
                    <text x={x(h0 + 1 + e.index)} y={PAD.t + 9} fontSize="9" textAnchor="middle" fill="var(--brand-ink)" fontWeight="700">
                      {e.label}
                    </text>
                  </g>
                ))}
              {labels.map((l, i) =>
                i % 2 === 0 || i === n - 1 ? (
                  <text key={l + i} x={x(i)} y={H - 8} fontSize="8.5" textAnchor="middle" fill="#63636b">
                    {l}
                  </text>
                ) : null,
              )}
              <text x={x(h0) + 4} y={H - PAD.b - 4} fontSize="8.5" fill="var(--brand-ink)" fontWeight="700">
                Forecast →
              </text>
            </svg>
            <figcaption className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[0.66rem] text-fg-3">
              <span>— Sales so far</span>
              <span className="text-[var(--brand-ink)]">- - Forecast, with its likely range</span>
            </figcaption>
          </figure>

          <aside className="ui-panel flex flex-col gap-3 p-3 text-[0.74rem]" aria-label="What if">
            <p className="t-label text-fg-3">What if…</p>
            <button type="button" className={cx('ui-switch self-start', events && 'is-on')} aria-pressed={events} onClick={() => setEvents((e) => !e)}>
              <span className="ui-switch-track" aria-hidden="true">
                <span />
              </span>
              Festival effects
            </button>
            <div>
              <label htmlFor={sliderId} className="flex justify-between font-semibold">
                {skin.whatIf.label}
                <span className="tabular-nums">
                  {what > 0 ? '+' : ''}
                  {what}
                  {skin.whatIf.unit}
                </span>
              </label>
              <input
                id={sliderId}
                type="range"
                min={skin.whatIf.min}
                max={skin.whatIf.max}
                step={skin.whatIf.step}
                value={what}
                onChange={(e) => setWhat(Number(e.target.value))}
                className="mt-1.5 w-full accent-[var(--brand-ink)]"
              />
            </div>
            <p className="rounded-lg bg-bg p-2.5 text-fg-2">
              <TrendingUp size={13} className="mr-1 inline text-[var(--brand-ink)]" aria-hidden="true" />
              {events ? 'Festival weeks lift demand as they did in past years.' : 'Without festival effects the forecast follows the recent trend only.'}
            </p>
            <button type="button" className="ui-btn mt-auto" disabled={!order} onClick={() => showToast(`Purchase order for ${num(order)} ${item.unit} of ${item.name} drafted for approval.`)}>
              <PackageCheck size={13} aria-hidden="true" /> {order ? `Draft order · ${num(order)} ${item.unit}` : 'Stock is enough'}
            </button>
            <p className="flex items-start gap-1.5 text-[0.66rem] text-fg-3">
              <Sparkles size={12} className="mt-0.5 shrink-0" aria-hidden="true" /> Sample data. A built model learns from your own sales, prices and calendar, and is checked against what actually sold.
            </p>
            <AddOnStrip slug={slug} />
          </aside>
        </div>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
