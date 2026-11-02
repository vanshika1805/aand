import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getPortfolioKind } from '@/content/portfolio';
import { portfolioImages } from '@/lib/portfolio';
import { cx } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/Section';
import { StickyStack } from '@/components/motion/StickyStack';
import { ScreenFrame } from '@/components/portfolio/ScreenFrames';
import { BrowserMock, PhoneMock } from './frames';
import { MotionToggle } from './MotionToggle';
import { AshokaSite, HaveliSite, MittiMobile, MittiSite, NivaasSite } from './sites';
import { showcaseFonts } from './fonts';

/** Web development hero: the store sample on desktop and phone, its headline edited live in a CMS. */
export function WebHero() {
  return (
    <div className={cx('wh mk-live', showcaseFonts)} data-loop="" data-motion-scope="">
      <BrowserMock
        url="mittiandco.in"
        label="Sample website: an online store for a ceramics studio, with its headline being changed in a content editor"
        live={false}
        className="wh-browser"
      >
        <MittiSite uid="wh" edit />
      </BrowserMock>
      <PhoneMock label="The same store on a phone: a product page with a glaze picker" live={false} className="wh-phone">
        <MittiMobile uid="whm" />
      </PhoneMock>
      <div className="wh-cms" aria-hidden="true">
        <p className="wh-cms-top">
          <span>Home page · Hero</span>
          <span className="wh-state">
            <i />
            <span className="wh-sw">
              <span className="wh-draft">Draft</span>
              <span className="wh-livetag">Live</span>
            </span>
          </span>
        </p>
        <p className="wh-label">Headline</p>
        <p className="wh-input">
          <span className="wh-old">Handmade ceramics from Jaipur.</span>
          <span className="wh-new">Slow-made for fast mornings.</span>
          <i className="wh-caret" />
        </p>
        <div className="wh-actions">
          <span className="wh-prev">Preview</span>
          <span className="wh-pub">
            <span>Publish</span>
            <span className="wh-pub-b">Published</span>
          </span>
          <svg viewBox="0 0 20 22" className="mk-cursor wh-cursor">
            <path d="M2 1.5v16.2l4.3-4 2.9 6.6 2.7-1.2-2.8-6.4h6.1Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <MotionToggle compact className="wh-toggle" />
    </div>
  );
}

interface SiteSample {
  brand: string;
  kind: string;
  name: string;
  where: string;
  url: string;
  label: string;
  brief: string;
  choices: string[];
  type: string;
  palette: string[];
  colors: { bg: string; fg: string; mut: string; acc: string };
  dark?: boolean;
  demo: { href: string; label: string };
  site: ReactNode;
}

const SITES: SiteSample[] = [
  {
    brand: 'mitti',
    kind: 'Online store',
    name: 'Mitti & Co.',
    where: 'Ceramics studio, Jaipur',
    url: 'mittiandco.in',
    label: 'Sample online store for a ceramics studio: the page scrolls to the products and a mug is added to the cart',
    brief: 'A two-person pottery studio taking orders over Instagram messages. The store had to feel handmade and still check out in two taps.',
    choices: [
      'Product tiles in the colour of each glaze, because the glaze is what people buy',
      'Cash on delivery and UPI at checkout, shipping shown before the cart',
      'A soft serif for the voice, a plain sans for prices and sizes',
    ],
    type: 'Fraunces + Archivo',
    palette: ['#b4532a', '#f4ede3', '#2a1e17', '#7f8e64', '#2f5384'],
    colors: { bg: '#ead8c3', fg: '#2a1e17', mut: 'rgb(42 30 23 / 0.7)', acc: '#b4532a' },
    demo: { href: '/solutions/ecommerce-website-development', label: 'Try the e-commerce demo' },
    site: <MittiSite uid="s-mitti" />,
  },
  {
    brand: 'nivaas',
    kind: 'Property portal',
    name: 'nivaas',
    where: 'Brokerage, Lucknow',
    url: 'nivaas.in/buy/gomti-nagar-extension',
    label: 'Sample property portal for Lucknow: search results in a list beside a map, with the selected home highlighted in both',
    brief: 'A brokerage that visits every home before listing it. Buyers search by neighbourhood and budget, and want to see on a map what they are getting.',
    choices: [
      'List and map side by side; the home you look at lights up in both',
      'Price per sq ft and RERA status on every card, not buried in details',
      'Real area names and a Rumi Darwaza line drawing, so it reads as Lucknow',
    ],
    type: 'Bricolage Grotesque + Archivo',
    palette: ['#173a2f', '#c59a4a', '#f7f5ef', '#e8dcc4'],
    colors: { bg: '#173a2f', fg: '#f3efe4', mut: 'rgb(243 239 228 / 0.72)', acc: '#c59a4a' },
    demo: { href: '/solutions/real-estate-listing-portal', label: 'Try the property portal demo' },
    site: <NivaasSite uid="s-nivaas" />,
  },
  {
    brand: 'ashoka',
    kind: 'Manufacturer website',
    name: 'Ashoka Precision',
    where: 'Sheet-metal parts, Noida',
    url: 'ashokaprecision.com',
    label: 'Sample website for a sheet-metal manufacturer: an engineering drawing draws itself, then the page scrolls to capabilities',
    brief: 'A sheet-metal shop whose buyers are purchase engineers comparing three vendors. They want capacity, tolerances and a fast quote — not a slideshow.',
    choices: [
      'The hero is an engineering drawing, drawn line by line',
      'Specs set in monospace, the way they appear on a drawing sheet',
      '“Upload a drawing” replaces the usual contact form',
    ],
    type: 'Archivo Condensed + JetBrains Mono',
    palette: ['#111315', '#ff5b1f', '#a3abb3', '#9fd0f2'],
    colors: { bg: '#16191c', fg: '#eef0f2', mut: '#a3abb3', acc: '#ff5b1f' },
    dark: true,
    demo: { href: '/solutions/corporate-website', label: 'Try the company website demo' },
    site: <AshokaSite uid="s-ashoka" />,
  },
  {
    brand: 'haveli',
    kind: 'Hotel website',
    name: 'Haveli Ananta',
    where: 'Heritage hotel, Udaipur',
    url: 'haveliananta.com',
    label: 'Sample hotel website: a lakeside haveli at dusk, dates are picked and availability checked, then the page scrolls to the rooms',
    brief: 'A heritage hotel paying commission on most of its bookings. The website’s one job is to make booking direct the easy choice.',
    choices: [
      'Dates and guests on the first screen; availability in one tap',
      'The direct-booking saving shown right where the price appears',
      'An illustrated dusk instead of the stock photos every hotel uses',
    ],
    type: 'Instrument Serif + Archivo',
    palette: ['#1b2140', '#e9a23b', '#fbf6ee', '#e5b8a1', '#8a4d6c'],
    colors: { bg: '#232a52', fg: '#fbf1e2', mut: 'rgb(251 241 226 / 0.72)', acc: '#e9a23b' },
    demo: { href: '/solutions/hotel-booking-website', label: 'Try the hotel booking demo' },
    site: <HaveliSite uid="s-haveli" />,
  },
];

function SitePanel({ s, i }: { s: SiteSample; i: number }) {
  return (
    <article
      className="ws-panel"
      style={{ '--pbg': s.colors.bg, '--pfg': s.colors.fg, '--pmut': s.colors.mut, '--pacc': s.colors.acc } as CSSProperties}
    >
      <div className="ws-meta">
        <p className="ws-kicker">
          <span>{String(i + 1).padStart(2, '0')}</span>
          {s.kind} · sample brand
        </p>
        <h3 className="ws-name" data-brand={s.brand}>
          {s.name}
        </h3>
        <p className="ws-where">{s.where}</p>
        <p className="ws-brief">{s.brief}</p>
        <ul className="ws-choices">
          {s.choices.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className="ws-spec">
          <span>
            <small>Type</small>
            {s.type}
          </span>
          <span>
            <small>Colour</small>
            <span className="ws-swatches" aria-hidden="true">
              {s.palette.map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
          </span>
        </div>
        <Link href={s.demo.href} className="ws-link">
          {s.demo.label} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="ws-shot">
        <BrowserMock url={s.url} label={s.label} dark={s.dark}>
          {s.site}
        </BrowserMock>
      </div>
    </article>
  );
}

/** Four sample websites, each designed as a different business (D-064). */
export function WebSamples() {
  return (
    <section className={cx('theme-sand section-y', showcaseFonts)} data-motion-scope="">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Sample sites"
            title="Four businesses, *four different websites.*"
            intro="The brands are made up; the design thinking is the same we bring to client work. Each site starts from who visits and what they came to do."
          />
          <MotionToggle className="reveal shrink-0 self-start md:self-end" />
        </div>
        <div className="mt-14">
          <StickyStack items={SITES.map((s, i) => <SitePanel key={s.brand} s={s} i={i} />)} />
        </div>
      </div>
    </section>
  );
}

/** Real client websites from the portfolio, live today. */
export function RealSites() {
  const sites = portfolioImages(getPortfolioKind('website'));
  if (sites.length === 0) return null;
  return (
    <section className="theme-white section-y">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading label="Client work" title="Real sites, *live today.*" intro="Built by the same team. Hover a screenshot to scroll the page, or open the site itself." />
          <Link href="/portfolio#websites" className="btn btn-secondary reveal shrink-0">
            All website work <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-2">
          {sites.map((item) => (
            <div key={item.title} className="reveal">
              <ScreenFrame item={item} variant="browser" sizes="(min-width: 1024px) 46vw, 92vw" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
