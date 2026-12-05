import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Globe, Lock, Sparkles, Zap } from 'lucide-react';
import { countryTools, toolCountries, toolGroups, tools, toolsIn, toolHref } from '@/content/tools';
import { collectionJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { ToolCard, groupIcon } from '@/components/tools/ToolCard';

const DESCRIPTION =
  'Free online tools: VAT, sales tax, salary and GST calculators, invoice makers for the US, UK, Canada, UAE and Australia, plus SEO and YouTube tools. No sign-up.';

export const metadata: Metadata = pageMetadata({
  title: 'Free Online Tools — VAT, Tax, Invoices, SEO & YouTube',
  description: DESCRIPTION,
  path: '/tools',
  keywords: ['free online tools', 'free business tools', 'vat calculator', 'paycheck calculator', 'uk salary calculator', 'canada sales tax calculator', 'uae gratuity calculator', 'invoice generator', 'GST calculator', 'favicon generator', 'YouTube thumbnail downloader', 'free tools for creators'],
});

const faqs = [
  {
    q: 'Are these tools really free?',
    a: 'Yes. Every tool here is free to use with no sign-up, no watermark and no limit on how often you use it.',
  },
  {
    q: 'Is my data uploaded anywhere?',
    a: 'No. The tools run in your browser. Document makers save your business details and drafts on your own device so you don’t retype them; nothing is sent to us.',
  },
  {
    q: 'Can you build a version of a tool for my business?',
    a: 'Yes — that is what we do. Billing software, POS, payroll, websites and creator services are built around how your business works. Tell us what you need.',
  },
  {
    q: 'Who makes these tools?',
    a: 'Arcade Alliance Network, a web, app and AI development company and creator-marketing studio in Lucknow, India, working with businesses and creators in India and worldwide.',
  },
];

export default function ToolsPage() {
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Free tools', path: '/tools' }]}
        label={`${tools.length} free tools`}
        title="Free tools that *do the work.*"
        doodle="underline"
        intro="Calculators, document makers and generators for businesses and creators — free, with no sign-up. They run in your browser, so nothing you type is uploaded."
      >
        <ul className="flex flex-wrap gap-2.5 text-sm text-fg-2">
          <li className="chip">
            <Zap size={14} aria-hidden="true" /> Instant, no sign-up
          </li>
          <li className="chip">
            <Lock size={14} aria-hidden="true" /> Nothing uploaded
          </li>
          <li className="chip">
            <Sparkles size={14} aria-hidden="true" /> Updated for 2026 tax rules
          </li>
        </ul>
      </PageHero>

      <nav aria-label="Tool groups" className="theme-white border-y border-line">
        <ul className="wrap flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]">
          {toolGroups.map((g) => {
            const Icon = groupIcon[g.slug];
            return (
              <li key={g.slug} className="shrink-0">
                <a href={`#${g.slug}`} className="chip hover:border-[var(--line-strong)] hover:text-fg">
                  <Icon size={14} aria-hidden="true" /> {g.name}
                </a>
              </li>
            );
          })}
          <li className="shrink-0">
            <a href="#by-country" className="chip hover:border-[var(--line-strong)] hover:text-fg">
              <Globe size={14} aria-hidden="true" /> By country
            </a>
          </li>
        </ul>
      </nav>

      {toolGroups.map((g, gi) => {
        const list = toolsIn(g.slug);
        if (list.length === 0) return null;
        return (
          <section key={g.slug} id={g.slug} className={`${gi % 2 === 0 ? 'theme-white' : 'theme-sand'} section-y scroll-mt-20`}>
            <div className="wrap">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <SectionHeading label={g.audience} title={g.title} intro={g.intro} />
                <Link href={toolHref(g.slug)} className="link-underline reveal inline-flex shrink-0 items-center gap-1.5 font-semibold">
                  All {g.name.toLowerCase()} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((t, i) => (
                  <li key={t.slug} className="reveal" style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
                    <ToolCard tool={t} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section id="by-country" className={`${toolGroups.length % 2 === 0 ? 'theme-white' : 'theme-sand'} section-y scroll-mt-20`}>
        <div className="wrap">
          <SectionHeading label="Built for local rules" title="Tools by *country*" intro="Tax rates, payslips and invoices follow each country’s own rules. Pick yours to see the tools made for it." />
          <ul className="mt-10 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolCountries.map((c, i) => {
              const list = countryTools(c);
              return (
                <li key={c.market} className="card reveal flex flex-col p-6" style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
                  <h3 className="flex items-center gap-3 text-xl font-[750] tracking-[-0.01em]">
                    <span aria-hidden="true" className="grid h-7 min-w-9 place-items-center rounded-md bg-fg px-1.5 text-[0.7rem] font-[800] tracking-[0.06em] text-bg">
                      {c.market}
                    </span>
                    {c.name}
                  </h3>
                  <ul className="mt-4 grid gap-1.5 text-fg-2">
                    {list.slice(0, 8).map((t) => (
                      <li key={t.slug}>
                        <Link href={toolHref(t.slug)} prefetch={false} className="hover:text-fg hover:underline">
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {list.length > 8 && <p className="mt-2 text-sm text-fg-3">+ {list.length - 8} more in the groups above</p>}
                  <Link href={c.location} prefetch={false} className="link-underline mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold">
                    Software for {c.short} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Free tools *FAQ*" showAllLink={false} />
      <CtaBand
        title="Need it built *into your business?*"
        text="These tools are small pieces of what we build: billing and POS software, payroll, websites, AI agents and creator campaigns — made around how you work."
        primaryLabel="Start a project"
        primaryHref="/order-service"
        whatsappMessage="Hi! I used your free tools and would like something built for my business."
      />
      <JsonLd
        data={collectionJsonLd({
          name: 'Free online tools',
          path: '/tools',
          description: DESCRIPTION,
          items: tools.map((t) => ({ name: t.name, path: toolHref(t.slug) })),
        })}
      />
    </Page>
  );
}
