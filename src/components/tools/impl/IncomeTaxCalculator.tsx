'use client';

import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { Field, NumberInput, Panel, ResultRow, ToolFrame, inr0, num, pct } from '../kit';
import { STD_DEDUCTION, TAX_YEAR, incomeTax, type AgeGroup, type Regime } from '../tax/india';

/**
 * Income tax calculator, India, tax year 2026-27 (D-083): new vs old regime side by side with slab-wise tax, rebate
 * or marginal relief, surcharge with marginal relief, 4% cess, monthly TDS and the old-regime deductions.
 */

interface Inputs {
  salary: string;
  interest: string;
  savings: string;
  other: string;
  employerNps: string;
  hra: string;
  pt: string;
  c80: string;
  d80self: string;
  d80parents: string;
  nps: string;
  homeLoan: string;
  otherDed: string;
}

const CAPS = { c80: 1_50_000, nps: 50_000, homeLoan: 2_00_000, pt: 2_500 };

function computeRegime(regime: Regime, age: AgeGroup, v: Inputs, parentsSenior: boolean) {
  const salary = num(v.salary);
  const gross = salary + num(v.interest) + num(v.other);
  const ded: [string, number][] = [];
  if (salary > 0) ded.push(['Standard deduction', Math.min(salary, STD_DEDUCTION[regime])]);
  if (num(v.employerNps) > 0) ded.push(['Employer’s NPS contribution', num(v.employerNps)]);
  if (regime === 'old') {
    const senior = age !== 'below60';
    ded.push(
      ['HRA exemption', num(v.hra)],
      ['Professional tax', Math.min(num(v.pt), CAPS.pt)],
      ['Investments — PF, PPF, ELSS, insurance (80C)', Math.min(num(v.c80), CAPS.c80)],
      ['Health insurance — self & family (80D)', Math.min(num(v.d80self), senior ? 50_000 : 25_000)],
      ['Health insurance — parents (80D)', Math.min(num(v.d80parents), parentsSenior ? 50_000 : 25_000)],
      ['Own NPS contribution (80CCD(1B))', Math.min(num(v.nps), CAPS.nps)],
      ['Home loan interest, self-occupied', Math.min(num(v.homeLoan), CAPS.homeLoan)],
      [senior ? 'Interest on deposits (80TTB)' : 'Savings account interest (80TTA)', senior ? Math.min(num(v.interest), 50_000) : Math.min(num(v.savings), 10_000)],
      ['Other deductions', num(v.otherDed)],
    );
  }
  const shown = ded.filter(([, x]) => x > 0);
  const totalDed = Math.min(gross, shown.reduce((s, [, x]) => s + x, 0));
  const taxable = Math.max(0, gross - totalDed);
  return { gross, deductions: shown, totalDed, taxable, tax: incomeTax(taxable, regime, age) };
}

function RegimeCard({ title, r, better, saving }: { title: string; r: ReturnType<typeof computeRegime>; better: boolean; saving: number }) {
  const t = r.tax;
  return (
    <Panel className={cx(better && 'ring-2 ring-[var(--brand-ink)]')}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-fg-3">{title}</p>
          <p className="mt-1 text-[clamp(1.5rem,4cqi,2rem)] font-[800] leading-tight tracking-[-0.03em] tabular-nums">{inr0(t.total)}</p>
          <p className="text-[0.75rem] text-fg-2">{inr0(t.total / 12)} a month · {r.gross > 0 ? pct((t.total / r.gross) * 100) : '0%'} of income</p>
        </div>
        {better && (
          <span className="ui-ok flex shrink-0 items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-1 text-[0.68rem] font-[750]">
            <CircleCheck size={12} aria-hidden="true" /> {saving > 0 ? `Saves ${inr0(saving)}` : 'Same tax'}
          </span>
        )}
      </div>
      <dl className="mt-3 text-[0.8rem]">
        <ResultRow label="Gross income" value={inr0(r.gross)} />
        {r.deductions.map(([k, x]) => (
          <ResultRow key={k} label={<span className="text-fg-3">− {k}</span>} value={<span className="text-fg-3">{inr0(x)}</span>} />
        ))}
        <ResultRow label="Taxable income" value={inr0(r.taxable)} strong />
        <ResultRow label="Tax on slabs" value={inr0(t.slab)} />
        {t.rebate > 0 && <ResultRow label={`− ${t.rebateLabel}`} value={inr0(t.rebate)} />}
        {t.surcharge > 0 && <ResultRow label={`+ Surcharge (${t.surchargeRate * 100}%)`} value={inr0(t.surcharge)} />}
        <ResultRow label="+ Health & education cess (4%)" value={inr0(t.cess)} />
        <ResultRow label="Total tax" value={inr0(t.total)} strong />
      </dl>
      <details className="mt-2 text-[0.75rem]">
        <summary className="cursor-pointer font-semibold text-fg-2">Slab by slab</summary>
        <table className="mt-2 w-full tabular-nums">
          <tbody>
            {t.bands.map((b) => (
              <tr key={b.from} className="border-b border-line">
                <td className="py-1 text-fg-2">
                  {inr0(b.from)} – {Number.isFinite(b.to) ? inr0(b.to) : 'above'}
                </td>
                <td className="py-1 text-right text-fg-3">{b.rate * 100}%</td>
                <td className="py-1 text-right">{inr0(b.tax)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </Panel>
  );
}

export default function IncomeTaxCalculator() {
  const [age, setAge] = useState<AgeGroup>('below60');
  const [parentsSenior, setParentsSenior] = useState(false);
  const [v, setV] = useState<Inputs>({
    salary: '1800000',
    interest: '40000',
    savings: '8000',
    other: '0',
    employerNps: '0',
    hra: '120000',
    pt: '2500',
    c80: '150000',
    d80self: '25000',
    d80parents: '0',
    nps: '50000',
    homeLoan: '0',
    otherDed: '0',
  });
  const set = (k: keyof Inputs) => (x: string) => setV((p) => ({ ...p, [k]: x }));
  const nw = computeRegime('new', age, v, parentsSenior);
  const old = computeRegime('old', age, v, parentsSenior);
  const diff = old.tax.total - nw.tax.total;

  const money = (k: keyof Inputs, label: string, hint?: string) => (
    <Field label={label} hint={hint}>
      <NumberInput value={v[k]} onChange={set(k)} prefix="₹" />
    </Field>
  );

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="grid content-start gap-4">
          <Panel title={`Your income — tax year ${TAX_YEAR}`}>
            <div className="grid gap-3">
              <div className="grid gap-1">
                <span className="text-[0.7rem] font-semibold text-fg-3">Your age</span>
                <Segmented
                  label="Age"
                  value={age}
                  onChange={setAge}
                  options={[
                    { value: 'below60', label: 'Below 60' },
                    { value: '60to79', label: '60 – 79' },
                    { value: '80plus', label: '80 +' },
                  ]}
                />
              </div>
              <div className="grid gap-3 @md:grid-cols-2">
                {money('salary', 'Salary or pension (yearly, gross)')}
                {money('interest', 'Interest income', 'Savings and fixed deposits.')}
                {money('other', 'Other income', 'Freelance, rent (after 30%), etc.')}
                {money('employerNps', 'Employer’s NPS contribution', 'Up to 14% of basic (new) or 10% (old).')}
              </div>
            </div>
          </Panel>
          <Panel title="Deductions — old regime only">
            <div className="grid gap-3 @md:grid-cols-2">
              {money('hra', 'HRA exemption', 'Work it out with the HRA calculator.')}
              {money('c80', 'PF, PPF, ELSS, insurance, tuition (80C)', 'Up to ₹1,50,000.')}
              {money('d80self', 'Health insurance — self & family', age === 'below60' ? 'Up to ₹25,000.' : 'Up to ₹50,000.')}
              <Field label="Health insurance — parents" hint={parentsSenior ? 'Up to ₹50,000.' : 'Up to ₹25,000.'}>
                <NumberInput value={v.d80parents} onChange={set('d80parents')} prefix="₹" />
                <label className="mt-1 flex items-center gap-1.5 text-[0.68rem] text-fg-2">
                  <input type="checkbox" className="size-3.5 accent-[var(--brand-ink)]" checked={parentsSenior} onChange={(e) => setParentsSenior(e.target.checked)} />
                  Parents are 60 or older
                </label>
              </Field>
              {money('nps', 'Your own NPS (80CCD(1B))', 'Up to ₹50,000, over the ₹1.5 lakh.')}
              {money('homeLoan', 'Home loan interest (self-occupied)', 'Up to ₹2,00,000.')}
              {age === 'below60' && money('savings', 'Of the interest: savings account', 'Up to ₹10,000 is deductible.')}
              {money('pt', 'Professional tax paid', 'Up to ₹2,500.')}
              {money('otherDed', 'Other deductions', 'Education loan interest, donations…')}
            </div>
          </Panel>
        </div>
        <div className="grid content-start gap-4">
          <div className="rounded-[0.85rem] bg-[color-mix(in_oklab,var(--brand)_10%,#fff)] px-4 py-3 text-[0.85rem]">
            {diff === 0 ? (
              <p>Both regimes give the same tax.</p>
            ) : (
              <p>
                The <strong>{diff > 0 ? 'new' : 'old'} regime</strong> saves you <strong>{inr0(Math.abs(diff))}</strong> a year ({inr0(Math.abs(diff) / 12)} a month).
              </p>
            )}
          </div>
          <div className="grid gap-4 @2xl:grid-cols-2">
            <RegimeCard title="New regime (default)" r={nw} better={diff >= 0} saving={Math.max(0, diff)} />
            <RegimeCard title="Old regime" r={old} better={diff < 0} saving={Math.max(0, -diff)} />
          </div>
          <p className="text-[0.7rem] text-fg-3">
            Tax year {TAX_YEAR} (1 April 2026 – 31 March 2027) under the Income-tax Act, 2025 — Budget 2026 kept the slabs. Capital gains taxed at special rates are not included. Salaried employees can switch regimes every year; people with business income can switch back only once.
          </p>
        </div>
      </div>
    </ToolFrame>
  );
}
