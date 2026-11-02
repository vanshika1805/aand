import type { Metadata } from 'next';
import { Suspense } from 'react';
import { whatsappHref } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { Page } from '@/components/layout/Page';
import { ThankYouContent } from '@/components/forms/ThankYouContent';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';

export const metadata: Metadata = pageMetadata({
  title: 'Thank You',
  description: 'Thanks for contacting Arcade Alliance Network.',
  path: '/thank-you',
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <Page>
      <section className="theme-light relative isolate overflow-clip">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50" />
        <div className="wrap flex min-h-[70svh] flex-col justify-center py-20">
          <div className="fade-now mb-10 inline-flex size-20 items-center justify-center rounded-full bg-accent text-[#001018]">
            <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m5 12.5 4.5 4.5L19 7.5" className="a-draw-once" style={{ ['--len' as string]: 24 }} />
            </svg>
          </div>
          <Suspense fallback={<h1 className="t-display">Thank you.</h1>}>
            <ThankYouContent />
          </Suspense>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={whatsappHref('Hi! I just sent a form on your website.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-track="whatsapp_click">
              <SocialIcon name="whatsapp" /> Chat on WhatsApp
            </a>
            <Button href="/portfolio" variant="secondary">
              See our work
            </Button>
            <Button href="/blog" variant="secondary">
              Read the blog
            </Button>
          </div>
        </div>
      </section>
    </Page>
  );
}
