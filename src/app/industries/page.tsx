import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { industries } from '@/content/industries';
import { entriesFor, isLive, toneColors } from '@/content/solutions';
import { collectionJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';
import { BuiltAroundYou } from '@/components/solutions/BuiltAroundYou';

const DESCRIPTION =
  'Software, apps and AI built for 14 industries — education, healthcare, real estate, retail, restaurants, manufacturing, logistics and more. See what fits yours.';

export const metadata: Metadata = pageMetadata({
  title: 'Industry Software — Built for Your Business',
  description: DESCRIPTION,
  path: '/industries',
  keywords: ['industry software India', 'custom software for business', 'school software', 'hospital software', 'real estate CRM', 'restaurant software'],
});

export default function IndustriesPage() {
  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Solutions', path: '/solutions' },
          { name: 'Industries', path: '/industries' },
        ]}
        label="Industries"
        title="Built for *your trade.*"
        doodle="underline"
        intro="Each industry has its own problems, rules and ways of working. Pick yours to see what we build for it, what a build takes care of and the demos you can try."
      />
      <section className="theme-white section-y">
        <div className="wrap">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => {
              const entries = entriesFor(ind.slug);
              const live = entries.filter(isLive).length;
              return (
                <li key={ind.slug} className="reveal" style={{ '--d': `${(i % 3) * 80}ms`, '--brand': toneColors(ind.tone).accent } as CSSProperties}>
                  <Link href={`/industries/${ind.slug}`} className="ind-card ind-card-lg group">
                    <span className="flex items-center justify-between gap-3">
                      <span className="t-h3">{ind.name}</span>
                      <ArrowRight size={20} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                    <span className="mt-2 block text-fg-2">{ind.who.join(' · ')}</span>
                    <span className="mt-5 block text-fg-2">{ind.problems[0]!.text}</span>
                    <span className="mt-6 flex gap-4 text-sm font-semibold text-fg-3">
                      <span>{entries.length} solutions</span>
                      {live > 0 && <span>{live} live demos</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <BuiltAroundYou />
      <CtaBand
        title="Don’t see *your trade?*"
        text="We build for any business with a process worth improving. Tell us how yours works and we’ll prototype the fix."
        primaryHref="/order-service?service=software-solutions"
      />
      <JsonLd
        data={collectionJsonLd({
          name: 'Industries — Arcade Alliance Network',
          path: '/industries',
          description: DESCRIPTION,
          items: industries.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })),
        })}
      />
    </Page>
  );
}
