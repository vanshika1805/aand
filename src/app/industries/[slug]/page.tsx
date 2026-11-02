import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { getIndustry, industries } from '@/content/industries';
import { entriesFor, isLive, solutionCategories, toneColors } from '@/content/solutions';
import { placeHref, places } from '@/content/locations';
import { collectionJsonLd, pageMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { CatalogueList } from '@/components/solutions/CatalogueList';
import { BuiltAroundYou } from '@/components/solutions/BuiltAroundYou';
import { PrototypeCard } from '@/components/prototypes/PrototypeCard';

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMetadata({
    title: ind.seoTitle,
    description: ind.description,
    path: `/industries/${ind.slug}`,
    keywords: [ind.keyword, `${ind.keyword} India`, ...ind.who.map((w) => `software for ${w.toLowerCase()}`)],
  });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const entries = entriesFor(ind.slug);
  // Order by category the way the hub does
  const ordered = solutionCategories.flatMap((c) => entries.filter((e) => e.category === c.slug));
  const live = ordered.filter(isLive);
  const brand = { '--brand': toneColors(ind.tone).accent, '--brand-ink': toneColors(ind.tone).accentInk } as CSSProperties;
  const others = industries.filter((i) => i.slug !== ind.slug);
  const local = places.filter((p) => p.industries.includes(ind.slug));

  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Solutions', path: '/solutions' },
          { name: ind.name, path: `/industries/${ind.slug}` },
        ]}
        label={`Industries · ${ind.name}`}
        title={ind.h1}
        size="h1"
        doodle="underline"
        intro={ind.answer}
      >
        <ul className="flex flex-wrap gap-2" aria-label="Who it’s for">
          {ind.who.map((w) => (
            <li key={w} className="chip bg-surface text-fg">
              {w}
            </li>
          ))}
        </ul>
        <dl className="mt-10 grid max-w-md grid-cols-2 gap-6">
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-fg-2">Solutions for {ind.name}</dt>
            <dd className="t-h2">{ordered.length}</dd>
          </div>
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-fg-2">Live demos to try</dt>
            <dd className="t-h2">{live.length}</dd>
          </div>
        </dl>
      </PageHero>

      <section className="theme-white section-y" style={brand}>
        <div className="wrap">
          <SectionHeading label="The problems" title="What slows these *businesses down?*" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ind.problems.map((p, i) => (
              <li key={p.title} className="card reveal p-6" style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="proto-step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-xl font-[700] tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-fg-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {live.length > 0 && (
        <section className="theme-sand section-y">
          <div className="wrap">
            <SectionHeading label="Try one now" title="Live demos for *this industry.*" intro="Clickable, with sample data. Each opens with the problem it solves and everything you can customise." />
            <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {live.map((s, i) => (
                <li key={s.slug} className="reveal" style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
                  <PrototypeCard prototype={s} size="sm" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="solutions" className="theme-white section-y scroll-mt-20">
        <div className="wrap">
          <SectionHeading
            label="Everything we build"
            title={`Solutions for *${ind.name}.*`}
            intro={
              live.length === ordered.length
                ? 'Each one opens a live demo with sample data — and every one is built to order.'
                : 'Live demos open in one click; the others open here with what they do — every one is built to order.'
            }
          />
          <CatalogueList entries={ordered} groupBy="category" className="mt-12" />
        </div>
      </section>

      <section className="theme-light section-y" style={brand}>
        <div className="wrap">
          <SectionHeading label="Rules & integrations" title="What a build *takes care of.*" intro="The regulations, records and connections we design for in this industry." />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-2">
            {ind.rules.map((r, i) => (
              <li key={r.title} className="reveal bg-surface p-7" style={{ ['--d' as string]: `${(i % 2) * 90}ms` }}>
                <h3 className="t-h3">{r.title}</h3>
                <p className="mt-3 text-fg-2">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-white section-y">
        <div className="wrap">
          <SectionHeading label="Custom vs ready-made" title="Why build it *around you?*" />
          <div className="reveal mt-12 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-[var(--shadow-sm)]">
            <table className="w-full text-left">
              <caption className="sr-only">Ready-made software compared with a custom build for {ind.name}</caption>
              <thead className="hidden border-b border-line md:table-header-group">
                <tr>
                  <th scope="col" className="t-label px-8 py-4 text-fg-3">
                    Topic
                  </th>
                  <th scope="col" className="t-label px-8 py-4 text-fg-3">
                    Ready-made software
                  </th>
                  <th scope="col" className="t-label px-8 py-4 text-accent-text">
                    Built around you
                  </th>
                </tr>
              </thead>
              <tbody>
                {ind.comparison.map((row) => (
                  <tr key={row.topic} className="grid gap-2 border-b border-line px-6 py-6 last:border-0 md:table-row md:p-0">
                    <th scope="row" className="font-[700] md:px-8 md:py-6">
                      {row.topic}
                    </th>
                    <td className="text-fg-3 md:px-8 md:py-6">
                      <span className="flex items-start gap-2.5">
                        <X size={18} className="mt-1 shrink-0 text-[#b91c1c]" aria-hidden="true" />
                        <span>
                          <span className="sr-only md:hidden">Ready-made: </span>
                          {row.readyMade}
                        </span>
                      </span>
                    </td>
                    <td className="font-medium md:px-8 md:py-6">
                      <span className="flex items-start gap-2.5">
                        <Check size={18} className="mt-1 shrink-0 text-accent-text" aria-hidden="true" />
                        <span>
                          <span className="sr-only md:hidden">Built around you: </span>
                          {row.custom}
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <BuiltAroundYou compact />

      <FaqSection faqs={ind.faqs} title={`${ind.name} software *FAQ*`} />

      <section className="theme-sand py-16 md:py-20">
        <div className="wrap">
          <h2 className="t-label text-fg-3">Other industries</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
          {local.length > 0 && (
            <>
              <h2 className="t-label mt-10 text-fg-3">Where we know this trade</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {local.map((p) => (
                  <li key={p.slug}>
                    <Link href={placeHref(p)} prefetch={false} className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Link href="/solutions" className="link-underline mt-8 inline-flex items-center gap-1.5 font-semibold">
            All solutions <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="mt-8 text-sm text-fg-3">Updated {formatDate(ind.updated)}</p>
        </div>
      </section>

      <CtaBand
        title="Built for *your business.*"
        text="Tell us how your business works today. We’ll show you a prototype of the fix — with your own terms — before anything is built."
        primaryHref="/order-service?service=software-solutions"
        whatsappMessage={`Hi! I run a business in ${ind.name} and want software built for it.`}
      />
      <JsonLd
        data={collectionJsonLd({
          name: ind.seoTitle,
          path: `/industries/${ind.slug}`,
          description: ind.description,
          items: ordered.map((e) => ({ name: e.name, path: isLive(e) ? `/solutions/${e.slug}` : undefined })),
        })}
      />
    </Page>
  );
}
