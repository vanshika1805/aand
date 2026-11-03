import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { site, whatsappHref } from '@/content/site';
import { faqGroups } from '@/content/faqs';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { ContactForm } from '@/components/forms/ContactForm';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { FaqSection } from '@/components/sections/FaqSection';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us — WhatsApp, Email or Call',
  description: `WhatsApp or call ${site.phone}, email ${site.email}, or send a message — Arcade Alliance Network, Lucknow, replies within 24 hours.`,
  path: '/contact',
  keywords: ['contact Arcade Alliance Network', 'web development company Lucknow contact', 'digital agency contact India'],
});

const methods = [
  { label: 'WhatsApp', value: site.phone, href: whatsappHref(), icon: 'whatsapp' as const, track: 'whatsapp_click', note: 'Fastest reply' },
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: 'mail' as const, track: 'email_click', note: `Reply ${site.responseTime}` },
  { label: 'Phone', value: site.phone, href: site.phoneHref, icon: 'phone' as const, track: 'phone_click', note: 'Call us directly' },
];

export default function ContactPage() {
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Contact', path: '/contact' }]}
        label="Contact"
        title="Let’s *talk.*"
        intro="Tell us about your project, campaign or channel. A real person replies — usually the same day."
      />

      <section className="theme-light pb-[clamp(5rem,11vw,10rem)]">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {methods.map((m, i) => (
              <a
                key={m.label}
                href={m.href}
                target={m.href.startsWith('http') ? '_blank' : undefined}
                rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                data-track={m.track}
                className="spotlight card reveal group flex items-center gap-5 p-6 transition-colors hover:border-accent"
                style={{ ['--d' as string]: `${i * 80}ms` }}
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-2 text-accent-text transition-colors group-hover:bg-accent group-hover:text-[#001018]">
                  {m.icon === 'whatsapp' ? <SocialIcon name="whatsapp" size={20} /> : m.icon === 'mail' ? <Mail size={20} /> : <Phone size={20} />}
                </span>
                <span className="min-w-0">
                  <span className="t-label block text-fg-3">{m.label}</span>
                  <span className="mt-1 block truncate text-lg font-semibold">{m.value}</span>
                  <span className="block text-sm text-fg-3">{m.note}</span>
                </span>
              </a>
            ))}
            <a
              href={site.googleBusiness}
              target="_blank"
              rel="noopener noreferrer"
              data-track="google_business_click"
              className="spotlight card reveal group flex items-center gap-5 p-6 transition-colors hover:border-accent"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-2 text-accent-text transition-colors group-hover:bg-accent group-hover:text-[#001018]">
                <MapPin size={20} />
              </span>
              <span>
                <span className="t-label block text-fg-3">Studio</span>
                <span className="mt-1 block text-lg font-semibold">
                  {site.address.locality}, {site.address.region}
                </span>
                <span className="block text-sm text-fg-3">Find us on Google →</span>
              </span>
            </a>
            <div className="reveal flex flex-wrap gap-2 pt-2">
              {site.socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg-2 hover:border-accent hover:text-accent"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="card reveal p-6 md:p-10">
            <h2 className="t-h3 mb-8">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <FaqSection faqs={faqGroups.find((g) => g.id === 'process')!.items.slice(0, 5)} title="Before you *ask*" />
      <JsonLd data={webPageJsonLd('ContactPage', '/contact', `Contact ${site.name}`)} />
    </Page>
  );
}
