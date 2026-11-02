import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs';
import { SplitWords } from '@/components/motion/SplitWords';
import { Motif } from '@/components/motion/Motif';
import type { DoodleKind } from '@/components/motion/Doodle';
import { cx } from '@/lib/utils';

interface PageHeroProps {
  crumbs: Crumb[];
  label?: string;
  /** Supports *accent* words */
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  size?: 'display' | 'h1';
  className?: string;
  /** Hand-drawn mark on the last *accent* word of the title */
  doodle?: DoodleKind;
}

/** Standard hero for inner pages: breadcrumbs, label, animated H1, intro, actions, optional visual. */
export function PageHero({ crumbs, label, title, intro, children, aside, size = 'display', className, doodle }: PageHeroProps) {
  return (
    <section className={cx('theme-light relative isolate overflow-clip', className)}>
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50" />
      <div
        aria-hidden="true"
        className="glow absolute right-[-14rem] top-[-14rem] -z-10 h-[40rem] w-[52rem] [--glow:0.16]"
      />
      {!aside && <Motif kind="orbit" className="right-[clamp(-6rem,-4vw,-2rem)] top-1/2 hidden size-[30rem] -translate-y-1/2 lg:block" />}
      <div className={cx('wrap relative grid gap-12 pb-16 pt-10 md:pb-24 md:pt-14', aside ? 'lg:grid-cols-[1.25fr_1fr] lg:items-center' : undefined)}>
        <div>
          <Breadcrumbs items={crumbs} />
          {label && (
            <p className="t-label fade-now mt-10 flex items-center gap-3 text-fg-2">
              <span className="eyebrow-dot" aria-hidden="true" />
              {label}
            </p>
          )}
          <h1 className={cx(size === 'display' ? 't-display' : 't-h1', label ? 'mt-6' : 'mt-10')}>
            <SplitWords text={title} now doodle={doodle} />
          </h1>
          {intro && (
            <div className="t-lead fade-now mt-7 max-w-2xl text-fg-2" style={{ ['--d' as string]: '300ms' }}>
              {intro}
            </div>
          )}
          {children && (
            <div className="fade-now mt-9" style={{ ['--d' as string]: '450ms' }}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className="fade-now relative" style={{ ['--d' as string]: '250ms' }}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
