'use client';

import { useEffect, useRef } from 'react';
import { formatCompact } from '@/lib/utils';

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  compact?: boolean;
  duration?: number;
  className?: string;
}

/**
 * Counts up when scrolled into view. The server renders the final number, so
 * crawlers, no-JS visitors and reduced-motion users always see the real value.
 */
export function Counter({ value, prefix = '', suffix = '', compact = false, duration = 1600, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) => `${prefix}${compact ? formatCompact(n) : Math.round(n).toLocaleString('en-IN')}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Already visible on load? Keep the server value — no flash.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(2, -10 * t);
          el.textContent = format(t === 1 ? value : value * eased);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        el.textContent = format(0);
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {format(value)}
    </span>
  );
}
