'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Sticky header that hides while scrolling down and returns on scroll up.
 * State lives in data attributes set directly on the element — no re-renders.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const y = window.scrollY;
      el.dataset.scrolled = String(y > 16);
      if (y > 420 && y > lastY + 4) el.dataset.hidden = 'true';
      else if (y < lastY - 4 || y <= 420) el.dataset.hidden = 'false';
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      ref={ref}
      className="site-header sticky top-0 z-50 border-b border-transparent"
      style={{ viewTransitionName: 'site-header' }}
    >
      {children}
    </header>
  );
}
