'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { GST_STATES } from '@/components/prototypes/demos/gst';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, formatDocDate, inr, inr0, num, todayIso } from '../kit';
import { dueDateFor } from '../tax/gst-dates';

/**
 * GST late fee & interest calculator (D-083). GSTR-3B / GSTR-1: ₹50 a day (₹20 for nil returns), capped by turnover
 * at ₹2,000 / ₹5,000 / ₹10,000 (₹500 for nil) — Notifications 19/2021 and 20/2021. GSTR-9: ₹50 / ₹100 / ₹200 a day by
 * turnover band, capped at 0.04% / 0.04% / 0.5% of turnover in the state — Notification 07/2023. GSTR-4: ₹50 a day
 * (₹20 nil), capped at ₹2,000 (₹500 nil). Late fee is split equally between CGST and SGST. Interest 18% a year on
 * tax paid late in cash (section 50).
 */

type Form = 'GSTR-3B' | 'GSTR-1' | 'GSTR-9' | 'GSTR-4';
type Band = 'b1' | 'b2' | 'b3';

const BANDS: Record<'monthly' | 'annual', { value: Band; label: string }[]> = {
  monthly: [
    { value: 'b1', label: 'Up to ₹1.5 crore' },
    { value: 'b2', label: '₹1.5 – 5 crore' },
    { value: 'b3', label: 'Above ₹5 crore' },
  ],
  annual: [
    { value: 'b1', label: 'Up to ₹5 crore' },
    { value: 'b2', label: '₹5 – 20 crore' },
    { value: 'b3', label: 'Above ₹20 crore' },
  ],
};

function prevMonth(): string {
  const [y, m] = todayIso().split('-').map(Number) as [number, number];
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`;
}

export default function GstLateFee() {
  const [form, setForm] = useState<Form>('GSTR-3B');
  const [quarterly, setQuarterly] = useState(false);
  const [state, setState] = useState('09');
  const [period, setPeriod] = useState(prevMonth());
  const [dueOverride, setDueOverride] = useState('');
  const [filed, setFiled] = useState(todayIso());
  const [nil, setNil] = useState(false);
  const [band, setBand] = useState<Band>('b1');
  const [turnover, setTurnover] = useState('30000000');
  const [tax, setTax] = useState('25000');

  const annual = form === 'GSTR-9' || form === 'GSTR-4';
  const autoDue = dueDateFor(form, period, quarterly && !annual, state);
  const due = dueOverride || autoDue;
  const daysLate = Math.max(0, Math.round((Date.parse(`${filed}T00:00:00Z`) - Date.parse(`${due}T00:00:00Z`)) / 86_400_000));

  let perDay = 0;
  let cap = 0;
  let capNote = '';
  if (form === 'GSTR-9') {
    perDay = band === 'b1' ? 50 : band === 'b2' ? 100 : 200;
    const pctCap = band === 'b3' ? 0.005 : 0.0004;
    cap = num(turnover) * pctCap;
    capNote = `${band === 'b3' ? '0.5%' : '0.04%'} of turnover in the state`;
  } else if (form === 'GSTR-4') {
    perDay = nil ? 20 : 50;
    cap = nil ? 500 : 2000;
    capNote = nil ? 'nil return cap' : 'cap for GSTR-4';
  } else {
    perDay = nil ? 20 : 50;
    cap = nil ? 500 : band === 'b1' ? 2000 : band === 'b2' ? 5000 : 10000;
    capNote = nil ? 'nil return cap' : 'cap for your turnover band';
  }
  const fee = Math.min(daysLate * perDay, cap);
  const interest = form === 'GSTR-3B' && !nil ? (num(tax) * 0.18 * daysLate) / 365 : 0;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <Panel title="The return">
          <div className="grid gap-3">
            <Segmented
              label="Return"
              value={form}
              onChange={(v) => {
                setForm(v);
                setDueOverride('');
                setBand('b1');
              }}
              options={(['GSTR-3B', 'GSTR-1', 'GSTR-9', 'GSTR-4'] as Form[]).map((f) => ({ value: f, label: f }))}
            />
            <div className="grid gap-3 @md:grid-cols-2">
              {!annual && (
                <Field label="Filing">
                  <select className="ui-input" value={quarterly ? 'q' : 'm'} onChange={(e) => (setQuarterly(e.target.value === 'q'), setDueOverride(''))}>
                    <option value="m">Monthly</option>
                    <option value="q">Quarterly (QRMP)</option>
                  </select>
                </Field>
              )}
              <Field label={annual ? 'Any month in the financial year' : quarterly ? 'A month in the quarter' : 'Return period'}>
                <input type="month" className="ui-input" value={period} onChange={(e) => e.target.value && (setPeriod(e.target.value), setDueOverride(''))} />
              </Field>
              {quarterly && form === 'GSTR-3B' && (
                <Field label="State">
                  <select className="ui-input" value={state} onChange={(e) => (setState(e.target.value), setDueOverride(''))}>
                    {GST_STATES.map((x) => (
                      <option key={x.code} value={x.code}>
                        {x.name}
                      </option>
                    ))}
                  </select>
                </Field>
              )}
              <Field label="Due date" hint={dueOverride ? 'Changed by you.' : 'Worked out from the period; change it if the date was extended.'}>
                <input type="date" className="ui-input" value={due} onChange={(e) => setDueOverride(e.target.value)} />
              </Field>
              <Field label="Date filed (or will file)">
                <input type="date" className="ui-input" value={filed} onChange={(e) => e.target.value && setFiled(e.target.value)} />
              </Field>
              {form !== 'GSTR-9' && (
                <label className="flex items-end gap-2 pb-2 text-[0.78rem] text-fg-2">
                  <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={nil} onChange={(e) => setNil(e.target.checked)} />
                  Nil return
                </label>
              )}
              {form !== 'GSTR-4' && !nil && (
                <Field label={form === 'GSTR-9' ? 'Turnover band (AATO)' : 'Turnover in the previous year'}>
                  <select className="ui-input" value={band} onChange={(e) => setBand(e.target.value as Band)}>
                    {BANDS[form === 'GSTR-9' ? 'annual' : 'monthly'].map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </Field>
              )}
              {form === 'GSTR-9' && (
                <Field label="Turnover in the state (₹)">
                  <NumberInput value={turnover} onChange={setTurnover} prefix="₹" />
                </Field>
              )}
              {form === 'GSTR-3B' && !nil && (
                <Field label="Tax paid late in cash" hint="Net of input tax credit.">
                  <NumberInput value={tax} onChange={setTax} prefix="₹" />
                </Field>
              )}
            </div>
          </div>
        </Panel>
        <Panel title="What you owe">
          <BigResult label="Late fee + interest" value={inr0(fee + interest)} sub={`${daysLate} day${daysLate === 1 ? '' : 's'} late · due ${formatDocDate(due)}`} tone={daysLate > 0 ? 'bad' : 'ok'} />
          <dl className="mt-3 text-[0.85rem]">
            <ResultRow label="Days late" value={daysLate} />
            <ResultRow label="Late fee per day (CGST + SGST)" value={inr0(perDay)} />
            <ResultRow label={`Maximum late fee (${capNote})`} value={inr0(cap)} />
            <ResultRow label="Late fee" value={inr0(fee)} strong />
            <ResultRow label={<span className="text-fg-3">— CGST</span>} value={<span className="text-fg-3">{inr(fee / 2)}</span>} />
            <ResultRow label={<span className="text-fg-3">— SGST / UTGST</span>} value={<span className="text-fg-3">{inr(fee / 2)}</span>} />
            {form === 'GSTR-3B' && !nil && <ResultRow label="Interest at 18% a year" value={inr(interest)} hint={`${inr0(num(tax))} × 18% × ${daysLate} ÷ 365`} />}
          </dl>
          <p className="mt-3 text-[0.7rem] text-fg-3">
            There is no late fee under IGST. Late fee is paid in cash and cannot be set off with input tax credit. Returns cannot be filed more than three years after their due date. Rates as per Notifications 19/2021, 20/2021 and 07/2023 (Central Tax); check for any amnesty or waiver notified for your period.
          </p>
        </Panel>
      </div>
    </ToolFrame>
  );
}
