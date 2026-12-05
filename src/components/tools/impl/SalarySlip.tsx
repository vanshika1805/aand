'use client';

import { useRef } from 'react';
import { Plus, Trash, TriangleAlert } from 'lucide-react';
import { amountInWords } from '@/components/prototypes/demos/gst';
import { cx } from '@/lib/utils';
import { Field, NumberInput, daysInMonth, inr, monthLabel, num, printNode, round2, todayIso, useStoredState } from '../kit';
import { DocShell, Letterhead, OrgEditor, Paper, Section, useOrg, type Org } from '../doc';

/**
 * Salary slip (D-082): monthly payslip with loss-of-pay proration, automatic PF (12%, optional ₹15,000 wage
 * ceiling) and ESI (0.75% up to ₹21,000 gross), net pay in words, and one slip per month for up to 12 months.
 */

interface Row {
  id: number;
  label: string;
  amount: string;
}

type PfMode = 'cap' | 'full' | 'off';
type Basis = 'calendar' | '30' | '26';

interface Draft {
  v: 1;
  month: string;
  emp: Record<'name' | 'id' | 'designation' | 'department' | 'doj' | 'pan' | 'uan' | 'bank' | 'location', string>;
  basis: Basis;
  lop: string;
  earnings: Row[];
  deductions: Row[];
  pf: PfMode;
  esi: boolean;
  months: number;
  nextId: number;
}

const PF_CEILING = 15_000;
const ESI_LIMIT = 21_000;

function currentMonth(): string {
  return todayIso().slice(0, 7);
}

function prevMonth(key: string, back: number): string {
  const [y, m] = key.split('-').map(Number) as [number, number];
  const d = new Date(Date.UTC(y, m - 1 - back, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

function sample(): Draft {
  return {
    v: 1,
    month: prevMonth(currentMonth(), 1),
    emp: {
      name: 'Rahul Verma',
      id: 'EMP-0217',
      designation: 'Senior Frontend Developer',
      department: 'Engineering',
      doj: '2024-06-03',
      pan: 'ABCPV1234K',
      uan: '100987654321',
      bank: 'XXXX XXXX 4821',
      location: 'Lucknow',
    },
    basis: 'calendar',
    lop: '0',
    earnings: [
      { id: 1, label: 'Basic salary', amount: '30000' },
      { id: 2, label: 'House rent allowance (HRA)', amount: '12000' },
      { id: 3, label: 'Special allowance', amount: '14400' },
      { id: 4, label: 'Conveyance allowance', amount: '1600' },
    ],
    deductions: [
      { id: 5, label: 'Professional tax', amount: '0' },
      { id: 6, label: 'Income tax (TDS)', amount: '2150' },
    ],
    pf: 'cap',
    esi: true,
    months: 1,
    nextId: 10,
  };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && Array.isArray((v as Draft).earnings) && (v as Draft).emp);

interface Computed {
  month: string;
  days: number;
  paid: number;
  earnings: { label: string; amount: number }[];
  deductions: { label: string; amount: number }[];
  gross: number;
  totalDed: number;
  net: number;
  basic: number;
  pfWage: number;
}

function compute(d: Draft, month: string): Computed {
  const days = d.basis === 'calendar' ? daysInMonth(month) : Number(d.basis);
  const lop = Math.min(days, Math.max(0, num(d.lop)));
  const paid = days - lop;
  const factor = days ? paid / days : 1;
  const earnings = d.earnings.map((r) => ({ label: r.label || 'Earning', amount: round2(num(r.amount) * factor) }));
  const gross = round2(earnings.reduce((s, r) => s + r.amount, 0));
  // PF wages = basic + dearness allowance (rows named "Basic", "DA" or "Dearness …")
  const basic = round2(d.earnings.reduce((s, r, i) => (/basic|\bda\b|dearness/i.test(r.label) ? s + earnings[i]!.amount : s), 0));
  const deductions: { label: string; amount: number }[] = [];
  const pfWage = d.pf === 'cap' ? Math.min(basic, PF_CEILING) : basic;
  if (d.pf !== 'off' && basic > 0) deductions.push({ label: `Provident fund (12%${d.pf === 'cap' && basic > PF_CEILING ? ' of ₹15,000' : ''})`, amount: Math.round(pfWage * 0.12) });
  if (d.esi && gross > 0 && gross <= ESI_LIMIT) deductions.push({ label: 'ESI (0.75%)', amount: Math.ceil(gross * 0.0075) });
  for (const r of d.deductions) deductions.push({ label: r.label || 'Deduction', amount: round2(num(r.amount)) });
  const totalDed = round2(deductions.reduce((s, r) => s + r.amount, 0));
  return { month, days, paid, earnings, deductions, gross, totalDed, net: round2(gross - totalDed), basic, pfWage };
}

function Slip({ d, org, c }: { d: Draft; org: Org; c: Computed }) {
  const shownEarn = c.earnings.filter((r) => r.amount > 0);
  const shownDed = c.deductions.filter((r) => r.amount > 0);
  const rows = Math.max(shownEarn.length, shownDed.length, 1);
  const info: [string, string][] = [
    ['Employee name', d.emp.name],
    ['Employee ID', d.emp.id],
    ['Designation', d.emp.designation],
    ['Department', d.emp.department],
    ['Date of joining', d.emp.doj ? new Date(`${d.emp.doj}T00:00:00Z`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }) : ''],
    ['Work location', d.emp.location],
    ['PAN', d.emp.pan],
    ['UAN (PF)', d.emp.uan],
    ['Bank account', d.emp.bank],
    ['Paid days', `${c.paid} of ${c.days}${c.paid < c.days ? ` (LOP ${c.days - c.paid})` : ''}`],
  ];
  const cell = 'border border-[rgb(14_14_18/0.14)] px-[0.7em] py-[0.42em]';
  return (
    <>
      <Letterhead org={org} />
      <p className="mt-[1.3em] text-center text-[1.12em] font-[800] tracking-[0.02em]">Payslip for {monthLabel(c.month)}</p>
      <dl className="mt-[1em] grid grid-cols-2 gap-x-[1.6em] gap-y-[0.15em] text-[0.95em]">
        {info
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="flex justify-between gap-[1em] border-b border-dotted border-[rgb(14_14_18/0.15)] py-[0.25em]">
              <dt className="text-[#63636b]">{k}</dt>
              <dd className="text-right font-[600]">{v}</dd>
            </div>
          ))}
      </dl>
      <table className="mt-[1.2em] w-full border-collapse text-[0.95em] tabular-nums">
        <thead>
          <tr style={{ background: `${org.color}14` }}>
            <th className={cx(cell, 'text-left font-[700]')}>Earnings</th>
            <th className={cx(cell, 'text-right font-[700]')}>Amount</th>
            <th className={cx(cell, 'text-left font-[700]')}>Deductions</th>
            <th className={cx(cell, 'text-right font-[700]')}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, i) => (
            <tr key={i}>
              <td className={cell}>{shownEarn[i]?.label ?? ''}</td>
              <td className={cx(cell, 'text-right')}>{shownEarn[i] ? inr(shownEarn[i]!.amount) : ''}</td>
              <td className={cell}>{shownDed[i]?.label ?? ''}</td>
              <td className={cx(cell, 'text-right')}>{shownDed[i] ? inr(shownDed[i]!.amount) : ''}</td>
            </tr>
          ))}
          <tr className="font-[750]">
            <td className={cell}>Gross earnings</td>
            <td className={cx(cell, 'text-right')}>{inr(c.gross)}</td>
            <td className={cell}>Total deductions</td>
            <td className={cx(cell, 'text-right')}>{inr(c.totalDed)}</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-[1.1em] flex flex-wrap items-center justify-between gap-[0.8em] rounded-[0.5em] px-[1em] py-[0.8em]" style={{ background: `${org.color}12`, border: `1px solid ${org.color}40` }}>
        <div>
          <p className="text-[0.8em] font-[700] uppercase tracking-[0.12em] text-[#4a4a52]">Net pay</p>
          <p className="text-[0.92em] text-[#4a4a52]">{amountInWords(Math.max(0, c.net))}</p>
        </div>
        <p className="text-[1.6em] font-[800] tabular-nums">{inr(c.net)}</p>
      </div>
      <p className="mt-[1.4em] text-center text-[0.82em] text-[#63636b]">This is a computer-generated payslip and does not need a signature.</p>
    </>
  );
}

export default function SalarySlip() {
  const [org, setOrg] = useOrg();
  const [d, setD] = useStoredState<Draft>('aan-tools-salary-slip', sample, isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const setEmp = (k: keyof Draft['emp'], v: string) => setD((x) => ({ ...x, emp: { ...x.emp, [k]: k === 'pan' ? v.toUpperCase().replace(/\s/g, '') : v } }));
  const setRow = (list: 'earnings' | 'deductions', id: number, p: Partial<Row>) => setD((x) => ({ ...x, [list]: x[list].map((r) => (r.id === id ? { ...r, ...p } : r)) }));
  const addRow = (list: 'earnings' | 'deductions') => setD((x) => ({ ...x, nextId: x.nextId + 1, [list]: [...x[list], { id: x.nextId, label: '', amount: '' }] }));
  const removeRow = (list: 'earnings' | 'deductions', id: number) => setD((x) => ({ ...x, [list]: x[list].filter((r) => r.id !== id) }));

  const c = compute(d, d.month);
  const monthsToPrint = Array.from({ length: d.months }, (_, i) => prevMonth(d.month, d.months - 1 - i));
  const fullBasic = d.earnings.reduce((s, r) => (/basic|\bda\b|dearness/i.test(r.label) ? s + num(r.amount) : s), 0);
  const fullGross = d.earnings.reduce((s, r) => s + num(r.amount), 0);
  const lowWageShare = fullGross > 0 && fullBasic / fullGross < 0.5;
  const panBad = d.emp.pan !== '' && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(d.emp.pan);

  const rowsEditor = (list: 'earnings' | 'deductions', title: string) => (
    <Section title={title} aside={list === 'earnings' ? `Gross ${inr(c.gross)}` : `Total ${inr(c.totalDed)}`}>
      <ul className="space-y-2">
        {d[list].map((r, i) => (
          <li key={r.id} className="flex items-end gap-2">
            <Field label={i === 0 ? 'Component' : <span className="sr-only">Component</span>} className="flex-1">
              <input className="ui-input" value={r.label} onChange={(e) => setRow(list, r.id, { label: e.target.value })} placeholder={list === 'earnings' ? 'e.g. Bonus' : 'e.g. Salary advance'} />
            </Field>
            <Field label={i === 0 ? 'Monthly amount' : <span className="sr-only">Monthly amount</span>} className="w-36">
              <NumberInput value={r.amount} onChange={(v) => setRow(list, r.id, { amount: v })} prefix="₹" />
            </Field>
            <button type="button" className="ui-icon-btn" onClick={() => removeRow(list, r.id)} aria-label={`Remove ${r.label || 'row'}`}>
              <Trash size={15} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="ui-btn ui-btn-ghost mt-3" onClick={() => addRow(list)}>
        <Plus size={14} aria-hidden="true" /> Add {list === 'earnings' ? 'earning' : 'deduction'}
      </button>
      {list === 'earnings' && <p className="mt-2 text-[0.68rem] text-fg-3">Enter full-month amounts; loss-of-pay days reduce them automatically. Name the basic pay “Basic” so PF is worked out on it.</p>}
      {list === 'deductions' && (
        <div className="mt-4 grid gap-3 border-t border-line pt-3">
          <Field label="Provident fund (employee share)">
            <select className="ui-input" value={d.pf} onChange={(e) => patch({ pf: e.target.value as PfMode })}>
              <option value="cap">12% of basic, up to the ₹15,000 wage ceiling (max ₹1,800)</option>
              <option value="full">12% of the full basic</option>
              <option value="off">No PF</option>
            </select>
          </Field>
          <label className="flex items-start gap-2 text-[0.78rem] text-fg-2">
            <input type="checkbox" className="mt-0.5 size-4 accent-[var(--brand-ink)]" checked={d.esi} onChange={(e) => patch({ esi: e.target.checked })} />
            Deduct ESI (0.75%) when gross pay is ₹21,000 a month or less
          </label>
          <p className="text-[0.68rem] text-fg-3">Professional tax depends on the state (for example ₹200 a month in Karnataka and Maharashtra; none in Uttar Pradesh or Delhi).</p>
        </div>
      )}
    </Section>
  );

  const editor = (
    <>
      <OrgEditor org={org} setOrg={setOrg} title="Company" showSign={false} />
      <Section title="Employee" aside={d.emp.name}>
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Name">
            <input className="ui-input" value={d.emp.name} onChange={(e) => setEmp('name', e.target.value)} />
          </Field>
          <Field label="Employee ID">
            <input className="ui-input" value={d.emp.id} onChange={(e) => setEmp('id', e.target.value)} />
          </Field>
          <Field label="Designation">
            <input className="ui-input" value={d.emp.designation} onChange={(e) => setEmp('designation', e.target.value)} />
          </Field>
          <Field label="Department">
            <input className="ui-input" value={d.emp.department} onChange={(e) => setEmp('department', e.target.value)} />
          </Field>
          <Field label="Date of joining">
            <input type="date" className="ui-input" value={d.emp.doj} onChange={(e) => setEmp('doj', e.target.value)} />
          </Field>
          <Field label="Work location">
            <input className="ui-input" value={d.emp.location} onChange={(e) => setEmp('location', e.target.value)} />
          </Field>
          <Field label="PAN" hint={panBad ? 'A PAN looks like ABCDE1234F.' : undefined}>
            <input className="ui-input font-mono uppercase" maxLength={10} value={d.emp.pan} onChange={(e) => setEmp('pan', e.target.value)} aria-invalid={panBad || undefined} />
          </Field>
          <Field label="UAN (PF number)">
            <input className="ui-input font-mono" inputMode="numeric" maxLength={12} value={d.emp.uan} onChange={(e) => setEmp('uan', e.target.value.replace(/\D/g, ''))} />
          </Field>
          <Field label="Bank account (last digits)" className="@md:col-span-2">
            <input className="ui-input" value={d.emp.bank} onChange={(e) => setEmp('bank', e.target.value)} />
          </Field>
        </div>
      </Section>
      <Section title="Pay days">
        <div className="grid gap-3 @md:grid-cols-2">
          <Field label="Days basis" hint="How your company counts a month.">
            <select className="ui-input" value={d.basis} onChange={(e) => patch({ basis: e.target.value as Basis })}>
              <option value="calendar">Calendar days ({daysInMonth(d.month)} this month)</option>
              <option value="30">Fixed 30 days</option>
              <option value="26">26 working days</option>
            </select>
          </Field>
          <Field label="Loss-of-pay (LOP) days">
            <NumberInput value={d.lop} onChange={(v) => patch({ lop: v })} suffix="days" />
          </Field>
        </div>
      </Section>
      {rowsEditor('earnings', 'Earnings')}
      {rowsEditor('deductions', 'Deductions')}
      {lowWageShare && (
        <p className="flex gap-2 rounded-[0.7rem] border border-[#f59e0b55] bg-[#fffbeb] p-3 text-[0.72rem] text-[#78350f]">
          <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Basic pay is {Math.round((fullBasic / fullGross) * 100)}% of gross. Under the labour codes in force since 21 November 2025, allowances above half of total pay are counted as wages for PF, gratuity and bonus. Check the structure with your payroll adviser.
        </p>
      )}
    </>
  );

  return (
    <DocShell
      toolbar={
        <>
          <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] text-fg-3">
            Month
            <input type="month" className="ui-input !min-h-0 w-auto py-1" value={d.month} onChange={(e) => e.target.value && patch({ month: e.target.value })} />
          </label>
          <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] text-fg-3">
            Print
            <select className="ui-input !min-h-0 w-auto py-1" value={d.months} onChange={(e) => patch({ months: Number(e.target.value) })}>
              <option value={1}>this month</option>
              <option value={3}>last 3 months</option>
              <option value={6}>last 6 months</option>
              <option value={12}>last 12 months</option>
            </select>
          </label>
        </>
      }
      editor={editor}
      preview={
        <>
          <Paper paperRef={paperRef}>
            <Slip d={d} org={org} c={c} />
          </Paper>
          {d.months > 1 && <p className="mt-2 text-center text-[0.72rem] text-fg-3">Prints {d.months} slips, {monthLabel(monthsToPrint[0]!, true)} to {monthLabel(d.month, true)}, one per page.</p>}
          <div className="hidden">
            <div ref={sheetRef}>
              {monthsToPrint.map((m, i) => (
                <div key={m} className={cx('inv-paper doc-scale bg-white text-[#0e0e12]', i < monthsToPrint.length - 1 && 'doc-break')}>
                  <Slip d={d} org={org} c={compute(d, m)} />
                </div>
              ))}
            </div>
          </div>
        </>
      }
      onSample={() => setD(sample())}
      onPrint={() => (d.months > 1 ? printNode(sheetRef.current) : printNode(paperRef.current))}
      printLabel={d.months > 1 ? `Print ${d.months} slips` : 'Print / Save PDF'}
    />
  );
}
