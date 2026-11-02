import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';

/** Status message for a demo action. Always mounted so screen readers announce changes. */
export function DemoToast({ message }: { message: string | null }) {
  return (
    <div role="status" aria-live="polite" className="ui-toast" data-show={message ? '' : undefined}>
      {message}
    </div>
  );
}

/** Small number tile used in prototype dashboards. */
export function Kpi({ label, value, tone, hint }: { label: string; value: ReactNode; tone?: 'red' | 'amber' | 'green' | 'blue'; hint?: string }) {
  return (
    <div className="ui-panel min-w-0 px-3 py-2.5">
      <p className="truncate text-[0.68rem] font-semibold text-fg-3">{label}</p>
      <p className={cx('mt-0.5 text-[1.15rem] font-[800] leading-tight tracking-[-0.02em] tabular-nums', tone && `ui-text-${tone}`)}>{value}</p>
      {hint && <p className="truncate text-[0.66rem] text-fg-3">{hint}</p>}
    </div>
  );
}

/** Segmented control: a row of toggle buttons, one pressed. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cx('ui-seg', className)}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
