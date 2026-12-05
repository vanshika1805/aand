'use client';

import { useState, type ReactNode } from 'react';
import { CircleCheck, CircleMinus, CircleX } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Field, NumberInput, Panel, ToolFrame, num } from '../kit';

/**
 * E-invoice applicability checker (D-083): mandatory when aggregate turnover in any year since 2017-18 exceeds
 * ₹5 crore (from 1 Aug 2023), unless the business is in an exempt category; IRP 30-day reporting limit at AATO
 * ₹10 crore and above (from 1 Apr 2025); dynamic QR on B2C invoices above ₹500 crore; HSN digits (4 or 6) on invoices.
 */

const TYPES = [
  { value: 'regular', label: 'Regular business (goods or services)', exempt: false },
  { value: 'sez', label: 'SEZ unit', exempt: true },
  { value: 'finance', label: 'Insurance company, bank, financial institution or NBFC', exempt: true },
  { value: 'gta', label: 'Goods transport agency (GTA)', exempt: true },
  { value: 'passenger', label: 'Passenger transport service', exempt: true },
  { value: 'cinema', label: 'Cinema admission (multiplex screens)', exempt: true },
  { value: 'govt', label: 'Government department or local authority', exempt: true },
];

function Verdict({ ok, title, children, neutral }: { ok: boolean; title: string; children: ReactNode; neutral?: boolean }) {
  const Icon = neutral ? CircleMinus : ok ? CircleCheck : CircleX;
  return (
    <div className={cx('flex gap-3 rounded-[0.8rem] border p-3.5', neutral ? 'border-line bg-bg' : ok ? 'border-[#86efac] bg-[#f0fdf4]' : 'border-line bg-bg')}>
      <Icon size={20} className={cx('mt-0.5 shrink-0', neutral ? 'text-fg-3' : ok ? 'text-[#15803d]' : 'text-fg-3')} aria-hidden="true" />
      <div>
        <p className="text-[0.88rem] font-[750]">{title}</p>
        <div className="mt-0.5 text-[0.78rem] leading-relaxed text-fg-2">{children}</div>
      </div>
    </div>
  );
}

export default function EInvoiceChecker() {
  const [aato, setAato] = useState('7.5');
  const [lastYear, setLastYear] = useState('6');
  const [type, setType] = useState('regular');
  const [b2b, setB2b] = useState(true);

  const t = TYPES.find((x) => x.value === type)!;
  const high = num(aato);
  const prev = num(lastYear);
  const mandatory = !t.exempt && high > 5;
  const thirtyDay = mandatory && high >= 10;
  const dynamicQr = high > 500;
  const hsnDigits = prev > 5 ? 6 : 4;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <Panel title="Your business">
          <div className="grid gap-3">
            <Field label="Highest annual turnover in any year since 2017-18" hint="Aggregate turnover across all GSTINs on the same PAN.">
              <NumberInput value={aato} onChange={setAato} suffix="crore" />
            </Field>
            <Field label="Turnover last financial year" hint="Decides the HSN digits you must show.">
              <NumberInput value={lastYear} onChange={setLastYear} suffix="crore" />
            </Field>
            <Field label="Type of business">
              <select className="ui-input" value={type} onChange={(e) => setType(e.target.value)}>
                {TYPES.map((x) => (
                  <option key={x.value} value={x.value}>
                    {x.label}
                  </option>
                ))}
              </select>
            </Field>
            <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
              <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={b2b} onChange={(e) => setB2b(e.target.checked)} />I sell to GST-registered businesses or export
            </label>
          </div>
        </Panel>
        <div className="grid content-start gap-3">
          <Verdict ok={mandatory && b2b} title={mandatory ? (b2b ? 'E-invoicing is mandatory for you' : 'E-invoicing applies — but only to B2B and export invoices') : t.exempt ? 'Your business type is exempt from e-invoicing' : 'E-invoicing is not mandatory for you yet'}>
              {mandatory ? (
                <>Generate an IRN on the Invoice Registration Portal for every B2B invoice, credit note, debit note, export and supply to an SEZ. An invoice issued without an IRN is not a valid invoice, and your buyer cannot claim input tax credit on it.</>
              ) : t.exempt ? (
                <>{t.label} {t.value === 'cinema' ? 'can issue electronic tickets instead' : 'is outside the e-invoicing mandate'}, whatever the turnover.</>
              ) : (
                <>E-invoicing starts once your aggregate turnover crosses ₹5 crore in any financial year from 2017-18 — from the next year onwards, and it stays even if turnover later falls. You can still use the IRP voluntarily.</>
              )}
          </Verdict>
          <Verdict ok={thirtyDay} neutral={!mandatory} title={thirtyDay ? 'Report each invoice to the IRP within 30 days' : 'The 30-day reporting limit does not apply'}>
            {thirtyDay
              ? 'Since 1 April 2025, taxpayers with turnover of ₹10 crore or more cannot generate an IRN for a document more than 30 days old. Report invoices and notes on the day you issue them.'
              : mandatory
                ? 'Below ₹10 crore you can report older invoices, but report them promptly — the buyer’s input tax credit depends on it.'
                : 'Applies only to e-invoicing taxpayers with turnover of ₹10 crore or more.'}
          </Verdict>
          <Verdict ok neutral={!dynamicQr} title={dynamicQr ? 'Print a dynamic QR code on B2C invoices' : 'No dynamic QR code needed on B2C invoices'}>
            {dynamicQr ? 'Businesses with turnover above ₹500 crore must print a dynamic UPI QR code on invoices to consumers.' : 'Required only above ₹500 crore turnover.'}
          </Verdict>
          <Verdict ok neutral title={`Show ${hsnDigits}-digit HSN / SAC codes on invoices`}>
            {hsnDigits === 6 ? 'Turnover above ₹5 crore last year: 6-digit HSN or SAC codes on every tax invoice.' : 'Turnover up to ₹5 crore last year: 4-digit HSN or SAC codes on B2B invoices (optional on B2C).'}
          </Verdict>
          <p className="text-[0.7rem] text-fg-3">E-way bills are separate: needed for moving goods worth more than ₹50,000. Based on Notification 10/2023 (₹5 crore, from 1 August 2023) and the GSTN advisory on the 30-day limit (from 1 April 2025). Check the e-invoice portal for later changes.</p>
        </div>
      </div>
    </ToolFrame>
  );
}
