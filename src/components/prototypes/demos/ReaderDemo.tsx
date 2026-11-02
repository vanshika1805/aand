'use client';

import { useEffect, useRef, useState } from 'react';
import { Ban, Check, CircleCheck, ScanText, Send, TriangleAlert, Upload, X } from 'lucide-react';
import { WindowFrame } from '../Frames';
import { inr2, useToast } from '../hooks';
import { DemoToast, Segmented } from '../ui';
import { gstinCheckChar, stateName } from './gst';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/**
 * AI Bill Reader (D-050). Three sample supplier bills. "Reading" is simulated: fields appear with
 * confidence scores, then six checks run against the purchase order, goods receipt and GST rules.
 */

const gstin = (first14: string) => first14 + gstinCheckChar(first14);

interface BillLine {
  item: string;
  qty: number;
  rate: number;
  poRate: number;
}

interface Bill {
  id: 'clean' | 'mismatch' | 'duplicate';
  tab: string;
  supplier: string;
  gstin: string;
  billNo: string;
  date: string;
  po: string;
  lines: BillLine[];
  gst: number;
  /** Field confidence (0–1) as the model would report it */
  conf: Record<string, number>;
  duplicateOf?: string;
  look: string;
}

const BUYER_STATE = '09';

const BILLS: Bill[] = [
  {
    id: 'clean',
    tab: 'Clean bill',
    supplier: 'Northline Packaging',
    gstin: gstin('09AAFCN4821K1Z'),
    billNo: 'NP/2026/0412',
    date: '08 Oct 2026',
    po: 'PO-2026-118',
    lines: [
      { item: 'Corrugated boxes 12×10×8', qty: 500, rate: 18, poRate: 18 },
      { item: 'Packing tape 48 mm', qty: 120, rate: 42, poRate: 42 },
    ],
    gst: 18,
    conf: { supplier: 0.99, gstin: 0.98, billNo: 0.97, date: 0.96, po: 0.95, lines: 0.97, total: 0.99 },
    look: '-rotate-1',
  },
  {
    id: 'mismatch',
    tab: 'Rate mismatch',
    supplier: 'Steelcraft Fasteners',
    gstin: gstin('06AAKFS7314M1Z'),
    billNo: 'SF-7781',
    date: '10 Oct 2026',
    po: 'PO-2026-121',
    lines: [
      { item: 'M8 hex bolts, zinc', qty: 2000, rate: 4.2, poRate: 4 },
      { item: 'M8 hex nuts, zinc', qty: 2000, rate: 1.5, poRate: 1.5 },
    ],
    gst: 18,
    conf: { supplier: 0.98, gstin: 0.97, billNo: 0.95, date: 0.94, po: 0.91, lines: 0.93, total: 0.98 },
    look: 'rotate-1',
  },
  {
    id: 'duplicate',
    tab: 'Duplicate (photo)',
    supplier: 'Northline Packaging',
    gstin: gstin('09AAFCN4821K1Z'),
    billNo: 'NP/2026/0398',
    date: '01 Oct 2026',
    po: 'PO-2026-112',
    lines: [{ item: 'Corrugated boxes 12×10×8', qty: 300, rate: 18, poRate: 18 }],
    gst: 18,
    conf: { supplier: 0.96, gstin: 0.9, billNo: 0.88, date: 0.62, po: 0.84, lines: 0.9, total: 0.95 },
    duplicateOf: 'voucher PUR-2291, posted 03 Oct 2026',
    look: 'rotate-2 saturate-[0.8]',
  },
];

function totalsOf(bill: Bill) {
  const taxable = bill.lines.reduce((s, l) => s + l.qty * l.rate, 0);
  const tax = Math.round(taxable * bill.gst) / 100;
  const inter = bill.gstin.slice(0, 2) !== BUYER_STATE;
  const exact = taxable + tax;
  return { taxable, tax, inter, total: Math.round(exact), roundOff: Math.round(exact) - exact };
}

interface CheckResult {
  label: string;
  ok: boolean;
  detail: string;
}

function checksFor(bill: Bill): CheckResult[] {
  const t = totalsOf(bill);
  const over = bill.lines.filter((l) => l.rate !== l.poRate);
  const excess = over.reduce((s, l) => s + (l.rate - l.poRate) * l.qty, 0);
  return [
    { label: 'GSTIN valid', ok: true, detail: `Check digit OK · ${stateName(bill.gstin.slice(0, 2))}` },
    { label: 'Totals add up', ok: true, detail: `${inr2(t.taxable)} + tax ${inr2(t.tax)} = ${inr2(t.total)}` },
    { label: 'Tax type matches place of supply', ok: true, detail: t.inter ? 'Other state → IGST' : 'Same state → CGST + SGST' },
    over.length
      ? { label: 'Rates match the PO', ok: false, detail: `${over[0]!.item}: billed ${inr2(over[0]!.rate)}, PO ${inr2(over[0]!.poRate)} → ${inr2(excess * (1 + bill.gst / 100))} extra` }
      : { label: 'Rates match the PO', ok: true, detail: `${bill.po} · ${bill.lines.length} lines matched` },
    { label: 'Quantities received (GRN)', ok: true, detail: 'Matches the goods receipt' },
    bill.duplicateOf
      ? { label: 'Not a duplicate', ok: false, detail: `Same supplier and bill no. as ${bill.duplicateOf}` }
      : { label: 'Not a duplicate', ok: true, detail: 'First time this bill number is seen' },
  ];
}

type Phase = 'idle' | 'reading' | 'checking' | 'done';

export default function ReaderDemo({ compact = false }: DemoProps) {
  const [billId, setBillId] = useState<Bill['id']>('mismatch');
  const [phase, setPhase] = useState<Phase>('idle');
  const [fields, setFields] = useState(0);
  const [checks, setChecks] = useState(0);
  const [outcome, setOutcome] = useState<string | null>(null);
  const [toast, showToast] = useToast();
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const bill = BILLS.find((b) => b.id === billId)!;
  const t = totalsOf(bill);
  const results = checksFor(bill);
  const failed = results.filter((r) => !r.ok);

  const clear = () => {
    timers.current.forEach((x) => window.clearTimeout(x));
    timers.current = [];
  };

  const pick = (id: Bill['id']) => {
    clear();
    setBillId(id);
    setPhase('idle');
    setFields(0);
    setChecks(0);
    setOutcome(null);
  };

  const read = () => {
    clear();
    setPhase('reading');
    setFields(0);
    setChecks(0);
    setOutcome(null);
    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
    for (let i = 1; i <= 7; i++) later(() => setFields(i), 350 + i * 190);
    later(() => setPhase('checking'), 1800);
    for (let i = 1; i <= 6; i++) later(() => setChecks(i), 1800 + i * 260);
    later(() => setPhase('done'), 1800 + 6 * 260 + 150);
  };

  const act = () => {
    if (failed.length === 0) {
      setOutcome('posted');
      showToast(`Purchase voucher posted to Tally: ${bill.supplier} · ${inr2(t.total)}.`);
    } else if (bill.duplicateOf) {
      setOutcome('blocked');
      showToast('Duplicate blocked — the supplier gets an automatic WhatsApp note.');
    } else {
      setOutcome('review');
      showToast('Sent to review with the PO difference highlighted.');
    }
  };

  const field = (n: number, key: string, label: string, value: string) => {
    const shown = fields >= n;
    const c = bill.conf[key] ?? 1;
    return (
      <div className={cx('flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5', shown ? 'ui-pop bg-bg' : 'bg-bg/50')}>
        <span className="text-[0.68rem] text-fg-3">{label}</span>
        {shown ? (
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="truncate font-semibold">{value}</span>
            <span className={cx('ui-chip shrink-0', c >= 0.85 ? 'ui-green' : 'ui-amber')} title="Model confidence">
              {Math.round(c * 100)}%
            </span>
          </span>
        ) : (
          <span className="ui-skel h-3 w-24 rounded" aria-hidden="true" />
        )}
      </div>
    );
  };

  return (
    <WindowFrame address="bills.example.com/inbox" bodyClassName={cx('proto bg-bg', compact ? 'h-[36rem]' : 'min-h-[38rem]')}>
      <div data-lenis-prevent={compact || undefined} className={cx('h-full p-4', compact && 'ui-scroll')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[0.95rem] font-[800]">Supplier bills · inbox</h3>
            <p className="flex items-center gap-1 text-[0.72rem] text-fg-3">
              <Upload size={12} aria-hidden="true" /> From email, WhatsApp and uploads
            </p>
          </div>
          <Segmented label="Sample bill" value={billId} onChange={pick} options={BILLS.map((b) => ({ value: b.id, label: b.tab }))} />
        </div>

        <div className="mt-3 grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="relative min-w-0 py-2">
            <div className={cx('relative mx-auto max-w-[26rem] overflow-hidden rounded-sm bg-[#fffdf6] p-4 font-mono text-[0.62rem] leading-relaxed text-[#2a2a30] shadow-[var(--shadow-md)] transition-transform', bill.look)}>
              {phase === 'reading' && <span className="ui-scanline" aria-hidden="true" />}
              <p className="text-[0.8rem] font-bold not-italic">{bill.supplier}</p>
              <p>GSTIN: {bill.gstin}</p>
              <p className="mt-2 flex justify-between">
                <span>TAX INVOICE No. {bill.billNo}</span>
                <span>{bill.date}</span>
              </p>
              <p>Your PO: {bill.po}</p>
              <table className="mt-2 w-full border-collapse">
                <thead>
                  <tr className="border-y border-dashed border-[#2a2a30]/40 text-left">
                    <th className="py-0.5 font-bold">Item</th>
                    <th className="py-0.5 text-right font-bold">Qty</th>
                    <th className="py-0.5 text-right font-bold">Rate</th>
                    <th className="py-0.5 text-right font-bold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {bill.lines.map((l) => (
                    <tr key={l.item}>
                      <td className="py-0.5 pr-1">{l.item}</td>
                      <td className="py-0.5 text-right">{l.qty}</td>
                      <td className="py-0.5 text-right">{l.rate.toFixed(2)}</td>
                      <td className="py-0.5 text-right">{(l.qty * l.rate).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-2 border-t border-dashed border-[#2a2a30]/40 pt-1 text-right">
                <p>Taxable {t.taxable.toFixed(2)}</p>
                {t.inter ? (
                  <p>IGST {bill.gst}% {t.tax.toFixed(2)}</p>
                ) : (
                  <>
                    <p>CGST {bill.gst / 2}% {(t.tax / 2).toFixed(2)}</p>
                    <p>SGST {bill.gst / 2}% {(t.tax / 2).toFixed(2)}</p>
                  </>
                )}
                <p className="text-[0.75rem] font-bold">TOTAL ₹ {t.total.toFixed(2)}</p>
              </div>
              {bill.id === 'duplicate' && <p className="mt-2 -rotate-2 text-[0.7rem] italic text-[#1d4ed8]">Recd. 1/10 — handwritten</p>}
            </div>
            <div className="mt-4 flex justify-center">
              <button type="button" className="ui-btn" onClick={read} disabled={phase === 'reading' || phase === 'checking'}>
                <ScanText size={14} aria-hidden="true" /> {phase === 'idle' ? 'Read bill' : phase === 'done' ? 'Read again' : 'Reading…'}
              </button>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <div className="ui-panel p-3">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">Extracted fields</p>
              <div className="mt-2 space-y-1">
                {field(1, 'supplier', 'Supplier', bill.supplier)}
                {field(2, 'gstin', 'GSTIN', bill.gstin)}
                {field(3, 'billNo', 'Bill no.', bill.billNo)}
                {field(4, 'date', 'Bill date', bill.date)}
                {field(5, 'po', 'PO reference', bill.po)}
                {field(6, 'lines', 'Line items', `${bill.lines.length} lines · ${inr2(t.taxable)}`)}
                {field(7, 'total', 'Total', inr2(t.total))}
              </div>
              {bill.conf.date! < 0.85 && fields >= 4 && <p className="ui-pop mt-2 text-[0.7rem] text-[#92400e]">Low confidence on the handwritten date — a reviewer confirms just this field.</p>}
            </div>

            <div className="ui-panel p-3">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">Checks</p>
              <ul className="mt-2 space-y-1.5" aria-live="polite">
                {results.map((r, i) => (
                  <li key={r.label} className={cx('flex items-start gap-2 text-[0.74rem]', checks > i ? 'ui-pop' : 'text-fg-3')}>
                    {checks > i ? (
                      r.ok ? (
                        <Check size={14} className="mt-0.5 shrink-0 text-[#15803d]" aria-hidden="true" />
                      ) : (
                        <X size={14} className="mt-0.5 shrink-0 text-[#b91c1c]" aria-hidden="true" />
                      )
                    ) : (
                      <span className="mt-1 size-3 shrink-0 rounded-full border border-line-strong" aria-hidden="true" />
                    )}
                    <span>
                      <span className="font-semibold">{r.label}</span>
                      {checks > i && <span className="sr-only">{r.ok ? ' — passed' : ' — failed'}</span>}
                      {checks > i && <span className="block text-[0.68rem] text-fg-3">{r.detail}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {phase === 'done' && (
              <div className={cx('ui-pop rounded-xl p-3', failed.length ? (bill.duplicateOf ? 'ui-red' : 'ui-amber') : 'ui-green')}>
                <p className="flex items-center gap-1.5 font-[750]">
                  {failed.length ? <TriangleAlert size={14} aria-hidden="true" /> : <CircleCheck size={14} aria-hidden="true" />}
                  {failed.length === 0 ? 'All checks passed — ready to post' : bill.duplicateOf ? 'Duplicate bill — do not pay' : `${failed.length} check failed — needs a reviewer`}
                </p>
                {outcome ? (
                  <p className="mt-1 text-[0.72rem] font-semibold">
                    {outcome === 'posted' ? '✓ Posted to Tally' : outcome === 'blocked' ? '✓ Blocked and supplier notified' : '✓ In the review queue'}
                  </p>
                ) : (
                  <button type="button" className="ui-btn mt-2" onClick={act}>
                    {failed.length === 0 ? (
                      <>
                        <Send size={13} aria-hidden="true" /> Post to Tally
                      </>
                    ) : bill.duplicateOf ? (
                      <>
                        <Ban size={13} aria-hidden="true" /> Block duplicate
                      </>
                    ) : (
                      <>
                        <Send size={13} aria-hidden="true" /> Send to review
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
