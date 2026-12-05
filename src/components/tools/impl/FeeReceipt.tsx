'use client';

import { useRef } from 'react';
import { Plus, Trash } from 'lucide-react';
import { amountInWords } from '@/components/prototypes/demos/gst';
import { cx } from '@/lib/utils';
import { Field, NumberInput, formatDocDate, inr, num, printNode, round2, todayIso, useStoredState } from '../kit';
import { DocShell, OrgEditor, Paper, Section, ToolbarDate, ToolbarText, useOrg, type Org } from '../doc';

/**
 * Fee receipt (D-082): school, college and coaching fee receipts with fee heads, concession, payment mode and
 * balance, amount in words, printed as an office copy and a student copy on one A4 sheet.
 */

const MODES = ['Cash', 'UPI', 'Bank transfer', 'Cheque', 'Card', 'Demand draft'];

interface Head {
  id: number;
  label: string;
  amount: string;
}

interface Draft {
  v: 1;
  no: string;
  date: string;
  student: Record<'name' | 'parent' | 'cls' | 'roll' | 'admission' | 'session', string>;
  period: string;
  heads: Head[];
  concession: string;
  mode: string;
  ref: string;
  balance: string;
  note: string;
  copies: boolean;
  nextId: number;
}

function sample(): Draft {
  const y = Number(todayIso().slice(0, 4));
  const m = Number(todayIso().slice(5, 7));
  const start = m >= 4 ? y : y - 1;
  return {
    v: 1,
    no: 'FR/0154',
    date: todayIso(),
    student: { name: 'Aarav Mishra', parent: 'Mr. Rakesh Mishra', cls: 'Class 8 – A', roll: '17', admission: 'ADM/2021/0342', session: `${start}-${String((start + 1) % 100).padStart(2, '0')}` },
    period: 'Quarter 3 (October – December)',
    heads: [
      { id: 1, label: 'Tuition fee', amount: '12000' },
      { id: 2, label: 'Computer lab fee', amount: '1500' },
      { id: 3, label: 'Transport fee', amount: '4500' },
      { id: 4, label: 'Examination fee', amount: '800' },
    ],
    concession: '1200',
    mode: 'UPI',
    ref: 'UPI ref 431812345678',
    balance: '0',
    note: 'Fees once paid are not refundable. Please keep this receipt safe.',
    copies: true,
    nextId: 10,
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && Array.isArray((v as Draft).heads) && (v as Draft).student);

function Copy({ d, org, label }: { d: Draft; org: Org; label?: string }) {
  const heads = d.heads.filter((h) => num(h.amount) > 0);
  const subtotal = round2(heads.reduce((s, h) => s + num(h.amount), 0));
  const concession = Math.min(subtotal, num(d.concession));
  const paid = round2(subtotal - concession);
  const cell = 'px-[0.7em] py-[0.35em]';
  const info: [string, string][] = [
    ['Student', d.student.name],
    ["Parent / guardian", d.student.parent],
    ['Class / course', d.student.cls],
    ['Roll no.', d.student.roll],
    ['Admission no.', d.student.admission],
    ['Session', d.student.session],
  ];
  return (
    <article className="doc-keep">
      <header className="flex items-start justify-between gap-[1em] border-b-2 pb-[0.6em]" style={{ borderColor: org.color }}>
        <div className="flex items-start gap-[0.7em]">
          {org.logo && (
            // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
            <img src={org.logo} alt="" className="max-h-[3em] max-w-[5em] object-contain" />
          )}
          <div>
            <p className="text-[1.25em] font-[800] leading-tight" style={{ color: org.color }}>
              {org.name || 'Your school or institute'}
            </p>
            <p className="text-[0.85em] text-[#4a4a52]">{[org.address, org.phone].filter(Boolean).join(' · ')}</p>
            {org.regNo && <p className="text-[0.8em] text-[#63636b]">{org.regNo}</p>}
          </div>
        </div>
        {label && <span className="shrink-0 rounded-full border border-[rgb(14_14_18/0.25)] px-[0.7em] py-[0.15em] text-[0.75em] font-[700] uppercase tracking-[0.08em] text-[#4a4a52]">{label}</span>}
      </header>
      <div className="mt-[0.6em] flex flex-wrap items-baseline justify-between gap-[0.5em]">
        <p className="text-[1.05em] font-[800] tracking-[0.1em]">FEE RECEIPT</p>
        <p className="text-[0.92em]">
          No. <strong>{d.no}</strong> · Date <strong>{formatDocDate(d.date)}</strong>
        </p>
      </div>
      <dl className="mt-[0.5em] grid grid-cols-2 gap-x-[1.4em] text-[0.92em] @lg:grid-cols-3">
        {info
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="flex gap-[0.4em] py-[0.12em]">
              <dt className="shrink-0 text-[#63636b]">{k}:</dt>
              <dd className="font-[650]">{v}</dd>
            </div>
          ))}
      </dl>
      {d.period && <p className="mt-[0.3em] text-[0.92em] text-[#4a4a52]">Fee period: {d.period}</p>}
      <table className="mt-[0.6em] w-full border-collapse text-[0.95em] tabular-nums">
        <thead>
          <tr className="text-left text-[0.85em] uppercase tracking-[0.06em] text-[#4a4a52]" style={{ background: `${org.color}14` }}>
            <th className={cx(cell, 'w-[2.5em] font-[700]')}>#</th>
            <th className={cx(cell, 'font-[700]')}>Particulars</th>
            <th className={cx(cell, 'text-right font-[700]')}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {heads.map((h, i) => (
            <tr key={h.id} className="border-b border-[rgb(14_14_18/0.08)]">
              <td className={cell}>{i + 1}</td>
              <td className={cell}>{h.label}</td>
              <td className={cx(cell, 'text-right')}>{inr(num(h.amount))}</td>
            </tr>
          ))}
          {concession > 0 && (
            <tr className="border-b border-[rgb(14_14_18/0.08)] text-[#4a4a52]">
              <td className={cell} />
              <td className={cell}>Less: concession / scholarship</td>
              <td className={cx(cell, 'text-right')}>− {inr(concession)}</td>
            </tr>
          )}
          <tr className="font-[800]">
            <td className={cell} />
            <td className={cell}>Total paid</td>
            <td className={cx(cell, 'text-right text-[1.1em]')}>{inr(paid)}</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-[0.3em] text-[0.9em]">
        <span className="text-[#63636b]">In words:</span> {amountInWords(paid)}
      </p>
      <div className="mt-[0.5em] flex flex-wrap items-end justify-between gap-[1em] text-[0.9em]">
        <div className="text-[#4a4a52]">
          <p>
            Paid by: <span className="font-[650] text-[#0e0e12]">{d.mode}</span>
            {d.ref ? ` · ${d.ref}` : ''}
          </p>
          {num(d.balance) > 0 && <p className="font-[650] text-[#b91c1c]">Balance due: {inr(num(d.balance))}</p>}
          {d.note && <p className="mt-[0.2em] max-w-[34em] text-[0.92em]">{d.note}</p>}
        </div>
        <div className="min-w-[10em] border-t border-[rgb(14_14_18/0.4)] pt-[0.25em] text-center text-[#63636b]">
          {org.signName ? <span className="block font-[650] text-[#0e0e12]">{org.signName}</span> : null}
          Received by
        </div>
      </div>
    </article>
  );
}

export default function FeeReceipt() {
  const [org, setOrg] = useOrg();
  const [d, setD] = useStoredState<Draft>('aan-tools-fee-receipt', sample, isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const setStudent = (k: keyof Draft['student'], v: string) => setD((x) => ({ ...x, student: { ...x.student, [k]: v } }));
  const setHead = (id: number, p: Partial<Head>) => setD((x) => ({ ...x, heads: x.heads.map((h) => (h.id === id ? { ...h, ...p } : h)) }));
  const subtotal = d.heads.reduce((s, h) => s + num(h.amount), 0);

  const editor = (
    <>
      <OrgEditor org={org} setOrg={setOrg} title="School or institute" regLabel="Affiliation / registration no. (optional)" showSign={false} />
      <Section title="Student" aside={d.student.name}>
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Student name">
            <input className="ui-input" value={d.student.name} onChange={(e) => setStudent('name', e.target.value)} />
          </Field>
          <Field label="Parent / guardian">
            <input className="ui-input" value={d.student.parent} onChange={(e) => setStudent('parent', e.target.value)} />
          </Field>
          <Field label="Class / course">
            <input className="ui-input" value={d.student.cls} onChange={(e) => setStudent('cls', e.target.value)} />
          </Field>
          <Field label="Roll no.">
            <input className="ui-input" value={d.student.roll} onChange={(e) => setStudent('roll', e.target.value)} />
          </Field>
          <Field label="Admission no.">
            <input className="ui-input" value={d.student.admission} onChange={(e) => setStudent('admission', e.target.value)} />
          </Field>
          <Field label="Session">
            <input className="ui-input" value={d.student.session} onChange={(e) => setStudent('session', e.target.value)} />
          </Field>
          <Field label="Fee period (optional)" className="@md:col-span-2">
            <input className="ui-input" value={d.period} onChange={(e) => patch({ period: e.target.value })} placeholder="e.g. April 2026 or Quarter 1" />
          </Field>
        </div>
      </Section>
      <Section title="Fees" aside={inr(subtotal - Math.min(subtotal, num(d.concession)))}>
        <ul className="space-y-2">
          {d.heads.map((h, i) => (
            <li key={h.id} className="flex items-end gap-2">
              <Field label={i === 0 ? 'Fee head' : <span className="sr-only">Fee head</span>} className="flex-1">
                <input className="ui-input" value={h.label} onChange={(e) => setHead(h.id, { label: e.target.value })} placeholder="e.g. Library fee" />
              </Field>
              <Field label={i === 0 ? 'Amount' : <span className="sr-only">Amount</span>} className="w-32">
                <NumberInput value={h.amount} onChange={(v) => setHead(h.id, { amount: v })} prefix="₹" />
              </Field>
              <button type="button" className="ui-icon-btn" onClick={() => setD((x) => ({ ...x, heads: x.heads.filter((y) => y.id !== h.id) }))} aria-label={`Remove ${h.label || 'fee head'}`}>
                <Trash size={15} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="ui-btn ui-btn-ghost mt-3" onClick={() => setD((x) => ({ ...x, nextId: x.nextId + 1, heads: [...x.heads, { id: x.nextId, label: '', amount: '' }] }))}>
          <Plus size={14} aria-hidden="true" /> Add fee head
        </button>
        <div className="mt-4 grid gap-3 border-t border-line pt-3 @md:grid-cols-2">
          <Field label="Concession / scholarship">
            <NumberInput value={d.concession} onChange={(v) => patch({ concession: v })} prefix="₹" />
          </Field>
          <Field label="Balance still due">
            <NumberInput value={d.balance} onChange={(v) => patch({ balance: v })} prefix="₹" />
          </Field>
          <Field label="Paid by">
            <select className="ui-input" value={d.mode} onChange={(e) => patch({ mode: e.target.value })}>
              {MODES.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </Field>
          <Field label="Reference (cheque / UPI / txn no.)">
            <input className="ui-input" value={d.ref} onChange={(e) => patch({ ref: e.target.value })} />
          </Field>
          <Field label="Note on the receipt" className="@md:col-span-2">
            <input className="ui-input" value={d.note} onChange={(e) => patch({ note: e.target.value })} />
          </Field>
          <Field label="Received by (name, optional)">
            <input className="ui-input" value={org.signName} onChange={(e) => setOrg((o) => ({ ...o, signName: e.target.value }))} />
          </Field>
          <label className="flex items-end gap-2 pb-2 text-[0.78rem] text-fg-2">
            <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={d.copies} onChange={(e) => patch({ copies: e.target.checked })} />
            Print office and student copies on one page
          </label>
        </div>
      </Section>
    </>
  );

  return (
    <DocShell
      toolbar={
        <>
          <ToolbarText label="No." value={d.no} onChange={(v) => patch({ no: v })} />
          <ToolbarDate label="Date" value={d.date} onChange={(v) => patch({ date: v })} />
        </>
      }
      editor={editor}
      preview={
        <Paper paperRef={paperRef} className={cx('!p-[1.6em]', d.copies && 'doc-compact')}>
          <Copy d={d} org={org} label={d.copies ? 'Office copy' : undefined} />
          {d.copies && (
            <>
              <div className="my-[1.4em] flex items-center gap-[0.6em] text-[0.75em] text-[#a1a1aa]" aria-hidden="true">
                <span className="h-0 flex-1 border-t border-dashed border-[#a1a1aa]" />✂ cut here
                <span className="h-0 flex-1 border-t border-dashed border-[#a1a1aa]" />
              </div>
              <Copy d={d} org={org} label="Student copy" />
            </>
          )}
        </Paper>
      }
      onSample={() => setD(sample())}
      onNew={() =>
        setD((x) => ({
          ...x,
          no: x.no.replace(/(\d+)$/, (m) => String(Number(m) + 1).padStart(m.length, '0')),
          date: todayIso(),
          student: { name: '', parent: '', cls: '', roll: '', admission: '', session: x.student.session },
          concession: '0',
          balance: '0',
          ref: '',
        }))
      }
      onPrint={() => printNode(paperRef.current)}
    />
  );
}
