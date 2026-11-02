import type { Metadata } from 'next';
import { creatorCount } from '@/content/creators';
import { pageMetadata } from '@/lib/seo';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { CreatorForm } from '@/components/forms/CreatorForm';

export const metadata: Metadata = pageMetadata({
  title: 'Join Our Creator Network — Brand Deals, Editing & Growth',
  description: `Apply to join a network of ${creatorCount} Indian YouTube creators: brand sponsorships, professional editing and thumbnails, growth strategy and collaborations.`,
  path: '/join-creator',
  keywords: ['join creator network India', 'YouTuber brand deals India', 'creator management agency', 'influencer network join'],
});

const perks = [
  'Sponsorships from brands that fit your audience',
  'Editing and thumbnails from the team behind top gaming channels',
  'Growth strategy: hooks, formats and analytics',
  'Collaborations with creators across the network',
];

export default function JoinCreatorPage() {
  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Creators', path: '/creators' },
          { name: 'Join', path: '/join-creator' },
        ]}
        label="For creators"
        title="Join the *network.*"
        intro={`Become part of a network of ${creatorCount} creators — and get a full studio behind your channel.`}
      >
        <ul className="grid max-w-2xl gap-3 sm:grid-cols-2">
          {perks.map((p) => (
            <li key={p} className="flex gap-3 text-fg-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </PageHero>
      <section className="theme-light pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap">
          <div className="card reveal mx-auto max-w-4xl p-6 md:p-10">
            <CreatorForm />
          </div>
        </div>
      </section>
    </Page>
  );
}
