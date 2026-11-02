import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { industries } from '@/content/industries';
import { catalogue, solutions } from '@/content/solutions';

/** Home page: one slim row of industries into the solutions catalogue (D-051), kept light on purpose (D-032, D-044). */
export function IndustryStrip() {
  return (
    <section className="theme-white border-t border-line py-12 md:py-16" aria-labelledby="industry-strip">
      <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="shrink-0">
          <h2 id="industry-strip" className="t-label text-fg-3">
            Built for your trade
          </h2>
          <Link href="/solutions" className="link-underline mt-2 inline-flex items-center gap-1.5 text-lg font-semibold">
            {catalogue.length} solutions · {solutions.length} live demos <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <ul className="flex flex-wrap gap-2 lg:justify-end">
          {industries.map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg">
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
