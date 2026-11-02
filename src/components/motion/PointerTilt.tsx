'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Feeds the pointer position (as --px / --py, from -1 to 1) to a CSS 3-D scene so it
 * tilts towards the cursor. Desktop pointers only, off for reduced motion, and it only
 * listens while the element is on screen. All movement itself is CSS (compositor).
 */
export function PointerTilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
    };
    const onMove = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth) * 2 - 1;
      y = (event.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) window.addEventListener('pointermove', onMove, { passive: true });
      else window.removeEventListener('pointermove', onMove);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={className} data-loop="">
      {children}
    </div>
  );
}
