'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, inr, num, round2 } from '../kit';

/** EPF, EPS, EDLI and ESI (D-081). Rates as published by EPFO and ESIC; EPF interest 8.25% for 2025-26. */

const PF_CEILING = 15_000;
const ESI_CEILING = 21_000;
const r = (n: number) => Math.round(n); // EPFO and ESIC round contributions to the rupee

export default function EpfEsiCalculator() {
  const [basic, setBasic] = useState('22000');
  const [da, setDa] = useState('3000');
  const [gross, setGross] = useState('32000');
  const [basis, setBasis] = useState<'actual' | 'ceiling'>('actual');

  const pfWages = num(basic) + num(da);
  const wagesUsed = basis === 'ceiling' ? Math.min(pfWages, PF_CEILING) : pfWages;
  const eeEpf = r(wagesUsed * 0.12);
  const eps = r(Math.min(pfWages, PF_CEILING) * 0.0833);
  const erEpf = Math.max(0, r(wagesUsed * 0.12) - eps);
  const edli = r(Math.min(pfWages, PF_CEILING) * 0.005);
  const admin = r(wagesUsed * 0.005);

  const g = num(gross);
  const esiApplies = g > 0 && g <= ESI_CEILING;
  const eeEsi = esiApplies ? Math.ceil(round2(g * 0.0075)) : 0;
  const erEsi = esiApplies ? Math.ceil(round2(g * 0.0325)) : 0;

  const employeeTotal = eeEpf + eeEsi;
  const employerTotal = eps + erEpf + edli + admin + erEsi;

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Panel title="Monthly pay">
          <div className="grid gap-3 @md:grid-cols-2">
            <Field label="Basic pay">
              <NumberInput value={basic} onChange={setBasic} prefix="₹" />
            </Field>
            <Field label="Dearness allowance">
              <NumberInput value={da} onChange={setDa} prefix="₹" placeholder="0" />
            </Field>
            <Field label="Gross monthly pay (for ESI)" className="@md:col-span-2" hint="All wages paid in the month, before deductions.">
              <NumberInput value={gross} onChange={setGross} prefix="₹" />
            </Field>
            <div className="@md:col-span-2">
              <p className="mb-1.5 text-[0.7rem] font-semibold text-fg-3">PF contributions on</p>
              <Segmented
                label="PF contribution basis"
                value={basis}
                onChange={setBasis}
                options={[
                  { value: 'actual', label: `Actual wages (${inr(pfWages)})` },
                  { value: 'ceiling', label: 'Capped at ₹15,000' },
                ]}
              />
            </div>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <div className="grid gap-3 @md:grid-cols-2">
            <BigResult label="Employee pays" value={inr(employeeTotal)} sub="Deducted from salary each month" />
            <BigResult label="Employer pays" value={inr(employerTotal)} sub="On top of salary, part of CTC" />
          </div>
          <Panel title="Breakdown">
            <dl className="text-[0.85rem]">
              <ResultRow label="Employee EPF (12%)" value={inr(eeEpf)} />
              <ResultRow label="Employer EPS (8.33% up to ₹15,000)" value={inr(eps)} hint="Pension; at most ₹1,250 a month" />
              <ResultRow label="Employer EPF (12% − EPS)" value={inr(erEpf)} />
              <ResultRow label="Employer EDLI (0.5% up to ₹15,000)" value={inr(edli)} />
              <ResultRow label="EPF admin charges (0.5%)" value={inr(admin)} />
              <ResultRow label="Into the employee’s EPF account" value={inr(eeEpf + erEpf)} strong hint="Earns 8.25% a year (2025-26)" />
              {esiApplies ? (
                <>
                  <ResultRow label="Employee ESI (0.75%)" value={inr(eeEsi)} />
                  <ResultRow label="Employer ESI (3.25%)" value={inr(erEsi)} />
                </>
              ) : (
                <ResultRow label="ESI" value="Not applicable" hint={`Gross pay above ₹${ESI_CEILING.toLocaleString('en-IN')} a month`} />
              )}
            </dl>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
