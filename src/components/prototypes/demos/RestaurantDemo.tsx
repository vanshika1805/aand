'use client';

import { useRef, useState } from 'react';
import { CakeSlice, ChefHat, Check, Coffee, Flame, Minus, Plus, Soup, Timer } from 'lucide-react';
import { PhoneShell, TabletShell } from '../Frames';
import { inr, useInView, useInterval, useToast } from '../hooks';
import { DemoToast } from '../ui';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/** QR Ordering & Kitchen Display (D-050). Sample café menu; tickets and timers run live while in view. */

type Station = 'Bar' | 'Hot' | 'Dessert';
interface Dish {
  id: string;
  name: string;
  price: number;
  cat: 'Coffee' | 'Bowls' | 'Desserts';
  station: Station;
}

const MENU: Dish[] = [
  { id: 'cc', name: 'Cold coffee', price: 180, cat: 'Coffee', station: 'Bar' },
  { id: 'mc', name: 'Masala chai', price: 60, cat: 'Coffee', station: 'Bar' },
  { id: 'cp', name: 'Cappuccino', price: 160, cat: 'Coffee', station: 'Bar' },
  { id: 'pt', name: 'Paneer tikka bowl', price: 320, cat: 'Bowls', station: 'Hot' },
  { id: 'tc', name: 'Thai curry bowl', price: 340, cat: 'Bowls', station: 'Hot' },
  { id: 'bb', name: 'Chicken burrito bowl', price: 380, cat: 'Bowls', station: 'Hot' },
  { id: 'br', name: 'Brownie & ice cream', price: 190, cat: 'Desserts', station: 'Dessert' },
  { id: 'mk', name: 'Mango cheesecake', price: 220, cat: 'Desserts', station: 'Dessert' },
];

type TicketStatus = 'new' | 'preparing' | 'ready';
interface Ticket {
  id: string;
  table: number;
  items: { id: string; qty: number }[];
  status: TicketStatus;
  /** Seconds elapsed when the demo started */
  base: number;
  /** Tick at which the ticket was created */
  at: number;
  mine?: boolean;
}

const START_TICKETS: Ticket[] = [
  { id: 'A101', table: 12, items: [{ id: 'bb', qty: 2 }, { id: 'cc', qty: 2 }], status: 'preparing', base: 560, at: 0 },
  { id: 'A102', table: 3, items: [{ id: 'pt', qty: 1 }, { id: 'mc', qty: 2 }, { id: 'br', qty: 1 }], status: 'new', base: 190, at: 0 },
];

const STATUS: Record<TicketStatus, { label: string; next: string; tone: string }> = {
  new: { label: 'New', next: 'Start', tone: 'bg-[#1f2937] text-white' },
  preparing: { label: 'Preparing', next: 'Ready', tone: 'bg-[#fde68a] text-[#78350f]' },
  ready: { label: 'Ready', next: 'Served', tone: 'bg-[#bbf7d0] text-[#14532d]' },
};

const dish = (id: string) => MENU.find((d) => d.id === id)!;
const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function RestaurantDemo({ compact = false }: DemoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref);
  const [tick, setTick] = useState(0);
  const [cat, setCat] = useState<Dish['cat']>('Coffee');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [soldOut, setSoldOut] = useState<string[]>(['mk']);
  const [tickets, setTickets] = useState(START_TICKETS);
  const [seq, setSeq] = useState(103);
  const [toast, showToast] = useToast();

  useInterval(() => setTick((t) => t + 1), 1000, live);

  const items = MENU.filter((d) => cart[d.id]);
  const count = items.reduce((n, d) => n + cart[d.id]!, 0);
  const total = items.reduce((s, d) => s + d.price * cart[d.id]!, 0);
  const mine = tickets.find((t) => t.mine);

  const add = (id: string, delta: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + delta);
      const next = { ...c, [id]: n };
      if (!n) delete next[id];
      return next;
    });

  const send = () => {
    const id = `A${seq}`;
    setTickets((all) => [...all, { id, table: 7, items: items.map((d) => ({ id: d.id, qty: cart[d.id]! })), status: 'new', base: 0, at: tick, mine: true }]);
    setSeq((n) => n + 1);
    setCart({});
    showToast(`Order ${id} from Table 7 is on the kitchen screen.`);
  };

  const bump = (t: Ticket) => {
    if (t.status === 'ready') {
      setTickets((all) => all.filter((x) => x.id !== t.id));
      showToast(`Ticket ${t.id} served and cleared.`);
      return;
    }
    const next: TicketStatus = t.status === 'new' ? 'preparing' : 'ready';
    setTickets((all) => all.map((x) => (x.id === t.id ? { ...x, status: next } : x)));
    if (next === 'ready') showToast(`Ticket ${t.id} ready — waiter’s phone buzzes for Table ${t.table}.`);
  };

  const toggleSoldOut = (id: string) => {
    const out = soldOut.includes(id);
    setSoldOut((s) => (out ? s.filter((x) => x !== id) : [...s, id]));
    if (!out && cart[id]) add(id, -cart[id]!);
    showToast(out ? `${dish(id).name} is back on every table’s menu.` : `${dish(id).name} marked sold out — hidden from every menu now.`);
  };

  return (
    <div ref={ref} className="proto @container">
      <div className={cx('flex flex-col items-center gap-6 @3xl:flex-row @3xl:items-start', compact ? '@3xl:gap-5' : '@3xl:gap-8')}>
        <PhoneShell className={cx('@3xl:mx-0', compact ? 'max-w-[17rem]' : 'max-w-[18.5rem]')}>
          <div className="shrink-0 px-4 pb-2">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[#5f5f67]">Scanned QR · Table 7</p>
            <p className="text-[1rem] font-[850] tracking-[-0.03em]">Corner Café</p>
          </div>
          <div className="flex shrink-0 gap-1.5 px-4" role="group" aria-label="Menu section">
            {(['Coffee', 'Bowls', 'Desserts'] as const).map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cx('rounded-full px-3 py-1 text-[0.68rem] font-semibold', cat === c ? 'bg-[#0e0e12] text-white' : 'bg-[#f4f3ef] text-[#4a4a52]')}>
                {c}
              </button>
            ))}
          </div>
          <ul data-lenis-prevent className="ui-scroll mt-2 flex-1 space-y-1.5 px-4 pb-24">
            {MENU.filter((d) => d.cat === cat).map((d) => {
              const out = soldOut.includes(d.id);
              return (
                <li key={d.id} className={cx('flex items-center gap-2.5 rounded-xl border border-[rgb(14_14_18/0.08)] p-2.5', out && 'opacity-50')}>
                  <span aria-hidden="true" className={cx('grid size-10 shrink-0 place-items-center rounded-lg', d.station === 'Bar' ? 'bg-[#fef3c7] text-[#92400e]' : d.station === 'Hot' ? 'bg-[#ffedd5] text-[#9a3412]' : 'bg-[#fce7f3] text-[#9d174d]')}>
                    {d.station === 'Bar' ? <Coffee size={17} /> : d.station === 'Hot' ? <Soup size={17} /> : <CakeSlice size={17} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.74rem] font-semibold">{d.name}</span>
                    <span className="block text-[0.68rem] text-[#5f5f67]">{out ? 'Sold out' : inr(d.price)}</span>
                  </span>
                  {out ? null : cart[d.id] ? (
                    <span className="inline-flex items-center rounded-lg bg-[var(--brand-ink)] text-white">
                      <button type="button" className="grid size-7 place-items-center" aria-label={`Remove one ${d.name}`} onClick={() => add(d.id, -1)}>
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="w-4 text-center text-[0.72rem] font-bold">{cart[d.id]}</span>
                      <button type="button" className="grid size-7 place-items-center" aria-label={`Add one more ${d.name}`} onClick={() => add(d.id, 1)}>
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </span>
                  ) : (
                    <button type="button" className="rounded-lg border border-[var(--brand-ink)] px-2.5 py-1 text-[0.66rem] font-bold text-[var(--brand-ink)]" aria-label={`Add ${d.name}`} onClick={() => add(d.id, 1)}>
                      ADD
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="absolute inset-x-3 bottom-3 space-y-2">
            {mine && (
              <p aria-live="polite" className="ui-pop flex items-center justify-between rounded-xl bg-[#0e0e12] px-3 py-2 text-[0.68rem] text-white">
                <span>Your order {mine.id}</span>
                <span className="font-bold">{mine.status === 'new' ? 'Sent to kitchen' : mine.status === 'preparing' ? 'Being prepared' : 'Ready — coming to you'}</span>
              </p>
            )}
            {count > 0 && (
              <button type="button" className="ui-pop flex w-full items-center justify-between rounded-2xl bg-[var(--brand-ink)] px-4 py-3 text-white" onClick={send}>
                <span className="text-[0.74rem] font-semibold">
                  {count} {count === 1 ? 'item' : 'items'} · {inr(total)}
                </span>
                <span className="text-[0.74rem] font-bold">Send to kitchen →</span>
              </button>
            )}
          </div>
        </PhoneShell>

        <TabletShell className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
            <p className="flex items-center gap-2 text-[0.8rem] font-[800]">
              <ChefHat size={15} aria-hidden="true" /> Kitchen display
            </p>
            <p className="flex items-center gap-2 text-[0.68rem] text-white/70">
              <span className="ui-live" aria-hidden="true" /> {tickets.length} open tickets
            </p>
          </div>
          <div data-lenis-prevent className={cx('ui-scroll grid gap-2.5 p-3 @lg:grid-cols-2 @3xl:grid-cols-3', compact ? 'max-h-[22rem]' : 'max-h-[26rem]')}>
            {tickets.length === 0 && <p className="col-span-full py-8 text-center text-[0.8rem] text-white/60">No open tickets. Send an order from the phone.</p>}
            {tickets.map((t) => {
              const elapsed = t.base + tick - t.at;
              const late = elapsed >= 720 ? 'late' : elapsed >= 480 ? 'warn' : 'ok';
              const s = STATUS[t.status];
              const stations = Array.from(new Set(t.items.map((i) => dish(i.id).station)));
              return (
                <article key={t.id} className={cx('ui-pop flex flex-col rounded-xl border bg-[#1a1a22] p-3', t.mine ? 'border-[var(--brand)]' : 'border-white/10')}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[0.95rem] font-[850] leading-none">Table {t.table}</p>
                      <p className="mt-1 text-[0.62rem] text-white/60">
                        #{t.id} {t.mine && '· QR order'}
                      </p>
                    </div>
                    <span className={cx('flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[0.7rem] font-bold tabular-nums', late === 'late' ? 'bg-[#dc2626] text-white' : late === 'warn' ? 'bg-[#f59e0b] text-[#1a1a22]' : 'bg-white/10 text-white')}>
                      <Timer size={11} aria-hidden="true" /> {clock(elapsed)}
                    </span>
                  </div>
                  {stations.map((st) => (
                    <div key={st} className="mt-2">
                      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-white/50">{st}</p>
                      <ul className="text-[0.74rem]">
                        {t.items
                          .filter((i) => dish(i.id).station === st)
                          .map((i) => (
                            <li key={i.id}>
                              <strong className="tabular-nums">{i.qty}×</strong> {dish(i.id).name}
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                  <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    <span className={cx('rounded-md px-1.5 py-0.5 text-[0.62rem] font-bold', s.tone)}>{s.label}</span>
                    <button type="button" className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[0.7rem] font-bold text-[#111117]" onClick={() => bump(t)}>
                      {t.status === 'new' ? <Flame size={12} aria-hidden="true" /> : <Check size={12} aria-hidden="true" />} {s.next}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="border-t border-white/10 px-4 py-3">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white/50">Menu availability · syncs to every table</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {MENU.map((d) => {
                const out = soldOut.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={out}
                    onClick={() => toggleSoldOut(d.id)}
                    className={cx('rounded-full border px-2.5 py-1 text-[0.66rem] font-semibold transition-colors', out ? 'border-[#f87171] bg-[#f87171]/15 text-[#fecaca] line-through' : 'border-white/20 text-white/85 hover:border-white/50')}
                  >
                    {d.name}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[0.62rem] text-white/50">Tap a dish to mark it sold out (crossed out) or back on.</p>
          </div>
        </TabletShell>
      </div>
      <DemoToast message={toast} />
    </div>
  );
}
