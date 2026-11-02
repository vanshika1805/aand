'use client';

import { useState } from 'react';
import { Bell, CalendarCheck, Check, ChevronRight, Clock, Stethoscope, Ticket, UserRound } from 'lucide-react';
import { PhoneShell } from '../Frames';
import { useToast } from '../hooks';
import { DemoToast } from '../ui';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/** Clinic Appointments & Live Queue (D-050). Sample doctors and patients; reception drives the queue. */

interface Doctor {
  id: string;
  name: string;
  role: string;
  room: string;
  avg: number;
}

const DOCTORS: Doctor[] = [
  { id: 'gp', name: 'Dr. A. Verma', role: 'General physician', room: 'Room 2', avg: 7 },
  { id: 'pd', name: 'Dr. S. Khan', role: 'Paediatrician', room: 'Room 4', avg: 10 },
  { id: 'dm', name: 'Dr. R. Mishra', role: 'Dermatologist', room: 'Room 5', avg: 6 },
];

type Status = 'waiting' | 'arrived' | 'consult' | 'done' | 'skipped';
interface Token {
  n: number;
  name: string;
  via: 'App' | 'WhatsApp' | 'Desk';
  status: Status;
  you?: boolean;
}

const START: Record<string, Token[]> = {
  gp: [
    { n: 13, name: 'M. Ansari', via: 'Desk', status: 'done' },
    { n: 14, name: 'R. Gupta', via: 'App', status: 'consult' },
    { n: 15, name: 'P. Yadav', via: 'WhatsApp', status: 'arrived' },
    { n: 16, name: 'S. Singh', via: 'Desk', status: 'arrived' },
    { n: 17, name: 'K. Rastogi', via: 'App', status: 'waiting' },
    { n: 18, name: 'N. Bano', via: 'WhatsApp', status: 'arrived' },
  ],
  pd: [
    { n: 6, name: 'A. Tiwari', via: 'App', status: 'consult' },
    { n: 7, name: 'F. Khan', via: 'Desk', status: 'arrived' },
    { n: 8, name: 'D. Mehra', via: 'App', status: 'waiting' },
  ],
  dm: [
    { n: 21, name: 'V. Saxena', via: 'App', status: 'consult' },
    { n: 22, name: 'T. Kapoor', via: 'WhatsApp', status: 'arrived' },
    { n: 23, name: 'L. Joshi', via: 'Desk', status: 'arrived' },
    { n: 24, name: 'H. Ali', via: 'App', status: 'arrived' },
  ],
};

const REASONS = ['Fever / cold', 'Follow-up', 'Check-up', 'Reports'];
const STATUS_LABEL: Record<Status, { text: string; tone: string }> = {
  waiting: { text: 'Booked · not here', tone: 'ui-grey' },
  arrived: { text: 'Arrived', tone: 'ui-blue' },
  consult: { text: 'With doctor', tone: 'ui-brand' },
  done: { text: 'Done', tone: 'ui-green' },
  skipped: { text: 'No-show · skipped', tone: 'ui-amber' },
};

export default function ClinicDemo({ compact = false }: DemoProps) {
  const [doctorId, setDoctorId] = useState('gp');
  const [reason, setReason] = useState(REASONS[0]!);
  const [queues, setQueues] = useState(START);
  const [booked, setBooked] = useState<string | null>(null);
  const [alerted, setAlerted] = useState(false);
  const [toast, showToast] = useToast(3200);

  const doctor = DOCTORS.find((d) => d.id === (booked ?? doctorId))!;
  const queue = queues[doctor.id]!;
  const current = queue.find((t) => t.status === 'consult');
  const mine = queue.find((t) => t.you);
  const ahead = mine ? queue.filter((t) => t.n < mine.n && (t.status === 'arrived' || t.status === 'waiting' || t.status === 'consult')).length : 0;
  const eta = ahead * doctor.avg;
  const open = queue.filter((t) => t.status !== 'done' && t.status !== 'skipped');

  const book = () => {
    const q = queues[doctorId]!;
    const n = Math.max(...q.map((t) => t.n)) + 1;
    setQueues((all) => ({ ...all, [doctorId]: [...q, { n, name: 'You', via: 'App', status: 'arrived', you: true }] }));
    setBooked(doctorId);
    setAlerted(false);
    showToast(`Token ${n} booked with ${DOCTORS.find((d) => d.id === doctorId)!.name} — confirmation sent on WhatsApp.`);
  };

  const callNext = () => {
    const q = queues[doctor.id]!.map((t) => ({ ...t }));
    const cur = q.find((t) => t.status === 'consult');
    if (cur) cur.status = 'done';
    const skipped: number[] = [];
    let next: Token | undefined;
    for (const t of q) {
      if (t.status === 'waiting') {
        t.status = 'skipped';
        skipped.push(t.n);
        continue;
      }
      if (t.status === 'arrived') {
        next = t;
        break;
      }
    }
    if (next) next.status = 'consult';
    setQueues((all) => ({ ...all, [doctor.id]: q }));

    const me = q.find((t) => t.you);
    const left = me ? q.filter((t) => t.n < me.n && (t.status === 'arrived' || t.status === 'waiting' || t.status === 'consult')).length : 0;
    const messages: string[] = [];
    if (skipped.length) messages.push(`Token ${skipped.join(', ')} not here — skipped, slot released.`);
    if (me?.status === 'consult') messages.push(`Token ${me.n}: it’s your turn — ${doctor.room}.`);
    else if (me && me.status !== 'done' && left <= 2 && !alerted) {
      setAlerted(true);
      messages.push(`WhatsApp alert sent to token ${me.n}: “You’re ${left} away — please leave now.”`);
    }
    if (messages.length === 0) messages.push(next ? `Calling token ${next.n} to ${doctor.room}.` : 'Queue is empty.');
    showToast(messages.join(' '));
  };

  const reset = () => {
    setQueues(START);
    setBooked(null);
    setAlerted(false);
  };

  const ring = mine && mine.status !== 'done' ? Math.max(0.06, 1 - ahead / 6) : 1;

  const phone = !booked ? (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 px-4 pb-2">
        <p className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[#5f5f67]">City Clinic · sample</p>
        <p className="text-[1rem] font-[800] leading-tight">Book a token</p>
      </div>
      <div data-lenis-prevent className="ui-scroll flex-1 space-y-3 px-4 pb-4">
        <fieldset>
          <legend className="mb-1.5 text-[0.7rem] font-[750]">Doctor · today</legend>
          <div className="space-y-1.5">
            {DOCTORS.map((d) => {
              const q = queues[d.id]!;
              const waiting = q.filter((t) => t.status === 'arrived' || t.status === 'waiting').length;
              return (
                <label key={d.id} className={cx('flex cursor-pointer items-center gap-2.5 rounded-xl border p-2.5', doctorId === d.id ? 'border-[var(--brand-ink)] bg-[#effcf9]' : 'border-[rgb(14_14_18/0.1)]')}>
                  <input type="radio" name="doctor" className="sr-only" checked={doctorId === d.id} onChange={() => setDoctorId(d.id)} />
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#effcf9] text-[var(--brand-ink)]" aria-hidden="true">
                    <Stethoscope size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.74rem] font-semibold">{d.name}</span>
                    <span className="block text-[0.64rem] text-[#5f5f67]">
                      {d.role} · ~{waiting * d.avg} min wait
                    </span>
                  </span>
                  {doctorId === d.id && <Check size={15} className="text-[var(--brand-ink)]" aria-hidden="true" />}
                </label>
              );
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1.5 text-[0.7rem] font-[750]">Reason for visit</legend>
          <div className="flex flex-wrap gap-1.5">
            {REASONS.map((r) => (
              <button key={r} type="button" aria-pressed={reason === r} onClick={() => setReason(r)} className={cx('rounded-full px-2.5 py-1 text-[0.66rem] font-semibold', reason === r ? 'bg-[var(--brand-ink)] text-white' : 'bg-[#f4f3ef] text-[#4a4a52]')}>
                {r}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="flex items-center gap-1.5 rounded-xl bg-[#f6f5f1] p-2.5 text-[0.68rem] text-[#4a4a52]">
          <Clock size={13} aria-hidden="true" /> Morning OPD · 10 am – 2 pm · queue is live
        </p>
      </div>
      <div className="shrink-0 px-3 pb-3">
        <button type="button" className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[var(--brand-ink)] py-3 text-[0.8rem] font-bold text-white" onClick={book}>
          <Ticket size={15} aria-hidden="true" /> Book token
        </button>
      </div>
    </div>
  ) : (
    <div className="relative flex min-h-0 flex-1 flex-col px-4">
      {alerted && mine?.status !== 'consult' && mine?.status !== 'done' && (
        <div className="ui-drop-in absolute inset-x-2 top-0 z-10 flex items-start gap-2 rounded-2xl bg-[#0e0e12] p-3 text-white shadow-[var(--shadow-lg)]">
          <Bell size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span className="text-[0.7rem]">
            <strong className="block">Leave now</strong>
            You’re {ahead} away from {doctor.name}.
          </span>
        </div>
      )}
      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[#5f5f67]">Your token · {reason}</p>
      <p className="text-[0.95rem] font-[800] leading-tight">{doctor.name}</p>
      <p className="text-[0.68rem] text-[#5f5f67]">
        {doctor.role} · {doctor.room}
      </p>
      <div className="relative mx-auto mt-4 grid size-40 place-items-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#eef6f4" strokeWidth="8" />
          <circle cx="50" cy="50" r="44" fill="none" stroke="var(--brand)" strokeWidth="8" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ring} className="transition-[stroke-dashoffset] duration-700" />
        </svg>
        <div className="text-center">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-[#5f5f67]">Token</p>
          <p className="text-[2.4rem] font-[850] leading-none tracking-[-0.04em]">{mine?.n}</p>
        </div>
      </div>
      <div aria-live="polite" className="mt-4 rounded-2xl bg-[#f6f5f1] p-3 text-center">
        {mine?.status === 'consult' ? (
          <p className="text-[0.85rem] font-[800] text-[var(--brand-ink)]">It’s your turn — {doctor.room}</p>
        ) : mine?.status === 'done' ? (
          <p className="text-[0.75rem] font-semibold">Consultation done. Prescription sent on WhatsApp.</p>
        ) : (
          <>
            <p className="text-[0.75rem]">
              Now serving <strong>{current?.n ?? '—'}</strong> · <strong>{ahead}</strong> ahead of you
            </p>
            <p className="mt-0.5 text-[1.1rem] font-[850]">≈ {eta} min</p>
            <p className="text-[0.62rem] text-[#5f5f67]">From {doctor.name}’s average of {doctor.avg} min per patient</p>
          </>
        )}
      </div>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.64rem] text-[#5f5f67]">
        <span className="ui-live" aria-hidden="true" /> Live queue
      </p>
    </div>
  );

  return (
    <div className="proto @container">
      <div className={cx('flex flex-col items-center gap-6 @2xl:flex-row @2xl:items-start @2xl:justify-center', compact ? '@2xl:gap-6' : '@2xl:gap-10')}>
        <PhoneShell className={cx('@2xl:mx-0', compact && 'max-w-[18.5rem]')}>{phone}</PhoneShell>

        <div className="ui-panel w-full max-w-[22rem] p-3.5 shadow-[var(--shadow-md)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[0.8rem] font-[800]">
                <UserRound size={14} aria-hidden="true" /> Reception console
              </p>
              <p className="text-[0.68rem] text-fg-3">
                {doctor.name} · {open.length} in queue · avg {doctor.avg} min
              </p>
            </div>
            <button type="button" className="ui-btn" onClick={callNext}>
              Call next <ChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
          {!booked && (
            <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label="Doctor queue">
              {DOCTORS.map((d) => (
                <button key={d.id} type="button" aria-pressed={doctorId === d.id} onClick={() => setDoctorId(d.id)} className={cx('ui-chip', doctorId === d.id ? 'ui-brand' : 'ui-grey')}>
                  {d.name}
                </button>
              ))}
            </div>
          )}
          <ul className="mt-3 space-y-1">
            {queue.map((t) => {
              const s = STATUS_LABEL[t.status];
              return (
                <li key={t.n} className={cx('flex items-center gap-2 rounded-lg px-2 py-1.5 text-[0.74rem]', t.you ? 'ui-brand' : t.status === 'consult' ? 'bg-bg' : '', (t.status === 'done' || t.status === 'skipped') && 'text-fg-3')}>
                  <span className="w-7 font-[800] tabular-nums">{t.n}</span>
                  <span className="min-w-0 flex-1 truncate">
                    {t.name} <span className="text-fg-3">· {t.via}</span>
                  </span>
                  <span className={cx('ui-chip', s.tone)}>{s.text}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 flex items-start gap-1.5 border-t border-line pt-2 text-[0.68rem] text-fg-3">
            <CalendarCheck size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
            Booked patients who haven’t arrived are skipped automatically when called, and their slot is released.
          </p>
          {booked && (
            <button type="button" className="ui-link mt-2 text-[0.72rem]" onClick={reset}>
              Reset the demo
            </button>
          )}
        </div>
      </div>
      <DemoToast message={toast} />
    </div>
  );
}
