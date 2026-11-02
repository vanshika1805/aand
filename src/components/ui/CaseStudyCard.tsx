import Link from 'next/link';
import { ViewTransition, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '@/content/work';
import { cx } from '@/lib/utils';

/**
 * Typographic "poster" for a case study — no screenshots needed (D-011).
 * The client name is set huge in the variable font; the brand colour glows behind it.
 * Title morphs into the case-study heading on navigation.
 */
export function CaseStudyCard({ study, className }: { study: CaseStudy; className?: string }) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className={cx(
        'theme-ink group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-ink-2 p-7 transition-[border-color] duration-500 hover:border-[var(--line-strong)] md:p-9',
        className,
      )}
      style={{ '--brand': study.accent } as CSSProperties}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(60% 55% at 70% 30%, color-mix(in oklab, var(--brand) 55%, transparent), transparent 70%)',
        }}
      />
      <div className="relative flex items-center justify-between gap-4 text-sm text-fg-2">
        <span className="t-label">{study.category}</span>
        <span>{study.years}</span>
      </div>

      <div className="relative my-10 flex flex-1 items-center">
        <span className="stretch-hover block break-words text-[clamp(3rem,7vw,6.5rem)] font-[850] leading-[0.85] tracking-[-0.055em] [font-stretch:92%]">
          {study.client.split(',')[0]}
        </span>
      </div>

      <div className="relative">
        <ul className="mb-6 flex flex-wrap gap-2">
          {study.stats.slice(0, 3).map((s) => (
            <li key={s.label} className="chip border-[var(--line-strong)] bg-black/40">
              <strong className="text-fg">{s.value}</strong> {s.label}
            </li>
          ))}
        </ul>
        <ViewTransition name={`work-${study.slug}`} share="morph" default="none">
          <h3 className="t-h3 max-w-md">{study.title}</h3>
        </ViewTransition>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          View case study
          <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
