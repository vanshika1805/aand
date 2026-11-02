'use client';

import { LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

// Animation features are downloaded *after* hydration, so they never block first paint (D-004).
const loadFeatures = () => import('./motion-features').then((mod) => mod.default);

/**
 * Wrap the subtree of any component that uses `m.*` in this. It is placed per component, not in the root
 * layout, so pages without motion components never download the animation features (~100 kB raw).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
