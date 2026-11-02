'use client';

import { AnimatePresence, m } from 'motion/react';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { useState } from 'react';
import type { CaseStudy } from '@/content/work';
import { CaseStudyCard } from '@/components/ui/CaseStudyCard';
import { cx } from '@/lib/utils';

/** Case studies with a category filter; cards glide into place with layout animation. */
export function WorkGrid({ studies }: { studies: CaseStudy[] }) {
  const categories = ['All', ...Array.from(new Set(studies.map((s) => s.category)))];
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? studies : studies.filter((s) => s.category === filter);

  return (
    <MotionProvider>
      <>
        {categories.length > 2 && (
          <div role="toolbar" aria-label="Filter work" className="mb-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={cx(
                  'rounded-full border px-5 py-2.5 text-sm font-medium transition-colors',
                  filter === c ? 'border-accent bg-accent text-[#001018]' : 'border-line text-fg-2 hover:border-fg hover:text-fg',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <m.ul layout className="grid gap-5 lg:grid-cols-2">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((study, i) => (
              <m.li
                key={study.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className={cx(i === 0 && shown.length % 2 === 1 && 'lg:col-span-2')}
              >
                <CaseStudyCard study={study} className={cx('h-full', i === 0 && shown.length % 2 === 1 ? 'min-h-[520px]' : 'min-h-[460px]')} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
      </>
    </MotionProvider>
  );
}
