'use client';

import { useEffect, useRef, useState } from 'react';
import { cx } from '@/lib/utils';

export interface PortfolioNavItem {
  id: string;
  label: string;
  count?: number;
}

/**
 * Sticky jump-links for the portfolio sections; highlights the section being read.
 * Plain anchor links, so it also works without JavaScript.
 */
export function PortfolioNav({ items, label = 'Portfolio sections' }: { items: PortfolioNavItem[]; label?: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);
  const ids = items.map((i) => i.id).join(',');

  // On narrow screens the pill scrolls sideways: keep the active link in view.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  useEffect(() => {
    const sections = ids
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-30% 0px -65% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids]);

  return (
    <nav aria-label={label} className="pf-nav pointer-events-none sticky z-40 h-0">
      <ul ref={listRef} className="pointer-events-auto relative mx-auto flex w-max max-w-[calc(100vw-2rem)] gap-1 overflow-x-auto rounded-full border border-line bg-[rgb(255_255_255/0.86)] p-1.5 shadow-[var(--shadow-md)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
              className={cx(
                'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                active === item.id ? 'bg-fg text-bg' : 'text-fg-2 hover:bg-surface-2 hover:text-fg',
              )}
            >
              {item.label}
              {item.count !== undefined && (
                <span className={cx('text-xs tabular-nums', active === item.id ? 'text-bg/70' : 'text-fg-3')}>{item.count}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
