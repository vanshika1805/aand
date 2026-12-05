'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { cx } from '@/lib/utils';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, inr, inr0, num } from '../kit';

/**
 * TDS rate finder, tax year 2026-27 (D-083): payments, the old 1961-Act section people still search for, the new
 * Income-tax Act, 2025 reference (section 392 for salary, 393 for everything else), threshold and rate — and a
 * calculator for one payment, including the higher rate when the payee has no PAN.
 * Compiled from published 2026-27 rate charts (taxguru, studycafe, tdsman) where they agree.
 */

type Kind = 'year' | 'month' | 'single' | 'contract' | 'none' | 'slab' | 'excess' | 'atleast';
type Cat = 'Rent & property' | 'Contractors & fees' | 'Interest & investments' | 'Winnings' | 'Business & other';

interface Row {
  id: string;
  name: string;
  old: string;
  ref: string;
  cat: Cat;
  kind: Kind;
  threshold: number;
  thresholdText: string;
  rate: number;
  note?: string;
  /** Lower no-PAN rate (5%) applies */
  noPan5?: boolean;
}

const ROWS: Row[] = [
  { id: 'salary', name: 'Salary', old: '192', ref: '392', cat: 'Business & other', kind: 'slab', threshold: 0, thresholdText: 'Income above the basic exemption', rate: 0, note: 'Deducted at the employee’s slab rate, spread over the year.' },
  { id: 'epf', name: 'Premature EPF withdrawal', old: '192A', ref: '392(7)', cat: 'Interest & investments', kind: 'year', threshold: 50_000, thresholdText: '₹50,000', rate: 10 },
  { id: 'rent-land', name: 'Rent — land, building or furniture', old: '194-I(b)', ref: '393(1) · Table 2(ii)', cat: 'Rent & property', kind: 'month', threshold: 50_000, thresholdText: '₹50,000 a month', rate: 10 },
  { id: 'rent-plant', name: 'Rent — plant, machinery or equipment', old: '194-I(a)', ref: '393(1) · Table 2(ii)', cat: 'Rent & property', kind: 'month', threshold: 50_000, thresholdText: '₹50,000 a month', rate: 2 },
  { id: 'rent-ind', name: 'Rent paid by individuals or HUFs not under audit', old: '194-IB', ref: '393(1) · Table 2(i)', cat: 'Rent & property', kind: 'month', threshold: 50_000, thresholdText: '₹50,000 a month', rate: 2 },
  { id: 'property', name: 'Buying property (not agricultural land)', old: '194-IA', ref: '393(1) · Table 3(i)', cat: 'Rent & property', kind: 'atleast', threshold: 50_00_000, thresholdText: '₹50 lakh or more', rate: 1, note: 'On the whole amount; stamp-duty value if higher.' },
  { id: 'compensation', name: 'Compensation on compulsory acquisition of land', old: '194LA', ref: '393(1) · Table 3(iii)', cat: 'Rent & property', kind: 'year', threshold: 5_00_000, thresholdText: '₹5,00,000', rate: 10 },
  { id: 'contract-ind', name: 'Contractor or sub-contractor — individual or HUF', old: '194C', ref: '393(1) · Table 6(i)', cat: 'Contractors & fees', kind: 'contract', threshold: 30_000, thresholdText: '₹30,000 a payment or ₹1,00,000 a year', rate: 1 },
  { id: 'contract-other', name: 'Contractor or sub-contractor — firm or company', old: '194C', ref: '393(1) · Table 6(i)', cat: 'Contractors & fees', kind: 'contract', threshold: 30_000, thresholdText: '₹30,000 a payment or ₹1,00,000 a year', rate: 2 },
  { id: 'professional', name: 'Professional fees (CA, lawyer, doctor, consultant…)', old: '194J(b)', ref: '393(1) · Table 6(iii)', cat: 'Contractors & fees', kind: 'year', threshold: 50_000, thresholdText: '₹50,000', rate: 10 },
  { id: 'technical', name: 'Technical services, call centres, film royalty', old: '194J(a)', ref: '393(1) · Table 6(iii)', cat: 'Contractors & fees', kind: 'year', threshold: 50_000, thresholdText: '₹50,000', rate: 2 },
  { id: 'director', name: 'Director’s fees (not salary)', old: '194J', ref: '393(1) · Table 6(iii)', cat: 'Contractors & fees', kind: 'none', threshold: 0, thresholdText: 'No threshold', rate: 10 },
  { id: 'commission', name: 'Commission or brokerage', old: '194H', ref: '393(1) · Table 1(ii)', cat: 'Contractors & fees', kind: 'year', threshold: 20_000, thresholdText: '₹20,000', rate: 2 },
  { id: 'ind-pay', name: 'Contract work, commission or fees paid by individuals / HUFs not under audit', old: '194M', ref: '393(1) · Table 6(ii)', cat: 'Contractors & fees', kind: 'year', threshold: 50_00_000, thresholdText: '₹50 lakh', rate: 2 },
  { id: 'partner', name: 'Salary, commission or interest to a partner', old: '194T', ref: '393(3) · Table 7', cat: 'Contractors & fees', kind: 'year', threshold: 20_000, thresholdText: '₹20,000', rate: 10 },
  { id: 'ins-comm-ind', name: 'Insurance commission — individual agents', old: '194D', ref: '393(1) · Table 1(i)', cat: 'Contractors & fees', kind: 'year', threshold: 20_000, thresholdText: '₹20,000', rate: 2 },
  { id: 'ins-comm-co', name: 'Insurance commission — companies', old: '194D', ref: '393(1) · Table 1(i)', cat: 'Contractors & fees', kind: 'year', threshold: 20_000, thresholdText: '₹20,000', rate: 10 },
  { id: 'lottery-comm', name: 'Commission on selling lottery tickets', old: '194G', ref: '393(3) · Table 4', cat: 'Contractors & fees', kind: 'year', threshold: 20_000, thresholdText: '₹20,000', rate: 2 },
  { id: 'interest-bank', name: 'Interest from a bank, co-op bank or post office', old: '194A', ref: '393(1) · Table 5(ii)', cat: 'Interest & investments', kind: 'year', threshold: 50_000, thresholdText: '₹50,000', rate: 10 },
  { id: 'interest-senior', name: 'Interest from a bank or post office — senior citizen', old: '194A', ref: '393(1) · Table 5(ii)', cat: 'Interest & investments', kind: 'year', threshold: 1_00_000, thresholdText: '₹1,00,000', rate: 10 },
  { id: 'interest-other', name: 'Other interest (company deposits, loans)', old: '194A', ref: '393(1) · Table 5(iii)', cat: 'Interest & investments', kind: 'year', threshold: 10_000, thresholdText: '₹10,000', rate: 10 },
  { id: 'securities', name: 'Interest on securities (debentures, bonds)', old: '193', ref: '393(1) · Table 5(i)', cat: 'Interest & investments', kind: 'year', threshold: 10_000, thresholdText: '₹10,000', rate: 10 },
  { id: 'dividend', name: 'Dividends to individuals', old: '194', ref: '393(1) · Table 7', cat: 'Interest & investments', kind: 'year', threshold: 10_000, thresholdText: '₹10,000', rate: 10 },
  { id: 'mf', name: 'Income from mutual fund units', old: '194K', ref: '393(1) · Table 4(i)', cat: 'Interest & investments', kind: 'year', threshold: 10_000, thresholdText: '₹10,000', rate: 10 },
  { id: 'life', name: 'Life insurance payout (taxable part)', old: '194DA', ref: '393(1) · Table 8(i)', cat: 'Interest & investments', kind: 'year', threshold: 1_00_000, thresholdText: '₹1,00,000', rate: 2 },
  { id: 'nss', name: 'National Savings Scheme withdrawals', old: '194EE', ref: '393(3) · Table 6', cat: 'Interest & investments', kind: 'year', threshold: 2_500, thresholdText: '₹2,500', rate: 10 },
  { id: 'vda', name: 'Crypto and other virtual digital assets', old: '194S', ref: '393(1) · Table 8(vi)', cat: 'Interest & investments', kind: 'year', threshold: 50_000, thresholdText: '₹50,000 (specified persons) or ₹10,000', rate: 1 },
  { id: 'lottery', name: 'Lottery, crossword, game show winnings', old: '194B', ref: '393(3) · Table 1', cat: 'Winnings', kind: 'single', threshold: 10_000, thresholdText: '₹10,000 a transaction', rate: 30 },
  { id: 'online-games', name: 'Online game winnings', old: '194BA', ref: '393(3) · Table 2', cat: 'Winnings', kind: 'none', threshold: 0, thresholdText: 'On net winnings', rate: 30 },
  { id: 'horse', name: 'Horse race winnings', old: '194BB', ref: '393(3) · Table 3', cat: 'Winnings', kind: 'single', threshold: 10_000, thresholdText: '₹10,000 a transaction', rate: 30 },
  { id: 'goods', name: 'Buying goods (buyer’s turnover above ₹10 crore)', old: '194Q', ref: '393(1) · Table 8(ii)', cat: 'Business & other', kind: 'excess', threshold: 50_00_000, thresholdText: 'Above ₹50 lakh a year from one seller', rate: 0.1, noPan5: true, note: 'Only on the amount above ₹50 lakh.' },
  { id: 'ecommerce', name: 'E-commerce operator paying sellers', old: '194O', ref: '393(1) · Table 8(v)', cat: 'Business & other', kind: 'year', threshold: 5_00_000, thresholdText: '₹5 lakh for individual / HUF sellers', rate: 0.1, noPan5: true },
  { id: 'perquisite', name: 'Business perquisites or benefits', old: '194R', ref: '393(1) · Table 8(iv)', cat: 'Business & other', kind: 'year', threshold: 20_000, thresholdText: '₹20,000', rate: 10 },
  { id: 'cash', name: 'Cash withdrawals from a bank', old: '194N', ref: '393(3) · Table 5', cat: 'Business & other', kind: 'excess', threshold: 1_00_00_000, thresholdText: 'Above ₹1 crore a year (₹3 crore for co-op societies)', rate: 2, note: 'Only on the amount above the limit; higher rates for people who have not filed returns.' },
];

const CATS: ('All' | Cat)[] = ['All', 'Rent & property', 'Contractors & fees', 'Interest & investments', 'Winnings', 'Business & other'];

function amountLabel(kind: Kind) {
  if (kind === 'month') return 'Rent for the month';
  if (kind === 'single') return 'Amount of this payment';
  if (kind === 'contract') return 'This payment';
  if (kind === 'atleast') return 'Sale price';
  return 'Total paid to this payee in the year';
}

export default function TdsFinder() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const [sel, setSel] = useState('professional');
  const [amount, setAmount] = useState('120000');
  const [yearTotal, setYearTotal] = useState('80000');
  const [pan, setPan] = useState(true);

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = ROWS.filter((r) => (cat === 'All' || r.cat === cat) && words.every((w) => `${r.name} ${r.old} ${r.ref} ${r.cat}`.toLowerCase().includes(w)));
  const row = ROWS.find((r) => r.id === sel) ?? ROWS[0]!;
  const a = num(amount);

  let applies = false;
  let base = a;
  if (row.kind === 'none') applies = a > 0;
  else if (row.kind === 'contract') applies = a > 30_000 || num(yearTotal) + a > 1_00_000;
  else if (row.kind === 'atleast') applies = a >= row.threshold;
  else if (row.kind === 'excess') {
    applies = a > row.threshold;
    base = Math.max(0, a - row.threshold);
  } else if (row.kind !== 'slab') applies = a > row.threshold;
  const rate = pan ? row.rate : Math.max(row.rate, row.noPan5 ? 5 : 20);
  const tds = applies ? (base * rate) / 100 : 0;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Panel title="TDS rates — tax year 2026-27">
          <div className="grid gap-3">
            <label className="relative flex items-center">
              <Search size={15} className="pointer-events-none absolute left-3 text-fg-3" aria-hidden="true" />
              <input className="ui-input !pl-9" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: rent, 194J, professional, contractor…" aria-label="Search TDS payments" />
            </label>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Category">
              {CATS.map((c) => (
                <button key={c} type="button" className="ui-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[34rem] text-[0.78rem]">
                <thead>
                  <tr className="text-left text-[0.66rem] uppercase tracking-[0.08em] text-fg-3">
                    <th className="pb-2 font-semibold">Payment</th>
                    <th className="pb-2 font-semibold">Old section</th>
                    <th className="pb-2 font-semibold">Threshold</th>
                    <th className="pb-2 text-right font-semibold">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((r) => (
                    <tr key={r.id} className={cx('cursor-pointer border-t border-line hover:bg-bg', r.id === sel && 'bg-[color-mix(in_oklab,var(--brand)_9%,#fff)]')} onClick={() => setSel(r.id)}>
                      <td className="py-2 pr-2">
                        <button type="button" className="text-left font-[650] hover:underline" onClick={() => setSel(r.id)} aria-pressed={r.id === sel}>
                          {r.name}
                        </button>
                        <span className="block text-[0.68rem] text-fg-3">New Act: section {r.ref}</span>
                      </td>
                      <td className="py-2 pr-2 font-mono text-[0.75rem]">{r.old}</td>
                      <td className="py-2 pr-2 text-fg-2">{r.thresholdText}</td>
                      <td className="py-2 text-right font-[750] tabular-nums">{r.kind === 'slab' ? 'Slab' : `${r.rate}%`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {list.length === 0 && <p className="py-6 text-center text-fg-3">Nothing matches — try another word.</p>}
            </div>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Work out the TDS">
            <p className="text-[0.85rem] font-[750]">{row.name}</p>
            <p className="text-[0.72rem] text-fg-3">
              Section {row.old} (old Act) · section {row.ref} (Income-tax Act, 2025)
            </p>
            {row.kind === 'slab' ? (
              <p className="mt-3 text-[0.8rem] text-fg-2">Salary TDS depends on the employee’s whole income and tax regime — use the income tax calculator and divide by 12.</p>
            ) : (
              <div className="mt-3 grid gap-3">
                <Field label={amountLabel(row.kind)}>
                  <NumberInput value={amount} onChange={setAmount} prefix="₹" />
                </Field>
                {row.kind === 'contract' && (
                  <Field label="Already paid to them this year">
                    <NumberInput value={yearTotal} onChange={setYearTotal} prefix="₹" />
                  </Field>
                )}
                <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
                  <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={pan} onChange={(e) => setPan(e.target.checked)} />
                  The payee has given a valid PAN
                </label>
                <BigResult label="TDS to deduct" value={inr(tds)} sub={applies ? `${rate}% of ${inr0(base)}${pan ? '' : ' — higher rate without PAN'}` : `Below the threshold (${row.thresholdText}) — no TDS`} />
                <dl className="text-[0.82rem]">
                  <ResultRow label="Payment" value={inr0(a)} />
                  <ResultRow label="Pay the payee" value={inr(a - tds)} strong />
                </dl>
              </div>
            )}
            {row.note && <p className="mt-2 text-[0.72rem] text-fg-3">{row.note}</p>}
          </Panel>
          <p className="text-[0.7rem] text-fg-3">
            From 1 April 2026 TDS falls under the Income-tax Act, 2025: section 392 for salary and section 393 for other payments, and returns use the new payment codes. Without a PAN, TDS is the higher of the normal rate and 20% (5% for buying goods and e-commerce). Rates for residents; check the Act or a tax adviser for non-residents and special cases.
          </p>
        </div>
      </div>
    </ToolFrame>
  );
}
