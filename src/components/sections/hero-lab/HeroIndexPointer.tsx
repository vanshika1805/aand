'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Feeds the pointer's x position inside the index (--hx, in px) to CSS so the hover
 * preview follows the cursor along the row. Fine pointers only; CSS does the moving.
 */
export function HeroIndexPointer({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    let x = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty('--hx', `${x.toFixed(0)}px`);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX - el.getBoundingClientRect().left;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
