import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { CareerForm } from '@/components/forms/CareerForm';

export const metadata: Metadata = pageMetadata({
  title: 'Careers — Work With Us (Developers, Editors, Designers)',
  description:
    'Join Arcade Alliance Network as a developer, video editor, designer, writer or marketer — full-time, part-time or freelance, from Lucknow or remotely.',
  path: '/apply-freelancer',
  keywords: ['careers Arcade Alliance Network', 'video editor jobs Lucknow', 'web developer jobs Lucknow', 'freelance video editor India'],
});

const roles = ['Next.js / React developers', 'Mobile app developers', 'AI / automation engineers', 'Video editors & motion designers', 'Thumbnail & graphic designers', 'Writers & social media managers'];

export default function CareersPage() {
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Careers', path: '/apply-freelancer' }]}
        label="Careers"
        title="Do the best work of your *career.*"
        intro="We work with talented people full-time, part-time and freelance — on real products, real campaigns and channels with millions of viewers."
      >
        <ul className="flex max-w-3xl flex-wrap gap-2">
          {roles.map((r) => (
            <li key={r} className="chip">
              {r}
            </li>
          ))}
        </ul>
      </PageHero>
      <section className="theme-light pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap">
          <div className="card reveal mx-auto max-w-4xl p-6 md:p-10">
            <CareerForm />
          </div>
        </div>
      </section>
    </Page>
  );
}
