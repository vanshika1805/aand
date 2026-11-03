import Link from 'next/link';
import { ViewTransition } from 'react';
import { Check } from 'lucide-react';
import { getCategory, getService, priceLabel, type Service } from '@/content/services';
import { caseStudies } from '@/content/work';
import { whatsappHref } from '@/content/site';
import type { ChannelStats } from '@/lib/youtube';
import type { PostMeta } from '@/lib/blog';
import { serviceJsonLd, webPageJsonLd } from '@/lib/seo';
import { absoluteUrl, cx, formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Illustration } from '@/components/illustrations/Illustration';
import { SplitWords } from '@/components/motion/SplitWords';
import { Magnetic } from '@/components/motion/Magnetic';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CaseStudyCard } from '@/components/ui/CaseStudyCard';
import { SectionHeading } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { FaqSection } from '@/components/sections/FaqSection';
import { ReviewsWall } from '@/components/sections/ReviewsWall';
import { CtaBand } from '@/components/sections/CtaBand';
import { SolutionsWeBuild } from '@/components/solutions/SolutionsWeBuild';
import { serviceShowcase } from '@/components/showcase';

interface ServiceViewProps {
  service: Service;
  channels: Record<string, ChannelStats>;
  reviewIds: string[];
  posts: PostMeta[];
}

export function ServiceView({ service, channels, reviewIds, posts }: ServiceViewProps) {
  const category = getCategory(service.category)!;
  const related = service.related.map(getService).filter((s): s is Service => Boolean(s));
  const work = caseStudies.filter((c) => service.work?.includes(c.slug));
  const price = priceLabel(service);
  const showcase = serviceShowcase(service.slug);

  return (
    <Page>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="theme-light relative isolate overflow-clip">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50" />
        <div aria-hidden="true" className="glow absolute right-[-16rem] top-[-12rem] -z-10 h-[42rem] w-[56rem] [--glow:0.16]" />
        <div
          className={cx(
            'wrap grid gap-12 pb-16 pt-10 md:pb-24 md:pt-14 lg:items-center',
            showcase ? 'lg:grid-cols-[1.1fr_1fr]' : 'lg:grid-cols-[1.3fr_1fr]',
          )}
        >
          <div>
            <Breadcrumbs
              items={[
                { name: 'Services', path: '/services' },
                { name: category.name, path: `/services/${category.slug}` },
                { name: service.name, path: `/services/${service.slug}` },
              ]}
            />
            <p className="t-label fade-now mt-10 flex items-center gap-3 text-fg-2">
              <span className="eyebrow-dot" aria-hidden="true" />
              {service.name}
            </p>
            <ViewTransition name={`svc-${service.slug}`} share="morph" default="none">
              <h1 className="t-h1 mt-6">
                <SplitWords text={service.h1} now />
              </h1>
            </ViewTransition>
            <p className="t-lead fade-now mt-7 max-w-2xl text-fg-2" style={{ ['--d' as string]: '300ms' }}>
              {service.summary}
            </p>
            <dl
              className={cx(
                'fade-now mt-9 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line',
                price ? 'max-w-xl grid-cols-2' : 'max-w-[16rem] grid-cols-1',
              )}
              style={{ ['--d' as string]: '400ms' }}
            >
              {price && (
                <div className="bg-bg p-5">
                  <dt className="t-label text-fg-3">Pricing</dt>
                  <dd className="mt-2 text-lg font-semibold">{price}</dd>
                </div>
              )}
              <div className="bg-bg p-5">
                <dt className="t-label text-fg-3">Timeline</dt>
                <dd className="mt-2 text-lg font-semibold">{service.timeline}</dd>
              </div>
            </dl>
            <div className="fade-now mt-9 flex flex-wrap gap-3" style={{ ['--d' as string]: '500ms' }}>
              <Magnetic>
                <Button href={`/order-service?service=${service.slug}`}>Start a project</Button>
              </Magnetic>
              <a
                href={whatsappHref(`Hi! I'm interested in ${service.name}. Can we talk?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                data-track="whatsapp_click"
              >
                <SocialIcon name="whatsapp" /> WhatsApp
              </a>
            </div>
          </div>
          <div className="fade-now relative" style={{ ['--d' as string]: '200ms' }}>
            {/* Designed, animated samples on web and app development (D-064); the line illustration elsewhere */}
            {showcase?.hero ?? (
              <div className="spotlight card relative aspect-[4/3] overflow-hidden p-6">
                <Illustration name={service.illustration} className="absolute inset-0 m-auto h-[86%] w-[86%] text-fg" title={service.name} />
              </div>
            )}
          </div>
        </div>
      </section>

      {showcase?.sections}

      {/* ─── Overview ─────────────────────────────────────────── */}
      <section className="theme-white section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="t-label reveal text-fg-3">Overview</p>
            <div className="reveal mt-8 rounded-[var(--radius-md)] border border-line p-6">
              <p className="t-label text-fg-3">Ideal for</p>
              <ul className="mt-4 space-y-3">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={18} className="mt-1 shrink-0 text-accent-text" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-fg-2">
            {service.intro.map((p, i) => (
              <p key={i} className="reveal" style={{ ['--d' as string]: `${i * 80}ms` }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Deliverables ─────────────────────────────────────── */}
      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading label="What we deliver" title={`${service.name}, *end to end.*`} />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item, i) => (
              <li key={item.title} className="spotlight reveal bg-bg p-8 md:p-10" style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
                <span className="t-label text-accent-text">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="t-h3 mt-6">{item.title}</h3>
                <p className="mt-3 text-fg-2">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── Included + stack ─────────────────────────────────── */}
      <section className="theme-white section-y">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading label="Included" title="What’s *included*" />
            <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {service.included.map((item, i) => (
                <li key={item} className="reveal flex gap-3" style={{ ['--d' as string]: `${(i % 4) * 60}ms` }}>
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-[#001018]">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading label={service.stackLabel ?? 'Tools & stack'} title="Built with the *best tools*" />
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {service.stack.map((tool, i) => (
                <li key={tool} className="reveal" style={{ ['--d' as string]: `${i * 40}ms` }}>
                  <span className="chip px-4 py-2 text-[0.95rem] text-fg">{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessSteps steps={service.process} title={`How we deliver *${service.name.toLowerCase()}*`} theme="sand" />

      <SolutionsWeBuild service={service.slug} />

      {work.length > 0 && (
        <section className="theme-white section-y">
          <div className="wrap">
            <SectionHeading label="Proof" title="Related *work*" />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {work.map((study) => (
                <CaseStudyCard key={study.slug} study={study} className="min-h-[420px]" />
              ))}
            </div>
          </div>
        </section>
      )}

      {reviewIds.length > 0 && (
        <ReviewsWall channels={channels} ids={reviewIds} title="What our clients *say*" theme="sand" />
      )}

      <FaqSection faqs={service.faqs} title={`${service.name} *FAQ*`} />

      {/* ─── Related services + posts ─────────────────────────── */}
      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading label="Keep exploring" title="Related *services*" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
          {posts.length > 0 && (
            <div className="mt-16 border-t border-line pt-10">
              <p className="t-label text-fg-3">From the blog</p>
              <ul className="mt-6 grid gap-6 md:grid-cols-2">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="group block">
                      <span className="text-sm text-fg-3">
                        {p.category} · {formatDate(p.updated)}
                      </span>
                      <span className="t-h3 mt-2 block group-hover:text-accent-text">{p.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title={`Ready for *${service.name}?*`}
        primaryLabel="Start a project"
        primaryHref={`/order-service?service=${service.slug}`}
        whatsappMessage={`Hi! I'm interested in ${service.name}. Can we talk?`}
      />
      <JsonLd data={serviceJsonLd(service, category)} />
      {/* Page freshness for answer engines (D-080) */}
      <JsonLd
        data={webPageJsonLd('WebPage', `/services/${service.slug}`, service.seo.title, {
          dateModified: service.updated,
          mainEntity: `${absoluteUrl(`/services/${service.slug}`)}#service`,
        })}
      />
    </Page>
  );
}
