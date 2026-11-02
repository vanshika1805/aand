import { site } from '@/content/site';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { Counter } from '@/components/motion/Counter';
import { Motif } from '@/components/motion/Motif';
import { cx } from '@/lib/utils';

/** Headline numbers. Creator/brand counts are computed; projects/clients come from site.ts (⚠ verify). */
export function StatsSection({ totalSubscribers }: { totalSubscribers: number | null }) {
  const stats = [
    { value: site.stats.projects.value, suffix: site.stats.projects.suffix, label: site.stats.projects.label, compact: false },
    { value: site.stats.clients.value, suffix: site.stats.clients.suffix, label: site.stats.clients.label, compact: false },
    { value: creatorCount, suffix: '', label: 'Creators in our network', compact: false },
    totalSubscribers
      ? { value: totalSubscribers, suffix: '+', label: 'Combined subscribers', compact: true }
      : { value: brandCount, suffix: '', label: 'Brands featured', compact: false },
  ];

  return (
    <section className="theme-sand relative overflow-clip border-y border-line" aria-label="Arcade Alliance Network in numbers">
      <Motif kind="plus" className="right-[clamp(1rem,4vw,3rem)] top-1/2 hidden -translate-y-1/2 opacity-40 xl:block" />
      <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={cx(
              'reveal flex flex-col-reverse gap-3 border-line py-12 pr-4 md:py-16',
              i > 0 && 'lg:border-l lg:pl-10',
              i % 2 === 1 && 'border-l pl-6',
              i === 2 && 'max-lg:border-t',
              i === 3 && 'max-lg:border-t',
            )}
            style={{ ['--d' as string]: `${i * 90}ms` }}
          >
            <dt className="text-fg-2">{s.label}</dt>
            <dd className="t-display">
              <Counter value={s.value} suffix={s.suffix} compact={s.compact} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
