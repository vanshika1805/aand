import type { Metadata } from 'next';
import Image from 'next/image';
import { site } from '@/content/site';
import { creators, creatorCount, niches } from '@/content/creators';
import { faqGroups } from '@/content/faqs';
import { getService } from '@/content/services';
import { creatorsJsonLd, pageMetadata } from '@/lib/seo';
import { getChannels } from '@/lib/youtube';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { CreatorCard } from '@/components/creators/CreatorCard';
import { CreatorsDirectory } from '@/components/creators/CreatorsDirectory';
import { Counter } from '@/components/motion/Counter';
import { SectionHeading } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ReviewsWall } from '@/components/sections/ReviewsWall';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'Creator Network — Indian YouTube Creators for Brand Campaigns',
  description: `Meet our network of ${creatorCount} Indian YouTube creators in gaming, tech, food, comedy and lifestyle — with live subscriber counts. Run a creator campaign or join.`,
  path: '/creators',
  keywords: ['Indian YouTube creators network', 'gaming creators India', 'creator partnerships India', 'influencer network India'],
});

const creatorBenefits = [
  { title: 'Brand deals', text: 'Sponsorships from brands that fit your audience — negotiated, contracted and paid on time.' },
  { title: 'Editing & thumbnails', text: 'The same editors and designers that work for some of India’s biggest gaming channels.' },
  { title: 'Growth strategy', text: 'Hooks, formats, titles and analytics reviews to grow watch time and subscribers.' },
  { title: 'Collaborations', text: 'Collabs and shout-outs with other creators in the network.' },
];

export default async function CreatorsPage() {
  const channels = await getChannels(creators.map((c) => c.handle));
  const partners = creators.filter((c) => c.tier === 'partner');
  const network = creators.filter((c) => c.tier === 'network');
  const campaignSteps = getService('influencer-marketing')?.process;

  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Creators', path: '/creators' }]}
        label="Creator network"
        title={`${creatorCount} creators. *Real audiences.*`}
        intro={`Gaming, tech, food, comedy, vlogs and lifestyle — ${niches.length} niches, one team that casts, briefs and reports. Brands get authentic reach; creators get deals, editing and growth.`}
        aside={
          <div className="card p-8 md:p-10">
            <p className="t-label text-fg-3">{site.stats.reach.label}</p>
            <p className="t-display mt-4 text-accent-text">
              <Counter value={site.stats.reach.value} compact suffix={site.stats.reach.suffix} />
            </p>
            <p className="mt-4 text-sm text-fg-2">
              Across {site.stats.creatorsInTouch.value.toLocaleString('en-IN')}
              {site.stats.creatorsInTouch.suffix} creators we are in touch with — and still counting.
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/services/influencer-marketing">Run a creator campaign</Button>
          <Button href="/join-creator" variant="secondary">
            Join as a creator
          </Button>
        </div>
      </PageHero>

      <section className="theme-white section-y">
        <div className="wrap">
          <SectionHeading label="Partners" title="Partner *creators*" intro="Long-term partners we produce, edit and run brand campaigns with." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {partners.map((c, i) => (
              <li key={c.handle} className="reveal" style={{ ['--d' as string]: `${(i % 5) * 70}ms` }}>
                <CreatorCard creator={c} stats={channels[c.handle]} large />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading label="Network" title="The *network*" intro="Community creators across niches — ideal for micro-creator campaigns and launches." />
          <div className="mt-12">
            <CreatorsDirectory list={network} channels={channels} />
          </div>
        </div>
      </section>

      <ReviewsWall channels={channels} theme="white" />

      {campaignSteps && (
        <ProcessSteps
          steps={campaignSteps}
          label="For brands"
          title="How a creator campaign *works*"
          intro="From brief to report in as little as 2–4 weeks."
          theme="light"
        />
      )}

      <section className="theme-accent section-y">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading label="For creators" title="Grow with *us.*" intro="Join the network and get the support of a full studio behind your channel." />
            {/* The founder image (D-076, D-077); the source is 627 px wide, so it stays at most ~26rem */}
            {site.founder.portrait && (
              <figure className="reveal w-full max-w-md lg:w-[26rem]">
                <Image
                  src={site.founder.portrait.src}
                  alt={`${site.founder.name}, our ${site.founder.role.toLowerCase()}, ${site.founder.portrait.caption}`}
                  width={site.founder.portrait.width}
                  height={site.founder.portrait.height}
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 28rem, 100vw"
                  className="w-full rounded-[var(--radius-lg)]"
                />
                <figcaption className="mt-3 text-sm text-fg-2">
                  {site.founder.name}, our {site.founder.role.toLowerCase()}, {site.founder.portrait.caption}
                </figcaption>
              </figure>
            )}
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {creatorBenefits.map((b, i) => (
              <li key={b.title} className="reveal rounded-[var(--radius-md)] border border-line p-7" style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="t-label">0{i + 1}</span>
                <h3 className="t-h3 mt-5">{b.title}</h3>
                <p className="mt-3 text-fg-2">{b.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <Button href="/join-creator">Apply to join</Button>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqGroups.find((g) => g.id === 'creators')!.items} title="Creator *FAQ*" />
      <CtaBand title="Let’s put your brand in front of *millions.*" primaryLabel="Run a creator campaign" primaryHref="/order-service?service=influencer-marketing" />
      <JsonLd data={creatorsJsonLd(creators)} />
    </Page>
  );
}
