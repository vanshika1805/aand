/**
 * An SVG path that draws itself as you scroll (process timeline).
 * CSS scroll-driven animation on stroke-dashoffset (globals.css: .draw-scroll) — no JavaScript.
 * `pathLength={1}` normalises the dash maths for any path. Without support the line is fully drawn.
 */
export function DrawOnScroll({ d, viewBox, className }: { d: string; viewBox: string; className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox={viewBox} fill="none" preserveAspectRatio="none" className="size-full">
        <path d={d} stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="4 8" vectorEffect="non-scaling-stroke" />
        <path
          d={d}
          pathLength={1}
          className="draw-scroll"
          stroke="var(--color-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
