import type { Metadata } from 'next';
import { creators } from '@/content/creators';
import { reviews } from '@/content/reviews';
import { homeFaqs } from '@/content/faqs';
import { getChannels, totalSubscribers } from '@/lib/youtube';
import { pageMetadata } from '@/lib/seo';
import { Page } from '@/components/layout/Page';
import { Hero } from '@/components/sections/Hero';
import { BrandTicker } from '@/components/sections/BrandTicker';
import { Manifesto } from '@/components/sections/Manifesto';
import { KineticBand } from '@/components/sections/KineticBand';
import { ServicesShowcase } from '@/components/sections/ServicesShowcase';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { IndustryStrip } from '@/components/sections/IndustryStrip';
import { ReviewsWall } from '@/components/sections/ReviewsWall';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { StatsSection } from '@/components/sections/StatsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';

// Live creator stats are refreshed once a day (D-009, D-025).
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'Web, App & AI Development Company in India | Arcade Alliance',
  absoluteTitle: true,
  description:
    'Web, app & AI development company in India with an in-house creator-marketing studio: fast websites, apps, AI agents, video editing and influencer campaigns.',
  path: '/',
  keywords: [
    'web development company in India',
    'app development company in India',
    'AI development company India',
    'influencer marketing agency India',
    'video editing services for YouTubers',
    'digital agency Lucknow',
  ],
});

export default async function HomePage() {
  const handles = [...creators.map((c) => c.handle), ...reviews.flatMap((r) => (r.handle ? [r.handle] : []))];
  const channels = await getChannels(handles);
  const total = totalSubscribers(
    Object.fromEntries(Object.entries(channels).filter(([h]) => creators.some((c) => c.handle === h))),
  );

  // Note: no <Suspense> wrappers here on purpose — React streams Suspense content as
  // hidden blocks that need JavaScript to appear, which breaks the no-JS guarantee (D-027).
  return (
    <Page>
      <Hero channels={channels} />
      <BrandTicker />
      <Manifesto channels={channels} />
      <KineticBand />
      <ServicesShowcase />
      <ProductsSection />
      <IndustryStrip />
      <ReviewsWall channels={channels} theme="sand" layout="fan" />
      <ProcessSteps />
      <StatsSection totalSubscribers={total} />
      <FaqSection faqs={homeFaqs} />
      <CtaBand />
    </Page>
  );
}
