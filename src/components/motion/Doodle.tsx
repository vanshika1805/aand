import { cx } from '@/lib/utils';

export type DoodleKind = 'underline' | 'circle' | 'star' | 'arrow' | 'spark';

/** Hand-drawn strokes (normalised with pathLength=1 so they can draw themselves). */
const shapes: Record<DoodleKind, { viewBox: string; paths: string[]; width?: number }> = {
  underline: {
    viewBox: '0 0 200 24',
    paths: ['M3 15 C 38 7, 74 19, 112 12 S 168 5, 197 10', 'M24 20 C 60 15, 112 21, 168 16'],
  },
  circle: {
    viewBox: '0 0 220 90',
    paths: ['M162 13 C 120 2, 40 6, 15 33 C -6 58, 62 86, 128 81 C 190 77, 220 50, 198 25 C 182 8, 132 5, 104 9'],
  },
  star: {
    viewBox: '0 0 60 60',
    paths: ['M31 4 C 33 16, 35 21, 37 23 C 44 24, 51 25, 56 26 C 50 31, 45 35, 41 38 C 43 45, 45 51, 47 56 C 41 52, 36 48, 31 45 C 26 48, 20 52, 14 56 C 16 50, 18 44, 20 38 C 15 34, 10 30, 5 26 C 12 25, 19 24, 25 23 C 27 18, 29 11, 31 4'],
  },
  arrow: {
    viewBox: '0 0 130 70',
    paths: ['M5 52 C 26 10, 58 8, 64 34 C 70 58, 100 56, 118 24', 'M104 22 L119 22 L115 37'],
  },
  spark: {
    viewBox: '0 0 44 44',
    paths: ['M22 3 L22 14', 'M6 13 L14 19', 'M38 13 L30 19'],
  },
};

/**
 * A hand-drawn accent (D-046) — underline, loop, star, arrow or spark — that draws itself
 * when it scrolls into view (`.draw` → RevealObserver), or on load with `now`.
 * Decorative and stroke-only: colour comes from the theme accent.
 */
export function Doodle({ kind, className, now = false, delay = 0 }: { kind: DoodleKind; className?: string; now?: boolean; delay?: number }) {
  const shape = shapes[kind];
  return (
    <svg
      viewBox={shape.viewBox}
      fill="none"
      // Underlines and loops stretch to fit the word; the other marks keep their shape
      preserveAspectRatio={kind === 'underline' || kind === 'circle' ? 'none' : undefined}
      aria-hidden="true"
      className={cx('doodle pointer-events-none', now ? 'doodle-now' : 'draw', className)}
      style={{ ['--d' as string]: `${delay}ms` }}
    >
      {shape.paths.map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ ['--k' as string]: i }} />
      ))}
    </svg>
  );
}
