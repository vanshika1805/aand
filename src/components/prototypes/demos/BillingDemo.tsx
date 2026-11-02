'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Check, FilePlus, Plus, Printer, RotateCcw, Trash, TriangleAlert } from 'lucide-react';
import { WindowFrame } from '../Frames';
import { inr2 } from '../hooks';
import {
  GST_RATES,
  GST_STATES,
  amountInWords,
  checkGstin,
  financialYear,
  gstinCheckChar,
  invoiceTotals,
  stateName,
  type GstinCheck,
} from './gst';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/**
 * GST Billing (D-050) — a working invoice maker. Runs fully in the browser: the draft is kept in
 * localStorage on this device and nothing is sent anywhere. Loaded client-only (it reads storage).
 */

interface Party {
  name: string;
  gstin: string;
  address: string;
  state: string;
}

interface Line {
  id: number;
  name: string;
  hsn: string;
  qty: string;
  unit: string;
  rate: string;
  discount: string;
  gst: number;
}

interface Draft {
  v: 1;
  seq: number;
  date: string;
  seller: Party;
  buyer: Party;
  lines: Line[];
  notes: string;
  nextId: number;
}

const STORAGE_KEY = 'aan-gst-invoice';
const UNITS = ['Nos', 'Pcs', 'Kg', 'Ltr', 'Box', 'Hrs', 'Month'];
const SAMPLE_SELLER_GSTIN = `09ABCDE1234F1Z${gstinCheckChar('09ABCDE1234F1Z')}`;
const SAMPLE_BUYER_GSTIN = `27PQRSX5678K1Z${gstinCheckChar('27PQRSX5678K1Z')}`;

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function sampleDraft(seq = 1): Draft {
  return {
    v: 1,
    seq,
    date: today(),
    seller: { name: 'Your Business Name', gstin: SAMPLE_SELLER_GSTIN, address: 'Hazratganj, Lucknow 226001', state: '09' },
    buyer: { name: 'Sample Buyer Pvt. Ltd.', gstin: '', address: 'Gomti Nagar, Lucknow 226010', state: '09' },
    lines: [
      { id: 1, name: 'Website design & development', hsn: '998314', qty: '1', unit: 'Nos', rate: '45000', discount: '10', gst: 18 },
      { id: 2, name: 'Hosting & domain — 1 year', hsn: '998315', qty: '1', unit: 'Nos', rate: '6500', discount: '0', gst: 18 },
      { id: 3, name: 'Monthly maintenance', hsn: '998313', qty: '3', unit: 'Month', rate: '2500', discount: '0', gst: 18 },
    ],
    notes: 'Payment due within 15 days.\nUPI: yourbusiness@bank',
    nextId: 4,
  };
}

function loadDraft(): Draft {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const d = JSON.parse(raw) as Draft;
      if (d && d.v === 1 && Array.isArray(d.lines) && d.seller && d.buyer) return d;
    }
  } catch {
    /* storage blocked or corrupt: start from the sample */
  }
  return sampleDraft();
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={cx('flex min-w-0 flex-col gap-1', className)}>
      <span className="text-[0.68rem] font-semibold text-fg-3">{label}</span>
      {children}
    </label>
  );
}

function GstinStatus({ check }: { check: GstinCheck }) {
  if (check.status === 'empty') return null;
  if (check.status === 'valid')
    return (
      <span className="ui-ok flex items-center gap-1 text-[0.7rem] font-semibold">
        <Check size={12} aria-hidden="true" /> Valid GSTIN · {stateName(check.state)}
      </span>
    );
  return (
    <span className={cx('flex items-center gap-1 text-[0.7rem] font-semibold', check.status === 'invalid' ? 'ui-bad' : 'text-fg-3')}>
      {check.status === 'invalid' && <TriangleAlert size={12} aria-hidden="true" />} {check.message}
    </span>
  );
}

export default function BillingDemo({ compact = false }: DemoProps) {
  const [draft, setDraft] = useState<Draft>(loadDraft);
  const paperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      /* private mode: the invoice still works, it just isn't remembered */
    }
  }, [draft]);

  const interState = draft.seller.state !== draft.buyer.state;
  const totals = invoiceTotals(draft.lines, interState);
  const number = `INV/${financialYear(draft.date)}/${String(draft.seq).padStart(4, '0')}`;
  const buyerCheck = checkGstin(draft.buyer.gstin);
  const sellerCheck = checkGstin(draft.seller.gstin);

  const setParty = (who: 'seller' | 'buyer', field: keyof Party, value: string) =>
    setDraft((d) => {
      const party = { ...d[who], [field]: field === 'gstin' ? value.toUpperCase().replace(/\s+/g, '') : value };
      if (field === 'gstin') {
        const check = checkGstin(party.gstin);
        if (check.status === 'valid') party.state = check.state;
      }
      return { ...d, [who]: party };
    });

  const setLine = (id: number, patch: Partial<Line>) =>
    setDraft((d) => ({ ...d, lines: d.lines.map((l) => (l.id === id ? { ...l, ...patch } : l)) }));

  const addLine = () =>
    setDraft((d) => ({
      ...d,
      nextId: d.nextId + 1,
      lines: [...d.lines, { id: d.nextId, name: '', hsn: '', qty: '1', unit: 'Nos', rate: '', discount: '0', gst: 5 }],
    }));

  const removeLine = (id: number) => setDraft((d) => ({ ...d, lines: d.lines.filter((l) => l.id !== id) }));

  const newInvoice = () =>
    setDraft((d) => ({
      ...d,
      seq: d.seq + 1,
      date: today(),
      buyer: { name: '', gstin: '', address: '', state: d.seller.state },
      lines: [{ id: d.nextId, name: '', hsn: '', qty: '1', unit: 'Nos', rate: '', discount: '0', gst: 18 }],
      nextId: d.nextId + 1,
    }));

  const print = () => {
    const paper = paperRef.current;
    if (!paper) return;
    // Print a clean copy of the invoice on its own (see #print-root in globals.css).
    const root = document.createElement('div');
    root.id = 'print-root';
    root.className = 'proto';
    root.appendChild(paper.cloneNode(true));
    document.body.appendChild(root);
    document.documentElement.setAttribute('data-print', '');
    const done = () => {
      root.remove();
      document.documentElement.removeAttribute('data-print');
    };
    window.addEventListener('afterprint', done, { once: true });
    window.print();
  };

  const party = (who: 'seller' | 'buyer', check: GstinCheck) => {
    const p = draft[who];
    return (
      <div className="grid gap-3 @md:grid-cols-2">
        <Field label={who === 'buyer' ? 'Buyer name' : 'Business name'} className="@md:col-span-2">
          <input className="ui-input" value={p.name} onChange={(e) => setParty(who, 'name', e.target.value)} placeholder="Name" />
        </Field>
        <Field label="GSTIN (optional for consumers)">
          <input
            className="ui-input font-mono uppercase tracking-wide placeholder:normal-case placeholder:tracking-normal"
            value={p.gstin}
            maxLength={15}
            onChange={(e) => setParty(who, 'gstin', e.target.value)}
            placeholder={`e.g. ${SAMPLE_SELLER_GSTIN}`}
            aria-invalid={check.status === 'invalid' || undefined}
            spellCheck={false}
          />
          <GstinStatus check={check} />
        </Field>
        <Field label="State (place of supply)">
          <select className="ui-input" value={p.state} onChange={(e) => setParty(who, 'state', e.target.value)}>
            {GST_STATES.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} · {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Address" className="@md:col-span-2">
          <input className="ui-input" value={p.address} onChange={(e) => setParty(who, 'address', e.target.value)} placeholder="Address" />
        </Field>
      </div>
    );
  };

  const editor = (
    <div className="@container min-w-0 space-y-4">
      <section className="ui-panel p-4" aria-labelledby="bill-to">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 id="bill-to" className="text-sm font-[750]">Bill to</h3>
          <button type="button" className="ui-link -my-1 py-1 text-[0.72rem]" onClick={() => setParty('buyer', 'gstin', SAMPLE_BUYER_GSTIN)}>
            Try a sample Maharashtra GSTIN
          </button>
        </div>
        {party('buyer', buyerCheck)}
      </section>

      <section className="ui-panel p-4" aria-labelledby="bill-items">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 id="bill-items" className="text-sm font-[750]">
            Items <span className="font-medium text-fg-3">({draft.lines.length})</span>
          </h3>
          <button type="button" className="ui-btn" onClick={addLine}>
            <Plus size={14} aria-hidden="true" /> Add item
          </button>
        </div>
        <ul className="space-y-3">
          {draft.lines.map((line, i) => {
            const t = totals.lines[i]!;
            return (
              <li key={line.id} className="ui-pop rounded-[0.7rem] border border-line bg-bg p-3">
                <div className="flex items-end gap-2">
                  <Field label={`Item ${i + 1} — description`} className="flex-1">
                    <input className="ui-input" value={line.name} onChange={(e) => setLine(line.id, { name: e.target.value })} placeholder="What are you billing for?" />
                  </Field>
                  <button type="button" className="ui-icon-btn" onClick={() => removeLine(line.id)} aria-label={`Remove item ${i + 1}`}>
                    <Trash size={15} aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 @md:grid-cols-6">
                  <Field label="HSN / SAC">
                    <input className="ui-input font-mono" value={line.hsn} inputMode="numeric" onChange={(e) => setLine(line.id, { hsn: e.target.value.replace(/[^0-9]/g, '').slice(0, 8) })} placeholder="9983" />
                  </Field>
                  <Field label="Qty">
                    <input className="ui-input" type="number" min="0" step="any" inputMode="decimal" value={line.qty} onChange={(e) => setLine(line.id, { qty: e.target.value })} />
                  </Field>
                  <Field label="Unit">
                    <select className="ui-input" value={line.unit} onChange={(e) => setLine(line.id, { unit: e.target.value })}>
                      {UNITS.map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Rate (₹)">
                    <input className="ui-input" type="number" min="0" step="any" inputMode="decimal" value={line.rate} onChange={(e) => setLine(line.id, { rate: e.target.value })} placeholder="0" />
                  </Field>
                  <Field label="Disc. %">
                    <input className="ui-input" type="number" min="0" max="100" step="any" inputMode="decimal" value={line.discount} onChange={(e) => setLine(line.id, { discount: e.target.value })} />
                  </Field>
                  <Field label="GST %">
                    <select className="ui-input" value={line.gst} onChange={(e) => setLine(line.id, { gst: Number(e.target.value) })}>
                      {GST_RATES.map((r) => (
                        <option key={r} value={r}>
                          {r}%
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <p className="mt-2 text-right text-[0.72rem] text-fg-3">
                  Taxable <strong className="text-fg">{inr2(t.taxable)}</strong> + GST {inr2(t.tax)} = <strong className="text-fg">{inr2(t.total)}</strong>
                </p>
              </li>
            );
          })}
        </ul>
        {draft.lines.length === 0 && <p className="py-4 text-center text-fg-3">No items yet — add one to start the bill.</p>}
      </section>

      <details className="ui-panel group p-4" open={!compact}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-[750] [&::-webkit-details-marker]:hidden">
          Your business
          <span className="text-[0.72rem] font-medium text-fg-3">{draft.seller.name || 'Add your details'} · {stateName(draft.seller.state)}</span>
        </summary>
        <div className="mt-3">{party('seller', sellerCheck)}</div>
      </details>

      <section className="ui-panel p-4">
        <Field label="Notes & payment details">
          <textarea className="ui-input min-h-[4.5rem] resize-y" value={draft.notes} onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))} />
        </Field>
      </section>
    </div>
  );

  const th = 'px-2 py-1.5 text-left font-semibold';
  const td = 'px-2 py-1.5 align-top';

  const paper = (
    <div
      ref={paperRef}
      className="inv-paper relative overflow-hidden rounded-[0.5rem] border border-line bg-white p-5 text-[0.7rem] leading-snug text-[#0e0e12] shadow-[var(--shadow-md)] @md:p-7"
      style={{ '--brand': '#00AEEF', '--brand-ink': '#006A94' } as CSSProperties}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[var(--brand)]" />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[60%]">
          <p className="text-[1.05rem] font-[800] leading-tight tracking-[-0.02em]">{draft.seller.name || 'Your Business Name'}</p>
          <p className="mt-1 text-[#4a4a52]">{draft.seller.address}</p>
          <p className="mt-1 text-[#4a4a52]">
            {draft.seller.gstin && <>GSTIN <span className="font-mono">{draft.seller.gstin}</span> · </>}
            {stateName(draft.seller.state)} ({draft.seller.state})
          </p>
        </div>
        <div className="text-right">
          <p className="text-[0.95rem] font-[800] tracking-[0.08em] text-[var(--brand-ink)]">TAX INVOICE</p>
          <p className="mt-1 font-mono">{number}</p>
          <p className="text-[#4a4a52]">Date: {formatDate(draft.date)}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 border-y border-[rgb(14_14_18/0.12)] py-3 sm:grid-cols-2">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#63636b]">Bill to</p>
          <p className="mt-1 font-[700]">{draft.buyer.name || 'Buyer name'}</p>
          {draft.buyer.address && <p className="text-[#4a4a52]">{draft.buyer.address}</p>}
          {draft.buyer.gstin && (
            <p className="text-[#4a4a52]">
              GSTIN <span className="font-mono">{draft.buyer.gstin}</span>
            </p>
          )}
        </div>
        <div className="sm:text-right">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#63636b]">Place of supply</p>
          <p className="mt-1 font-[700]">
            {stateName(draft.buyer.state)} ({draft.buyer.state})
          </p>
          <p className="text-[#4a4a52]">{interState ? 'Inter-state supply · IGST' : 'Intra-state supply · CGST + SGST'}</p>
        </div>
      </div>

      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Invoice items">
        <table className="w-full min-w-[23rem] border-collapse tabular-nums">
          <thead>
            <tr className="bg-[#f1efe9] text-[0.64rem] uppercase tracking-[0.06em] text-[#4a4a52]">
              <th className={th}>#</th>
              <th className={th}>Item</th>
              <th className={th}>HSN/SAC</th>
              <th className={cx(th, 'text-right')}>Qty</th>
              <th className={cx(th, 'text-right')}>Rate</th>
              <th className={cx(th, 'hidden text-right @lg:table-cell')}>Disc.</th>
              <th className={cx(th, 'text-right')}>Taxable</th>
              <th className={cx(th, 'text-right')}>GST</th>
            </tr>
          </thead>
          <tbody>
            {draft.lines.map((l, i) => {
              const t = totals.lines[i]!;
              return (
                <tr key={l.id} className="border-b border-[rgb(14_14_18/0.08)]">
                  <td className={td}>{i + 1}</td>
                  <td className={cx(td, 'font-medium')}>
                    {l.name || '—'}
                    {t.discount > 0 && <span className="block text-[0.62rem] font-normal text-[#63636b] @lg:hidden">Discount {inr2(t.discount)}</span>}
                  </td>
                  <td className={cx(td, 'font-mono')}>{l.hsn || '—'}</td>
                  <td className={cx(td, 'text-right')}>
                    {l.qty || 0} {l.unit}
                  </td>
                  <td className={cx(td, 'text-right')}>{inr2(Number.parseFloat(l.rate) || 0)}</td>
                  <td className={cx(td, 'hidden text-right @lg:table-cell')}>{t.discount ? inr2(t.discount) : '—'}</td>
                  <td className={cx(td, 'text-right')}>{inr2(t.taxable)}</td>
                  <td className={cx(td, 'text-right')}>{l.gst}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <p className="max-w-[55%] pt-1 text-[#4a4a52]">
          <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#63636b]">Amount in words</span>
          <span className="font-medium text-[#0e0e12]">{amountInWords(totals.total)}</span>
        </p>
        <dl className="ml-auto w-full max-w-[15rem] space-y-1 tabular-nums">
          {[
            ['Taxable value', totals.taxable],
            ...(interState
              ? [['IGST', totals.igst] as const]
              : [
                  ['CGST', totals.cgst] as const,
                  ['SGST', totals.sgst] as const,
                ]),
            ['Round off', totals.roundOff],
          ].map(([label, value]) => (
            <div key={label as string} className="flex justify-between gap-4">
              <dt className="text-[#4a4a52]">{label}</dt>
              <dd>{inr2(value as number)}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4 border-t border-[rgb(14_14_18/0.2)] pt-1.5 text-[0.85rem] font-[800]">
            <dt>Total</dt>
            <dd>{inr2(totals.total)}</dd>
          </div>
        </dl>
      </div>

      {totals.hsn.length > 0 && (
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="HSN / SAC summary">
          <p className="mb-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#63636b]">HSN / SAC summary</p>
          <table className="w-full min-w-[26rem] border-collapse tabular-nums">
            <thead>
              <tr className="bg-[#f1efe9] text-[0.64rem] uppercase tracking-[0.06em] text-[#4a4a52]">
                <th className={th}>HSN/SAC</th>
                <th className={cx(th, 'text-right')}>Taxable</th>
                <th className={cx(th, 'text-right')}>Rate</th>
                {interState ? (
                  <th className={cx(th, 'text-right')}>IGST</th>
                ) : (
                  <>
                    <th className={cx(th, 'text-right')}>CGST</th>
                    <th className={cx(th, 'text-right')}>SGST</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {totals.hsn.map((r) => (
                <tr key={`${r.hsn}-${r.rate}`} className="border-b border-[rgb(14_14_18/0.08)]">
                  <td className={cx(td, 'font-mono')}>{r.hsn}</td>
                  <td className={cx(td, 'text-right')}>{inr2(r.taxable)}</td>
                  <td className={cx(td, 'text-right')}>{r.rate}%</td>
                  {interState ? (
                    <td className={cx(td, 'text-right')}>{inr2(r.igst)}</td>
                  ) : (
                    <>
                      <td className={cx(td, 'text-right')}>{inr2(r.cgst)}</td>
                      <td className={cx(td, 'text-right')}>{inr2(r.sgst)}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-[60%] whitespace-pre-line text-[#4a4a52]">{draft.notes}</p>
        <div className="text-right">
          <p className="font-[700]">For {draft.seller.name || 'Your Business Name'}</p>
          <p className="mt-6 border-t border-[rgb(14_14_18/0.25)] pt-1 text-[#63636b]">Authorised signatory</p>
        </div>
      </div>
      <p className="mt-4 text-center text-[0.6rem] text-[#63636b]">This is a computer-generated invoice.</p>
    </div>
  );

  return (
    <WindowFrame address="billing.example.com/invoices/new" bodyClassName={cx('proto bg-bg', compact && 'h-[36rem]')}>
      <div data-lenis-prevent={compact || undefined} className={cx(compact && 'ui-scroll h-full')}>
        <div className={cx('z-10 flex flex-wrap items-center gap-2 border-b border-line bg-surface px-4 py-2.5', compact && 'sticky top-0')}>
          <span className="ui-chip ui-brand font-mono">{number}</span>
          <label className="flex items-center gap-1.5 text-[0.72rem] text-fg-3">
            Date
            <input type="date" className="ui-input !min-h-0 w-auto py-1" value={draft.date} onChange={(e) => e.target.value && setDraft((d) => ({ ...d, date: e.target.value }))} />
          </label>
          <span className={cx('ui-chip', interState ? 'ui-amber' : 'ui-green')}>{interState ? 'IGST · inter-state' : 'CGST + SGST · intra-state'}</span>
          <div className="ml-auto flex flex-wrap gap-2">
            <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setDraft((d) => sampleDraft(d.seq))}>
              <RotateCcw size={14} aria-hidden="true" /> Sample
            </button>
            <button type="button" className="ui-btn ui-btn-ghost" onClick={newInvoice}>
              <FilePlus size={14} aria-hidden="true" /> New
            </button>
            <button type="button" className="ui-btn" onClick={print}>
              <Printer size={14} aria-hidden="true" /> Print / Save PDF
            </button>
          </div>
        </div>
        <div className="grid gap-5 p-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @4xl:p-5">
          {editor}
          <div className="min-w-0">
            <div className={cx('@container @4xl:sticky', compact ? '@4xl:top-16' : '@4xl:top-28')}>
              <p className="mb-2 flex items-center justify-between text-[0.72rem] text-fg-3">
                <span className="font-semibold">Live preview</span>
                <span>Saved on this device only</span>
              </p>
              {paper}
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}
