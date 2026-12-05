'use client';

import { useState } from 'react';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, money, num, pct } from '../kit';
import { ADDITIONAL_MEDICARE, ADDITIONAL_MEDICARE_THRESHOLD, FILING_LABEL, QBI_THRESHOLD_2026, SS_WAGE_BASE_2026, STD_DEDUCTION_2026, federalTax, type Filing } from '../tax/us';

/**
 * Self-employment (1099) tax calculator, US, 2026 (D-083): SE tax on 92.35% of net earnings — 12.4% Social Security
 * up to $184,500 (less any W-2 wages) and 2.9% Medicare, plus 0.9% additional Medicare — half of it deductible;
 * federal income tax with the 2026 brackets, standard deduction and 20% QBI deduction below the threshold;
 * quarterly estimated payments.
 */

const usd = (n: number) => money(n, 'USD');
const usd0 = (n: number) => money(n, 'USD', 0);

export default function SeTaxCalculator() {
  const [income, setIncome] = useState('85000');
  const [expenses, setExpenses] = useState('12000');
  const [filing, setFiling] = useState<Filing>('single');
  const [w2, setW2] = useState('0');
  const [withheld, setWithheld] = useState('0');
  const [qbi, setQbi] = useState(true);

  const net = Math.max(0, num(income) - num(expenses));
  const seBase = net * 0.9235;
  const has = seBase >= 400;
  const ssRoom = Math.max(0, SS_WAGE_BASE_2026 - num(w2));
  const ss = has ? Math.min(seBase, ssRoom) * 0.124 : 0;
  const medicare = has ? seBase * 0.029 : 0;
  const addMedicare = has ? Math.max(0, num(w2) + seBase - Math.max(ADDITIONAL_MEDICARE_THRESHOLD[filing], num(w2))) * ADDITIONAL_MEDICARE : 0;
  const seTax = ss + medicare;
  const half = seTax / 2;
  const agi = Math.max(0, num(w2) + net - half);
  const beforeQbi = Math.max(0, agi - STD_DEDUCTION_2026[filing]);
  const qbiAllowed = qbi && beforeQbi <= QBI_THRESHOLD_2026[filing];
  const qbiDed = qbiAllowed ? Math.min(0.2 * Math.max(0, net - half), 0.2 * beforeQbi) : 0;
  const taxable = Math.max(0, beforeQbi - qbiDed);
  const fed = federalTax(taxable, filing);
  const total = fed.tax + seTax + addMedicare;
  const owed = Math.max(0, total - num(withheld));
  const quarterly = owed / 4;
  const setAside = num(income) > 0 ? (owed / num(income)) * 100 : 0;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="Your self-employment income — 2026">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="1099 / freelance income" className="@md:col-span-2">
              <NumberInput value={income} onChange={setIncome} prefix="$" />
            </Field>
            <Field label="Business expenses" hint="Software, equipment, home office, mileage…">
              <NumberInput value={expenses} onChange={setExpenses} prefix="$" />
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
            <Field label="W-2 wages from a job (if any)">
              <NumberInput value={w2} onChange={setW2} prefix="$" />
            </Field>
            <Field label="Federal tax withheld from those wages">
              <NumberInput value={withheld} onChange={setWithheld} prefix="$" />
            </Field>
            <label className="flex items-start gap-2 text-[0.78rem] text-fg-2 @md:col-span-2">
              <input type="checkbox" className="mt-0.5 size-4 accent-[var(--brand-ink)]" checked={qbi} onChange={(e) => setQbi(e.target.checked)} />
              Take the 20% qualified business income (QBI) deduction — available to most sole proprietors with taxable income up to {usd0(QBI_THRESHOLD_2026[filing])}
            </label>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="What you’ll owe">
            <div className="grid gap-3 @md:grid-cols-2">
              <BigResult label="Total federal tax" value={usd0(total)} sub={`${pct(num(income) ? (total / num(income)) * 100 : 0)} of what you earn`} />
              <BigResult label="Each quarterly payment" value={usd0(quarterly)} sub={`Set aside about ${Math.ceil(setAside)}% of every payment`} />
            </div>
            <dl className="mt-3 text-[0.82rem]">
              <ResultRow label="Net profit" value={usd(net)} />
              <ResultRow label="Self-employment tax" value={usd(seTax)} hint={`15.3% of ${usd0(seBase)} (92.35% of profit)`} />
              <ResultRow label={<span className="text-fg-3">— Social Security (12.4%)</span>} value={<span className="text-fg-3">{usd(ss)}</span>} />
              <ResultRow label={<span className="text-fg-3">— Medicare (2.9%)</span>} value={<span className="text-fg-3">{usd(medicare)}</span>} />
              {addMedicare > 0 && <ResultRow label="Additional Medicare tax (0.9%)" value={usd(addMedicare)} />}
              <ResultRow label="Deduction for half of SE tax" value={`− ${usd(half)}`} />
              <ResultRow label="Standard deduction" value={`− ${usd0(STD_DEDUCTION_2026[filing])}`} />
              {qbiDed > 0 && <ResultRow label="QBI deduction (20%)" value={`− ${usd(qbiDed)}`} />}
              <ResultRow label="Taxable income" value={usd(taxable)} />
              <ResultRow label={`Federal income tax (top bracket ${fed.marginal * 100}%)`} value={usd(fed.tax)} />
              {num(withheld) > 0 && <ResultRow label="Already withheld from W-2" value={`− ${usd(num(withheld))}`} />}
              <ResultRow label="Still to pay for the year" value={usd(owed)} strong />
            </dl>
            {qbi && !qbiAllowed && <p className="mt-2 text-[0.72rem] text-[#92400e]">Your taxable income is above the QBI threshold, where the deduction is limited — it is left out here, so this estimate may be a little high.</p>}
          </Panel>
          <Panel title="Quarterly estimated tax dates">
            <ul className="grid grid-cols-2 gap-2 text-[0.8rem] @md:grid-cols-4">
              {[
                ['April 15', 'Jan – Mar income'],
                ['June 15', 'Apr – May income'],
                ['September 15', 'Jun – Aug income'],
                ['January 15', 'Sep – Dec income (next year)'],
              ].map(([d, p]) => (
                <li key={d} className="rounded-[0.6rem] bg-bg px-3 py-2">
                  <p className="font-[750]">{d}</p>
                  <p className="text-[0.68rem] text-fg-3">{p}</p>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.7rem] text-fg-3">Pay through IRS Direct Pay or EFTPS. A date on a weekend or holiday moves to the next business day. Federal only — most states also tax self-employment income.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
