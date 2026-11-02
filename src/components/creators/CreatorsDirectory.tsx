'use client';

import { AnimatePresence, m } from 'motion/react';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { useState } from 'react';
import type { Creator } from '@/content/creators';
import type { ChannelStats } from '@/lib/youtube';
import { cx } from '@/lib/utils';
import { CreatorCard } from './CreatorCard';

/** Network grid with a niche filter; cards re-flow with layout animation. */
export function CreatorsDirectory({ list, channels }: { list: Creator[]; channels: Record<string, ChannelStats> }) {
  const niches = ['All', ...Array.from(new Set(list.map((c) => c.niche)))];
  const [niche, setNiche] = useState('All');
  const shown = niche === 'All' ? list : list.filter((c) => c.niche === niche);

  return (
    <MotionProvider>
      <>
        <div role="toolbar" aria-label="Filter creators by niche" className="mb-10 flex flex-wrap gap-2">
          {niches.map((n) => {
            const count = n === 'All' ? list.length : list.filter((c) => c.niche === n).length;
            return (
              <button
                key={n}
                type="button"
                aria-pressed={niche === n}
                onClick={() => setNiche(n)}
                className={cx(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  niche === n ? 'border-accent bg-accent text-[#001018]' : 'border-line text-fg-2 hover:border-fg hover:text-fg',
                )}
              >
                {n} <span className="tabular-nums">· {count}</span>
              </button>
            );
          })}
        </div>
        <m.ul layout className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((c) => (
              <m.li
                key={c.handle}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <CreatorCard creator={c} stats={channels[c.handle]} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
      </>
    </MotionProvider>
  );
}
