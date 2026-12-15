'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CONSENT_KEY, GA_ID, isLiveHost } from './Analytics';

/**
 * Browser time zones where we ask before using analytics cookies: the EEA, UK and Switzerland (plus nearby
 * European zones — asking there is harmless) and India (Asia/Kolkata, legacy Asia/Calcutta) for the DPDP Act.
 */
const ASK_TZ = /^(Europe\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|Asia\/(Nicosia|Famagusta|Kolkata|Calcutta)|Arctic\/Longyearbyen)/;

/** Fired by the footer's "Cookie settings" button to show the banner again. */
const OPEN_EVENT = 'aan:consent-open';

/**
 * Asks European visitors before analytics cookies are used (D-061). Everyone else is never asked;
 * anyone can change their choice from "Cookie settings" in the footer. Not modal, never steals focus.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);

    let timer: number | undefined;
    if (isLiveHost(window.location.hostname)) {
      let stored: string | null = null;
      try {
        stored = window.localStorage.getItem(CONSENT_KEY);
      } catch {
        // storage blocked: ask again on each visit rather than assume consent
      }
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
      if (!stored && ASK_TZ.test(zone)) timer = window.setTimeout(reopen, 800);
    }
    return () => {
      window.removeEventListener(OPEN_EVENT, reopen);
      window.clearTimeout(timer);
    };
  }, []);

  const choose = (value: 'granted' | 'denied') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // not remembered; the choice still applies to this visit
    }
    window.gtag?.('consent', 'update', { analytics_storage: value });
    setOpen(false);
  };

  if (!open) return null;
  return (
    <section
      aria-label="Cookie choice"
      className="consent fixed inset-x-4 bottom-4 z-50 rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-lg)] md:inset-x-auto md:bottom-7 md:left-7 md:w-[25rem]"
    >
      <p className="font-semibold text-fg">May we use analytics cookies?</p>
      <p className="mt-1.5 text-sm leading-relaxed text-fg-2">
        Google Analytics tells us which pages help visitors. No ads and no selling of data — and no analytics cookies
        unless you agree.{' '}
        <Link prefetch={false} href="/privacy#cookies" className="font-medium text-fg underline underline-offset-2">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose('granted')} className="btn btn-primary btn-sm flex-1">
          Accept
        </button>
        <button type="button" onClick={() => choose('denied')} className="btn btn-secondary btn-sm flex-1">
          Decline
        </button>
      </div>
    </section>
  );
}

/** Footer button that reopens the banner, so a choice is as easy to change as to make. */
export function ConsentSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}
