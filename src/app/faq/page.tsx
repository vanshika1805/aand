import type { Metadata } from 'next';
import { allFaqs, faqGroups } from '@/content/faqs';
import { faqJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { Accordion } from '@/components/ui/Accordion';
import { CtaBand } from '@/components/sections/CtaBand';

export const metadata: Metadata = pageMetadata({
  title: 'FAQ — Process, Timelines & Services',
  description:
    'Answers about Arcade Alliance Network: project timelines, how we work, ownership, international clients, the creator network and careers.',
  path: '/faq',
  keywords: ['Arcade Alliance Network FAQ', 'web development company India questions', 'agency process questions'],
});

export default function FaqPage() {
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'FAQ', path: '/faq' }]}
        label="FAQ"
        title="Questions, *answered.*"
        intro="Straight answers about process, timelines and working with us. Can’t find yours? Ask us on WhatsApp."
      >
        <nav aria-label="FAQ topics" className="flex flex-wrap gap-2">
          {faqGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="chip hover:border-fg hover:text-fg">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {faqGroups.map((group, i) => (
        <section key={group.id} id={group.id} className={i % 2 === 0 ? 'theme-white section-y' : 'theme-sand section-y'}>
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.8fr]">
            <h2 className="t-h2 reveal">{group.title}</h2>
            <Accordion items={group.items} className="reveal" />
          </div>
        </section>
      ))}

      <CtaBand title="Still have a *question?*" primaryLabel="Contact us" primaryHref="/contact" />
      <JsonLd data={faqJsonLd(allFaqs)} />
    </Page>
  );
}
