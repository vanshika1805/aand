'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num, pct } from '../kit';
import {
  ADDITIONAL_MEDICARE,
  CHILD_TAX_CREDIT_2026,
  FILING_LABEL,
  MEDICARE_RATE,
  OTHER_DEPENDENT_CREDIT,
  SS_RATE,
  SS_WAGE_BASE_2026,
  STD_DEDUCTION_2026,
  federalTax,
  type Filing,
} from '../tax/us';
import { US_STATES } from '../tax/us-states';

/**
 * Paycheck calculator, US, 2026 (D-083): take-home pay per paycheck after federal income tax (2026 brackets and
 * standard deduction, child and dependent credits), Social Security (6.2% up to $184,500), Medicare (1.45% + 0.9%
 * over $200,000), state income tax (your rate; zero in states with no wage tax) and pre-tax deductions.
 */

const FREQ = [
  { value: '52', label: 'Weekly' },
  { value: '26', label: 'Every 2 weeks' },
  { value: '24', label: 'Twice a month' },
  { value: '12', label: 'Monthly' },
] as const;
type Freq = (typeof FREQ)[number]['value'];

const usd = (n: number) => money(n, 'USD');

export default function PaycheckCalculator() {
  const [mode, setMode] = useState<'salary' | 'hourly'>('salary');
  const [salary, setSalary] = useState('75000');
  const [rate, setRate] = useState('28');
  const [hours, setHours] = useState('40');
  const [freq, setFreq] = useState<Freq>('26');
  const [filing, setFiling] = useState<Filing>('single');
  const [kids, setKids] = useState('0');
  const [others, setOthers] = useState('0');
  const [k401, setK401] = useState('6');
  const [health, setHealth] = useState('120');
  const [state, setState] = useState('CA');
  const [stateRate, setStateRate] = useState('5');

  const periods = Number(freq);
  const annual = mode === 'salary' ? num(salary) : num(rate) * num(hours) * 52;
  const st = US_STATES.find((s) => s.code === state)!;
  const noTax = st.noWageTax;
  const retirement = (annual * Math.min(100, num(k401))) / 100;
  const sec125 = num(health) * periods;
  const fedWages = Math.max(0, annual - retirement - sec125);
  const ficaWages = Math.max(0, annual - sec125);
  const taxable = Math.max(0, fedWages - STD_DEDUCTION_2026[filing]);
  const fed = federalTax(taxable, filing);
  const credits = Math.round(num(kids)) * CHILD_TAX_CREDIT_2026 + Math.round(num(others)) * OTHER_DEPENDENT_CREDIT;
  const fedTax = Math.max(0, fed.tax - credits);
  const ss = Math.min(ficaWages, SS_WAGE_BASE_2026) * SS_RATE;
  const medicare = ficaWages * MEDICARE_RATE + Math.max(0, ficaWages - 200_000) * ADDITIONAL_MEDICARE;
  const stateTax = noTax ? 0 : (fedWages * num(stateRate)) / 100;
  const net = annual - retirement - sec125 - fedTax - ss - medicare - stateTax;
  const per = (n: number) => n / periods;

  const rows: [string, number][] = [
    ['Federal income tax', fedTax],
    ['Social Security (6.2%)', ss],
    ['Medicare (1.45%)', medicare],
    [noTax ? `State income tax (${st.name}: none)` : `State income tax (${st.name})`, stateTax],
    ['401(k) / 403(b)', retirement],
    ['Health, dental, FSA (pre-tax)', sec125],
  ];

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="Your pay — 2026">
          <div className="grid gap-3">
            <Segmented
              label="Paid by"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'salary', label: 'Salary' },
                { value: 'hourly', label: 'Hourly' },
              ]}
            />
            <div className="grid gap-3 @md:grid-cols-2">
              {mode === 'salary' ? (
                <Field label="Annual salary" className="@md:col-span-2">
                  <NumberInput value={salary} onChange={setSalary} prefix="$" />
                </Field>
              ) : (
                <>
                  <Field label="Hourly rate">
                    <NumberInput value={rate} onChange={setRate} prefix="$" />
                  </Field>
                  <Field label="Hours a week">
                    <NumberInput value={hours} onChange={setHours} />
                  </Field>
                </>
              )}
              <Field label="Pay frequency">
                <select className="ui-input" value={freq} onChange={(e) => setFreq(e.target.value as Freq)}>
                  {FREQ.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Filing status">
                <select className="ui-input" value={filing} onChange={(e) => setFiling(e.target.value as Filing)}>
                  {(Object.keys(FILING_LABEL) as Filing[]).map((f) => (
                    <option key={f} value={f}>
                      {FILING_LABEL[f]}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Children under 17" hint="$2,200 credit each.">
                <NumberInput value={kids} onChange={setKids} />
              </Field>
              <Field label="Other dependents" hint="$500 credit each.">
                <NumberInput value={others} onChange={setOthers} />
              </Field>
              <Field label="401(k) contribution" hint="% of pay, pre-tax.">
                <NumberInput value={k401} onChange={setK401} suffix="%" />
              </Field>
              <Field label="Health insurance per paycheck" hint="Pre-tax premiums, FSA.">
                <NumberInput value={health} onChange={setHealth} prefix="$" />
              </Field>
              <Field label="State">
                <select className="ui-input" value={state} onChange={(e) => setState(e.target.value)}>
                  {US_STATES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.name}
                      {s.noWageTax ? ' (no income tax)' : ''}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="State income tax rate" hint={noTax ? `${st.name} has no state income tax on wages.` : 'Your state’s rate on your income (local taxes not included).'}>
                <NumberInput value={noTax ? '0' : stateRate} onChange={setStateRate} suffix="%" />
              </Field>
            </div>
          </div>
        </Panel>
        <Panel title="Your paycheck">
          <BigResult label={`Take-home per paycheck (${FREQ.find((f) => f.value === freq)!.label.toLowerCase()})`} value={usd(per(net))} sub={`${usd(net)} a year · ${pct(annual ? (net / annual) * 100 : 0)} of gross`} />
          <table className="mt-4 w-full text-[0.82rem] tabular-nums">
            <thead>
              <tr className="text-left text-[0.66rem] uppercase tracking-[0.08em] text-fg-3">
                <th className="pb-1 font-semibold" />
                <th className="pb-1 text-right font-semibold">Per paycheck</th>
                <th className="pb-1 text-right font-semibold">Per year</th>
              </tr>
            </thead>
            <tbody>
              <tr className="font-[750]">
                <td className="py-1">Gross pay</td>
                <td className="py-1 text-right">{usd(per(annual))}</td>
                <td className="py-1 text-right">{usd(annual)}</td>
              </tr>
              {rows.map(([k, x]) => (
                <tr key={k} className="text-fg-2">
                  <td className="py-1">− {k}</td>
                  <td className="py-1 text-right">{usd(per(x))}</td>
                  <td className="py-1 text-right">{usd(x)}</td>
                </tr>
              ))}
              <tr className="border-t border-line text-[0.92rem] font-[800]">
                <td className="py-1.5">Take-home pay</td>
                <td className="py-1.5 text-right">{usd(per(net))}</td>
                <td className="py-1.5 text-right">{usd(net)}</td>
              </tr>
            </tbody>
          </table>
          <dl className="mt-3 text-[0.78rem]">
            <ResultRow label="Federal taxable income" value={usd(taxable)} hint={`After the ${usd(STD_DEDUCTION_2026[filing])} standard deduction`} />
            <ResultRow label="Federal tax bracket" value={`${fed.marginal * 100}%`} />
          </dl>
          <p className="mt-3 text-[0.7rem] text-fg-3">
            An estimate for 2026 using the IRS brackets and standard deduction; your employer’s withholding follows your W-4 and can differ. Social Security stops at {usd(SS_WAGE_BASE_2026)} of wages. City and county taxes (such as New York City) are not included.
          </p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
