import Link from 'next/link';
import type { Faq } from '@/content/faqs';
import { faqJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';
import { cx } from '@/lib/utils';

/** FAQ block with FAQPage structured data. */
export function FaqSection({
  faqs,
  title = 'Questions, *answered.*',
  theme = 'white',
  showAllLink = true,
}: {
  faqs: Faq[];
  title?: string;
  theme?: SectionTheme;
  showAllLink?: boolean;
}) {
  return (
    <section className={cx(`theme-${theme}`, 'section-y relative')}>
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading label="FAQ" title={title} doodle="underline" />
          {showAllLink && (
            <Link href="/faq" className="link-underline reveal mt-8 inline-block font-semibold">
              All questions →
            </Link>
          )}
        </div>
        <Accordion items={faqs} className="reveal" />
      </div>
      <JsonLd data={faqJsonLd(faqs)} />
    </section>
  );
}
