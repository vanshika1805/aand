'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { trackEvent } from '@/components/layout/Analytics';

const copy: Record<string, { title: string; text: string }> = {
  contact: { title: 'Message received.', text: 'Thanks for reaching out — we will reply within 24 hours.' },
  service: { title: 'Brief received.', text: 'We are reviewing your project and will reply within 24 hours to set up a free strategy call.' },
  creator: { title: 'Application received.', text: 'Welcome aboard (almost)! We review every creator application and will reach out if there is a fit.' },
  career: { title: 'Application received.', text: 'Thanks for your interest in working with us. We read every application and will get back to you.' },
};

/** Type-specific message + GA4 `generate_lead` conversion event. */
export function ThankYouContent() {
  const raw = useSearchParams().get('type') ?? 'contact';
  const known = Object.hasOwn(copy, raw);
  const type = known ? raw : 'contact';
  const content = copy[type]!;

  // D-088: count a lead only for a real form type, and not again when the visitor refreshes the page —
  // otherwise /thank-you?type=anything (or a reload) adds fake conversions to Analytics.
  useEffect(() => {
    if (!known) return;
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === 'reload') return;
    trackEvent('generate_lead', { form_type: type });
  }, [known, type]);

  return (
    <>
      <h1 className="t-display">{content.title}</h1>
      <p className="t-lead mt-6 max-w-2xl text-fg-2">{content.text}</p>
    </>
  );
}
