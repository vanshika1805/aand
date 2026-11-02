import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { industries } from '@/content/industries';
import { catalogue, entriesIn, solutionCategories, solutions, toneColors } from '@/content/solutions';
import { collectionJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { ProblemDesk } from '@/components/prototypes/ProblemDesk';
import { deskItems } from '@/components/prototypes/desk-items';
import { CatalogueList } from '@/components/solutions/CatalogueList';
import { CatalogueFilter } from '@/components/solutions/CatalogueFilter';
import { BuiltAroundYou } from '@/components/solutions/BuiltAroundYou';

const DESCRIPTION =
  'Business software, AI, apps and websites we build to order — ERP, CRM, billing, school, hospital and HR software, chatbots and more. Try the live demos.';

export const metadata: Metadata = pageMetadata({
  title: 'Custom Software, AI & App Solutions — Live Demos',
  description: DESCRIPTION,
  path: '/solutions',
  keywords: [
    'custom software development India',
    'ERP software development',
    'CRM development India',
    'GST billing software free',
    'school management software',
    'hospital management software',
    'AI chatbot development',
    'app development company India',
  ],
});

const STEPS = [
  { title: 'Map the problem', text: 'We sit with the people who do the work and list what slows them down — in their words, like the problems on this page.' },
  { title: 'Prototype it', text: 'A clickable version like these demos, with your terms, your screens and sample data, so the whole team can react early.' },
  { title: 'Pilot on real work', text: 'A small team uses it on real orders, leads or bills. We measure the numbers that matter, before and after.' },
  { title: 'Build & roll out', text: 'Production build, integrations with the tools you already use, training and support.' },
];

const INITIAL = 'software';

export default function SolutionsPage() {
  const live = solutions.length;
  const allLive = live === catalogue.length;
  // The hero cloud is a taste, not the list: one demo from each of the first three groups of every category
  const cloud = solutionCategories.flatMap((c) =>
    c.groups.slice(0, 3).flatMap((g) => solutions.find((s) => s.category === c.slug && s.group === g) ?? []),
  );
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Solutions', path: '/solutions' }]}
        label="Solutions"
        title="Software, apps & AI — *built around you.*"
        doodle="circle"
        intro={`${catalogue.length} things we build for businesses — from GST billing and school ERPs to WhatsApp AI agents and delivery apps. Each starts from a problem owners know well${allLive ? ', and every one has a live demo you can try right now.' : `; ${live} can be tried live right now.`}`}
        aside={
          <ul className="lab-cloud" aria-label="Live demos">
            {cloud.map((s, i) => {
              const { accent, accentInk } = toneColors(s.tone);
              return (
                <li key={s.slug} style={{ '--brand': accent, '--brand-ink': accentInk, '--r': `${[-6, 4, -2, 7, -5, 3, -7, 5, -3][i % 9]}deg`, '--d': `${i * 70}ms` } as CSSProperties}>
                  <Link href={`/solutions/${s.slug}`} className="lab-sticker">
                    <span className="lab-sticker-word">{s.system}</span>
                    <span className="lab-sticker-kind">{s.kind}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        }
      >
        <div className="flex flex-wrap gap-3">
          <a href="#catalogue" className="btn btn-primary">
            Find your solution <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#desk" className="btn btn-secondary">
            Try a live demo
          </a>
        </div>
        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6">
          {[
            ...(allLive
              ? [
                  { value: live, label: 'Live demos' },
                  { value: solutionCategories.length, label: 'Categories' },
                ]
              : [
                  { value: catalogue.length, label: 'Solutions' },
                  { value: live, label: 'Live demos' },
                ]),
            { value: industries.length, label: 'Industries' },
          ].map((n) => (
            <div key={n.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-fg-2">{n.label}</dt>
              <dd className="t-h2">{n.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* ─── Catalogue: every solution, filterable ─── */}
      <section id="catalogue" className="theme-white section-y scroll-mt-20">
        <div className="wrap">
          <SectionHeading
            label="The catalogue"
            title="What do you *need?*"
            intro={
              allLive
                ? 'Pick what you need and your industry, or search. Every one opens a live demo — and every one is built to order.'
                : 'Pick what you need and your industry, or search. Live demos open in one click; the rest open right here — every one is built to order.'
            }
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:gap-16">
            <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <CatalogueFilter
                target="catalogue-list"
                total={catalogue.length}
                initialCategory={INITIAL}
                categories={solutionCategories.map((c) => ({ slug: c.slug, name: c.name }))}
                industries={industries.map((i) => ({ slug: i.slug, name: i.name }))}
              />
            </div>
            <div id="catalogue-list" className="min-w-0">
              {/* Without JavaScript every category is shown (in the base layer, to outrank Tailwind’s [hidden] rule) */}
              <noscript>
                <style>{'@layer base{[data-cat-panel][hidden]{display:block!important}}'}</style>
              </noscript>
              {solutionCategories.map((c) => (
                <div key={c.slug} data-cat-panel="" hidden={c.slug !== INITIAL} className="cat-panel">
                  <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
                    <div>
                      <h3 className="t-h3">{c.name}</h3>
                      <p className="mt-1 max-w-xl text-fg-2">{c.intro}</p>
                    </div>
                    <Link href={`/services/${c.service}`} className="link-underline text-sm font-semibold">
                      {c.label} →
                    </Link>
                  </div>
                  <CatalogueList entries={entriesIn(c.slug)} heading="h4" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Live demos ─── */}
      <section id="desk" className="theme-sand section-y scroll-mt-24">
        <div className="wrap">
          <SectionHeading
            label="Live demos"
            title="Pick a problem. *Watch it get solved.*"
            intro="Choose a business problem — the demo that solves it opens right here. Everything is clickable, with sample data."
          />
          <ProblemDesk items={deskItems()} className="mt-14" />
        </div>
      </section>

      {/* ─── Industries ─── */}
      <section id="industries" className="theme-white section-y scroll-mt-24">
        <div className="wrap">
          <SectionHeading label="By industry" title="Built for *your trade.*" intro="Every industry page lists what we build for it, the rules a build takes care of, and answers to common questions." />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industries.map((ind, i) => {
              const { accent } = toneColors(ind.tone);
              const count = catalogue.filter((e) => e.industries.includes(ind.slug)).length;
              return (
                <li key={ind.slug} className="reveal" style={{ '--d': `${(i % 4) * 60}ms`, '--brand': accent } as CSSProperties}>
                  <Link href={`/industries/${ind.slug}`} className="ind-card group">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-lg font-[700] tracking-[-0.02em]">{ind.name}</span>
                      <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1.5 block text-sm text-fg-2">{ind.who.join(' · ')}</span>
                    <span className="mt-4 block text-sm font-semibold text-fg-3">{count} solutions</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <BuiltAroundYou />

      <section className="theme-white section-y">
        <div className="wrap">
          <SectionHeading label="How we work" title="From problem to product, *in four steps.*" />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card reveal p-6" style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="proto-step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-xl font-[700] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-fg-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Your problem, *prototyped.*"
        text="Don’t see exactly what you need? Tell us what slows your team down. We’ll come back with a clickable prototype of the fix — before you commit to a full build."
        primaryHref="/order-service?service=software-solutions"
        whatsappMessage="Hi! I saw your solutions page and want something built for my business."
      />
      <JsonLd
        data={collectionJsonLd({
          name: 'Solutions — Arcade Alliance Network',
          path: '/solutions',
          description: DESCRIPTION,
          items: catalogue.map((e) => ({ name: e.name, path: e.status === 'live' ? `/solutions/${e.slug}` : undefined })),
        })}
      />
    </Page>
  );
}
