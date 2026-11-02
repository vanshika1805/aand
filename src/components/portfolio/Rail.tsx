'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cx } from '@/lib/utils';

/**
 * Horizontal snap-scrolling row (swipe on touch, arrow buttons with a mouse).
 * Children must be <li> elements.
 */
export function Rail({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      el.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  const button =
    'inline-flex size-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-surface text-fg shadow-[var(--shadow-sm)] transition-[opacity,background-color,color] hover:bg-fg hover:text-bg disabled:pointer-events-none disabled:opacity-30';

  return (
    <div className={cx('relative', className)}>
      <ul
        ref={ref}
        aria-label={label}
        className="-mx-[clamp(1rem,4vw,3rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[clamp(1rem,4vw,3rem)] px-[clamp(1rem,4vw,3rem)] pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      {!(edge.start && edge.end) && (
        <div className="mt-2 hidden justify-end gap-2 [@media(pointer:fine)]:flex">
          <button type="button" className={button} onClick={() => go(-1)} disabled={edge.start} aria-label={`Scroll ${label} back`}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" className={button} onClick={() => go(1)} disabled={edge.end} aria-label={`Scroll ${label} forward`}>
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
