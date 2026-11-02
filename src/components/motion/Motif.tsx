import type { CSSProperties } from 'react';
import { cx } from '@/lib/utils';

export type MotifKind = 'orbit' | 'plus' | 'bars';

/**
 * Ambient motion graphic for the corner of a section (decorative): an orbit with satellites,
 * a wave of pulsing plus signs, or an equalizer. HTML layers animated with transform and
 * opacity only (composited), paused while off screen (`data-loop` → RevealObserver).
 */
export function Motif({ kind, className }: { kind: MotifKind; className?: string }) {
  return (
    <div aria-hidden="true" data-loop="" className={cx('motif pointer-events-none absolute', className)}>
      {kind === 'orbit' && (
        <div className="relative size-full">
          <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.6" className="absolute inset-0 size-full opacity-60">
            <circle cx="100" cy="100" r="99" strokeDasharray="1.5 6" />
            <circle cx="100" cy="100" r="64" />
            <circle cx="100" cy="100" r="30" strokeDasharray="1 4" />
          </svg>
          <span className="motif-spin absolute inset-0" style={{ '--spin': '26s' } as CSSProperties}>
            <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
          </span>
          <span className="motif-spin absolute inset-[18%]" style={{ '--spin': '17s', animationDirection: 'reverse' } as CSSProperties}>
            <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-current" />
          </span>
          <span className="motif-ping absolute left-1/2 top-1/2 size-3 rounded-full bg-accent" />
        </div>
      )}
      {kind === 'plus' && (
        <div className="grid grid-cols-4 gap-[clamp(1rem,2vw,1.75rem)]">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} className="motif-plus" style={{ '--i': (i % 4) + Math.floor(i / 4) } as CSSProperties} />
          ))}
        </div>
      )}
      {kind === 'bars' && (
        <div className="flex h-full items-end gap-[18%]">
          {[0.55, 0.9, 0.4, 1, 0.65, 0.8, 0.35].map((h, i) => (
            <span
              key={i}
              className={cx('motif-bar w-full rounded-full', i === 3 ? 'bg-accent' : 'bg-current')}
              style={{ height: `${h * 100}%`, '--i': i } as CSSProperties}
            />
          ))}
        </div>
      )}
    </div>
  );
}
