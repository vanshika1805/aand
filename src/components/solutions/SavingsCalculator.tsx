'use client';

import { useId, useState } from 'react';
import type { SolutionCalculator } from '@/content/solutions';
import { num } from '@/components/prototypes/hooks';

/** How many times a task happens in a month, per unit the content uses. */
const PER_MONTH = { day: 26, week: 4.33, month: 1 } as const;
const PER_LABEL = { day: 'a day', week: 'a week', month: 'a month' } as const;

/**
 * "Your numbers" (D-052): the visitor enters their own volume and timing; the result is their estimate,
 * not a claim. The "with the system" time starts at our estimate and can be changed.
 */
export function SavingsCalculator({ calc }: { calc: SolutionCalculator }) {
  const [volume, setVolume] = useState(calc.defaultVolume);
  const [now, setNow] = useState(calc.defaultMinutesNow);
  const [withSystem, setWithSystem] = useState(calc.minutesWithSystem);
  const [rate, setRate] = useState(0);
  const id = useId();

  const perMonth = volume * PER_MONTH[calc.per];
  const savedMinutes = Math.max(0, perMonth * (now - withSystem));
  const hours = savedMinutes / 60;
  const days = hours / 8;
  const value = hours * rate;

  const field = (key: string, label: string, value: number, set: (v: number) => void, opts: { min?: number; step?: number; suffix?: string; hint?: string } = {}) => (
    <div className="field content-start">
      <label htmlFor={`${id}-${key}`} className="field-label">
        {label}
      </label>
      <div className="calc-input">
        <input
          id={`${id}-${key}`}
          type="number"
          inputMode="decimal"
          min={opts.min ?? 0}
          step={opts.step ?? 1}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => set(Math.max(opts.min ?? 0, Number(e.target.value) || 0))}
          className="field-input"
          aria-describedby={opts.hint ? `${id}-${key}-hint` : undefined}
        />
        {opts.suffix && <span className="calc-suffix">{opts.suffix}</span>}
      </div>
      {opts.hint && (
        <p id={`${id}-${key}-hint`} className="text-sm text-fg-3">
          {opts.hint}
        </p>
      )}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      <div className="card grid gap-6 p-6 sm:grid-cols-2 md:p-8">
        {field('volume', `How many ${calc.task}s ${PER_LABEL[calc.per]}?`, volume, setVolume)}
        {field('now', `Minutes per ${calc.task} today`, now, setNow, { step: 0.5, suffix: 'min' })}
        {field('with', `Minutes with the system`, withSystem, setWithSystem, {
          step: 0.1,
          suffix: 'min',
          hint: 'Our estimate for the same task — change it if you like.',
        })}
        {field('rate', 'Cost of an hour of staff time (optional)', rate, setRate, { step: 50, suffix: '₹ / hr' })}
      </div>
      <div className="calc-out theme-ink" role="status" aria-live="polite">
        <p className="t-label text-fg-3">Your estimate</p>
        <p className="calc-big">
          {num(Math.round(hours))} <span>hours a month</span>
        </p>
        <p className="mt-2 text-fg-2">
          About {num(Math.round(days * 10) / 10)} working days back every month
          {rate > 0 && (
            <>
              {' '}
              — worth roughly <strong className="text-fg">₹{num(Math.round(value))}</strong> of staff time
            </>
          )}
          .
        </p>
        <p className="mt-6 border-t border-line pt-4 text-sm text-fg-3">
          {num(Math.round(perMonth))} {calc.task}s a month{calc.per === 'day' ? ' (26 working days)' : ''} × {Math.max(0, now - withSystem).toFixed(1)} minutes saved
          each. Your numbers stay in this browser.
        </p>
      </div>
    </div>
  );
}
