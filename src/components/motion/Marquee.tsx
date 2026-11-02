import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/lib/utils';
import { MarqueeBoost } from './MarqueeBoost';

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one loop */
  duration?: number;
  direction?: 'left' | 'right';
  /** Speed up / reverse with scroll velocity */
  boost?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  trackClassName?: string;
  label?: string;
}

/**
 * Infinite CSS marquee. Content is rendered twice; the copy is hidden from
 * assistive tech. With `boost`, a tiny client hook changes playbackRate with scroll.
 */
export function Marquee({
  children,
  duration = 40,
  direction = 'left',
  boost = false,
  pauseOnHover = false,
  className,
  trackClassName,
  label,
}: MarqueeProps) {
  const inner = (
    <div
      className={cx('marquee', className)}
      data-direction={direction}
      data-pause-on-hover={pauseOnHover ? '' : undefined}
      style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      role={label ? 'region' : undefined}
      aria-label={label}
    >
      <div className={cx('marquee-track', trackClassName)}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
  return boost ? <MarqueeBoost>{inner}</MarqueeBoost> : inner;
}
