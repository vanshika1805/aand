'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Makes CSS marquees react to scroll: scrolling down speeds them up, scrolling up
 * reverses them, then they ease back to normal speed. Uses the Web Animations API
 * playbackRate on the existing CSS animation — no re-renders.
 */
export function MarqueeBoost({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let visible = false;
    let boost = 0;
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    });
    io.observe(el);

    const apply = (rate: number) => {
      el.querySelectorAll<HTMLElement>('.marquee-track').forEach((track) => {
        track.getAnimations().forEach((anim) => {
          anim.playbackRate = rate;
        });
      });
    };

    const tick = () => {
      boost *= 0.93;
      if (Math.abs(boost) < 0.02) {
        boost = 0;
        apply(1);
        raf = 0;
        return;
      }
      apply(1 + boost);
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const velocity = (y - lastY) / Math.max(8, now - lastT); // px per ms
      lastY = y;
      lastT = now;
      if (!visible) return;
      boost = Math.max(-4, Math.min(5, boost + velocity * 1.4));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
