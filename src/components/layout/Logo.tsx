import { cx } from '@/lib/utils';

/**
 * The AAN mark (redrawn as SVG from the original logo.png: two cyan wings and two
 * white gems forming an "A"). Animates in on load; wings spread on hover.
 * Replace the paths with the official vector file if one exists.
 */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="120 140 272 232"
      className={cx('logo-mark', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g fill="var(--color-accent)">
        <path className="wing-l" d="M206 201 229 224h21v16L127 363v-51l18-18-2-34z" />
        <path className="wing-r" d="m306 201-23 23h-21v16l123 123v-51l-18-18 2-34z" />
      </g>
      <g fill="var(--fg)">
        <path className="gem" d="m256 150 45 45-17 18h-56l-17-18z" />
        <path className="gem gem-2" d="m256 249 44 45-16 18h-56l-16-18z" />
      </g>
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-8 w-auto" />
      {!compact && (
        <span className="whitespace-nowrap text-[1.05rem] font-[750] leading-none tracking-[-0.03em] [font-stretch:115%]">
          Arcade Alliance
        </span>
      )}
    </span>
  );
}
