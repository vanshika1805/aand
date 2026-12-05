'use client';

import { useRef } from 'react';
import { Info, TriangleAlert } from 'lucide-react';
import { amountInWords } from '@/components/prototypes/demos/gst';
import { cx } from '@/lib/utils';
import { Field, NumberInput, daysInMonth, inr, monthLabel, monthsBetween, num, printNode, todayIso, useStoredState } from '../kit';
import { DocShell, Paper, Section } from '../doc';

/**
 * Rent receipt generator (D-082): one receipt per month for any period (up to 36 months), three to an A4 page,
 * with the landlord-PAN rule for HRA (annual rent above ₹1 lakh) and a revenue-stamp box for cash over ₹5,000.
 */

const MODES = ['Bank transfer', 'UPI', 'Cash', 'Cheque'] as const;

interface Draft {
  v: 1;
  tenant: string;
  landlord: string;
  pan: string;
  landlordAddress: string;
  property: string;
  rent: string;
  from: string;
  to: string;
  mode: string;
  day: 'first' | 'last';
  startNo: string;
}

function fyRange(): { from: string; to: string } {
  const [y, m] = todayIso().split('-').map(Number) as [number, number];
  const start = m >= 4 ? y : y - 1;
  return { from: `${start}-04`, to: `${start + 1}-03` };
}

function sample(): Draft {
  const fy = fyRange();
  return {
    v: 1,
    tenant: 'Rahul Verma',
    landlord: 'Suresh Kumar Agarwal',
    pan: 'ABCPA1234K',
    landlordAddress: '22 Nehru Enclave, Gomti Nagar, Lucknow 226010',
    property: 'Flat 302, Shanti Apartments, Vibhuti Khand, Gomti Nagar, Lucknow 226010',
    rent: '15000',
    from: fy.from,
    to: fy.to,
    mode: 'Bank transfer',
    day: 'first',
    startNo: '1',
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && typeof (v as Draft).rent === 'string' && typeof (v as Draft).from === 'string');

function receiptDate(month: string, day: 'first' | 'last'): string {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const d = day === 'first' ? 1 : daysInMonth(month);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function Receipt({ d, month, no }: { d: Draft; month: string; no: number }) {
  const rent = num(d.rent);
  const stamp = d.mode === 'Cash' && rent > 5000;
  return (
    <article className="doc-keep rounded-[0.4em] border border-[rgb(14_14_18/0.22)] p-[1.1em]">
      <div className="flex items-baseline justify-between gap-[1em] border-b border-[rgb(14_14_18/0.12)] pb-[0.5em]">
        <p className="text-[1.1em] font-[800] tracking-[0.08em]">RENT RECEIPT</p>
        <p className="text-[0.9em] text-[#4a4a52]">
          No. {no} · {receiptDate(month, d.day)}
        </p>
      </div>
      <p className="mt-[0.7em] leading-[1.75]">
        Received with thanks from <strong>{d.tenant || '[tenant name]'}</strong> a sum of <strong>{inr(rent)}</strong> ({amountInWords(rent)}) by {d.mode.toLowerCase()} towards rent for the month of <strong>{monthLabel(month)}</strong> for the property at {d.property || '[property address]'}.
      </p>
      <div className="mt-[0.8em] flex items-end justify-between gap-[1em]">
        <div className="text-[0.92em] text-[#4a4a52]">
          <p>
            Landlord: <span className="font-[650] text-[#0e0e12]">{d.landlord || '[landlord name]'}</span>
          </p>
          {d.pan && <p>PAN: {d.pan}</p>}
          {d.landlordAddress && <p className="max-w-[28em]">{d.landlordAddress}</p>}
        </div>
        <div className="flex items-end gap-[0.8em]">
          {stamp && (
            <div className="grid size-[4.2em] place-items-center border border-dashed border-[rgb(14_14_18/0.4)] text-center text-[0.68em] leading-tight text-[#63636b]">
              Revenue
              <br />
              stamp
            </div>
          )}
          <div className="min-w-[10em] border-t border-[rgb(14_14_18/0.4)] pt-[0.25em] text-center text-[0.9em] text-[#63636b]">Landlord’s signature</div>
        </div>
      </div>
    </article>
  );
}

export default function RentReceipt() {
  const [d, setD] = useStoredState<Draft>('aan-tools-rent-receipt', sample, isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));

  const months = monthsBetween(d.from, d.to);
  const rent = num(d.rent);
  const total = rent * months.length;
  // HRA: the landlord's PAN is needed when rent for the year is more than ₹1,00,000 (₹8,333 a month for 12 months).
  const annual = rent * 12;
  const panNeeded = annual > 100_000;
  const panBad = d.pan !== '' && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(d.pan);
  const startNo = Math.max(1, Math.round(num(d.startNo)) || 1);

  const editor = (
    <>
      <Section title="Tenant and landlord">
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Tenant name (you)">
            <input className="ui-input" value={d.tenant} onChange={(e) => patch({ tenant: e.target.value })} />
          </Field>
          <Field label="Landlord name">
            <input className="ui-input" value={d.landlord} onChange={(e) => patch({ landlord: e.target.value })} />
          </Field>
          <Field label={panNeeded ? 'Landlord PAN (needed — rent is over ₹1 lakh a year)' : 'Landlord PAN (optional at this rent)'} hint={panBad ? 'A PAN looks like ABCDE1234F.' : undefined}>
            <input className="ui-input font-mono uppercase" maxLength={10} value={d.pan} onChange={(e) => patch({ pan: e.target.value.toUpperCase().replace(/\s/g, '') })} aria-invalid={panBad || undefined} spellCheck={false} />
          </Field>
          <Field label="Landlord address (optional)">
            <input className="ui-input" value={d.landlordAddress} onChange={(e) => patch({ landlordAddress: e.target.value })} />
          </Field>
          <Field label="Rented property address" className="@md:col-span-2">
            <textarea className="ui-input !min-h-[3.2rem] resize-y" value={d.property} onChange={(e) => patch({ property: e.target.value })} />
          </Field>
        </div>
      </Section>
      <Section title="Rent and period" aside={`${months.length} receipt${months.length === 1 ? '' : 's'}`}>
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Monthly rent">
            <NumberInput value={d.rent} onChange={(v) => patch({ rent: v })} prefix="₹" />
          </Field>
          <Field label="Paid by">
            <select className="ui-input" value={d.mode} onChange={(e) => patch({ mode: e.target.value })}>
              {MODES.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </Field>
          <Field label="From month">
            <input type="month" className="ui-input" value={d.from} onChange={(e) => e.target.value && patch({ from: e.target.value })} />
          </Field>
          <Field label="To month">
            <input type="month" className="ui-input" value={d.to} onChange={(e) => e.target.value && patch({ to: e.target.value })} />
          </Field>
          <Field label="Receipt date">
            <select className="ui-input" value={d.day} onChange={(e) => patch({ day: e.target.value as Draft['day'] })}>
              <option value="first">First day of each month</option>
              <option value="last">Last day of each month</option>
            </select>
          </Field>
          <Field label="First receipt number">
            <NumberInput value={d.startNo} onChange={(v) => patch({ startNo: v })} />
          </Field>
        </div>
        {months.length === 0 && <p className="ui-bad mt-2 text-[0.72rem]">The “to” month must be the same as or after the “from” month.</p>}
      </Section>
      <section className="ui-panel space-y-2 p-4 text-[0.78rem]">
        <p className="flex justify-between gap-3">
          <span className="text-fg-2">Total rent for {months.length} months</span>
          <strong className="tabular-nums">{inr(total)}</strong>
        </p>
        {panNeeded && !d.pan && (
          <p className="flex gap-2 rounded-[0.6rem] bg-[#fffbeb] p-2.5 text-[0.72rem] text-[#78350f]">
            <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            Rent of {inr(annual)} a year is above ₹1,00,000, so your employer will ask for the landlord’s PAN to allow the HRA exemption. If the landlord has no PAN, get a signed declaration from them instead.
          </p>
        )}
        {d.mode === 'Cash' && rent > 5000 && (
          <p className="flex gap-2 rounded-[0.6rem] bg-bg p-2.5 text-[0.72rem] text-fg-2">
            <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            Cash receipts above ₹5,000 need a ₹1 revenue stamp signed across by the landlord — a box is printed for it.
          </p>
        )}
        {rent > 50_000 && (
          <p className="flex gap-2 rounded-[0.6rem] bg-bg p-2.5 text-[0.72rem] text-fg-2">
            <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            Rent above ₹50,000 a month: the tenant has to deduct TDS (2%) from the rent and deposit it with the government.
          </p>
        )}
        <p className="text-[0.68rem] text-fg-3">HRA exemption is available only under the old tax regime. Keep proof of payment (bank or UPI statements) with the receipts.</p>
      </section>
    </>
  );

  return (
    <DocShell
      editor={editor}
      preview={
        <div className="max-h-[46rem] overflow-y-auto rounded-[0.5rem]">
          <Paper paperRef={paperRef} className="!p-[1.4em]">
            <div className="grid gap-[1em]">
              {months.map((m, i) => (
                <div key={m} className={cx((i + 1) % 3 === 0 && i < months.length - 1 && 'doc-break')}>
                  <Receipt d={d} month={m} no={startNo + i} />
                </div>
              ))}
              {months.length === 0 && <p className="py-8 text-center text-[#63636b]">Choose the months to make receipts.</p>}
            </div>
          </Paper>
        </div>
      }
      previewNote={`${months.length} receipts · 3 per A4 page`}
      onSample={() => setD(sample())}
      onPrint={() => printNode(paperRef.current)}
      printLabel={months.length > 1 ? `Print ${months.length} receipts` : 'Print / Save PDF'}
    />
  );
}
