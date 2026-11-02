'use client';

import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { cx } from '@/lib/utils';

/**
 * Pauses every sample animation in the surrounding block (WCAG 2.2.2): sets data-paused on the
 * closest [data-motion-scope], which the showcase CSS reads. Hidden when the visitor prefers
 * reduced motion, because nothing moves then.
 */
export function MotionToggle({ className, compact = false }: { className?: string; compact?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const scope = ref.current?.closest('[data-motion-scope]');
    if (!scope) return;
    const next = !paused;
    scope.toggleAttribute('data-paused', next);
    setPaused(next);
  };

  const label = paused ? 'Play animations' : 'Pause animations';
  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      aria-label={compact ? label : undefined}
      title={compact ? label : undefined}
      className={cx('mk-toggle motion-reduce:hidden', compact && 'mk-toggle-compact', className)}
    >
      {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      {!compact && <span>{paused ? 'Play' : 'Pause'} animations</span>}
    </button>
  );
}
