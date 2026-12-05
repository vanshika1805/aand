'use client';

import { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { GST_STATES } from '@/components/prototypes/demos/gst';
import { cx } from '@/lib/utils';
import { Field, NumberInput, Panel, ToolFrame, downloadText, num, todayIso, useStoredState } from '../kit';
import { upcoming, type Scheme } from '../tax/gst-dates';

/**
 * GST due date calendar (D-083): the next 12 months of GST return and payment dates for a monthly, QRMP or
 * composition taxpayer in a given state, with days left and an .ics file for Google, Outlook or Apple Calendar.
 */

interface Setup {
  v: 1;
  scheme: Scheme;
  state: string;
  aato: string;
}

const isSetup = (v: unknown) => Boolean(v && (v as Setup).v === 1 && typeof (v as Setup).scheme === 'string');

function days(fromIso: string, toIso: string) {
  return Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / 86_400_000);
}

function pretty(isoDate: string, opts: Intl.DateTimeFormatOptions) {
  const [y, m, d] = isoDate.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', { ...opts, timeZone: 'UTC' });
}

function ics(items: { date: string; form: string; period: string; what: string }[]): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Arcade Alliance Network//GST due dates//EN', 'CALSCALE:GREGORIAN'];
  for (const it of items) {
    const d = it.date.replace(/-/g, '');
    const [y, m, dd] = it.date.split('-').map(Number) as [number, number, number];
    const next = new Date(Date.UTC(y, m - 1, dd + 1)).toISOString().slice(0, 10).replace(/-/g, '');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${it.form}-${d}-${it.period.replace(/\W+/g, '')}@arcadealliancenetwork.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${d}`,
      `DTEND;VALUE=DATE:${next}`,
      `SUMMARY:${it.form} due — ${it.period}`,
      `DESCRIPTION:${it.what}`,
      'BEGIN:VALARM',
      'TRIGGER:-P2D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${it.form} due in 2 days`,
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

const FORM_TONE: Record<string, string> = {
  'GSTR-1': 'bg-[#e0f2fe] text-[#075985]',
  IFF: 'bg-[#e0f2fe] text-[#075985]',
  'GSTR-3B': 'bg-[#fee2e2] text-[#991b1b]',
  'PMT-06': 'bg-[#fef3c7] text-[#92400e]',
  'CMP-08': 'bg-[#fef3c7] text-[#92400e]',
  'GSTR-4': 'bg-[#ede9fe] text-[#5b21b6]',
  'GSTR-9': 'bg-[#ede9fe] text-[#5b21b6]',
  'GSTR-9C': 'bg-[#ede9fe] text-[#5b21b6]',
};

export default function GstDueDates() {
  const [s, setS] = useStoredState<Setup>('aan-tools-gst-dates', () => ({ v: 1, scheme: 'monthly', state: '09', aato: '3' }), isSetup);
  const [showOptional, setShowOptional] = useState(true);
  const today = todayIso();
  const items = upcoming(today, 12, s.scheme, s.state, num(s.aato)).filter((i) => showOptional || !i.optional);
  const next = items[0];
  const groups = new Map<string, typeof items>();
  for (const it of items) {
    const key = it.date.slice(0, 7);
    groups.set(key, [...(groups.get(key) ?? []), it]);
  }

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <div className="grid content-start gap-4">
          <Panel title="Your GST setup">
            <div className="grid gap-3">
              <div className="grid gap-1">
                <span className="text-[0.7rem] font-semibold text-fg-3">How you file</span>
                <Segmented
                  label="Filing scheme"
                  value={s.scheme}
                  onChange={(v) => setS((p) => ({ ...p, scheme: v }))}
                  options={[
                    { value: 'monthly', label: 'Monthly' },
                    { value: 'qrmp', label: 'Quarterly (QRMP)' },
                    { value: 'composition', label: 'Composition' },
                  ]}
                />
              </div>
              <Field label="State of registration" hint={s.scheme === 'qrmp' ? 'Decides whether quarterly GSTR-3B is due on the 22nd or 24th.' : undefined}>
                <select className="ui-input" value={s.state} onChange={(e) => setS((p) => ({ ...p, state: e.target.value }))}>
                  {GST_STATES.map((x) => (
                    <option key={x.code} value={x.code}>
                      {x.name}
                    </option>
                  ))}
                </select>
              </Field>
              {s.scheme !== 'composition' && (
                <Field label="Annual turnover" hint="GSTR-9 is optional up to ₹2 crore; GSTR-9C applies above ₹5 crore.">
                  <NumberInput value={s.aato} onChange={(v) => setS((p) => ({ ...p, aato: v }))} suffix="crore" />
                </Field>
              )}
              {s.scheme === 'qrmp' && (
                <label className="flex items-center gap-2 text-[0.78rem] text-fg-2">
                  <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={showOptional} onChange={(e) => setShowOptional(e.target.checked)} />
                  Show the optional IFF dates
                </label>
              )}
              <button type="button" className="ui-btn justify-center" disabled={!items.length} onClick={() => downloadText('gst-due-dates.ics', ics(items), 'text/calendar')}>
                <CalendarPlus size={14} aria-hidden="true" /> Add all to my calendar (.ics)
              </button>
              <p className="text-[0.68rem] text-fg-3">Opens in Google Calendar, Outlook and Apple Calendar, with a reminder two days before each date.</p>
            </div>
          </Panel>
          {s.scheme === 'qrmp' && <p className="text-[0.7rem] text-fg-3">QRMP is open to taxpayers with turnover up to ₹5 crore. Tax for the first two months of a quarter is paid by the 25th through PMT-06.</p>}
        </div>
        <div className="grid content-start gap-4">
          {next && (
            <div className="rounded-[0.85rem] bg-[color-mix(in_oklab,var(--brand)_10%,#fff)] px-4 py-3">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-fg-3">Next due</p>
              <p className="mt-1 text-[1.4rem] font-[800] leading-tight tracking-[-0.02em]">
                {next.form} · {pretty(next.date, { day: 'numeric', month: 'long' })}
              </p>
              <p className="text-[0.8rem] text-fg-2">
                {next.period} — {days(today, next.date) === 0 ? 'due today' : `in ${days(today, next.date)} day${days(today, next.date) === 1 ? '' : 's'}`}
              </p>
            </div>
          )}
          <Panel title="The next 12 months">
            <ol className="space-y-4">
              {[...groups.entries()].map(([month, list]) => (
                <li key={month}>
                  <p className="mb-1.5 text-[0.72rem] font-[750] uppercase tracking-[0.1em] text-fg-3">{pretty(`${month}-01`, { month: 'long', year: 'numeric' })}</p>
                  <ul className="divide-y divide-[var(--line)] rounded-[0.7rem] border border-line">
                    {list.map((it) => {
                      const left = days(today, it.date);
                      return (
                        <li key={`${it.form}-${it.date}`} className="flex items-center gap-3 px-3 py-2">
                          <span className="w-10 shrink-0 text-center">
                            <span className="block text-[1.1rem] font-[800] leading-none tabular-nums">{Number(it.date.slice(8))}</span>
                            <span className="block text-[0.6rem] uppercase text-fg-3">{pretty(it.date, { weekday: 'short' })}</span>
                          </span>
                          <span className={cx('w-16 shrink-0 rounded-md px-1.5 py-0.5 text-center text-[0.68rem] font-[750]', FORM_TONE[it.form] ?? 'bg-bg')}>{it.form}</span>
                          <span className="min-w-0 flex-1 text-[0.78rem]">
                            <span className="block font-[650]">{it.period}</span>
                            <span className="block text-fg-3">{it.what}</span>
                          </span>
                          <span className={cx('shrink-0 text-[0.7rem] tabular-nums', left <= 3 ? 'ui-bad font-[750]' : 'text-fg-3')}>{left === 0 ? 'today' : `${left} d`}</span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[0.7rem] text-fg-3">Dates as set in the GST law. The government sometimes extends them by notification, and a date that falls on a holiday is not moved automatically — check the GST portal before the deadline.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
