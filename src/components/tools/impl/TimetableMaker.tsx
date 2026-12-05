'use client';

import { useRef } from 'react';
import { Coffee, Plus, Trash } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Field, printNode, useStoredState } from '../kit';
import { DocShell, Paper, Section, useOrg } from '../doc';

/**
 * Timetable maker (D-082): a weekly class or work timetable — days × periods, with breaks spanning the day,
 * subject and teacher per slot, and soft colours per subject. Prints on one A4 landscape page.
 */

const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface Period {
  id: number;
  label: string;
  start: string;
  end: string;
  isBreak: boolean;
}

interface Slot {
  s: string;
  t: string;
}

interface Draft {
  v: 1;
  title: string;
  sub: string;
  days: string[];
  periods: Period[];
  cells: Record<string, Slot>;
  colour: boolean;
  nextId: number;
}

function sample(): Draft {
  const periods: Period[] = [
    { id: 1, label: '1', start: '08:00', end: '08:40', isBreak: false },
    { id: 2, label: '2', start: '08:40', end: '09:20', isBreak: false },
    { id: 3, label: '3', start: '09:20', end: '10:00', isBreak: false },
    { id: 4, label: 'Short break', start: '10:00', end: '10:20', isBreak: true },
    { id: 5, label: '4', start: '10:20', end: '11:00', isBreak: false },
    { id: 6, label: '5', start: '11:00', end: '11:40', isBreak: false },
    { id: 7, label: '6', start: '11:40', end: '12:20', isBreak: false },
    { id: 8, label: 'Lunch', start: '12:20', end: '13:00', isBreak: true },
    { id: 9, label: '7', start: '13:00', end: '13:40', isBreak: false },
    { id: 10, label: '8', start: '13:40', end: '14:20', isBreak: false },
  ];
  const plan: [string, string][][] = [
    [['English', 'Ms. Rao'], ['Mathematics', 'Mr. Khan'], ['Science', 'Mrs. Iyer'], ['Hindi', 'Mrs. Shukla'], ['Social Science', 'Mr. Das'], ['Computer', 'Mr. Jain'], ['Games', 'Mr. Singh'], ['Library', 'Ms. Paul']],
    [['Mathematics', 'Mr. Khan'], ['English', 'Ms. Rao'], ['Hindi', 'Mrs. Shukla'], ['Science', 'Mrs. Iyer'], ['Sanskrit', 'Mr. Tiwari'], ['Social Science', 'Mr. Das'], ['Art', 'Ms. Kaur'], ['Mathematics', 'Mr. Khan']],
    [['Science', 'Mrs. Iyer'], ['Mathematics', 'Mr. Khan'], ['English', 'Ms. Rao'], ['Social Science', 'Mr. Das'], ['Hindi', 'Mrs. Shukla'], ['Computer', 'Mr. Jain'], ['Sanskrit', 'Mr. Tiwari'], ['Music', 'Mrs. Bose']],
    [['English', 'Ms. Rao'], ['Science', 'Mrs. Iyer'], ['Mathematics', 'Mr. Khan'], ['Hindi', 'Mrs. Shukla'], ['Social Science', 'Mr. Das'], ['Sanskrit', 'Mr. Tiwari'], ['Games', 'Mr. Singh'], ['Science', 'Mrs. Iyer']],
    [['Mathematics', 'Mr. Khan'], ['Hindi', 'Mrs. Shukla'], ['Science', 'Mrs. Iyer'], ['English', 'Ms. Rao'], ['Computer', 'Mr. Jain'], ['Social Science', 'Mr. Das'], ['Art', 'Ms. Kaur'], ['Moral Science', 'Ms. Paul']],
    [['English', 'Ms. Rao'], ['Mathematics', 'Mr. Khan'], ['Social Science', 'Mr. Das'], ['Science', 'Mrs. Iyer'], ['Hindi', 'Mrs. Shukla'], ['Activity / clubs', ''], ['', ''], ['', '']],
  ];
  const cells: Record<string, Slot> = {};
  const teaching = periods.filter((p) => !p.isBreak);
  ALL_DAYS.slice(0, 6).forEach((day, di) => {
    teaching.forEach((p, pi) => {
      const [s, t] = plan[di]![pi]!;
      if (s) cells[`${day}|${p.id}`] = { s, t };
    });
  });
  return { v: 1, title: 'Class 8 – A Timetable', sub: 'Session 2026-27 · Class teacher: Ms. Rao · Room 204', days: ALL_DAYS.slice(0, 6), periods, cells, colour: true, nextId: 20 };
}

const isDraft = (v: unknown) => Boolean(v && (v as Draft).v === 1 && Array.isArray((v as Draft).periods) && Array.isArray((v as Draft).days));

/** A soft, stable colour per subject name. */
function tint(name: string): string {
  let h = 0;
  for (const ch of name.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `hsl(${h} 70% 92%)`;
}

function time12(t: string): string {
  const [h, m] = t.split(':').map(Number);
  if (h === undefined || m === undefined || Number.isNaN(h)) return t;
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, '0')}`;
}

export default function TimetableMaker() {
  const [org] = useOrg();
  const [d, setD] = useStoredState<Draft>('aan-tools-timetable', sample, isDraft);
  const paperRef = useRef<HTMLDivElement>(null);
  const patch = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const days = ALL_DAYS.filter((x) => d.days.includes(x));
  const teaching = d.periods.filter((p) => !p.isBreak);
  const setPeriod = (id: number, p: Partial<Period>) => setD((x) => ({ ...x, periods: x.periods.map((y) => (y.id === id ? { ...y, ...p } : y)) }));
  const setCell = (key: string, p: Partial<Slot>) => setD((x) => ({ ...x, cells: { ...x.cells, [key]: { ...(x.cells[key] ?? { s: '', t: '' }), ...p } } }));
  const subjects = Array.from(new Set(Object.values(d.cells).map((c) => c.s.trim()).filter(Boolean))).sort();
  const addPeriod = (isBreak: boolean) =>
    setD((x) => {
      const last = x.periods[x.periods.length - 1];
      const n = x.periods.filter((p) => !p.isBreak).length + 1;
      return { ...x, nextId: x.nextId + 1, periods: [...x.periods, { id: x.nextId, label: isBreak ? 'Break' : String(n), start: last?.end ?? '09:00', end: '', isBreak }] };
    });

  const editor = (
    <>
      <Section title="Title">
        <div className="grid gap-3">
          <Field label="Title">
            <input className="ui-input" value={d.title} onChange={(e) => patch({ title: e.target.value })} />
          </Field>
          <Field label="Second line (optional)">
            <input className="ui-input" value={d.sub} onChange={(e) => patch({ sub: e.target.value })} />
          </Field>
          <div className="grid gap-1">
            <span className="text-[0.7rem] font-semibold text-fg-3">Days</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Days">
              {ALL_DAYS.map((day) => (
                <button key={day} type="button" className="ui-chip" aria-pressed={d.days.includes(day)} onClick={() => patch({ days: d.days.includes(day) ? d.days.filter((x) => x !== day) : [...d.days, day] })}>
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
            <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={d.colour} onChange={(e) => patch({ colour: e.target.checked })} />
            Colour each subject
          </label>
        </div>
      </Section>
      <Section title="Periods and breaks" aside={`${teaching.length} periods`}>
        <ul className="space-y-2">
          {d.periods.map((p) => (
            <li key={p.id} className={cx('flex flex-wrap items-end gap-2 rounded-[0.6rem] p-2', p.isBreak ? 'bg-[#fef3c7]' : 'bg-bg')}>
              <Field label={p.isBreak ? 'Break' : 'Period'} className="w-28">
                <input className="ui-input" value={p.label} onChange={(e) => setPeriod(p.id, { label: e.target.value })} />
              </Field>
              <Field label="Starts" className="w-28">
                <input type="time" className="ui-input" value={p.start} onChange={(e) => setPeriod(p.id, { start: e.target.value })} />
              </Field>
              <Field label="Ends" className="w-28">
                <input type="time" className="ui-input" value={p.end} onChange={(e) => setPeriod(p.id, { end: e.target.value })} />
              </Field>
              <button type="button" className="ui-icon-btn mb-0.5" onClick={() => setD((x) => ({ ...x, periods: x.periods.filter((y) => y.id !== p.id) }))} aria-label={`Remove ${p.label}`}>
                <Trash size={15} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="ui-btn ui-btn-ghost" onClick={() => addPeriod(false)}>
            <Plus size={14} aria-hidden="true" /> Add period
          </button>
          <button type="button" className="ui-btn ui-btn-ghost" onClick={() => addPeriod(true)}>
            <Coffee size={14} aria-hidden="true" /> Add break
          </button>
        </div>
      </Section>
      <Section title="Fill in the timetable">
        <datalist id="tt-subjects">
          {subjects.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-1 text-[0.72rem]">
            <thead>
              <tr>
                <th className="w-14 text-left font-semibold text-fg-3">Day</th>
                {teaching.map((p) => (
                  <th key={p.id} className="min-w-[7.5rem] text-left font-semibold text-fg-3">
                    {p.label} <span className="font-normal">{p.start && time12(p.start)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((day) => (
                <tr key={day}>
                  <th scope="row" className="text-left align-top font-semibold">
                    {day.slice(0, 3)}
                  </th>
                  {teaching.map((p) => {
                    const key = `${day}|${p.id}`;
                    const c = d.cells[key];
                    return (
                      <td key={key} className="align-top">
                        <input className="ui-input !min-h-0 py-1 text-[0.72rem]" list="tt-subjects" value={c?.s ?? ''} onChange={(e) => setCell(key, { s: e.target.value })} placeholder="Subject" aria-label={`${day} period ${p.label} subject`} />
                        <input className="ui-input mt-1 !min-h-0 py-0.5 text-[0.66rem]" value={c?.t ?? ''} onChange={(e) => setCell(key, { t: e.target.value })} placeholder="Teacher" aria-label={`${day} period ${p.label} teacher`} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[0.68rem] text-fg-3">Subjects you have typed are suggested as you fill other slots.</p>
      </Section>
    </>
  );

  const cell = 'border border-[rgb(14_14_18/0.16)] px-[0.4em] py-[0.45em] text-center align-middle';
  const paper = (
    <div className="overflow-x-auto">
      <Paper paperRef={paperRef} className="min-w-[36rem] !p-[1.6em]">
        <div className="mb-[0.9em] flex items-end justify-between gap-[1em]">
          <div>
            <p className="text-[1.45em] font-[800] leading-tight tracking-[-0.01em]">{d.title}</p>
            {d.sub && <p className="text-[0.92em] text-[#4a4a52]">{d.sub}</p>}
          </div>
          {org.logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- the visitor's own logo, a local data URL
            <img src={org.logo} alt="" className="max-h-[2.8em] max-w-[7em] object-contain" />
          ) : null}
        </div>
        <table lang="en" className="tt-table w-full table-fixed border-collapse text-[0.72em] hyphens-auto">
          <thead>
            <tr className="bg-[#f1efe9]">
              <th className={cx(cell, 'w-[6.4em] font-[700]')}>Day</th>
              {d.periods.map((p) => (
                <th key={p.id} className={cx(cell, 'font-[700]', p.isBreak && 'w-[2.6em] bg-[#fef3c7]')}>
                  {p.isBreak ? '' : <span className="block">{/^\d+$/.test(p.label) ? `Period ${p.label}` : p.label}</span>}
                  {!p.isBreak && (p.start || p.end) && (
                    <span className="block text-[0.85em] font-[500] text-[#63636b]">
                      {time12(p.start)}–{time12(p.end)}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day, di) => (
              <tr key={day}>
                <th scope="row" className={cx(cell, 'bg-[#f7f6f2] font-[700]')}>
                  {day}
                </th>
                {d.periods.map((p) => {
                  if (p.isBreak)
                    return di === 0 ? (
                      <td key={p.id} rowSpan={days.length} className={cx(cell, 'bg-[#fef3c7] p-0')}>
                        <span className="inline-block whitespace-nowrap text-[0.8em] font-[700] uppercase tracking-[0.18em] text-[#92400e] [writing-mode:vertical-rl] rotate-180">
                          {p.label} {p.start && `· ${time12(p.start)}–${time12(p.end)}`}
                        </span>
                      </td>
                    ) : null;
                  const c = d.cells[`${day}|${p.id}`];
                  return (
                    <td key={p.id} className={cell} style={d.colour && c?.s ? { background: tint(c.s) } : undefined}>
                      <span className="block font-[700] leading-tight">{c?.s || ''}</span>
                      {c?.t && <span className="block text-[0.85em] text-[#4a4a52]">{c.t}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Paper>
    </div>
  );

  return (
    <DocShell
      editor={editor}
      preview={paper}
      previewNote="Prints A4 landscape"
      onSample={() => setD(sample())}
      onNew={() => setD((x) => ({ ...x, title: 'Timetable', sub: '', cells: {} }))}
      onPrint={() => printNode(paperRef.current, 'paper', 'size: A4 landscape; margin: 10mm')}
    />
  );
}
