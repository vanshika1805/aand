import Link from 'next/link';
import type { CSSProperties } from 'react';
import { AppWindow, ArrowUpRight, Globe, Monitor, Smartphone, Sparkles } from 'lucide-react';
import { toneColors, type Solution, type SolutionKind } from '@/content/solutions';
import { cx } from '@/lib/utils';

export const KIND_ICON: Record<SolutionKind, typeof Monitor> = {
  Software: Monitor,
  'Web app': AppWindow,
  'Mobile app': Smartphone,
  'AI tool': Sparkles,
  Website: Globe,
};

/**
 * Typographic poster for a prototype (same family as CaseStudyCard, D-011): the system name set huge,
 * the problem it solves as a quote, the prototype's own colour glowing behind.
 */
export function PrototypeCard({ prototype: p, className, size = 'md' }: { prototype: Solution; className?: string; size?: 'md' | 'sm' }) {
  const Icon = KIND_ICON[p.kind];
  return (
    <Link
      href={`/solutions/${p.slug}`}
      className={cx(
        'theme-ink group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-ink-2 transition-[border-color] duration-500 hover:border-[var(--line-strong)]',
        size === 'md' ? 'min-h-[27rem] p-7 md:p-8' : 'min-h-[21rem] p-6',
        className,
      )}
      style={{ '--brand': toneColors(p.tone).accent } as CSSProperties}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-55 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:opacity-100"
        style={{ background: 'radial-gradient(70% 55% at 75% 22%, color-mix(in oklab, var(--brand) 60%, transparent), transparent 70%)' }}
      />
      <div className="relative flex items-center justify-between gap-3 text-sm text-fg-2">
        <span className="t-label inline-flex items-center gap-2">
          <Icon size={14} aria-hidden="true" /> {p.kind}
        </span>
        {p.usable ? <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-[#001018]">Free tool</span> : <span className="text-xs">Prototype</span>}
      </div>
      <div className="relative my-7 flex flex-1 items-center">
        <span
          className={cx(
            'stretch-hover block break-words font-[850] leading-[0.82] tracking-[-0.055em] [font-stretch:92%]',
            size === 'md' ? 'text-[clamp(4rem,9vw,7.5rem)]' : 'text-[clamp(3.25rem,6vw,5.25rem)]',
          )}
        >
          {p.system}
        </span>
      </div>
      <div className="relative">
        <p className="t-serif text-[1.2rem] leading-snug text-fg-2">“{p.pain}”</p>
        <h3 className={cx('mt-4 font-[700] tracking-[-0.02em]', size === 'md' ? 'text-xl' : 'text-lg')}>{p.name}</h3>
        <p className="mt-1 text-sm text-fg-3">{p.audience}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          {p.usable ? 'Use it free' : 'Try the live demo'}
          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
