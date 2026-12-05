'use client';

import { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ToolFrame, inr0, num } from '../kit';
import { STD_DEDUCTION, hraExemption, incomeTax, type Regime } from '../tax/india';

/**
 * CTC to in-hand salary calculator (D-083): splits a CTC into basic, HRA, special allowance, employer PF, gratuity,
 * ESI and variable pay, then takes off employee PF, professional tax and income tax (new or old regime) to give the
 * monthly take-home. Uses the tax engine in ../tax/india.
 */

type PfMode = 'cap' | 'full' | 'none';

const PT_OPTIONS = [
  { value: '2400', label: '₹200 a month (Karnataka, Telangana, West Bengal, Gujarat…)' },
  { value: '2500', label: '₹2,500 a year (Maharashtra, Tamil Nadu)' },
  { value: '0', label: 'None (Delhi, Uttar Pradesh, Haryana, Rajasthan…)' },
];

function structure(ctc: number, basicPct: number, hraPct: number, pf: PfMode, gratuity: boolean, variable: number) {
  const basic = (ctc * basicPct) / 100;
  const pfWage = pf === 'cap' ? Math.min(basic / 12, 15_000) * 12 : basic;
  const employerPf = pf === 'none' ? 0 : pfWage * 0.12;
  const grat = gratuity ? basic * 0.0481 : 0;
  let gross = ctc - employerPf - grat - variable;
  let employerEsi = 0;
  if (gross / 12 <= 21_000 && gross > 0) {
    gross = gross / 1.0325; // ESI: employer 3.25% of gross is part of CTC
    employerEsi = gross * 0.0325;
  }
  const hra = Math.min(basic * (hraPct / 100), Math.max(0, gross - basic));
  const special = gross - basic - hra;
  return { basic, hra, special, gross, employerPf, grat, employerEsi, variable, employeePf: employerPf, employeeEsi: employerEsi ? Math.ceil(gross * 0.0075) : 0 };
}

export default function CtcCalculator() {
  const [ctc, setCtc] = useState('1200000');
  const [basicPct, setBasicPct] = useState('50');
  const [metro, setMetro] = useState(true);
  const [pf, setPf] = useState<PfMode>('cap');
  const [gratuity, setGratuity] = useState(true);
  const [variable, setVariable] = useState('0');
  const [pt, setPt] = useState('2400');
  const [regime, setRegime] = useState<Regime>('new');
  const [rent, setRent] = useState('20000');
  const [c80, setC80] = useState('50000');

  const s = structure(num(ctc), Math.min(100, Math.max(10, num(basicPct) || 50)), metro ? 50 : 40, pf, gratuity, num(variable));
  const taxFor = (r: Regime) => {
    let taxable = s.gross + s.variable - STD_DEDUCTION[r];
    if (r === 'old') {
      taxable -= hraExemption(s.basic, s.hra, num(rent) * 12, metro).exempt;
      taxable -= Math.min(1_50_000, s.employeePf + num(c80));
      taxable -= Math.min(2_500, num(pt));
    }
    return incomeTax(Math.max(0, taxable), r).total;
  };
  const tax = taxFor(regime);
  const otherTax = taxFor(regime === 'new' ? 'old' : 'new');
  const deductions = s.employeePf + s.employeeEsi + num(pt) + tax;
  const inHandYear = s.gross + s.variable - deductions;
  const monthly = (s.gross - s.employeePf - s.employeeEsi - num(pt) - tax) / 12;
  const otherMonthly = monthly + (tax - otherTax) / 12;
  const bad = s.special < 0 || s.gross <= 0;

  const rows: [string, number, boolean?][] = [
    ['Basic salary', s.basic],
    ['House rent allowance', s.hra],
    ['Special allowance', s.special],
    ['Gross salary', s.gross, true],
    ['Employer PF (12%)', s.employerPf],
    ...(s.grat ? ([['Gratuity (4.81% of basic)', s.grat]] as [string, number][]) : []),
    ...(s.employerEsi ? ([['Employer ESI (3.25%)', s.employerEsi]] as [string, number][]) : []),
    ...(s.variable ? ([['Variable pay / bonus', s.variable]] as [string, number][]) : []),
    ['Cost to company (CTC)', num(ctc), true],
  ];
  const cuts: [string, number][] = [
    ['Employee PF (12%)', s.employeePf],
    ...(s.employeeEsi ? ([['Employee ESI (0.75%)', s.employeeEsi]] as [string, number][]) : []),
    ['Professional tax', num(pt)],
    [`Income tax (${regime} regime, incl. cess)`, tax],
  ];

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <Panel title="Your offer">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="CTC per year" className="@md:col-span-2">
              <NumberInput value={ctc} onChange={setCtc} prefix="₹" />
            </Field>
            <Field label="Basic pay as % of CTC" hint="Labour codes: wages should be at least half of pay.">
              <NumberInput value={basicPct} onChange={setBasicPct} suffix="%" />
            </Field>
            <Field label="Variable pay / bonus in the CTC (yearly)">
              <NumberInput value={variable} onChange={setVariable} prefix="₹" />
            </Field>
            <Field label="Employer PF">
              <select className="ui-input" value={pf} onChange={(e) => setPf(e.target.value as PfMode)}>
                <option value="cap">12% on up to ₹15,000 basic (₹1,800 a month)</option>
                <option value="full">12% of the full basic</option>
                <option value="none">No PF</option>
              </select>
            </Field>
            <Field label="Professional tax (your state)">
              <select className="ui-input" value={pt} onChange={(e) => setPt(e.target.value)}>
                {PT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
              <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={gratuity} onChange={(e) => setGratuity(e.target.checked)} />
              Gratuity is included in the CTC
            </label>
            <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
              <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={metro} onChange={(e) => setMetro(e.target.checked)} />
              I live in a 50% HRA city
            </label>
            <div className="grid gap-1 @md:col-span-2">
              <span className="text-[0.7rem] font-semibold text-fg-3">Tax regime</span>
              <Segmented
                label="Tax regime"
                value={regime}
                onChange={setRegime}
                options={[
                  { value: 'new', label: 'New regime' },
                  { value: 'old', label: 'Old regime' },
                ]}
              />
            </div>
            {regime === 'old' && (
              <>
                <Field label="Rent you pay (monthly)">
                  <NumberInput value={rent} onChange={setRent} prefix="₹" />
                </Field>
                <Field label="Other 80C investments (yearly)" hint="Employee PF already counts.">
                  <NumberInput value={c80} onChange={setC80} prefix="₹" />
                </Field>
              </>
            )}
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Take-home">
            {bad ? (
              <p className="flex gap-2 text-[0.8rem] text-[#92400e]">
                <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> The basic pay, PF and variable pay add up to more than the CTC — lower the basic percentage or variable pay.
              </p>
            ) : (
              <>
                <BigResult label="In-hand salary per month" value={inr0(monthly)} sub={`${inr0(inHandYear)} a year including variable pay · ${regime === 'new' ? 'old' : 'new'} regime: ${inr0(otherMonthly)} a month`} />
                <table className="mt-4 w-full text-[0.8rem] tabular-nums">
                  <thead>
                    <tr className="text-left text-[0.68rem] uppercase tracking-[0.08em] text-fg-3">
                      <th className="pb-1 font-semibold">Salary structure</th>
                      <th className="pb-1 text-right font-semibold">Monthly</th>
                      <th className="pb-1 text-right font-semibold">Yearly</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(([k, x, strong]) => (
                      <tr key={k} className={strong ? 'border-t border-line font-[750]' : ''}>
                        <td className="py-1">{k}</td>
                        <td className="py-1 text-right">{inr0(x / 12)}</td>
                        <td className="py-1 text-right">{inr0(x)}</td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={3} className="pb-1 pt-3 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">
                        Deductions from pay
                      </td>
                    </tr>
                    {cuts.map(([k, x]) => (
                      <tr key={k}>
                        <td className="py-1 text-fg-2">− {k}</td>
                        <td className="py-1 text-right text-fg-2">{inr0(x / 12)}</td>
                        <td className="py-1 text-right text-fg-2">{inr0(x)}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-line text-[0.9rem] font-[800]">
                      <td className="py-1.5">In-hand (excluding variable pay)</td>
                      <td className="py-1.5 text-right">{inr0(monthly)}</td>
                      <td className="py-1.5 text-right">{inr0(monthly * 12)}</td>
                    </tr>
                  </tbody>
                </table>
              </>
            )}
          </Panel>
          <p className="text-[0.7rem] text-fg-3">Estimate for tax year 2026-27. Income tax is spread evenly over 12 months, including tax on variable pay. Your employer’s structure, reimbursements and investment proofs change the exact figure.</p>
        </div>
      </div>
    </ToolFrame>
  );
}
