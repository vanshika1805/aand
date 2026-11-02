'use client';

import { useId, useState } from 'react';
import { Banknote, Minus, Plus, Printer, QrCode, ScanBarcode, Search, Trash2, Wifi, WifiOff } from 'lucide-react';
import type { PosSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { inr, inr2, useToast } from '@/components/prototypes/hooks';
import { DemoToast, Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, useBrandName, type EngineProps } from './shared';

/**
 * POS engine (D-053): a billing counter. Scan (simulated), tap or search items; GST is worked out per
 * item; pay by UPI or cash (with change); the receipt prints, stock goes down, and offline sales queue
 * up until the connection returns.
 */

interface Line {
  id: string;
  qty: number;
}

export default function PosEngine({ skin, slug }: EngineProps<PosSkin>) {
  const store = useBrandName(skin.store);
  const [stock, setStock] = useState(() => Object.fromEntries(skin.products.map((p) => [p.id, p.stock])));
  const [cart, setCart] = useState<Line[]>([]);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [scanIndex, setScanIndex] = useState(0);
  const [beep, setBeep] = useState(0);
  const [pay, setPay] = useState<null | 'UPI' | 'Cash'>(null);
  const [tendered, setTendered] = useState(0);
  const [receipt, setReceipt] = useState<null | { no: number; lines: { name: string; qty: number; amount: number }[]; total: number; method: string; change: number }>(null);
  const [online, setOnline] = useState(true);
  const [queued, setQueued] = useState(0);
  const [billNo, setBillNo] = useState(1041);
  const [sales, setSales] = useState({ bills: 0, total: 0 });
  const [toast, showToast] = useToast();
  const searchId = useId();

  const product = (id: string) => skin.products.find((p) => p.id === id)!;
  const lines = cart.map((l) => {
    const p = product(l.id);
    const amount = p.price * l.qty;
    // Prices include GST (as on an MRP); tax is the GST part of the price
    const tax = amount - amount / (1 + p.gst / 100);
    return { ...l, p, amount, tax };
  });
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const discount = skin.offer && subtotal >= skin.offer.minTotal ? Math.round((subtotal * skin.offer.percent) / 100) : 0;
  const total = Math.round(subtotal - discount);
  const gst = lines.reduce((s, l) => s + l.tax, 0) * (subtotal ? (subtotal - discount) / subtotal : 1);
  const items = skin.products.filter(
    (p) => (category === 'All' || p.category === category) && (!query.trim() || `${p.name} ${p.barcode}`.toLowerCase().includes(query.trim().toLowerCase())),
  );

  const add = (id: string) => {
    const inCart = cart.find((l) => l.id === id)?.qty ?? 0;
    if (inCart >= (stock[id] ?? 0)) {
      showToast(`Only ${stock[id]} ${product(id).name} in stock.`);
      return;
    }
    setReceipt(null);
    setCart((c) => (c.some((l) => l.id === id) ? c.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...c, { id, qty: 1 }]));
  };
  const change = (id: string, d: number) => setCart((c) => c.flatMap((l) => (l.id !== id ? [l] : l.qty + d <= 0 ? [] : [{ ...l, qty: l.qty + d }])));

  const scan = () => {
    const code = skin.scans[scanIndex % skin.scans.length]!;
    const p = skin.products.find((x) => x.barcode === code);
    setScanIndex((i) => i + 1);
    setBeep((b) => b + 1);
    if (p) {
      add(p.id);
      showToast(`Beep — ${p.name} (${code})`);
    }
  };

  const complete = (method: 'UPI' | 'Cash') => {
    const no = billNo;
    setReceipt({ no, lines: lines.map((l) => ({ name: l.p.name, qty: l.qty, amount: l.amount })), total, method, change: method === 'Cash' ? Math.max(0, tendered - total) : 0 });
    setStock((s) => ({ ...s, ...Object.fromEntries(cart.map((l) => [l.id, (s[l.id] ?? 0) - l.qty])) }));
    setSales((s) => ({ bills: s.bills + 1, total: s.total + total }));
    setBillNo((n) => n + 1);
    setCart([]);
    setPay(null);
    setTendered(0);
    if (!online) setQueued((q) => q + 1);
    showToast(online ? `Bill #${no} paid by ${method} — stock updated and synced.` : `Bill #${no} saved offline — it will sync when the connection is back.`);
  };

  const toggleOnline = () => {
    if (!online) {
      showToast(queued ? `Back online — ${queued} offline ${queued === 1 ? 'bill' : 'bills'} synced.` : 'Back online.');
      setQueued(0);
    } else showToast('Offline — billing carries on; bills queue on this counter.');
    setOnline((o) => !o);
  };

  return (
    <WindowFrame title={`${store} · Counter 1`} bodyClassName="proto bg-bg h-[40rem]">
      <div className="flex h-full flex-col gap-3 p-3 @3xl:flex-row">
        {/* Products */}
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={scan} className="ui-btn">
              <ScanBarcode size={14} aria-hidden="true" /> Scan barcode
            </button>
            <div className="relative min-w-[10rem] flex-1">
              <label htmlFor={searchId} className="sr-only">
                Search items
              </label>
              <Search size={13} aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-3" />
              <input id={searchId} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Item or barcode" className="ui-input !pl-8" />
            </div>
            <button type="button" onClick={toggleOnline} className={cx('ui-switch', online && 'is-on')} aria-pressed={!online}>
              {online ? <Wifi size={13} aria-hidden="true" /> : <WifiOff size={13} aria-hidden="true" />}
              {online ? 'Online' : `Offline${queued ? ` · ${queued} queued` : ''}`}
            </button>
          </div>
          <Segmented className="mt-2" label="Category" value={category} onChange={setCategory} options={['All', ...skin.categories].map((c) => ({ value: c, label: c }))} />
          <ul data-lenis-prevent className="ui-scroll mt-2 grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-1.5 @md:grid-cols-3 @3xl:grid-cols-3">
            {items.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => add(p.id)} className="ui-floor w-full bg-surface" disabled={(stock[p.id] ?? 0) <= 0}>
                  <span className="block truncate text-[0.76rem] font-semibold">{p.name}</span>
                  <span className="mt-0.5 flex items-center justify-between text-[0.68rem]">
                    <span className="font-[750] tabular-nums">{inr2(p.price)}</span>
                    <span className={cx('tabular-nums', (stock[p.id] ?? 0) <= 5 ? 'ui-text-amber font-semibold' : 'text-fg-3')}>{stock[p.id]} left</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[0.7rem] text-fg-3">
            <span>
              Today: {sales.bills} {sales.bills === 1 ? 'bill' : 'bills'} · {inr(sales.total)}
            </span>
            <AddOnStrip slug={slug} />
          </div>
        </div>

        {/* Bill */}
        <section aria-label="Current bill" className="ui-panel relative flex min-h-0 flex-col p-3 @3xl:w-[18rem]">
          <span key={beep} aria-hidden="true" className={cx('pos-beep', beep > 0 && 'is-on')} />
          {receipt ? (
            <div className="ui-pop flex min-h-0 flex-1 flex-col">
              <div data-lenis-prevent className="ui-scroll pos-receipt min-h-0 flex-1">
                <p className="text-center font-[800]">{store}</p>
                <p className="text-center text-[0.62rem]">GSTIN 09ABCDE1234F1ZY · Bill #{receipt.no}</p>
                <hr className="my-1.5 border-dashed" />
                {receipt.lines.map((l) => (
                  <p key={l.name} className="flex justify-between gap-2">
                    <span className="truncate">
                      {l.qty} × {l.name}
                    </span>
                    <span className="tabular-nums">{inr2(l.amount)}</span>
                  </p>
                ))}
                <hr className="my-1.5 border-dashed" />
                <p className="flex justify-between font-[800]">
                  <span>Total</span>
                  <span>{inr(receipt.total)}</span>
                </p>
                <p className="flex justify-between">
                  <span>Paid by</span>
                  <span>{receipt.method}</span>
                </p>
                {receipt.change > 0 && (
                  <p className="flex justify-between">
                    <span>Change</span>
                    <span>{inr(receipt.change)}</span>
                  </p>
                )}
                <p className="mt-1.5 text-center text-[0.62rem]">Prices include GST · Thank you!</p>
              </div>
              <button type="button" className="ui-btn mt-2" onClick={() => setReceipt(null)}>
                <Printer size={13} aria-hidden="true" /> Next customer
              </button>
            </div>
          ) : (
            <>
              <p className="flex items-center justify-between text-[0.78rem] font-[800]">
                Bill #{billNo}
                {cart.length > 0 && (
                  <button type="button" className="ui-icon-btn !size-7" aria-label="Clear bill" onClick={() => setCart([])}>
                    <Trash2 size={13} aria-hidden="true" />
                  </button>
                )}
              </p>
              <ul data-lenis-prevent className="ui-scroll mt-1 min-h-0 flex-1 space-y-1">
                {lines.length === 0 && <li className="py-6 text-center text-[0.74rem] text-fg-3">Scan or tap items to start a bill.</li>}
                {lines.map((l) => (
                  <li key={l.id} className="ui-pop flex items-center gap-2 border-b border-line py-1.5 text-[0.74rem]">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{l.p.name}</span>
                      <span className="text-[0.64rem] text-fg-3">
                        {inr2(l.p.price)} · GST {l.p.gst}%
                      </span>
                    </span>
                    <span className="flex items-center gap-0.5">
                      <button type="button" className="ui-icon-btn !size-6" aria-label={`One less ${l.p.name}`} onClick={() => change(l.id, -1)}>
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center font-semibold tabular-nums">{l.qty}</span>
                      <button type="button" className="ui-icon-btn !size-6" aria-label={`One more ${l.p.name}`} onClick={() => add(l.id)}>
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </span>
                    <span className="w-16 text-right font-[750] tabular-nums">{inr2(l.amount)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-2 space-y-0.5 text-[0.74rem]">
                <div className="flex justify-between text-fg-3">
                  <dt>Items</dt>
                  <dd className="tabular-nums">{inr2(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="ui-pop flex justify-between ui-text-green">
                    <dt>{skin.offer!.label}</dt>
                    <dd className="tabular-nums">−{inr(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-fg-3">
                  <dt>Of which GST</dt>
                  <dd className="tabular-nums">{inr2(gst)}</dd>
                </div>
                <div className="flex justify-between text-[0.95rem] font-[800]">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{inr(total)}</dd>
                </div>
              </dl>
              {skin.offer && discount === 0 && subtotal > 0 && (
                <p className="mt-1 text-[0.66rem] text-fg-3">
                  Add {inr(skin.offer.minTotal - subtotal)} more for {skin.offer.label.toLowerCase()}.
                </p>
              )}
              {pay === 'Cash' ? (
                <div className="ui-pop mt-2 space-y-1.5">
                  <p className="text-[0.7rem] font-semibold">Cash received</p>
                  <div className="flex flex-wrap gap-1">
                    {[total, Math.ceil(total / 100) * 100, Math.ceil(total / 500) * 500, 2000].filter((v, i, a) => v >= total && a.indexOf(v) === i).map((v) => (
                      <button key={v} type="button" className={cx('ui-chip', tendered === v ? 'ui-brand' : 'ui-grey')} onClick={() => setTendered(v)}>
                        {inr(v)}
                      </button>
                    ))}
                  </div>
                  <p className="text-[0.74rem]">Change: <strong className="tabular-nums">{inr(Math.max(0, tendered - total))}</strong></p>
                  <button type="button" className="ui-btn w-full" disabled={tendered < total} onClick={() => complete('Cash')}>
                    Complete sale
                  </button>
                </div>
              ) : pay === 'UPI' ? (
                <div className="ui-pop mt-2 flex items-center gap-3">
                  <span className="grid size-16 shrink-0 place-items-center rounded-lg border border-line bg-white" aria-hidden="true">
                    <QrCode size={44} />
                  </span>
                  <span className="flex-1 text-[0.7rem] text-fg-2">
                    Customer scans to pay {inr(total)}. The counter is told when the payment lands.
                    <button type="button" className="ui-btn mt-1.5 w-full" onClick={() => complete('UPI')}>
                      Payment received
                    </button>
                  </span>
                </div>
              ) : (
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <button type="button" className="ui-btn" disabled={total === 0} onClick={() => setPay('UPI')}>
                    <QrCode size={13} aria-hidden="true" /> UPI
                  </button>
                  <button type="button" className="ui-btn ui-btn-ghost" disabled={total === 0} onClick={() => setPay('Cash')}>
                    <Banknote size={13} aria-hidden="true" /> Cash
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
