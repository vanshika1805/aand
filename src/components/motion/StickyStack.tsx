'use client';

import { m, useScroll, useTransform, type MotionValue } from 'motion/react';
import { MotionProvider } from './MotionProvider';
import { useRef, useSyncExternalStore, type ReactNode } from 'react';

const REDUCE = '(prefers-reduced-motion: reduce)';
const subscribeReduce = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
/** Reduced-motion preference that hydrates as "no preference" (the server's answer) and then updates, so the
 *  server and first client render match — `useReducedMotion()` reads it during hydration and caused error #418. */
const useReduce = () => useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE).matches, () => false);

/**
 * Stacking cards: on large screens each card sticks to the viewport and the next
 * one slides over it while the previous cards zoom out slightly. On small screens
 * (where a card can be taller than the viewport) it is a normal list.
 */
export function StickyStack({ items }: { items: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <MotionProvider>
      <div ref={ref} className="relative flex flex-col gap-6 lg:gap-0">
        {items.map((item, i) => (
          <StackItem key={i} index={i} total={items.length} progress={scrollYProgress}>
            {item}
          </StackItem>
        ))}
      </div>
    </MotionProvider>
  );
}

function StackItem({
  index,
  total,
  progress,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const reduce = useReduce();
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - 1 - index) * 0.18]);

  return (
    <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center">
      <m.div
        className="relative w-full origin-top lg:[top:calc(var(--i)*1.75rem_-_1.5rem)]"
        style={{ ...(reduce ? {} : { scale }), ['--i' as string]: index }}
      >
        {children}
        {!reduce && (
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden rounded-[var(--radius-lg)] bg-bg lg:block"
            style={{ opacity: dim }}
          />
        )}
      </m.div>
    </div>
  );
}
