'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, inr0, num, plain } from '../kit';

/**
 * House construction cost calculator, India (D-086): cost from built-up area × a rate per sq ft by quality, and the
 * main materials from standard civil-engineering thumb rules for RCC-framed buildings (per sq ft of built-up area:
 * cement 0.4 bag, steel 4 kg, sand 0.816 cft, aggregate 0.608 cft, bricks 8), priced at the visitor's local rates.
 * All rates are editable defaults — local quotes always win.
 */

type Quality = 'basic' | 'standard' | 'premium';

const QUALITY: Record<Quality, { label: string; rate: string; note: string }> = {
  basic: { label: 'Basic', rate: '1700', note: 'Standard brands, simple finishes, vitrified tiles, basic fittings.' },
  standard: { label: 'Standard', rate: '2200', note: 'Better brands, granite kitchen top, branded fittings, false ceiling in parts.' },
  premium: { label: 'Premium', rate: '3000', note: 'Premium flooring, modular kitchen, designer fittings, more glazing.' },
};

const MATERIALS = [
  { key: 'cement', label: 'Cement', perSqft: 0.4, unit: 'bags', rateLabel: 'per 50 kg bag', rate: '380' },
  { key: 'steel', label: 'Steel (TMT bars)', perSqft: 4, unit: 'kg', rateLabel: 'per kg', rate: '62' },
  { key: 'sand', label: 'Sand', perSqft: 0.816, unit: 'cft', rateLabel: 'per cft', rate: '60' },
  { key: 'aggregate', label: 'Aggregate (gitti)', perSqft: 0.608, unit: 'cft', rateLabel: 'per cft', rate: '50' },
  { key: 'bricks', label: 'Bricks', perSqft: 8, unit: 'nos', rateLabel: 'per brick', rate: '8' },
] as const;
type MatKey = (typeof MATERIALS)[number]['key'];

export default function ConstructionCost() {
  const [area, setArea] = useState('1000');
  const [floors, setFloors] = useState('2');
  const [quality, setQuality] = useState<Quality>('standard');
  const [rate, setRate] = useState(QUALITY.standard.rate);
  const [rates, setRates] = useState<Record<MatKey, string>>(() => Object.fromEntries(MATERIALS.map((m) => [m.key, m.rate])) as Record<MatKey, string>);
  const [extras, setExtras] = useState('0');

  const builtUp = num(area) * Math.max(1, Math.round(num(floors)) || 1);
  const total = builtUp * num(rate) + num(extras);
  const mats = MATERIALS.map((m) => {
    const qty = builtUp * m.perSqft;
    return { ...m, qty, cost: qty * num(rates[m.key]) };
  });
  const matTotal = mats.reduce((s, m) => s + m.cost, 0);
  const rest = Math.max(0, total - matTotal);

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <div className="grid content-start gap-4">
          <Panel title="Your house">
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label="Built-up area per floor">
                <NumberInput value={area} onChange={setArea} suffix="sq ft" />
              </Field>
              <Field label="Number of floors">
                <NumberInput value={floors} onChange={setFloors} />
              </Field>
              <div className="grid gap-1 @md:col-span-2">
                <span className="text-[0.7rem] font-semibold text-fg-3">Construction quality</span>
                <Segmented
                  label="Quality"
                  value={quality}
                  onChange={(v) => {
                    setQuality(v);
                    setRate(QUALITY[v].rate);
                  }}
                  options={(Object.keys(QUALITY) as Quality[]).map((q) => ({ value: q, label: QUALITY[q].label }))}
                />
                <span className="text-[0.68rem] text-fg-3">{QUALITY[quality].note}</span>
              </div>
              <Field label="Rate per sq ft (incl. labour)" hint="Typical city rates; use your builder’s quote.">
                <NumberInput value={rate} onChange={setRate} prefix="₹" />
              </Field>
              <Field label="Extras (boundary wall, borewell, approvals…)">
                <NumberInput value={extras} onChange={setExtras} prefix="₹" />
              </Field>
            </div>
          </Panel>
          <Panel title="Your local material rates">
            <div className="grid grid-cols-2 gap-3 @md:grid-cols-3">
              {MATERIALS.map((m) => (
                <Field key={m.key} label={`${m.label} — ${m.rateLabel}`}>
                  <NumberInput value={rates[m.key]} onChange={(v) => setRates((r) => ({ ...r, [m.key]: v }))} prefix="₹" />
                </Field>
              ))}
            </div>
            <p className="mt-2 text-[0.68rem] text-fg-3">Defaults are rough 2026 averages; prices vary a lot by city and season. Ask two or three local dealers.</p>
          </Panel>
        </div>
        <div className="grid content-start gap-4">
          <Panel title="Estimate">
            <BigResult label="Total construction cost" value={inr0(total)} sub={`${plain(builtUp, 0)} sq ft built-up at ${inr0(num(rate))} per sq ft`} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Cost per floor" value={inr0((builtUp * num(rate)) / Math.max(1, Math.round(num(floors)) || 1))} />
              <ResultRow label="Main structural materials (below)" value={inr0(matTotal)} />
              <ResultRow label="Labour, finishing, fittings and the rest" value={inr0(rest)} />
              {num(extras) > 0 && <ResultRow label="Extras" value={inr0(num(extras))} />}
            </dl>
          </Panel>
          <Panel title="Materials you will need (thumb rule)">
            <table className="w-full text-[0.82rem] tabular-nums">
              <thead>
                <tr className="text-left text-[0.64rem] uppercase tracking-[0.08em] text-fg-3">
                  <th className="pb-1.5 font-semibold">Material</th>
                  <th className="pb-1.5 text-right font-semibold">Quantity</th>
                  <th className="pb-1.5 text-right font-semibold">Cost</th>
                </tr>
              </thead>
              <tbody>
                {mats.map((m) => (
                  <tr key={m.key} className="border-t border-line">
                    <td className="py-1.5">
                      {m.label}
                      <span className="block text-[0.66rem] text-fg-3">
                        {m.perSqft} {m.unit} per sq ft
                      </span>
                    </td>
                    <td className="py-1.5 text-right">
                      {plain(Math.ceil(m.qty), 0)} {m.unit}
                    </td>
                    <td className="py-1.5 text-right font-[650]">{inr0(m.cost)}</td>
                  </tr>
                ))}
                <tr className="border-t border-line font-[800]">
                  <td className="py-1.5">Total</td>
                  <td />
                  <td className="py-1.5 text-right">{inr0(matTotal)}</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-2 text-[0.68rem] text-fg-3">Thumb rules for an RCC-framed house; the structural design decides the real quantities. Keep 5–10% extra for wastage.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
