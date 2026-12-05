'use client';

import { useState } from 'react';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num, pct } from '../kit';

/**
 * UK take-home pay calculator, 2026/27, England, Wales and Northern Ireland (D-087): income tax (personal allowance
 * £12,570, tapered above £100,000; 20% to £50,270, 40% to £125,140, 45% above), employee National Insurance (8%
 * between £12,570 and £50,270, 2% above), workplace pension (salary sacrifice or net pay) and student loans (Plan 1
 * £26,900, Plan 2 £29,385, Plan 4 £33,795, Plan 5 £25,000 at 9%; Postgraduate £21,000 at 6%). Scottish rates differ.
 */

const PA = 12_570;
const BASIC_BAND = 37_700;
const ADDITIONAL = 125_140;
const PT = 12_570;
const UEL = 50_270;
const LOANS: Record<string, { label: string; threshold: number }> = {
  none: { label: 'No student loan', threshold: Infinity },
  p1: { label: 'Plan 1 (£26,900)', threshold: 26_900 },
  p2: { label: 'Plan 2 (£29,385)', threshold: 29_385 },
  p4: { label: 'Plan 4 — Scotland (£33,795)', threshold: 33_795 },
  p5: { label: 'Plan 5 (£25,000)', threshold: 25_000 },
};

const gbp = (n: number) => money(n, 'GBP');

export default function UkSalary() {
  const [salary, setSalary] = useState('40000');
  const [bonus, setBonus] = useState('0');
  const [pensionPct, setPensionPct] = useState('5');
  const [pensionType, setPensionType] = useState<'sacrifice' | 'netpay'>('netpay');
  const [loan, setLoan] = useState('none');
  const [pg, setPg] = useState(false);

  const gross = num(salary) + num(bonus);
  const pension = (gross * Math.min(100, num(pensionPct))) / 100;
  const sacrifice = pensionType === 'sacrifice' ? pension : 0;
  const niPay = Math.max(0, gross - sacrifice);
  const ani = Math.max(0, gross - pension);
  const allowance = Math.max(0, PA - Math.max(0, ani - 100_000) / 2);
  const taxable = Math.max(0, ani - allowance);
  const basic = Math.min(taxable, BASIC_BAND) * 0.2;
  const higher = Math.max(0, Math.min(taxable, ADDITIONAL) - BASIC_BAND) * 0.4;
  const additional = Math.max(0, taxable - ADDITIONAL) * 0.45;
  const tax = basic + higher + additional;
  const ni = Math.max(0, Math.min(niPay, UEL) - PT) * 0.08 + Math.max(0, niPay - UEL) * 0.02;
  const sl = loan === 'none' ? 0 : Math.max(0, niPay - LOANS[loan]!.threshold) * 0.09;
  const pgl = pg ? Math.max(0, niPay - 21_000) * 0.06 : 0;
  const takeHome = gross - pension - tax - ni - sl - pgl;
  const employerNi = Math.max(0, niPay - 5_000) * 0.15;
  const marginal = (ani > ADDITIONAL ? 45 : ani > 100_000 ? 60 : taxable > BASIC_BAND ? 40 : taxable > 0 ? 20 : 0) + (niPay > UEL ? 2 : niPay > PT ? 8 : 0);

  const rows: [string, number, boolean?][] = [
    ['Gross pay', gross, true],
    ...(pension ? ([[`Pension (${num(pensionPct)}%, ${pensionType === 'sacrifice' ? 'salary sacrifice' : 'net pay'})`, -pension]] as [string, number][]) : []),
    ['Income tax', -tax],
    ['National Insurance', -ni],
    ...(sl ? ([[`Student loan (${LOANS[loan]!.label.split(' (')[0]})`, -sl]] as [string, number][]) : []),
    ...(pgl ? ([['Postgraduate loan', -pgl]] as [string, number][]) : []),
    ['Take-home pay', takeHome, true],
  ];

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="Your pay — 2026/27 tax year">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Annual salary" className="@md:col-span-2">
              <NumberInput value={salary} onChange={setSalary} prefix="£" />
            </Field>
            <Field label="Bonus or overtime this year">
              <NumberInput value={bonus} onChange={setBonus} prefix="£" />
            </Field>
            <Field label="Workplace pension">
              <NumberInput value={pensionPct} onChange={setPensionPct} suffix="%" />
            </Field>
            <Field label="Pension paid by" className="@md:col-span-2" hint="Salary sacrifice also saves National Insurance. Relief-at-source schemes: use 0% here, as tax relief is added to your pot instead.">
              <select className="ui-input" value={pensionType} onChange={(e) => setPensionType(e.target.value as 'sacrifice' | 'netpay')}>
                <option value="netpay">Net pay arrangement (before tax)</option>
                <option value="sacrifice">Salary sacrifice (before tax and NI)</option>
              </select>
            </Field>
            <Field label="Student loan">
              <select className="ui-input" value={loan} onChange={(e) => setLoan(e.target.value)}>
                {Object.entries(LOANS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </Field>
            <label className="flex items-end gap-2 pb-2 text-[0.78rem] text-fg-2">
              <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={pg} onChange={(e) => setPg(e.target.checked)} />
              Postgraduate loan
            </label>
          </div>
          <p className="mt-3 text-[0.7rem] text-fg-3">For England, Wales and Northern Ireland with the standard 1257L tax code. Scotland has its own income tax bands.</p>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Your take-home pay">
            <BigResult label="Take-home per month" value={gbp(takeHome / 12)} sub={`${gbp(takeHome)} a year · ${gbp(takeHome / 52)} a week`} />
            <table className="mt-4 w-full text-[0.82rem] tabular-nums">
              <thead>
                <tr className="text-left text-[0.64rem] uppercase tracking-[0.08em] text-fg-3">
                  <th className="pb-1 font-semibold" />
                  <th className="pb-1 text-right font-semibold">Year</th>
                  <th className="pb-1 text-right font-semibold">Month</th>
                  <th className="pb-1 text-right font-semibold">Week</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, v, strong]) => (
                  <tr key={k} className={strong ? 'border-t border-line font-[750]' : 'text-fg-2'}>
                    <td className="py-1">{k}</td>
                    <td className="py-1 text-right">{gbp(v)}</td>
                    <td className="py-1 text-right">{gbp(v / 12)}</td>
                    <td className="py-1 text-right">{gbp(v / 52)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="mt-3 text-[0.8rem]">
              <ResultRow label="Personal allowance" value={gbp(allowance)} hint={allowance < PA ? 'Reduced by £1 for every £2 over £100,000' : undefined} />
              <ResultRow label="Taxable income" value={gbp(taxable)} />
              <ResultRow label="Effective deduction rate" value={pct(gross ? ((tax + ni + sl + pgl) / gross) * 100 : 0)} />
              <ResultRow label="Tax + NI on your next £1" value={`${marginal}p`} />
              <ResultRow label="Your employer also pays NI" value={gbp(employerNi)} hint="15% above £5,000" />
            </dl>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
