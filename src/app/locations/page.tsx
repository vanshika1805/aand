import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { countries, countryHref, gapTo, placeHref, places, states } from '@/content/locations';
import { toneColors } from '@/content/solutions';
import { collectionJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';

const DESCRIPTION =
  'Software, apps and AI from a Lucknow studio for businesses across India, the US, UK, Europe, the Gulf, Australia and Singapore. Find your city or country.';

export const metadata: Metadata = pageMetadata({
  title: 'Locations — Software for India and the World',
  description: DESCRIPTION,
  path: '/locations',
  keywords: [
    'software company India',
    'offshore software development India',
    'software development company for international clients',
    'app development company India',
  ],
});

const REGION_ORDER = ['Americas', 'Europe', 'Middle East', 'Asia-Pacific'] as const;

export default function LocationsPage() {
  const ordered = REGION_ORDER.flatMap((r) => countries.filter((c) => c.region === r));
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Locations', path: '/locations' }]}
        label="Locations"
        title="From Lucknow *to the world.*"
        doodle="underline"
        intro="One studio in Lucknow, working with businesses across India and abroad — remotely, in your hours and your language. Pick your city or country to see the trades we know there, the rules a build takes care of and demos you can try."
      >
        <ul className="flex flex-wrap gap-2">
          {['Calls in your hours', 'Hindi or English', 'NDA before discovery', 'You own the code'].map((p) => (
            <li key={p} className="chip bg-surface text-fg">
              {p}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="theme-white section-y">
        <div className="wrap">
          <SectionHeading
            label="India"
            title="Every state, *and the trades we know.*"
            intro={`A guide to all ${states.length} states and union territories, plus local guides for the cities whose trades we build for most.`}
          />
          <Link
            href="/locations/india"
            prefetch={false}
            className="ind-card ind-card-lg group mt-12 block"
            style={{ '--brand': 'var(--color-accent)' } as CSSProperties}
          >
            <span className="flex items-center justify-between gap-3">
              <span className="t-h2">All of India</span>
              <ArrowRight size={24} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
            </span>
            <span className="mt-3 block max-w-2xl text-fg-2">
              State by state: what each is known for, the software that fits, and the GST, language and data rules every build takes care
              of.
            </span>
          </Link>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {places.map((p, i) => (
              <li
                key={p.slug}
                className="reveal"
                style={
                  {
                    '--d': `${(i % 4) * 60}ms`,
                    '--brand': toneColors(p.tone).accent,
                  } as CSSProperties
                }
              >
                <Link href={placeHref(p)} prefetch={false} className="ind-card group">
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-lg font-[750] tracking-[-0.01em]">{p.name}</span>
                    <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                  <span className="loc-trades mt-2 text-sm text-fg-2">{p.clusters.map((c) => c.name).join(' · ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-light section-y">
        <div className="wrap">
          <SectionHeading
            label="Outside India"
            title="Built in India, *for your market.*"
            intro="Time zones, data and tax rules, invoicing and payments — what working with us looks like from each market."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ordered.map((c, i) => (
              <li
                key={c.slug}
                className="reveal"
                style={
                  {
                    '--d': `${(i % 4) * 70}ms`,
                    '--brand': toneColors(c.tone).accent,
                  } as CSSProperties
                }
              >
                <Link href={countryHref(c)} prefetch={false} className="ind-card ind-card-lg group">
                  {/* .ind-card is unlayered CSS (display: block), so the column layout lives on an inner wrapper */}
                  <span className="flex h-full flex-col">
                    <span className="t-label text-fg-3">{c.region}</span>
                    <span className="mt-3 flex items-center justify-between gap-3">
                      <span className="t-h3">{c.name}</span>
                      <ArrowRight size={20} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                    {c.alsoCovers && (
                      <span className="mt-1 block text-sm text-fg-3">
                        and {c.alsoCovers.slice(0, 3).join(', ')}
                        {c.alsoCovers.length > 3 ? '…' : ''}
                      </span>
                    )}
                    <span className="mt-5 block text-fg-2">
                      India is {gapTo(c.zone.offset, c.zone.city)}.
                    </span>
                    <span className="mt-auto block pt-5 text-sm font-semibold text-fg-3">
                      {c.demand
                        .map((d) => d.title)
                        .slice(0, 3)
                        .join(' · ')}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Wherever you are, *let’s talk.*"
        text="Tell us what you want built. You get a reply within 24 hours, a call in your working hours and a prototype before anything is built."
      />
      <JsonLd
        data={collectionJsonLd({
          name: 'Locations — Arcade Alliance Network',
          path: '/locations',
          description: DESCRIPTION,
          items: [
            { name: 'India', path: '/locations/india' },
            ...places.map((p) => ({ name: p.name, path: placeHref(p) })),
            ...ordered.map((c) => ({ name: c.name, path: countryHref(c) })),
          ],
        })}
      />
    </Page>
  );
}
