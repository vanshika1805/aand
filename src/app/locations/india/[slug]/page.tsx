import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getPlace, placeHref, places, placeSolutions, solutionsFor } from '@/content/locations';
import { getIndustry } from '@/content/industries';
import { toneColors } from '@/content/solutions';
import { locationServiceJsonLd, pageMetadata, placeArea } from '@/lib/seo';
import { formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { PrototypeCard } from '@/components/prototypes/PrototypeCard';

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) return {};
  return pageMetadata({
    title: place.seoTitle,
    description: place.description,
    path: placeHref(place),
    keywords: [
      place.keyword,
      `app development company in ${place.name}`,
      `website development in ${place.name}`,
      ...place.clusters.map((c) => `software for ${c.name.toLowerCase()} ${place.name}`),
    ],
  });
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) notFound();

  const demos = placeSolutions(place);
  const brand = {
    '--brand': toneColors(place.tone).accent,
    '--brand-ink': toneColors(place.tone).accentInk,
  } as CSSProperties;
  const nearby = place.nearby.flatMap((n) => getPlace(n) ?? []);
  const industries = place.industries.flatMap((i) => getIndustry(i) ?? []);
  const where = place.kind === 'state' ? place.name : `${place.name}, ${place.state}`;

  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Locations', path: '/locations' },
          { name: 'India', path: '/locations/india' },
          { name: place.name, path: placeHref(place) },
        ]}
        label={place.kind === 'state' ? 'Locations · India' : `Locations · ${place.state}`}
        title={place.h1}
        size="h1"
        doodle="underline"
        intro={place.answer}
      >
        <ul className="flex flex-wrap gap-2" aria-label={`Trades in ${place.name}`}>
          {place.clusters.map((c) => (
            <li key={c.name} className="chip bg-surface text-fg">
              {c.name}
            </li>
          ))}
        </ul>
        {place.alsoCovers && <p className="mt-5 text-sm text-fg-3">Also covers {place.alsoCovers.join(', ')}.</p>}
        <dl className="mt-10 grid max-w-md grid-cols-2 gap-6">
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-fg-2">Local trades covered</dt>
            <dd className="t-h2">{place.clusters.length}</dd>
          </div>
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-fg-2">Live demos that fit</dt>
            <dd className="t-h2">{demos.length}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="theme-white section-y" style={brand}>
        <div className="wrap">
          <SectionHeading
            label={`Business in ${place.name}`}
            title="The trades we *build for here.*"
            intro="What each trade looks like here, where the work gets stuck, and the software that fits it."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {place.clusters.map((c, i) => (
              <li key={c.name} className="card reveal flex flex-col p-6 md:p-7" style={{ '--d': `${(i % 2) * 90}ms` } as CSSProperties}>
                <span className="proto-step-num self-start">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 t-h3">{c.name}</h3>
                <p className="mt-3 text-fg-2">{c.text}</p>
                <p className="t-label mt-6 text-fg-3">What fits</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {solutionsFor(c.fits).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/solutions/${s.slug}`}
                        prefetch={false}
                        className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg"
                      >
                        {s.name}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {place.districts && (
        <section className="theme-light section-y" style={brand}>
          <div className="wrap">
            <SectionHeading
              label="One District One Product"
              title="Every district’s trade, *and what fits it.*"
              intro={`${place.name}’s ODOP scheme picks one signature product for each district. These are some of them, with the software we would start from.`}
            />
            <div className="reveal mt-12 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-[var(--shadow-sm)]">
              <table className="w-full text-left">
                <caption className="sr-only">ODOP products by district in {place.name}, with matching software</caption>
                <thead className="hidden border-b border-line md:table-header-group">
                  <tr>
                    <th scope="col" className="t-label px-8 py-4 text-fg-3">
                      District
                    </th>
                    <th scope="col" className="t-label px-8 py-4 text-fg-3">
                      ODOP product
                    </th>
                    <th scope="col" className="t-label px-8 py-4 text-fg-3">
                      Where we’d start
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {place.districts.map((d) => (
                    <tr key={d.district} className="grid gap-1.5 border-b border-line px-6 py-5 last:border-0 md:table-row md:p-0">
                      <th scope="row" className="font-[700] md:px-8 md:py-5">
                        {d.district}
                      </th>
                      <td className="text-fg-2 md:px-8 md:py-5">{d.product}</td>
                      <td className="md:px-8 md:py-5">
                        <span className="sr-only md:hidden">Where we’d start: </span>
                        {solutionsFor(d.fits).map((s, i) => (
                          <span key={s.slug}>
                            {i > 0 && <span className="text-fg-3"> · </span>}
                            <Link href={`/solutions/${s.slug}`} prefetch={false} className="link-underline font-medium">
                              {s.name}
                            </Link>
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading
            label="Try one now"
            title={`Live demos for *${place.name}.*`}
            intro="Clickable, with sample data. Each one is a starting point — rebuilt around your products, staff and reports."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {demos.slice(0, 6).map((s, i) => (
              <li key={s.slug} className="reveal" style={{ '--d': `${(i % 3) * 90}ms` } as CSSProperties}>
                <PrototypeCard prototype={s} size="sm" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-white section-y" style={brand}>
        <div className="wrap">
          <SectionHeading
            label="Local details"
            title={`What a build *takes care of here.*`}
            intro={`Language, rules and seasons that shape software for businesses in ${where}.`}
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-2">
            {place.notes.map((n, i) => (
              <li key={n.title} className="reveal bg-surface p-7" style={{ '--d': `${(i % 2) * 90}ms` } as CSSProperties}>
                <h3 className="t-h3">{n.title}</h3>
                <p className="mt-3 text-fg-2">{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection faqs={place.faqs} title={`Software in ${place.name}: *FAQ*`} />

      <section className="theme-sand py-16 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="t-label text-fg-3">Industries</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    prefetch={false}
                    className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="t-label text-fg-3">Nearby</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {nearby.map((p) => (
                <li key={p.slug}>
                  <Link href={placeHref(p)} prefetch={false} className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <Link href="/locations/india" className="link-underline inline-flex items-center gap-1.5 font-semibold">
              Every Indian state <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="mt-8 text-sm text-fg-3">Updated {formatDate(place.updated)}</p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Built for *your business.*"
        text="Tell us how your business works today. We’ll show you a prototype of the fix — with your own terms — before anything is built."
        primaryHref="/order-service?service=software-solutions"
        whatsappMessage={`Hi! I run a business in ${place.name} and want software built for it.`}
      />
      <JsonLd
        data={locationServiceJsonLd({
          name: `Software, app and AI development in ${place.name}`,
          path: placeHref(place),
          description: place.answer,
          area: placeArea(place),
          items: demos.map((s) => ({
            name: s.name,
            path: `/solutions/${s.slug}`,
          })),
        })}
      />
    </Page>
  );
}
