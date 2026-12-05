'use client';

import { useState } from 'react';
import { Info, TriangleAlert } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, inr0, num } from '../kit';
import { HRA_METROS_2026, HRA_METROS_OLD, hraExemption } from '../tax/india';

/**
 * HRA exemption calculator (D-083): least of HRA received, rent − 10% of salary, and 50% / 40% of salary — with the
 * eight 50% cities from tax year 2026-27 (Income-tax Rules, 2026) and the four before it.
 */

type Year = '2026' | '2025';

export default function HraCalculator() {
  const [year, setYear] = useState<Year>('2026');
  const [basic, setBasic] = useState('50000');
  const [da, setDa] = useState('0');
  const [hra, setHra] = useState('20000');
  const [rent, setRent] = useState('22000');
  const [city, setCity] = useState('Bengaluru');
  const [months, setMonths] = useState('12');

  const metros = year === '2026' ? HRA_METROS_2026 : HRA_METROS_OLD;
  const metro = metros.includes(city);
  const m = Math.min(12, Math.max(1, Math.round(num(months)) || 12));
  const salary = (num(basic) + num(da)) * m;
  const r = hraExemption(salary, num(hra) * m, num(rent) * m, metro);
  const least = r.exempt === r.a ? 'a' : r.exempt === r.b ? 'b' : 'c';
  // Rent beyond which the exemption stops growing: when rent − 10% of salary reaches the smaller of the other two limits.
  const rentCap = (Math.min(r.a, r.c) + 0.1 * salary) / m;
  const annualRent = num(rent) * m;
  const cities = [...HRA_METROS_2026, 'Other city'];

  const limits: { key: 'a' | 'b' | 'c'; label: string; value: number }[] = [
    { key: 'a', label: 'HRA you received', value: r.a },
    { key: 'b', label: 'Rent paid − 10% of salary', value: r.b },
    { key: 'c', label: `${metro ? 50 : 40}% of salary (${metro ? '50% city' : 'other city'})`, value: r.c },
  ];
  const max = Math.max(...limits.map((l) => l.value), 1);

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="Your salary and rent (per month)">
          <div className="grid gap-3">
            <Segmented
              label="Tax year"
              value={year}
              onChange={setYear}
              options={[
                { value: '2026', label: 'Tax year 2026-27 (new rules)' },
                { value: '2025', label: 'FY 2025-26' },
              ]}
            />
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label="Basic salary">
                <NumberInput value={basic} onChange={setBasic} prefix="₹" />
              </Field>
              <Field label="Dearness allowance (if any)">
                <NumberInput value={da} onChange={setDa} prefix="₹" />
              </Field>
              <Field label="HRA received">
                <NumberInput value={hra} onChange={setHra} prefix="₹" />
              </Field>
              <Field label="Rent you pay">
                <NumberInput value={rent} onChange={setRent} prefix="₹" />
              </Field>
              <Field label="City you live in">
                <select className="ui-input" value={city} onChange={(e) => setCity(e.target.value)}>
                  {cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Months you paid rent this year">
                <NumberInput value={months} onChange={setMonths} suffix="months" />
              </Field>
            </div>
            <p className="text-[0.7rem] text-fg-3">
              {year === '2026'
                ? 'From tax year 2026-27 the 50% limit covers Mumbai, Delhi, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad; every other city gets 40%.'
                : 'For FY 2025-26 only Mumbai, Delhi, Kolkata and Chennai get the 50% limit; every other city gets 40%.'}
            </p>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Your HRA exemption">
            <BigResult label="Tax-free HRA this year" value={inr0(r.exempt)} sub={`${inr0(r.exempt / m)} a month · taxable HRA ${inr0(r.taxable)}`} />
            <p className="mt-4 text-[0.72rem] font-semibold text-fg-3">The exemption is the lowest of these three</p>
            <ul className="mt-2 space-y-2.5">
              {limits.map((l) => (
                <li key={l.key}>
                  <div className="flex justify-between gap-3 text-[0.8rem]">
                    <span className={cx(least === l.key ? 'font-[750]' : 'text-fg-2')}>
                      {l.label}
                      {least === l.key && <span className="ml-1.5 rounded-full bg-[var(--brand-ink)] px-1.5 py-0.5 text-[0.6rem] font-bold text-white">lowest</span>}
                    </span>
                    <span className="tabular-nums">{inr0(l.value)}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-[rgb(14_14_18/0.07)]">
                    <div className={cx('h-full rounded-full', least === l.key ? 'bg-[var(--brand-ink)]' : 'bg-[rgb(14_14_18/0.22)]')} style={{ width: `${(l.value / max) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <dl className="mt-4 text-[0.8rem]">
              <ResultRow label="Salary for HRA (basic + DA)" value={inr0(salary)} />
              <ResultRow label="Rent paid in the year" value={inr0(annualRent)} />
            </dl>
          </Panel>
          {num(rent) > rentCap + 1 && r.exempt > 0 && (
            <p className="flex gap-2 rounded-[0.7rem] bg-bg p-3 text-[0.75rem] text-fg-2">
              <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              Rent above about {inr0(rentCap)} a month doesn’t increase your exemption — another limit is already lower.
            </p>
          )}
          {annualRent > 1_00_000 && (
            <p className="flex gap-2 rounded-[0.7rem] bg-[#fffbeb] p-3 text-[0.75rem] text-[#78350f]">
              <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              Rent is over ₹1 lakh a year, so your employer needs your landlord’s PAN — and from 2026-27, your relationship to the landlord in the declaration (Form 124).
            </p>
          )}
          <p className="text-[0.7rem] text-fg-3">HRA exemption is available only in the old tax regime. If you live in your own house or pay no rent, the whole HRA is taxable.</p>
        </div>
      </div>
    </ToolFrame>
  );
}
