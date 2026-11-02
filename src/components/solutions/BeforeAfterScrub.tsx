'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { Check, X } from 'lucide-react';

interface Row {
  topic: string;
  before: string;
  after: string;
}

/**
 * "The same day, two ways" (D-052): each task flips from the way it's done today to the way it runs on
 * the system as the slider moves. When it scrolls into view it plays through once by itself (unless the
 * visitor prefers reduced motion); dragging takes over at any time. Both texts are always in the DOM,
 * so screen readers and crawlers get the whole comparison, and without JavaScript the "after" side shows.
 */
export function BeforeAfterScrub({ rows }: { rows: Row[] }) {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const id = useId();
  const n = rows.length;
  const flipped = rows.filter((_, i) => progress > (i * 100) / n).length;

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || touched.current) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, (now - start) / 2600);
          setProgress(Math.round(t * 100));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="flip" style={{ '--p': `${progress}%` } as CSSProperties}>
      <noscript>
        <style>{'.flip-before{opacity:0!important}.flip-after{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <div className="flip-control">
        <span className="flip-end">
          <X size={15} aria-hidden="true" /> Today
        </span>
        <div className="relative flex-1">
          <label htmlFor={id} className="sr-only">
            Move from the way it’s done today to the way it runs on the system
          </label>
          <span aria-hidden="true" className="flip-track" />
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => {
              touched.current = true;
              setProgress(Number(e.target.value));
            }}
            aria-valuetext={`${flipped} of ${n} tasks running on the system`}
            className="flip-input"
          />
        </div>
        <span className="flip-end flip-end-after">
          <Check size={15} aria-hidden="true" /> With the system
        </span>
      </div>
      <ul className="mt-2">
        {rows.map((row, i) => {
          const on = progress > (i * 100) / n;
          return (
            <li key={row.topic} className="flip-row" data-on={on ? '' : undefined}>
              <span className="font-[700]">{row.topic}</span>
              <span className="flip-slot">
                <span className="flip-before">
                  <X size={17} className="mt-0.5 shrink-0 text-[#b91c1c]" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Today: </span>
                    {row.before}
                  </span>
                </span>
                <span className="flip-after">
                  <Check size={17} className="mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
                  <span>
                    <span className="sr-only">With the system: </span>
                    {row.after}
                  </span>
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
