'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, inr0, num } from '../kit';

/**
 * Gratuity (D-081): Payment of Gratuity Act formula, the ₹20 lakh tax-free ceiling, the one-year rule for fixed-term
 * employees under the Code on Social Security (in force 21 Nov 2025) and its optional 50% wage rule.
 */

const TAX_FREE_LIMIT = 2_000_000;

export default function GratuityCalculator() {
  const [wages, setWages] = useState('50000');
  const [total, setTotal] = useState('');
  const [years, setYears] = useState('10');
  const [months, setMonths] = useState('7');
  const [covered, setCovered] = useState<'yes' | 'no'>('yes');
  const [term, setTerm] = useState<'permanent' | 'fixed'>('permanent');
  const [rule50, setRule50] = useState(false);

  const basic = num(wages);
  const totalPay = num(total);
  // Labour codes: if basic + DA is under half of total pay, the shortfall counts as wages.
  const wageBase = rule50 && totalPay > basic ? Math.max(basic, totalPay / 2) : basic;
  const y = Math.max(0, Math.floor(num(years)));
  const m = Math.min(11, Math.max(0, Math.floor(num(months))));
  const service = y + m / 12;
  const counted = covered === 'yes' ? y + (m > 6 ? 1 : 0) : y;
  const minYears = term === 'fixed' ? 1 : 5;
  const eligible = service >= minYears;
  const amount = covered === 'yes' ? (15 * wageBase * counted) / 26 : (15 * wageBase * counted) / 30;
  const exempt = Math.min(amount, TAX_FREE_LIMIT);

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Panel title="Your service and pay">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Last monthly basic + DA" className="@md:col-span-2" hint="Dearness allowance included; other allowances are not, unless the 50% rule below applies.">
              <NumberInput value={wages} onChange={setWages} prefix="₹" />
            </Field>
            <Field label="Years of service">
              <NumberInput value={years} onChange={setYears} suffix="yrs" />
            </Field>
            <Field label="Extra months">
              <NumberInput value={months} onChange={setMonths} suffix="mo" />
            </Field>
            <div className="grid gap-2 @md:col-span-2">
              <p className="text-[0.7rem] font-semibold text-fg-3">Employer covered by the Gratuity Act? (10+ employees)</p>
              <Segmented
                label="Employer covered by the Gratuity Act"
                value={covered}
                onChange={setCovered}
                options={[
                  { value: 'yes', label: 'Yes — 26-day month' },
                  { value: 'no', label: 'No — 30-day month' },
                ]}
              />
              <p className="mt-1 text-[0.7rem] font-semibold text-fg-3">Type of employment</p>
              <Segmented
                label="Type of employment"
                value={term}
                onChange={setTerm}
                options={[
                  { value: 'permanent', label: 'Permanent (5 years)' },
                  { value: 'fixed', label: 'Fixed-term (1 year)' },
                ]}
              />
            </div>
            <label className="flex items-start gap-2 text-[0.78rem] text-fg-2 @md:col-span-2">
              <input type="checkbox" checked={rule50} onChange={(e) => setRule50(e.target.checked)} className="mt-0.5 size-4 accent-[var(--brand-ink)]" />
              <span>
                Apply the labour codes’ 50% wage rule
                <span className="block text-[0.68rem] text-fg-3">If basic + DA is less than half of your total monthly pay, half of total pay is used. Sources differ on the exact base — confirm with HR.</span>
              </span>
            </label>
            {rule50 && (
              <Field label="Total monthly pay (CTC ÷ 12)" className="@md:col-span-2">
                <NumberInput value={total} onChange={setTotal} prefix="₹" />
              </Field>
            )}
          </div>
        </Panel>
        <Panel title="Your gratuity">
          <BigResult
            label={eligible ? 'Gratuity payable' : 'Not yet eligible'}
            value={inr0(eligible ? amount : 0)}
            tone={eligible ? undefined : 'bad'}
            sub={eligible ? `${counted} year${counted === 1 ? '' : 's'} counted` : `Needs ${minYears} year${minYears === 1 ? '' : 's'} of continuous service (death or disablement excepted). Estimated amount once eligible: ${inr0(amount)}.`}
          />
          <dl className="mt-3 text-[0.85rem]">
            <ResultRow label="Wages used" value={inr0(wageBase)} hint={rule50 && wageBase > basic ? 'Raised to half of total pay (50% rule)' : undefined} />
            <ResultRow label="Service" value={`${y} yrs ${m} mo`} hint={covered === 'yes' ? 'Part-year over 6 months counts as a full year' : 'Only completed years count'} />
            <ResultRow label="Formula" value={`15 × ${inr0(wageBase)} × ${counted} ÷ ${covered === 'yes' ? 26 : 30}`} />
            <ResultRow label="Tax-free (up to ₹20 lakh)" value={inr0(eligible ? exempt : 0)} strong />
            {eligible && amount > TAX_FREE_LIMIT && <ResultRow label="Taxable as salary" value={inr0(amount - TAX_FREE_LIMIT)} />}
          </dl>
          <p className="mt-3 text-[0.7rem] text-fg-3">An estimate under the Payment of Gratuity Act and the Code on Social Security. Your employer’s policy may pay more; check your final settlement with HR.</p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
