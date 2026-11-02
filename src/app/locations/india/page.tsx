import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { india, placeHref, places, placesIn, REGIONS, solutionsFor, states } from '@/content/locations';
import { toneColors } from '@/content/solutions';
import { locationServiceJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { RemoteProcess } from '@/components/locations/RemoteProcess';

export const metadata: Metadata = pageMetadata({
  title: india.seoTitle,
  description: india.description,
  path: '/locations/india',
  keywords: [
    india.keyword,
    'software company in India',
    'app development company India',
    ...states.filter((s) => !s.ut).map((s) => `software company in ${s.name}`),
  ],
});

const PATH = '/locations/india';
const unionTerritories = states.filter((s) => s.ut).length;

export default function IndiaPage() {
  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Locations', path: '/locations' },
          { name: 'India', path: PATH },
        ]}
        label="Locations · India"
        title={india.h1}
        size="h1"
        doodle="underline"
        intro={india.answer}
      >
        <dl className="grid max-w-lg grid-cols-3 gap-6">
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-fg-2">States</dt>
            <dd className="t-h2">{states.length - unionTerritories}</dd>
          </div>
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-fg-2">Union territories</dt>
            <dd className="t-h2">{unionTerritories}</dd>
          </div>
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-fg-2">Local guides</dt>
            <dd className="t-h2">{places.length}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="theme-white section-y">
        <div className="wrap">
          <SectionHeading
            label="Local guides"
            title="Cities and the *trades they run on.*"
            intro="Industrial cities with their own trades, rules and seasons — and the software that fits each one."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((p, i) => (
              <li
                key={p.slug}
                className="reveal"
                style={
                  {
                    '--d': `${(i % 3) * 80}ms`,
                    '--brand': toneColors(p.tone).accent,
                  } as CSSProperties
                }
              >
                <Link href={placeHref(p)} prefetch={false} className="ind-card group">
                  <span className="flex items-center justify-between gap-3">
                    <span className="t-h3">{p.name}</span>
                    <ArrowRight size={20} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1 block text-sm text-fg-3">{p.kind === 'state' ? 'State guide' : p.state}</span>
                  <span className="loc-trades mt-4 text-fg-2">{p.clusters.map((c) => c.name).join(' · ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="states" className="theme-light section-y scroll-mt-20">
        <div className="wrap">
          <SectionHeading
            label="State by state"
            title="Every state and *what fits its trade.*"
            intro="What each state and union territory is known for, and the solutions we would start from there. Wherever you are, the build is set up around your business."
          />
          <div className="mt-14 space-y-14">
            {REGIONS.map((region) => (
              <div key={region}>
                <h3 className="t-label flex items-center gap-3 text-fg-3">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  {region}
                </h3>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {states
                    .filter((s) => s.region === region)
                    .map((s) => {
                      const guides = placesIn(s.name);
                      return (
                        <li key={s.name} className="card flex flex-col p-6">
                          <h4 className="flex items-baseline justify-between gap-3 text-lg font-[750] tracking-[-0.01em]">
                            {s.name}
                            {s.ut && <span className="t-label shrink-0 text-fg-3">UT</span>}
                          </h4>
                          <p className="mt-2 text-fg-2">{s.trades}</p>
                          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
                            {solutionsFor(s.fits).map((sol) => (
                              <li key={sol.slug}>
                                <Link href={`/solutions/${sol.slug}`} prefetch={false} className="link-underline font-medium">
                                  {sol.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          {guides.length > 0 && (
                            <p className="mt-auto flex flex-wrap gap-2 pt-5">
                              {guides.map((g) => (
                                <Link
                                  key={g.slug}
                                  href={placeHref(g)}
                                  prefetch={false}
                                  className="chip bg-surface text-fg hover:border-[var(--line-strong)]"
                                >
                                  {g.name} guide <ArrowRight size={14} aria-hidden="true" />
                                </Link>
                              ))}
                            </p>
                          )}
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-white section-y">
        <div className="wrap">
          <SectionHeading
            label="Across India"
            title="What every build *takes care of.*"
            intro="The national rules and habits that shape business software anywhere in the country."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-2">
            {india.rules.map((r, i) => (
              <li key={r.title} className="reveal bg-surface p-7" style={{ '--d': `${(i % 2) * 90}ms` } as CSSProperties}>
                <h3 className="t-h3">{r.title}</h3>
                <p className="mt-3 text-fg-2">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RemoteProcess where="anywhere in India" theme="sand" india />

      <FaqSection faqs={india.faqs} title="Software across India: *FAQ*" />

      <CtaBand
        title="Wherever you are, *built around you.*"
        text="Tell us how your business works today — in Hindi or English. We’ll show you a prototype of the fix before anything is built."
        primaryHref="/order-service?service=software-solutions"
        whatsappMessage="Hi! I want software built for my business."
      />
      <JsonLd
        data={locationServiceJsonLd({
          name: 'Software, app and AI development across India',
          path: PATH,
          description: india.answer,
          area: [
            { '@type': 'Country', name: 'India' },
            ...states.map((s) => ({
              '@type': s.ut ? 'AdministrativeArea' : 'State',
              name: s.name,
              containedInPlace: { '@type': 'Country', name: 'India' },
            })),
          ],
          items: places.map((p) => ({
            name: `${p.name} guide`,
            path: placeHref(p),
          })),
        })}
      />
    </Page>
  );
}
