import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { caseStudies, getCaseStudy } from '@/content/work';
import { creators } from '@/content/creators';
import { getService, type Service } from '@/content/services';
import { caseStudyJsonLd, pageMetadata } from '@/lib/seo';
import { getChannels } from '@/lib/youtube';
import { sponsoredGroups } from '@/lib/portfolio';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SplitWords } from '@/components/motion/SplitWords';
import { SectionHeading } from '@/components/ui/Section';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CreatorChip } from '@/components/ui/CreatorChip';
import { VideoRail } from '@/components/portfolio/VideoRail';
import { ReviewsWall } from '@/components/sections/ReviewsWall';
import { CtaBand } from '@/components/sections/CtaBand';

export const dynamicParams = false;
export const revalidate = 86400;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    // Keep the case-study tag only while the title still fits in a search result
    title: `${study.title} — Case Study`.length <= 60 ? `${study.title} — Case Study` : study.title,
    description: study.summary,
    path: `/portfolio/${study.slug}`,
    keywords: [study.client, study.category, 'case study', 'Arcade Alliance Network'],
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length]!;
  const people = creators.filter((c) => study.creatorHandles.includes(c.handle));
  const channels = await getChannels(study.creatorHandles);
  const usedServices = study.services.map(getService).filter((s): s is Service => Boolean(s));
  const videos = sponsoredGroups().find((g) => g.caseSlug === study.slug);

  return (
    <Page>
      <section className="theme-light relative isolate overflow-clip" style={{ '--brand': study.accent } as CSSProperties}>
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(55% 65% at 88% 8%, color-mix(in oklab, var(--brand) 26%, transparent), transparent 70%)' }}
        />
        <div className="wrap pb-16 pt-10 md:pb-24 md:pt-14">
          <Breadcrumbs
            items={[
              { name: 'Work', path: '/portfolio' },
              { name: study.client.split(',')[0]!, path: `/portfolio/${study.slug}` },
            ]}
          />
          <p className="t-label fade-now mt-10 text-fg-2">
            {study.category} · {study.years}
          </p>
          <ViewTransition name={`work-${study.slug}`} share="morph" default="none">
            <h1 className="t-h1 mt-6 max-w-5xl">
              <SplitWords text={study.title} now />
            </h1>
          </ViewTransition>
          <p className="t-lead fade-now mt-8 max-w-3xl text-fg-2" style={{ ['--d' as string]: '300ms' }}>
            {study.hero}
          </p>
          <dl className="fade-now mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-4" style={{ ['--d' as string]: '450ms' }}>
            {study.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-2 bg-surface p-6">
                <dt className="text-sm text-fg-2">{s.label}</dt>
                <dd className="t-h2">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="theme-white section-y">
        <div className="wrap space-y-16">
          {study.sections.map((section) => (
            <div key={section.heading} className="grid gap-6 border-t border-line pt-10 lg:grid-cols-[1fr_2fr]">
              <h2 className="t-h3 reveal">{section.heading}</h2>
              <div className="space-y-5 text-lg leading-relaxed text-fg-2">
                {section.body.map((p, i) => (
                  <p key={i} className="reveal">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {videos && (
        <section className="theme-sand section-y">
          <div className="wrap">
            <SectionHeading
              label="Deliverables"
              title="The *videos*"
              intro="YouTube videos play right here; Instagram Reels open on Instagram."
            />
            <VideoRail group={videos} className="mt-12" />
          </div>
        </section>
      )}

      {study.reviewIds && study.reviewIds.length > 0 && (
        <ReviewsWall channels={channels} ids={study.reviewIds} title="In their *own words.*" />
      )}

      {people.length > 0 && (
        <section className="theme-white section-y">
          <div className="wrap">
            <SectionHeading label="Creators" title="Creators on this *project*" />
            <ul className="mt-10 flex flex-wrap gap-y-3">
              {people.map((c) => (
                <li key={c.handle}>
                  <CreatorChip creator={c} stats={channels[c.handle]} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {usedServices.length > 0 && (
        <section className="theme-sand section-y">
          <div className="wrap">
            <SectionHeading label="Services used" title="How we *helped*" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {usedServices.map((s, i) => (
                <ServiceCard key={s.slug} service={s} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="theme-light border-t border-line">
        <Link href={`/portfolio/${next.slug}`} className="wrap group flex flex-col gap-4 py-16 md:py-24">
          <span className="t-label text-fg-3">Next case study</span>
          <span className="t-display stretch-hover flex items-center gap-6 group-hover:text-accent">
            {next.client.split(',')[0]}
            <ArrowRight className="size-[0.6em] shrink-0 transition-transform duration-500 group-hover:translate-x-3" aria-hidden="true" />
          </span>
          <span className="text-fg-2">{next.title}</span>
        </Link>
      </section>

      <CtaBand title="Want results like *these?*" />
      <JsonLd data={caseStudyJsonLd(study)} />
    </Page>
  );
}
