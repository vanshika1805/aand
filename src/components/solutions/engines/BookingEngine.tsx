'use client';

import { useState } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle, UserX, X } from 'lucide-react';
import type { BookingSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { inr, useToast } from '@/components/prototypes/hooks';
import { DemoToast, Kpi } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, useBrandName, type EngineProps } from './shared';

/**
 * Booking engine (D-053): resources (stylists, rooms, courts) × time slots. Click a free slot to book a
 * service — clashes are refused — then open a booking to mark it arrived, done or a no-show, or send a
 * WhatsApp reminder.
 */

type Booking = BookingSkin['bookings'][number];

const STATUS = {
  booked: { label: 'Booked', cls: 'bk-booked' },
  arrived: { label: 'Arrived', cls: 'bk-arrived' },
  done: { label: 'Done', cls: 'bk-done' },
  'no-show': { label: 'No-show', cls: 'bk-noshow' },
} as const;

/** Slots counted in nights (hotels) or days (rentals) instead of 30-minute times, with their own wording */
const UNIT = {
  night: { one: 'night', many: 'nights', arrived: 'Checked in', done: 'Checked out', arrive: 'Check in', finish: 'Check out & bill' },
  day: { one: 'day', many: 'days', arrived: 'Out on rent', done: 'Returned', arrive: 'Hand over', finish: 'Returned — settle deposit' },
} as const;

export default function BookingEngine({ skin, slug }: EngineProps<BookingSkin>) {
  const org = useBrandName('');
  const [bookings, setBookings] = useState(skin.bookings);
  const [picking, setPicking] = useState<{ resource: string; start: number } | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [made, setMade] = useState(0);
  const [toast, showToast] = useToast();

  const [one, many] = skin.noun;
  const unit = skin.unit ? UNIT[skin.unit] : null;
  const label = (status: Booking['status']) => (unit && (status === 'arrived' || status === 'done') ? unit[status] : STATUS[status].label);
  const service = (id: string) => skin.services.find((s) => s.id === id)!;
  const totalSlots = skin.resources.length * skin.slots.length;
  const usedSlots = bookings.filter((b) => b.status !== 'no-show').reduce((s, b) => s + service(b.service).slots, 0);
  const revenue = bookings.filter((b) => b.status !== 'no-show').reduce((s, b) => s + service(b.service).price, 0);
  const current = bookings.find((b) => b.id === open) ?? null;

  const occupant = (resource: string, slot: number) =>
    bookings.find((b) => b.resource === resource && b.status !== 'no-show' && slot >= b.start && slot < b.start + service(b.service).slots);

  const book = (serviceId: string) => {
    if (!picking) return;
    const s = service(serviceId);
    const clash = Array.from({ length: s.slots }, (_, i) => picking.start + i).some((slot) => slot >= skin.slots.length || occupant(picking.resource, slot));
    if (clash) {
      showToast(`Can’t fit ${s.name} there — it would overlap another ${one}. Pick another slot.`);
      return;
    }
    const client = skin.clients[made % skin.clients.length]!;
    const b: Booking = { id: `new-${made}`, resource: picking.resource, start: picking.start, service: serviceId, client, status: 'booked' };
    setBookings((all) => [...all, b]);
    setMade((n) => n + 1);
    setPicking(null);
    setOpen(b.id);
    showToast(`${client} booked for ${s.name} ${unit ? 'from' : 'at'} ${skin.slots[picking.start]} — WhatsApp confirmation sent.`);
  };

  const setStatus = (b: Booking, status: Booking['status']) => {
    setBookings((all) => all.map((x) => (x.id === b.id ? { ...x, status } : x)));
    showToast(status === 'no-show' ? `${b.client} marked no-show — the slot is free again.` : `${b.client}: ${label(status).toLowerCase()}.`);
  };

  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[40rem]">
      <div className="flex h-full flex-col p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[0.95rem] font-[800]">
              {skin.title}
              {org && <span className="font-semibold text-fg-3"> · {org}</span>}
            </h3>
            <p className="text-[0.72rem] text-fg-3">{skin.day} · click a free {unit?.one ?? 'slot'} to book</p>
          </div>
          <AddOnStrip slug={slug} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Kpi label={`${many[0]!.toUpperCase()}${many.slice(1)} ${unit ? 'booked' : 'today'}`} value={bookings.filter((b) => b.status !== 'no-show').length} />
          <Kpi label={skin.useLabel ?? 'Time booked'} value={`${Math.round((usedSlots / totalSlots) * 100)}%`} tone="blue" />
          <Kpi label="Booked value" value={inr(revenue)} tone="green" />
        </div>

        <div className="relative mt-3 flex min-h-0 flex-1 gap-3">
          <div data-lenis-prevent className="ui-scroll ui-panel h-full min-w-0 flex-1" tabIndex={0} aria-label={`${skin.title} calendar`}>
            <div className="grid min-w-[36rem]" style={{ gridTemplateColumns: `4.5rem repeat(${skin.resources.length}, minmax(0, 1fr))` }}>
              <div className="sticky top-0 z-[2] border-b border-line bg-surface" style={{ gridColumn: 1, gridRow: 1 }} />
              {skin.resources.map((r, ri) => (
                <div key={r.id} className="sticky top-0 z-[2] border-b border-l border-line bg-surface px-2 py-2" style={{ gridColumn: ri + 2, gridRow: 1 }}>
                  <p className="truncate text-[0.76rem] font-[750]">{r.name}</p>
                  <p className="truncate text-[0.64rem] text-fg-3">{r.role}</p>
                </div>
              ))}
              {skin.slots.map((time, slot) => (
                <div key={time} className="contents">
                  <div className="border-b border-line px-2 py-1 text-[0.66rem] font-semibold tabular-nums text-fg-3" style={{ gridColumn: 1, gridRow: slot + 2 }}>
                    {time}
                  </div>
                  {skin.resources.map((r, ri) => {
                    const b = occupant(r.id, slot);
                    // Slots covered by a longer booking belong to the booking's own cell
                    if (b && b.start !== slot) return null;
                    if (b) {
                      const s = service(b.service);
                      return (
                        <div key={r.id} className="relative border-b border-l border-line p-0.5" style={{ gridColumn: ri + 2, gridRow: `${slot + 2} / span ${s.slots}` }}>
                          <button type="button" onClick={() => setOpen(b.id)} className={cx('bk-card ui-pop h-full w-full', STATUS[b.status].cls, open === b.id && 'ring-2 ring-[var(--brand)]')}>
                            <span className="block truncate font-semibold">{b.client}</span>
                            <span className="block truncate text-[0.62rem] opacity-80">{s.name}</span>
                          </button>
                        </div>
                      );
                    }
                    const isPick = picking?.resource === r.id && picking.start === slot;
                    return (
                      <div key={r.id} className="border-b border-l border-line p-0.5" style={{ gridColumn: ri + 2, gridRow: slot + 2 }}>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(null);
                            setPicking({ resource: r.id, start: slot });
                          }}
                          className={cx('bk-free h-full min-h-7 w-full', isPick && 'bk-picking')}
                          aria-label={`Book ${r.name} at ${time}`}
                        >
                          <span aria-hidden="true">+</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {picking && (
            <aside className="ui-pop ui-panel absolute inset-y-0 right-0 z-10 flex w-[min(18rem,100%)] flex-col p-3.5 shadow-[var(--shadow-lg)] @4xl:static @4xl:w-[17rem] @4xl:shrink-0 @4xl:shadow-none" aria-label="New booking">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[0.95rem] font-[800]">New {one}</p>
                  <p className="text-[0.72rem] text-fg-3">
                    {skin.resources.find((r) => r.id === picking.resource)!.name} · {skin.slots[picking.start]}
                  </p>
                </div>
                <button type="button" className="ui-icon-btn" aria-label="Cancel" onClick={() => setPicking(null)}>
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 text-[0.72rem] font-semibold text-fg-2">Pick a service</p>
              <ul className="mt-2 space-y-1.5">
                {skin.services.map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => book(s.id)} className="ui-floor flex w-full items-center justify-between gap-2 bg-surface">
                      <span>
                        <span className="block text-[0.76rem] font-semibold">{s.name}</span>
                        <span className="block text-[0.64rem] text-fg-3">{unit ? `${s.slots} ${s.slots === 1 ? unit.one : unit.many}` : `${s.slots * 30} min`}</span>
                      </span>
                      <span className="text-[0.76rem] font-[750] tabular-nums">{inr(s.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {current && !picking && (
            <aside className="ui-pop ui-panel absolute inset-y-0 right-0 z-10 flex w-[min(18rem,100%)] flex-col p-3.5 shadow-[var(--shadow-lg)] @4xl:static @4xl:w-[17rem] @4xl:shrink-0 @4xl:shadow-none" aria-label={`${one}: ${current.client}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[0.95rem] font-[800]">{current.client}</p>
                  <p className="text-[0.72rem] text-fg-3">
                    {service(current.service).name} · {skin.slots[current.start]} · {skin.resources.find((r) => r.id === current.resource)!.name}
                  </p>
                </div>
                <button type="button" className="ui-icon-btn" aria-label="Close" onClick={() => setOpen(null)}>
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3">
                <span className={cx('ui-chip', STATUS[current.status].cls)}>{label(current.status)}</span>
                <span className="ml-2 font-[750] tabular-nums">{inr(service(current.service).price)}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {current.status === 'booked' && (
                  <button type="button" className="ui-btn" onClick={() => setStatus(current, 'arrived')}>
                    <CalendarCheck size={13} aria-hidden="true" /> {unit?.arrive ?? 'Arrived'}
                  </button>
                )}
                {current.status === 'arrived' && (
                  <button type="button" className="ui-btn" onClick={() => setStatus(current, 'done')}>
                    <CheckCircle2 size={13} aria-hidden="true" /> {unit?.finish ?? 'Done & bill'}
                  </button>
                )}
                <button type="button" className="ui-btn ui-btn-ghost" onClick={() => showToast(`Reminder sent to ${current.client}: “${skin.reminder}”`)}>
                  <MessageCircle size={13} aria-hidden="true" /> Remind
                </button>
                {current.status === 'booked' && (
                  <button type="button" className="ui-btn ui-btn-ghost" onClick={() => setStatus(current, 'no-show')}>
                    <UserX size={13} aria-hidden="true" /> No-show
                  </button>
                )}
              </div>
              <p className="mt-4 rounded-lg bg-bg p-2.5 text-[0.7rem] text-fg-2">WhatsApp reminder text: “{skin.reminder}”</p>
            </aside>
          )}
        </div>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
