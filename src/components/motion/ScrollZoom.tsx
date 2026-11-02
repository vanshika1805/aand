import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';

interface ScrollZoomProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** 'exit': zoom & fade out while the block scrolls away (hero).
   *  'enter': grow from small to full while the block scrolls in (closing CTA). */
  mode?: 'exit' | 'enter';
}

/**
 * The "zoom-through" effect, done with CSS scroll-driven animations (globals.css:
 * .zoom-exit / .zoom-enter). Only transform + opacity change, so the browser runs it on
 * the compositor — no JavaScript, no layout work. Without support the content is static.
 */
export function ScrollZoom({ children, className, innerClassName, mode = 'exit' }: ScrollZoomProps) {
  return (
    <div className={className}>
      <div className={cx('origin-center', mode === 'exit' ? 'zoom-exit' : 'zoom-enter', innerClassName)}>{children}</div>
    </div>
  );
}
