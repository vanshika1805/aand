'use client';

import { useState } from 'react';
import { CircleCheck, Clock } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Field, NumberInput, Panel, ToolFrame, num, plain, todayIso } from '../kit';

/**
 * YouTube monetization checker (D-082): progress towards the YouTube Partner Program — the fan-funding tier and the
 * full ad-revenue tier — with dates at your current growth, and the doubled thresholds for new applicants from
 * 1 February 2027 (8,000 watch hours or 20M Shorts views).
 */

interface Path {
  label: string;
  metric: 'hours' | 'shorts';
  target: number;
}
interface Tier {
  id: string;
  title: string;
  sub: string;
  subs: number;
  uploads?: number;
  paths: Path[];
  unlocks: string;
}

const CHANGE_DATE = '2027-02-01';

const TIERS: Tier[] = [
  {
    id: 'fan',
    title: 'Early tier — fan funding',
    sub: 'Unchanged in 2027',
    subs: 500,
    uploads: 3,
    paths: [
      { label: '3,000 public watch hours (last 12 months)', metric: 'hours', target: 3000 },
      { label: '3 million public Shorts views (last 90 days)', metric: 'shorts', target: 3_000_000 },
    ],
    unlocks: 'Channel memberships, Super Chat, Super Thanks, Super Stickers and YouTube Shopping (where available).',
  },
  {
    id: 'ads',
    title: 'Full YPP — ad revenue (until 31 Jan 2027)',
    sub: 'Current rules',
    subs: 1000,
    paths: [
      { label: '4,000 public watch hours (last 12 months)', metric: 'hours', target: 4000 },
      { label: '10 million public Shorts views (last 90 days)', metric: 'shorts', target: 10_000_000 },
    ],
    unlocks: 'A share of ad and YouTube Premium revenue on long videos and Shorts, plus everything above.',
  },
  {
    id: 'ads27',
    title: 'Full YPP — new applicants from 1 Feb 2027',
    sub: 'Thresholds double',
    subs: 1000,
    paths: [
      { label: '8,000 qualified watch hours (last 12 months)', metric: 'hours', target: 8000 },
      { label: '20 million qualified Shorts views (last 90 days)', metric: 'shorts', target: 20_000_000 },
    ],
    unlocks: 'Channels already in YPP keep their place but must accept the updated terms by 31 January 2027.',
  },
];

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function niceDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function Bar({ value, target, label, eta }: { value: number; target: number; label: string; eta?: string | null }) {
  const pct = target > 0 ? Math.min(100, (value / target) * 100) : 0;
  const done = value >= target;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[0.78rem]">
        <span className="text-fg-2">{label}</span>
        <span className={cx('shrink-0 font-[750] tabular-nums', done && 'ui-ok')}>
          {plain(value, 0)} / {plain(target, 0)}
        </span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-[rgb(14_14_18/0.08)]" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className={cx('h-full rounded-full', done ? 'bg-[#16a34a]' : 'bg-[var(--brand-ink)]')} style={{ width: `${pct}%` }} />
      </div>
      {!done && eta !== undefined && <p className="mt-0.5 text-[0.68rem] text-fg-3">{eta ? `At your pace: around ${eta}` : 'Add your daily growth to see a date'}</p>}
    </div>
  );
}

export default function YppChecker() {
  const [subs, setSubs] = useState('640');
  const [hours, setHours] = useState('2150');
  const [shorts, setShorts] = useState('1200000');
  const [uploads, setUploads] = useState('6');
  const [subsDay, setSubsDay] = useState('9');
  const [hoursDay, setHoursDay] = useState('14');
  const [shortsDay, setShortsDay] = useState('25000');
  const today = todayIso();

  const values = { subs: num(subs), hours: num(hours), shorts: num(shorts), uploads: num(uploads) };
  const rate = { subs: num(subsDay), hours: num(hoursDay), shorts: num(shortsDay) };
  const eta = (current: number, target: number, perDay: number): string | null => {
    if (current >= target) return niceDate(today);
    if (perDay <= 0) return null;
    return niceDate(addDays(today, Math.ceil((target - current) / perDay)));
  };
  const etaDays = (current: number, target: number, perDay: number): number => (current >= target ? 0 : perDay > 0 ? Math.ceil((target - current) / perDay) : Infinity);
  const beforeChange = today < CHANGE_DATE;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <Panel title="Your channel today">
          <div className="grid gap-3">
            <Field label="Subscribers">
              <NumberInput value={subs} onChange={setSubs} />
            </Field>
            <Field label="Public watch hours, last 12 months" hint="YouTube Studio → Earn tab.">
              <NumberInput value={hours} onChange={setHours} />
            </Field>
            <Field label="Public Shorts views, last 90 days">
              <NumberInput value={shorts} onChange={setShorts} />
            </Field>
            <Field label="Public uploads, last 90 days">
              <NumberInput value={uploads} onChange={setUploads} />
            </Field>
            <p className="pt-1 text-[0.7rem] font-semibold text-fg-3">Growth per day (optional, for dates)</p>
            <div className="grid grid-cols-3 gap-2">
              <Field label="Subs">
                <NumberInput value={subsDay} onChange={setSubsDay} />
              </Field>
              <Field label="Hours">
                <NumberInput value={hoursDay} onChange={setHoursDay} />
              </Field>
              <Field label="Shorts views">
                <NumberInput value={shortsDay} onChange={setShortsDay} />
              </Field>
            </div>
            <p className="text-[0.68rem] text-fg-3">Watch hours and Shorts views are rolling totals: old views drop out as new ones come in, so use your net growth.</p>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          {TIERS.map((t) => {
            const subsOk = values.subs >= t.subs;
            const uploadsOk = t.uploads === undefined || values.uploads >= t.uploads;
            const pathDone = t.paths.map((p) => values[p.metric] >= p.target);
            const eligible = subsOk && uploadsOk && pathDone.some(Boolean);
            // Earliest date: subscribers and the faster of the two paths both reached.
            const subDays = etaDays(values.subs, t.subs, rate.subs);
            const pathDays = Math.min(...t.paths.map((p) => etaDays(values[p.metric], p.target, rate[p.metric])));
            const days = Math.max(subDays, pathDays);
            const when = eligible ? null : Number.isFinite(days) && uploadsOk ? niceDate(addDays(today, days)) : null;
            const lateFor2026 = t.id === 'ads' && when && addDays(today, days) >= CHANGE_DATE;
            if (t.id === 'ads' && !beforeChange) return null;
            return (
              <Panel
                key={t.id}
                title={t.title}
                actions={
                  eligible ? (
                    <span className="ui-ok flex items-center gap-1 text-[0.75rem] font-[750]">
                      <CircleCheck size={14} aria-hidden="true" /> You qualify
                    </span>
                  ) : (
                    <span className="text-[0.72rem] text-fg-3">{t.sub}</span>
                  )
                }
              >
                <div className="grid gap-3">
                  <Bar value={values.subs} target={t.subs} label={`${plain(t.subs, 0)} subscribers`} eta={eta(values.subs, t.subs, rate.subs)} />
                  {t.uploads !== undefined && <Bar value={values.uploads} target={t.uploads} label={`${t.uploads} public uploads (last 90 days)`} />}
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-fg-3">and one of</p>
                  {t.paths.map((p) => (
                    <Bar key={p.label} value={values[p.metric]} target={p.target} label={p.label} eta={eta(values[p.metric], p.target, rate[p.metric])} />
                  ))}
                  {!eligible && (
                    <p className="flex items-start gap-2 rounded-[0.6rem] bg-bg px-3 py-2 text-[0.78rem]">
                      <Clock size={14} className="mt-0.5 shrink-0 text-fg-3" aria-hidden="true" />
                      {when ? (
                        <span>
                          Estimated: <strong>{when}</strong>
                          {lateFor2026 ? ' — after 1 Feb 2027, so the doubled thresholds below would apply.' : ''}
                        </span>
                      ) : (
                        <span>{uploadsOk ? 'Add your daily growth to estimate a date.' : `Upload ${t.uploads! - values.uploads} more public video${t.uploads! - values.uploads === 1 ? '' : 's'} in the next 90 days.`}</span>
                      )}
                    </p>
                  )}
                  <p className="text-[0.72rem] text-fg-3">{t.unlocks}</p>
                </div>
              </Panel>
            );
          })}
          <p className="text-[0.7rem] text-fg-3">
            Eligibility also needs AdSense, two-step verification, no active Community Guidelines strikes and a country where the tier is available. From 1 Feb 2027, sharing in Shorts ad revenue also needs 10 million qualified Shorts views in the last 90 days. Always confirm in YouTube Studio.
          </p>
        </div>
      </div>
    </ToolFrame>
  );
}
