import type { CSSProperties } from 'react';
import { clock, gap, gapTo, IST, type Country } from '@/content/locations';
import { cx } from '@/lib/utils';

const DAY = [9, 18] as const; // a client's working day, local time
const INDIA_DAY = [10, 19] as const; // a typical Indian office day, IST

type Span = [number, number];

/** India's working day in the client's local time, split where it crosses midnight */
function indiaSpans(offset: number): Span[] {
  const start = (((INDIA_DAY[0] - IST + offset) % 24) + 24) % 24;
  const end = start + (INDIA_DAY[1] - INDIA_DAY[0]);
  return end <= 24
    ? [[start, end]]
    : [
        [start, 24],
        [0, end - 24],
      ];
}

function overlap(spans: Span[]): Span[] {
  return spans.flatMap(([a, b]): Span[] => {
    const s = Math.max(a, DAY[0]);
    const e = Math.min(b, DAY[1]);
    return e > s ? [[s, e]] : [];
  });
}

const total = (spans: Span[]) => spans.reduce((sum, [a, b]) => sum + b - a, 0);
const hours = (h: number) => (h === 0.5 ? 'half an hour' : `${h} hour${h === 1 ? '' : 's'}`);
const pos = ([a, b]: Span): CSSProperties => ({ left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%` });

/**
 * "Your day and ours": a 24-hour ruler in the client's time with their working day, India's and the overlap.
 * Server-rendered from the zone's offsets, so it needs no JavaScript (and never shows a stale "now").
 */
export function TimeOverlap({ zone, className }: { zone: Country['zone']; className?: string }) {
  const india = indiaSpans(zone.offset);
  // Name the longer piece when India's day wraps past midnight
  const labelled = india.reduce((best, s, i) => (s[1] - s[0] > india[best]![1] - india[best]![0] ? i : best), 0);
  const shared = overlap(india);
  const sharedHours = total(shared);
  const summerHours = zone.summer === undefined ? undefined : total(overlap(indiaSpans(zone.summer)));

  return (
    <figure className={cx('card overflow-hidden p-6 md:p-7', className)}>
      <p className="t-label text-fg-3">Your day and ours</p>
      <p className="mt-3 text-2xl font-[750] leading-tight tracking-[-0.02em]">
        India is {gapTo(zone.offset, zone.city)}
        {zone.summer !== undefined && <span className="text-fg-3"> · {gap(zone.summer)} in summer time</span>}
      </p>

      <div className="mt-7" aria-hidden="true">
        <div className="tz-track relative h-14">
          <span className="tz-bar tz-you" style={pos([DAY[0], DAY[1]])}>
            You
          </span>
          {india.map((s, i) => (
            <span key={i} className="tz-bar tz-india" style={pos(s)}>
              {i === labelled && 'India'}
            </span>
          ))}
          {shared.map((s, i) => (
            <span key={i} className="tz-shared" style={pos(s)} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs tabular-nums text-fg-3">
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h}>{clock(h).padStart(5, '0')}</span>
          ))}
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
        <div className="flex flex-col gap-1">
          <dt className="text-fg-3">When it’s 9:00 in {zone.city}</dt>
          <dd className="text-lg font-[700]">it’s {clock(DAY[0] + IST - zone.offset)} in India</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-fg-3">Shared office hours</dt>
          <dd className="text-lg font-[700]">
            {sharedHours ? `${hours(sharedHours)} a day` : 'None'}
            {summerHours !== undefined && summerHours !== sharedHours && (
              <span className="block text-sm font-medium text-fg-3">{summerHours ? `${hours(summerHours)} in summer` : 'None in summer'}</span>
            )}
          </dd>
        </div>
      </dl>
      <figcaption className="mt-4 text-sm text-fg-3">
        {sharedHours
          ? `Bars show ${zone.city} time (${zone.name}): your 9-to-6 against a 10-to-7 Indian day.`
          : 'Almost no office hours in common, so calls go in your morning — our evening — and written updates arrive before you start.'}
      </figcaption>
    </figure>
  );
}
