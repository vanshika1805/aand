'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { SITE_URL } from '@/lib/utils';

type Gtag = (command: 'event' | 'config' | 'js' | 'consent', target: string | Date, params?: Record<string, unknown>) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Where the visitor's analytics choice is kept ('granted' | 'denied'). */
export const CONSENT_KEY = 'aan-analytics-consent';

/** Analytics runs only on the live domain (and www), never on localhost or preview URLs (D-061). */
const LIVE_HOST = new URL(SITE_URL).hostname.replace(/^www\./, '');
export const isLiveHost = (host: string) => host === LIVE_HOST || host.endsWith(`.${LIVE_HOST}`);

/**
 * No analytics cookies until the visitor agrees: EEA, UK and Switzerland (GDPR, UK GDPR/PECR, FADP) and
 * India (DPDP Act, 2023 — consent before processing). Other countries are not gated.
 */
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH', 'IN',
];

export function trackEvent(name: string, params?: Record<string, unknown>) {
  window.gtag?.('event', name, params);
}

/**
 * Google Analytics 4 with Consent Mode v2 — loaded only when NEXT_PUBLIC_GA_ID is set and the page is on the
 * live domain. Advertising storage is off everywhere; analytics storage is off in CONSENT_REGIONS until the
 * visitor accepts (ConsentBanner). Also sends click events for WhatsApp / email / phone links (data-track).
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('[data-track], a[href^="https://wa.me"], a[href^="mailto:"], a[href^="tel:"]');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      const name =
        link.getAttribute('data-track') ||
        (href.includes('wa.me') ? 'whatsapp_click' : href.startsWith('mailto:') ? 'email_click' : 'phone_click');
      trackEvent(name, { link_url: href, page_path: window.location.pathname });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <Script id="ga4" strategy="afterInteractive">
      {`(function(){var h=location.hostname,b=${JSON.stringify(LIVE_HOST)};if(h!==b&&h.slice(-b.length-1)!=='.'+b)return;` +
        `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};` +
        `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});` +
        `gtag('consent','default',{analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)},wait_for_update:500});` +
        `try{var c=localStorage.getItem(${JSON.stringify(CONSENT_KEY)});if(c==='granted'||c==='denied')gtag('consent','update',{analytics_storage:c});}catch(e){}` +
        `gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});` +
        `var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+${JSON.stringify(encodeURIComponent(GA_ID))};document.head.appendChild(s);})();`}
    </Script>
  );
}
