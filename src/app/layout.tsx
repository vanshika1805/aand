import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Archivo, Instrument_Serif } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { site } from '@/content/site';
import { SITE_URL } from '@/lib/utils';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { RevealObserver } from '@/components/motion/RevealObserver';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { IntroLoader } from '@/components/layout/IntroLoader';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFab } from '@/components/layout/WhatsAppFab';
import { Analytics } from '@/components/layout/Analytics';
import { ConsentBanner } from '@/components/layout/ConsentBanner';

// One variable font (weight + width axes) for everything, one serif italic for accents (D-015).
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Web, App & AI Development Company in India | Arcade Alliance',
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: { type: 'website', siteName: site.name, locale: site.locale, url: '/' },
  twitter: { card: 'summary_large_image', site: '@Arcadealliance_', creator: '@Arcadealliance_' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: {
      // Google AdSense account ownership (public publisher ID, same on every page)
      'google-adsense-account': 'ca-pub-8854732898999444',
      ...(process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : {}),
    },
  },
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: '#faf9f6',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

// The intro plays every time the home page is loaded or refreshed (D-072). Elsewhere it plays on a
// visitor's first visit only — not on refresh or other pages — and again after 30 days (D-041).
// `?intro` in the URL replays it on any page (for previews). Runs before first paint so it never
// flashes; without JavaScript (noscript), or off the home page with storage blocked, it is skipped.
const introScript =
  "var h=location.pathname==='/';try{var s=localStorage,k='aan-intro',t=+s.getItem(k)||0;if(h||/[?&]intro\\b/.test(location.search)||Date.now()-t>2592e6)s.setItem(k,String(Date.now()));else document.documentElement.classList.add('intro-seen')}catch(e){h||document.documentElement.classList.add('intro-seen')}";

export default function RootLayout({ children }: { children: ReactNode }) {
  // suppressHydrationWarning: the intro script, RevealObserver (and some browser extensions) add classes to <html>.
  return (
    <html lang="en" className={`${archivo.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{'.intro{display:none!important}:root{--intro-delay:0ms!important}'}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[300] rounded-full bg-accent px-5 py-3 font-semibold text-[#001018] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <IntroLoader />
        {/* No site-wide motion provider: components that animate with `m.*` wrap themselves (MotionProvider) */}
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
        <WhatsAppFab />
        <SmoothScroll />
        <RevealObserver />
        <Analytics />
        <ConsentBanner />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
