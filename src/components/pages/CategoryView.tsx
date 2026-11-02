import { servicesIn, categoryFromPrice, type ServiceCategory } from '@/content/services';
import { caseStudies } from '@/content/work';
import { categoryJsonLd } from '@/lib/seo';
import { formatUSD } from '@/lib/utils';
import { whatsappHref } from '@/content/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from './PageHero';
import { Illustration } from '@/components/illustrations/Illustration';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CaseStudyCard } from '@/components/ui/CaseStudyCard';
import { SectionHeading } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';
import { SolutionsWeBuild } from '@/components/solutions/SolutionsWeBuild';

export function CategoryView({ category }: { category: ServiceCategory }) {
  const list = servicesIn(category.slug);
  const from = categoryFromPrice(category.slug);
  const workSlugs = new Set(list.flatMap((s) => s.work ?? []));
  const work = caseStudies.filter((c) => workSlugs.has(c.slug));

  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: category.name, path: `/services/${category.slug}` },
        ]}
        label={`${category.number} — ${category.name}`}
        title={category.h1}
        size="h1"
        intro={category.summary}
        aside={<Illustration name={category.illustration} className="mx-auto h-auto w-full max-w-lg text-fg" title={category.name} />}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/order-service">Start a project</Button>
          <a
            href={whatsappHref(`Hi! I'd like to know more about your ${category.name} services.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            data-track="whatsapp_click"
          >
            <SocialIcon name="whatsapp" /> WhatsApp
          </a>
          {from && <span className="ml-2 text-sm text-fg-2">Projects from {formatUSD(from)}</span>}
        </div>
      </PageHero>

      <section className="theme-white section-y">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <p className="t-label reveal text-fg-3">Overview</p>
          <div className="space-y-6 text-lg leading-relaxed text-fg-2">
            {category.intro.map((p, i) => (
              <p key={i} className="reveal" style={{ ['--d' as string]: `${i * 80}ms` }}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="wrap mt-20">
          <SectionHeading label="Services" title={`${category.name} *services*`} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <SolutionsWeBuild service={category.slug} theme="light" />

      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading label="Why us" title="Why teams choose *us*" />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-3">
            {category.reasons.map((r, i) => (
              <li key={r.title} className="reveal bg-bg p-8 md:p-10" style={{ ['--d' as string]: `${i * 100}ms` }}>
                <span className="t-label text-accent-text">0{i + 1}</span>
                <h3 className="t-h3 mt-5">{r.title}</h3>
                <p className="mt-3 text-fg-2">{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProcessSteps />

      {work.length > 0 && (
        <section className="theme-sand section-y">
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

      <FaqSection faqs={category.faqs} title={`${category.name} *FAQ*`} />
      <CtaBand
        title={`Let’s build your *${category.name.split(' ')[0]}* plan.`}
        whatsappMessage={`Hi! I'd like to discuss ${category.name} for my business.`}
      />
      <JsonLd data={categoryJsonLd(category)} />
    </Page>
  );
}
