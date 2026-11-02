import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '@/lib/utils';
import { SplitWords } from '@/components/motion/SplitWords';
import type { DoodleKind } from '@/components/motion/Doodle';

/** Section tones (D-033): light = warm white, white, sand, accent = brand cyan, ink = dark */
export type SectionTheme = 'light' | 'white' | 'sand' | 'accent' | 'ink';

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  theme?: SectionTheme;
  spacing?: boolean;
  children: ReactNode;
}

/** A page section that sets its colour tone and vertical rhythm. */
export function Section({ theme = 'light', spacing = true, className, children, ...rest }: SectionProps) {
  return (
    <section
      className={cx(`theme-${theme}`, 'relative', spacing && 'section-y', className)}
      {...rest}
    >
      {children}
    </section>
  );
}

interface SectionHeadingProps {
  label?: string;
  /** Supports *accent* words and "\n" line breaks */
  title: string;
  intro?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'display' | 'h1' | 'h2';
  align?: 'left' | 'center';
  className?: string;
  now?: boolean;
  /** Hand-drawn mark on the last *accent* word of the title */
  doodle?: DoodleKind;
}

export function SectionHeading({
  label,
  title,
  intro,
  as: Tag = 'h2',
  size = 'h2',
  align = 'left',
  className,
  now = false,
  doodle,
}: SectionHeadingProps) {
  const sizeClass = size === 'display' ? 't-display' : size === 'h1' ? 't-h1' : 't-h2';
  return (
    <div className={cx('max-w-5xl', align === 'center' && 'mx-auto text-center', className)}>
      {label && (
        <p className={cx('t-label mb-5 inline-flex items-center gap-3 text-fg-2', now ? 'fade-now' : 'reveal')}>
          <span className="eyebrow-dot" aria-hidden="true" />
          {label}
        </p>
      )}
      <Tag className={sizeClass}>
        <SplitWords text={title} now={now} doodle={doodle} />
      </Tag>
      {intro && (
        <div
          className={cx('t-lead mt-6 max-w-2xl text-fg-2', align === 'center' && 'mx-auto', now ? 'fade-now' : 'reveal')}
          style={{ ['--d' as string]: '200ms' }}
        >
          {intro}
        </div>
      )}
    </div>
  );
}
