'use client';

import { useState } from 'react';
import { ArrowLeft, Boxes, Check, FileText, Layers, PackageCheck, Send, Truck } from 'lucide-react';
import { WindowFrame } from '../Frames';
import { inr, num, useToast } from '../hooks';
import { DemoToast, Kpi, Segmented } from '../ui';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/**
 * Stock & Purchase ERP (D-050). Sample data for a distributor with three godowns.
 * Days of cover = stock ÷ average daily sales; reorder below lead time + safety days.
 */

const GODOWNS = ['Lucknow', 'Kanpur', 'Barabanki'] as const;
type View = 'all' | '0' | '1' | '2';

interface Sku {
  code: string;
  name: string;
  supplier: string;
  lead: number;
  perDay: [number, number, number];
  cost: number;
}

const SKUS: Sku[] = [
  { code: 'OIL-1L', name: 'Mustard oil 1 L', supplier: 'Oils & Grains Co.', lead: 4, perDay: [42, 28, 9], cost: 165 },
  { code: 'RCE-5K', name: 'Basmati rice 5 kg', supplier: 'Oils & Grains Co.', lead: 6, perDay: [18, 12, 4], cost: 520 },
  { code: 'ATA-10', name: 'Wheat atta 10 kg', supplier: 'Oils & Grains Co.', lead: 3, perDay: [22, 16, 7], cost: 380 },
  { code: 'DTG-1K', name: 'Detergent powder 1 kg', supplier: 'Home Care Supplies', lead: 3, perDay: [35, 22, 8], cost: 92 },
  { code: 'HWS-200', name: 'Hand wash 200 ml', supplier: 'Home Care Supplies', lead: 7, perDay: [9, 6, 2], cost: 58 },
  { code: 'TPS-150', name: 'Toothpaste 150 g', supplier: 'Home Care Supplies', lead: 4, perDay: [20, 15, 5], cost: 74 },
  { code: 'TEA-250', name: 'Tea 250 g', supplier: 'Snacks & Beverages Co.', lead: 5, perDay: [26, 19, 6], cost: 118 },
  { code: 'BSC-FP', name: 'Biscuits family pack', supplier: 'Snacks & Beverages Co.', lead: 2, perDay: [60, 44, 15], cost: 38 },
];

const START_STOCK: Record<string, [number, number, number]> = {
  'OIL-1L': [120, 210, 60],
  'RCE-5K': [260, 40, 30],
  'ATA-10': [35, 48, 420],
  'DTG-1K': [70, 95, 140],
  'HWS-200': [960, 120, 260],
  'TPS-150': [520, 610, 300],
  'TEA-250': [190, 380, 150],
  'BSC-FP': [90, 300, 45],
};

const SAFETY_DAYS = 3;
const TARGET_DAYS = 21;
const OVERSTOCK_DAYS = 90;

type Status = 'risk' | 'reorder' | 'healthy' | 'over';
const STATUS: Record<Status, { label: string; tone: string; bar: string; rank: number }> = {
  risk: { label: 'Stockout risk', tone: 'ui-red', bar: '#dc2626', rank: 0 },
  reorder: { label: 'Reorder', tone: 'ui-amber', bar: '#d97706', rank: 1 },
  over: { label: 'Overstock', tone: 'ui-blue', bar: '#2563eb', rank: 2 },
  healthy: { label: 'Healthy', tone: 'ui-green', bar: '#16a34a', rank: 3 },
};

function statusOf(cover: number, lead: number): Status {
  if (cover < lead) return 'risk';
  if (cover < lead + SAFETY_DAYS) return 'reorder';
  if (cover > OVERSTOCK_DAYS) return 'over';
  return 'healthy';
}

interface PoLine {
  code: string;
  godown: number;
  qty: number;
}

export default function ErpDemo({ compact = false }: DemoProps) {
  const [view, setView] = useState<View>('0');
  const [stock, setStock] = useState(START_STOCK);
  const [po, setPo] = useState<PoLine[]>([]);
  const [sent, setSent] = useState<PoLine[] | null>(null);
  const [toast, showToast] = useToast();

  const g = view === 'all' ? null : Number(view);
  const rows = SKUS.map((s) => {
    const st = g === null ? stock[s.code]!.reduce((a, b) => a + b, 0) : stock[s.code]![g]!;
    const perDay = g === null ? s.perDay.reduce((a, b) => a + b, 0) : s.perDay[g]!;
    const cover = st / perDay;
    const status = statusOf(cover, s.lead);
    const need = Math.max(0, Math.ceil((TARGET_DAYS * perDay - st) / 10) * 10);
    // Transfer before buying: another godown with plenty of cover can spare stock (keeps 30 days there).
    let transfer: { from: number; qty: number } | null = null;
    if (g !== null && (status === 'risk' || status === 'reorder')) {
      for (let h = 0; h < 3; h++) {
        if (h === g) continue;
        const spare = Math.floor((stock[s.code]![h]! - 30 * s.perDay[h]!) / 10) * 10;
        if (spare >= 20 && (!transfer || spare > transfer.qty)) transfer = { from: h, qty: Math.min(spare, need) };
      }
    }
    return { sku: s, stock: st, perDay, cover, status, need, transfer };
  }).sort((a, b) => STATUS[a.status].rank - STATUS[b.status].rank || a.cover - b.cover);

  const inPo = (code: string) => po.some((l) => l.code === code && (g === null || l.godown === g));
  const value = SKUS.reduce((sum, s) => sum + stock[s.code]!.reduce((a, b) => a + b, 0) * s.cost, 0);
  const overValue = rows.filter((r) => r.status === 'over').reduce((sum, r) => sum + (r.stock - OVERSTOCK_DAYS * r.perDay) * r.sku.cost, 0);

  const addToPo = (code: string, qty: number) => {
    const godown = g ?? 0;
    setPo((p) => [...p.filter((l) => !(l.code === code && l.godown === godown)), { code, godown, qty }]);
    showToast(`Added ${num(qty)} × ${SKUS.find((s) => s.code === code)!.name} to the purchase order.`);
  };

  const doTransfer = (code: string, from: number, qty: number) => {
    if (g === null) return;
    setStock((s) => {
      const next = [...s[code]!] as [number, number, number];
      next[from] -= qty;
      next[g] += qty;
      return { ...s, [code]: next };
    });
    showToast(`Transfer note created: ${num(qty)} from ${GODOWNS[from]} to ${GODOWNS[g]}.`);
  };

  const suppliers = Array.from(new Set(po.map((l) => SKUS.find((s) => s.code === l.code)!.supplier)));
  const poValue = po.reduce((sum, l) => sum + l.qty * SKUS.find((s) => s.code === l.code)!.cost, 0);

  const sendPos = () => {
    setSent(po);
    setPo([]);
    showToast(`${suppliers.length} purchase ${suppliers.length === 1 ? 'order' : 'orders'} sent to suppliers as PDF on WhatsApp.`);
  };

  const receive = () => {
    if (!sent) return;
    setStock((s) => {
      const next = { ...s };
      for (const l of sent) {
        const arr = [...next[l.code]!] as [number, number, number];
        arr[l.godown] += l.qty;
        next[l.code] = arr;
      }
      return next;
    });
    setSent(null);
    showToast('Goods received (GRN posted) — stock updated in every report.');
  };

  const counts = rows.reduce((c, r) => ({ ...c, [r.status]: (c[r.status] ?? 0) + 1 }), {} as Partial<Record<Status, number>>);

  return (
    <WindowFrame title="Stock & Purchase ERP — prototype" bodyClassName={cx('proto bg-bg', compact ? 'h-[36rem]' : 'min-h-[36rem]')}>
      <div className="flex h-full">
        <nav aria-hidden="true" className="hidden w-44 shrink-0 flex-col gap-1 border-r border-line bg-surface p-3 text-[0.78rem] @3xl:flex">
          <p className="mb-2 flex items-center gap-2 px-2 font-[800]">
            <span className="grid size-6 place-items-center rounded-md bg-[var(--brand)] text-white">
              <Boxes size={14} />
            </span>
            Stockroom
          </p>
          {['Dashboard', 'Stock', 'Purchase orders', 'Transfers', 'Goods receipts', 'Reports'].map((item) => (
            <span key={item} className={cx('rounded-md px-2 py-1.5', item === 'Stock' ? 'ui-brand font-semibold' : 'text-fg-3')}>
              {item}
            </span>
          ))}
        </nav>

        <div data-lenis-prevent={compact || undefined} className={cx('min-w-0 flex-1 p-4', compact && 'ui-scroll')}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[0.95rem] font-[800]">Stock & reorder</h3>
              <p className="text-[0.72rem] text-fg-3">Days of cover = stock ÷ average daily sales (last 30 days)</p>
            </div>
            <Segmented
              label="Godown"
              value={view}
              onChange={setView}
              options={[{ value: 'all', label: 'All godowns' }, ...GODOWNS.map((name, i) => ({ value: String(i) as View, label: name }))]}
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 @xl:grid-cols-4">
            <Kpi label="Stockout risk" value={counts.risk ?? 0} tone="red" hint="Runs out before delivery" />
            <Kpi label="Reorder now" value={counts.reorder ?? 0} tone="amber" hint="Below lead time + 3 days" />
            <Kpi label="Stock value (all)" value={inr(value)} hint="At cost" />
            <Kpi label="Overstock value" value={inr(Math.max(0, overValue))} tone="blue" hint="Beyond 90 days of cover" />
          </div>

          <div className="mt-3 grid gap-3 @5xl:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="ui-panel overflow-hidden">
              <div className="hidden grid-cols-[minmax(0,1.5fr)_4.5rem_4.5rem_minmax(0,1.3fr)_8.5rem] gap-3 border-b border-line px-3 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.06em] text-fg-3 @2xl:grid">
                <span>Item</span>
                <span className="text-right">Stock</span>
                <span className="text-right">Sold / day</span>
                <span>Days of cover</span>
                <span className="text-right">Action</span>
              </div>
              <ul>
                {rows.map((r) => {
                  const s = STATUS[r.status];
                  const added = inPo(r.sku.code);
                  return (
                    <li key={r.sku.code} className="grid grid-cols-2 items-center gap-x-3 gap-y-2 border-b border-line px-3 py-2.5 last:border-0 @2xl:grid-cols-[minmax(0,1.5fr)_4.5rem_4.5rem_minmax(0,1.3fr)_8.5rem]">
                      <div className="col-span-2 min-w-0 @2xl:col-span-1">
                        <p className="truncate font-semibold">{r.sku.name}</p>
                        <p className="truncate text-[0.68rem] text-fg-3">
                          {r.sku.code} · {r.sku.supplier} · lead {r.sku.lead} d
                        </p>
                      </div>
                      <p className="tabular-nums @2xl:text-right">
                        <span className="text-fg-3 @2xl:hidden">Stock </span>
                        {num(r.stock)}
                      </p>
                      <p className="text-right tabular-nums">
                        <span className="text-fg-3 @2xl:hidden">Sold/day </span>
                        {r.perDay}
                      </p>
                      <div className="col-span-2 flex items-center gap-2 @2xl:col-span-1">
                        <span className="ui-bar flex-1" aria-hidden="true">
                          <span style={{ width: `${Math.min(r.cover / 60, 1) * 100}%`, background: s.bar }} />
                        </span>
                        <span className="w-10 text-right font-semibold tabular-nums">{r.cover.toFixed(1)}d</span>
                        <span className={cx('ui-chip', s.tone)}>{s.label}</span>
                      </div>
                      <div className="col-span-2 flex flex-wrap justify-end gap-1.5 @2xl:col-span-1">
                        {r.transfer && r.transfer.qty > 0 && (
                          <button type="button" className="ui-btn ui-btn-ghost" onClick={() => doTransfer(r.sku.code, r.transfer!.from, r.transfer!.qty)}>
                            <Truck size={13} aria-hidden="true" /> {num(r.transfer.qty)} from {GODOWNS[r.transfer.from]}
                          </button>
                        )}
                        {(r.status === 'risk' || r.status === 'reorder') &&
                          (added ? (
                            <span className="ui-chip ui-green">
                              <Check size={12} aria-hidden="true" /> In PO
                            </span>
                          ) : (
                            <button type="button" className="ui-btn" disabled={g === null} onClick={() => addToPo(r.sku.code, r.need)} title={g === null ? 'Pick a godown first' : undefined}>
                              Add {num(r.need)} to PO
                            </button>
                          ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <aside className="ui-panel flex flex-col p-3" aria-label="Purchase orders">
              <h4 className="flex items-center gap-2 text-[0.8rem] font-[800]">
                <FileText size={14} aria-hidden="true" /> Draft purchase orders
              </h4>
              {po.length === 0 ? (
                <p className="mt-2 text-[0.75rem] text-fg-3">
                  {g === null ? 'Pick a godown, then add red or amber items here.' : 'Add red or amber items — they group by supplier.'}
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {suppliers.map((sup) => (
                    <li key={sup} className="ui-pop rounded-lg bg-bg p-2">
                      <p className="text-[0.72rem] font-semibold">{sup}</p>
                      <ul className="mt-1 space-y-0.5 text-[0.7rem] text-fg-2">
                        {po
                          .filter((l) => SKUS.find((s) => s.code === l.code)!.supplier === sup)
                          .map((l) => (
                            <li key={`${l.code}-${l.godown}`} className="flex justify-between gap-2">
                              <span className="truncate">
                                {num(l.qty)} × {SKUS.find((s) => s.code === l.code)!.name}
                              </span>
                              <span className="shrink-0 text-fg-3">{GODOWNS[l.godown]}</span>
                            </li>
                          ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              )}
              {po.length > 0 && (
                <div className="mt-3 border-t border-line pt-2">
                  <p className="flex justify-between text-[0.75rem]">
                    <span className="text-fg-3">Value</span> <strong className="tabular-nums">{inr(poValue)}</strong>
                  </p>
                  <button type="button" className="ui-btn mt-2 w-full" onClick={sendPos}>
                    <Send size={13} aria-hidden="true" /> Send {suppliers.length} {suppliers.length === 1 ? 'PO' : 'POs'}
                  </button>
                </div>
              )}
              {sent && (
                <div className="ui-pop mt-3 rounded-lg border border-dashed border-line p-2">
                  <p className="flex items-center gap-1.5 text-[0.72rem] font-semibold">
                    <Layers size={13} aria-hidden="true" /> {sent.length} lines awaiting delivery
                  </p>
                  <button type="button" className="ui-btn ui-btn-ghost mt-2 w-full" onClick={receive}>
                    <PackageCheck size={13} aria-hidden="true" /> Receive goods (GRN)
                  </button>
                </div>
              )}
              {g === null && (
                <button type="button" className="ui-link mt-auto inline-flex items-center gap-1 pt-3 text-[0.72rem]" onClick={() => setView('0')}>
                  <ArrowLeft size={12} aria-hidden="true" /> Back to Lucknow
                </button>
              )}
            </aside>
          </div>
        </div>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
