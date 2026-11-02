'use client';

import { AnimatePresence, m } from 'motion/react';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { useState } from 'react';
import type { PostMeta } from '@/lib/blog';
import { cx } from '@/lib/utils';
import { PostCard } from './PostCard';

export function BlogList({ posts }: { posts: PostMeta[] }) {
  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];
  const [category, setCategory] = useState('All');
  const shown = category === 'All' ? posts : posts.filter((p) => p.category === category);

  return (
    <MotionProvider>
      <>
        <div role="toolbar" aria-label="Filter posts by topic" className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cx(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                category === c ? 'border-accent bg-accent text-[#001018]' : 'border-line text-fg-2 hover:border-fg hover:text-fg',
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <m.ul layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((post) => (
              <m.li
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <PostCard post={post} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
      </>
    </MotionProvider>
  );
}
