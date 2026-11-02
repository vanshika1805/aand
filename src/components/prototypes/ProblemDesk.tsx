'use client';

import Link from 'next/link';
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { DemoKey, Solution } from '@/content/solutions';
import { LiveDemo } from './LiveDemo';
import { cx } from '@/lib/utils';

export type DeskItem = Pick<Solution, 'slug' | 'name' | 'system' | 'kind' | 'audience' | 'pain' | 'usable'> & { demo: DemoKey; accent: string; accentInk: string };

/**
 * The Problem desk (D-050): business problems on the left, written the way owners say them.
 * Pick one and the prototype that solves it opens, live, on the right. Accessible tabs
 * (arrow keys move between problems); only the chosen demo is downloaded.
 */
export function ProblemDesk({ items, className }: { items: DeskItem[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const active = items[index]!;

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (index + keys[e.key]! + items.length) % items.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = items.length - 1;
    if (next === null) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={cx('grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] xl:gap-12', className)}>
      <div className="min-w-0">
        <p className="t-label flex items-center gap-2 text-fg-3">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent" /> Pick a business problem
        </p>
        <div
          role="tablist"
          aria-label="Business problems"
          aria-orientation="vertical"
          onKeyDown={onKey}
          className="desk-tabs -mx-[clamp(1rem,4vw,3rem)] mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-[clamp(1rem,4vw,3rem)] pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {items.map((item, i) => (
            <button
              key={item.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${base}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls={`${base}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              className="desk-tab group snap-start"
              style={{ '--brand': item.accent } as CSSProperties}
            >
              <span className="flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold tabular-nums opacity-70">{String(i + 1).padStart(2, '0')}</span>
                <span className="desk-tab-system">{item.system}</span>
              </span>
              <span className="mt-2 block text-left text-[0.95rem] leading-snug">“{item.pain}”</span>
            </button>
          ))}
        </div>
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${index}`}
        className="desk-panel min-w-0"
      >
        <div key={active.slug} className="lab-swap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex flex-wrap items-center gap-2 text-sm text-fg-3 [&>.chip]:whitespace-normal">
                <span className="chip">{active.kind}</span>
                <span className="chip">{active.audience}</span>
                {active.usable && <span className="chip border-accent bg-accent text-[#001018]">Free to use</span>}
              </p>
              <p className="mt-4 text-fg-2">Solved with</p>
              <h3 className="t-h3">{active.name}</h3>
            </div>
            <Link href={`/solutions/${active.slug}`} className="btn btn-secondary btn-sm">
              {active.usable ? 'Open full screen' : 'See how it works'} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <LiveDemo demo={active.demo} accent={active.accent} accentInk={active.accentInk} compact className="mt-6" />
        </div>
      </div>
    </div>
  );
}
