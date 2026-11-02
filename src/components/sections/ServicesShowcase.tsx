import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categories, categoryFromPrice, servicesIn } from '@/content/services';
import { Illustration } from '@/components/illustrations/Illustration';
import { StickyStack } from '@/components/motion/StickyStack';
import { SectionHeading } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { cx, formatUSD } from '@/lib/utils';

const cardThemes = ['theme-white', 'theme-accent', 'theme-ink', 'theme-white'];

/** Home: the four service pillars as stacking cards (sticky on desktop). */
export function ServicesShowcase() {
  const cards = categories.map((cat, i) => {
    const from = categoryFromPrice(cat.slug);
    return (
      <article
        key={cat.slug}
        className={cx(
          cardThemes[i % cardThemes.length],
          'relative grid overflow-hidden rounded-[var(--radius-lg)] border border-line p-7 shadow-[var(--shadow-md)] md:p-10 lg:min-h-[76svh] lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:p-14',
        )}
      >
        <div className="flex flex-col">
          <div className="flex items-baseline gap-4">
            <span className="t-label text-fg-3">{cat.number}</span>
            <span className="t-label text-fg-3">/ 04</span>
          </div>
          <h3 className="t-display mt-6">
            <Link href={`/services/${cat.slug}`} className="stretch-hover hover:underline decoration-2 underline-offset-[0.12em]">
              {cat.name}
            </Link>
          </h3>
          <p className="t-lead mt-5 max-w-md text-fg-2">{cat.tagline}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {servicesIn(cat.slug).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                >
                  {s.name}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-5 pt-10">
            <Button href={`/services/${cat.slug}`} size="sm">
              Explore {cat.name.split(' ')[0]}
            </Button>
            {from && <span className="text-sm font-semibold text-fg-2">Projects from {formatUSD(from)}</span>}
          </div>
        </div>
        <div className="relative mt-10 hidden aspect-[4/3] lg:mt-0 lg:block lg:aspect-auto">
          <Illustration name={cat.illustration} className="absolute inset-0 m-auto h-full max-h-[420px] w-full text-fg" />
        </div>
      </article>
    );
  });

  return (
    <section className="theme-sand relative pb-[clamp(5rem,11vw,10rem)]">
      <div className="wrap section-y !pb-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Services"
            title="Everything you need to *build,* *grow* and *amplify.*"
            doodle="circle"
            intro="Four teams under one roof — development, AI, marketing and content — working on the same goal: yours."
          />
          <Button href="/services" variant="secondary" className="reveal shrink-0">
            All services
          </Button>
        </div>
      </div>
      <div className="wrap">
        <StickyStack items={cards} />
      </div>
    </section>
  );
}
