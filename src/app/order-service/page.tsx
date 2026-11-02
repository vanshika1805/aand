import type { Metadata } from 'next';
import { categories, servicesIn } from '@/content/services';
import { site, whatsappHref } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { ProjectForm } from '@/components/forms/ProjectForm';
import { SocialIcon } from '@/components/ui/SocialIcon';

export const metadata: Metadata = pageMetadata({
  title: 'Start a Project',
  description:
    'Tell us about your website, app, AI, marketing or content project. A real person replies within 24 hours with next steps and a free consultation.',
  path: '/order-service',
  keywords: ['hire web development company India', 'hire development company India', 'start a project agency'],
});

const steps = [
  { title: 'We reply', text: `A real person reads your brief and replies ${site.responseTime}.` },
  { title: 'Free strategy call', text: 'A 30-minute call to understand goals, budget and timeline. No pressure.' },
  { title: 'Clear proposal', text: 'Scope, timeline and milestones in writing before any work starts.' },
];

export default function OrderServicePage() {
  const groups = categories.map((c) => ({
    label: c.name,
    options: servicesIn(c.slug).map((s) => ({ value: s.slug, label: s.name })),
  }));

  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Start a project', path: '/order-service' }]}
        label="Start a project"
        title="Tell us what you’re *building.*"
        intro="A few quick questions. You get a free consultation and a clear proposal — not a sales sequence."
      />
      <section className="theme-light pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="card reveal p-6 md:p-10">
            <ProjectForm groups={groups} />
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="card reveal p-7">
              <h2 className="t-label text-fg-3">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-[#001018]">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{s.title}</span>
                      <span className="mt-1 block text-sm text-fg-2">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <a
              href={whatsappHref('Hi! I would like to discuss a new project.')}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_click"
              className="card reveal group flex items-center gap-4 p-7 transition-colors hover:border-[#25D366]"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-[#25D366] text-[#062b16]">
                <SocialIcon name="whatsapp" size={22} />
              </span>
              <span>
                <span className="block font-semibold">Prefer WhatsApp?</span>
                <span className="block text-sm text-fg-2">Message us on {site.phone}</span>
              </span>
            </a>
          </aside>
        </div>
      </section>
    </Page>
  );
}
