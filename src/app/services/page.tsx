import type { Metadata } from 'next';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { categories, categoryFromPrice, priceLabel, servicesIn } from '@/content/services';
import { faqGroups } from '@/content/faqs';
import { offerCatalogJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { formatUSD } from '@/lib/utils';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { Illustration } from '@/components/illustrations/Illustration';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = pageMetadata({
  title: 'Services — Web, App, AI, Marketing & Content',
  description:
    'Web, app and software development, AI agents and automation, influencer and social media marketing, video editing and design — from one team in India.',
  path: '/services',
  keywords: ['digital services company India', 'development and marketing agency', 'web app AI services', 'creative agency services'],
});

export default function ServicesPage() {
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }]}
        label="Services"
        title="Services that *build,* *grow* and *amplify.*"
        intro="Development, AI, marketing and content — four specialist teams under one roof, working on the same goal: yours."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/order-service">Start a project</Button>
          <Button href="/portfolio" variant="secondary">
            See our work
          </Button>
        </div>
      </PageHero>

      {categories.map((cat, ci) => {
        const from = categoryFromPrice(cat.slug);
        return (
          <section
            key={cat.slug}
            className={ci % 2 === 0 ? 'theme-white section-y' : 'theme-sand section-y'}
            aria-labelledby={`cat-${cat.slug}`}
          >
            <div className="wrap">
              <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-[auto_1fr_auto] lg:items-end lg:gap-14">
                <span className="t-display text-fg-3 [font-stretch:80%]">{cat.number}</span>
                <div>
                  <h2 id={`cat-${cat.slug}`} className="t-h2">
                    <Link href={`/services/${cat.slug}`} className="stretch-hover hover:text-accent-text">
                      {cat.name}
                    </Link>
                  </h2>
                  <p className="t-lead mt-4 max-w-2xl text-fg-2">{cat.summary}</p>
                </div>
                <div className="flex flex-col items-start gap-3 lg:items-end">
                  {from && <span className="text-sm text-fg-2">From {formatUSD(from)}</span>}
                  <Button href={`/services/${cat.slug}`} variant="secondary" size="sm">
                    Explore {cat.name}
                  </Button>
                </div>
              </div>

              <ul>
                {servicesIn(cat.slug).map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link href={`/services/${s.slug}`} className="group block py-7">
                      <div className="grid grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1.2fr_1.6fr_auto_auto]">
                        <ViewTransition name={`svc-${s.slug}`} share="morph" default="none">
                          <h3 className="t-h3 stretch-hover transition-colors group-hover:text-accent-text">{s.name}</h3>
                        </ViewTransition>
                        <p className="hidden text-fg-2 lg:block">{s.tagline}</p>
                        {priceLabel(s) ? (
                          <span className="hidden whitespace-nowrap text-sm font-semibold lg:block">{priceLabel(s)}</span>
                        ) : (
                          <span className="hidden lg:block" />
                        )}
                        <span className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-[background-color,color,transform] duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-[#001018]">
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </span>
                      </div>
                      {/* Hover: the row opens to reveal the service animation (desktop) */}
                      <div className="hidden grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:grid-rows-[1fr] lg:grid">
                        <div className="overflow-hidden">
                          <div className="grid grid-cols-[1.2fr_1.6fr_auto] gap-6 pt-6">
                            <Illustration name={s.illustration} className="h-40 w-auto text-fg" />
                            <p className="self-center text-fg-2">{s.summary}</p>
                          </div>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-fg-2 lg:hidden">
                        {s.tagline}
                        {priceLabel(s) && (
                          <>
                            {' '}
                            · <span className="font-semibold text-fg">{priceLabel(s)}</span>
                          </>
                        )}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <ProcessSteps />
      <FaqSection faqs={faqGroups.find((g) => g.id === 'process')!.items} title="Before you *start.*" />
      <CtaBand />
      <JsonLd data={offerCatalogJsonLd()} />
    </Page>
  );
}
