import type { Metadata } from 'next';
import { Clock, Mail, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { categories, DELIVERY_PROMISE, formatINR, PRICE_INR, products } from '@/content/store';
import { paymentsConfigured } from '@/lib/store/razorpay';
import { ORG_ID, pageMetadata, WEBSITE_ID } from '@/lib/seo';
import { absoluteUrl } from '@/lib/utils';
import { site } from '@/content/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { Storefront } from '@/components/store/Storefront';

const DESCRIPTION = `Ready-to-upload viral Shorts & Reels for just ${formatINR(PRICE_INR)} each. Pick a video, pay online, and get it emailed to you ${DELIVERY_PROMISE}. Editing done — you just post.`;

export const metadata: Metadata = pageMetadata({
  title: `Viral Shorts & Reels Store — ${formatINR(PRICE_INR)} per Video`,
  description: DESCRIPTION,
  path: '/store',
  keywords: [
    'buy reels video',
    'ready to upload reels',
    'viral shorts for sale',
    'cheap reels editing',
    'instagram reels ideas',
    'youtube shorts ready made',
    'done for you reels',
    'reels under 50 rupees',
  ],
});

const faqs = [
  {
    q: `What exactly do I get for ${formatINR(PRICE_INR)}?`,
    a: 'A complete, ready-to-upload short video — edited with captions, cuts and a strong hook, sized 9:16 for Reels and Shorts. You download it and post it. No editing needed on your side.',
  },
  {
    q: 'How and when is the video delivered?',
    a: `After payment, the video is emailed to the address you enter at checkout, ${DELIVERY_PROMISE}. You’ll also get an instant order-confirmation email.`,
  },
  {
    q: 'How do I pay?',
    a: 'Securely through Razorpay — UPI, debit/credit cards and wallets all work. Your email is only used to send the video and the receipt.',
  },
  {
    q: 'Can I ask for changes or a custom video?',
    a: `These are ready-made concepts at a fixed ${formatINR(PRICE_INR)}. For custom edits, branding or bulk packs, reply to your order email or message us — we do custom work too.`,
  },
  {
    q: 'What is the refund policy?',
    a: 'Because these are digital products delivered by email, orders can’t be refunded once the video has been sent. If something is wrong with the file or it doesn’t arrive, contact us and we’ll fix it or resend it.',
  },
  {
    q: 'Can I post these on Instagram and YouTube?',
    a: 'Yes. Each video is yours to upload to your own Instagram Reels, YouTube Shorts and other platforms. Please don’t resell the raw file itself.',
  },
];

function storeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${site.name} — viral video store`,
    description: DESCRIPTION,
    url: absoluteUrl('/store'),
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.title,
          description: p.description,
          category: p.category,
          brand: { '@id': ORG_ID },
          offers: {
            '@type': 'Offer',
            price: PRICE_INR,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: absoluteUrl(`/store#${p.slug}`),
            seller: { '@id': ORG_ID },
          },
        },
      })),
    },
  };
}

export default function StorePage() {
  const paymentsEnabled = paymentsConfigured();
  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Video store', path: '/store' }]}
        label={`${products.length} ready-to-upload videos`}
        title={`Viral Shorts & Reels — *${formatINR(PRICE_INR)}* each.`}
        doodle="underline"
        intro="Hand-edited short videos with hooks, captions and trending cuts — built to stop the scroll. Pick one, pay, and it lands in your inbox ready to post. No editing, no software, no sign-up."
      >
        <ul className="flex flex-wrap gap-2.5 text-sm text-fg-2">
          <li className="chip">
            <Zap size={14} aria-hidden="true" /> Just {formatINR(PRICE_INR)} per video
          </li>
          <li className="chip">
            <Clock size={14} aria-hidden="true" /> Emailed {DELIVERY_PROMISE}
          </li>
          <li className="chip">
            <Sparkles size={14} aria-hidden="true" /> Ready to upload
          </li>
          <li className="chip">
            <ShieldCheck size={14} aria-hidden="true" /> Secure Razorpay checkout
          </li>
        </ul>
      </PageHero>

      {!paymentsEnabled && (
        <div className="theme-white border-y border-line">
          <p className="wrap flex items-center gap-2 py-3 text-sm text-fg-2">
            <Mail size={15} aria-hidden="true" />
            Online payment is being set up. For now, add videos and tap checkout to order by email.
          </p>
        </div>
      )}

      <nav aria-label="Video categories" className="theme-white border-y border-line">
        <ul className="wrap flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <a href={`#${c.slug}`} className="chip hover:border-[var(--line-strong)] hover:text-fg">
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Storefront products={products} categories={categories} paymentsEnabled={paymentsEnabled} />

      <FaqSection faqs={faqs} title="Video store *FAQ*" showAllLink={false} />
      <CtaBand
        title="Need a *custom* video or a bulk pack?"
        text="We make branded, made-to-order Reels and Shorts, plus full creator campaigns across our network. Tell us what you’re posting and we’ll build it around you."
        primaryLabel="Get custom videos"
        primaryHref="/contact"
        whatsappMessage="Hi! I saw your video store and want custom or bulk Reels/Shorts."
      />
      <JsonLd data={storeJsonLd()} />
    </Page>
  );
}
