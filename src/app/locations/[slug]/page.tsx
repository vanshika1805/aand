import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { countries, countryHref, getCountry, solutionsFor } from '@/content/locations';
import { toneColors } from '@/content/solutions';
import { toolHref, toolsForLocation } from '@/content/tools';
import { countryArea, locationServiceJsonLd, pageMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { PrototypeCard } from '@/components/prototypes/PrototypeCard';
import { TimeOverlap } from '@/components/locations/TimeOverlap';
import { RemoteProcess } from '@/components/locations/RemoteProcess';

// /locations/india is its own route; every other slug here is a country page
export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCountry(slug);
  if (!c) return {};
  return pageMetadata({
    title: c.seoTitle,
    description: c.description,
    path: countryHref(c),
    keywords: [
      c.keyword,
      `software development company India for ${c.name}`,
      `app development for ${c.name} businesses`,
      `hire Indian developers ${c.name}`,
      ...(c.alsoCovers ?? []).map((n) => `software development ${n}`),
    ],
  });
}

const PROMISES = ['Calls in your hours', 'NDA before discovery', 'You own the code'];

export default async function CountryPage({ params }: Props) {
  const { slug } = await params;
  const c = getCountry(slug);
  if (!c) notFound();

  const demos = solutionsFor(c.fits);
  const brand = {
    '--brand': toneColors(c.tone).accent,
    '--brand-ink': toneColors(c.tone).accentInk,
  } as CSSProperties;
  const others = countries.filter((o) => o.slug !== c.slug);
  const freeTools = toolsForLocation(countryHref(c)).slice(0, 10);

  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Locations', path: '/locations' },
          { name: c.name, path: countryHref(c) },
        ]}
        label={`Locations · ${c.region}`}
        title={c.h1}
        size="h1"
        doodle="underline"
        intro={c.answer}
        aside={<TimeOverlap zone={c.zone} />}
      >
        <ul className="flex flex-wrap gap-2" aria-label="How we work">
          {PROMISES.map((p) => (
            <li key={p} className="chip bg-surface text-fg">
              {p}
            </li>
          ))}
        </ul>
        {c.alsoCovers && <p className="mt-5 text-sm text-fg-3">Also covers {c.alsoCovers.join(', ')}.</p>}
      </PageHero>

      <section className="theme-white section-y" style={brand}>
        <div className="wrap">
          <SectionHeading
            label={`Businesses in ${c.the}`}
            title="What they *ask us to build.*"
            intro="The projects that suit a remote team in India best — each one shaped around how your business runs."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.demand.map((d, i) => (
              <li key={d.title} className="card reveal p-6" style={{ '--d': `${i * 80}ms` } as CSSProperties}>
                <span className="proto-step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-xl font-[700] tracking-[-0.02em]">{d.title}</h3>
                <p className="mt-2 text-fg-2">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading
            label="Try one now"
            title="Live demos to *start from.*"
            intro="Clickable, with sample data. The demos use Indian examples; your build uses your currency, taxes, language and tools."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {demos.map((s, i) => (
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
            label="Rules & integrations"
            title={`What a build for ${c.the} *takes care of.*`}
            intro="The data, tax, invoicing, accessibility and payment rules we design for. A summary, not legal advice — your adviser has the final word."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-2">
            {c.rules.map((r, i) => (
              <li key={r.title} className="reveal bg-surface p-7" style={{ '--d': `${(i % 2) * 90}ms` } as CSSProperties}>
                <h3 className="t-h3">{r.title}</h3>
                <p className="mt-3 text-fg-2">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RemoteProcess where={c.the} />

      <FaqSection faqs={c.faqs} title={`Working with us from ${c.the}: *FAQ*`} />

      <section className="theme-sand py-16 md:py-20">
        <div className="wrap">
          {freeTools.length > 0 && (
            <>
              <h2 className="t-label text-fg-3">Free tools for {c.the}</h2>
              <ul className="mb-10 mt-5 flex flex-wrap gap-2">
                {freeTools.map((t) => (
                  <li key={t.slug}>
                    <Link href={toolHref(t.slug)} prefetch={false} className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg">
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2 className="t-label text-fg-3">Other markets</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            <li>
              <Link href="/locations/india" prefetch={false} className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg">
                India
              </Link>
            </li>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={countryHref(o)} prefetch={false} className="chip bg-surface hover:border-[var(--line-strong)] hover:text-fg">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/solutions" className="link-underline mt-8 inline-flex items-center gap-1.5 font-semibold">
            All solutions <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="mt-8 text-sm text-fg-3">Updated {formatDate(c.updated)}</p>
        </div>
      </section>

      <CtaBand
        title="Built for *your business.*"
        text="Tell us what you want built. You get a reply within 24 hours, a call in your working hours and a prototype before anything is built."
        whatsappMessage={`Hi! I'm based in ${c.name} and want to discuss a project.`}
      />
      <JsonLd
        data={locationServiceJsonLd({
          name: `Software, app and AI development for ${c.name}`,
          path: countryHref(c),
          description: c.answer,
          area: countryArea(c),
          items: demos.map((s) => ({
            name: s.name,
            path: `/solutions/${s.slug}`,
          })),
        })}
      />
    </Page>
  );
}
