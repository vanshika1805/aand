import { site } from '@/content/site';
import { Counter } from '@/components/motion/Counter';
import { Motif } from '@/components/motion/Motif';
import { cx } from '@/lib/utils';

/** Headline numbers, all from site.ts: projects/clients (⚠ verify) and the owner's network-wide creator figures (D-068). */
export function StatsSection() {
  const { projects, clients, creatorsInTouch, reach } = site.stats;
  const stats = [
    { ...projects, compact: false },
    { ...clients, compact: false },
    { ...creatorsInTouch, compact: false },
    { ...reach, compact: true },
  ];

  return (
    <section className="theme-sand relative overflow-clip border-y border-line" aria-label="Arcade Alliance Network in numbers">
      {/* Only where it sits in the margin beside the numbers; narrower, it covered "100M+" */}
      <Motif kind="plus" className="right-[clamp(1rem,4vw,3rem)] top-1/2 hidden -translate-y-1/2 opacity-40 min-[1720px]:block" />
      <dl className="wrap @container grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={cx(
              // justify-end = top in a reversed column: numbers in a row line up when a label wraps (phones)
              'reveal flex flex-col-reverse justify-end gap-3 border-line py-12 pr-4 md:py-16',
              i > 0 && 'lg:border-l lg:pl-10',
              i % 2 === 1 && 'border-l pl-6',
              i === 2 && 'max-lg:border-t',
              i === 3 && 'max-lg:border-t',
            )}
            style={{ ['--d' as string]: `${i * 90}ms` }}
          >
            <dt className="text-fg-2">{s.label}</dt>
            <dd className="t-display stat-num">
              <Counter value={s.value} suffix={s.suffix} compact={s.compact} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
