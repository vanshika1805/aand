import type { Tool } from './types';

const UPDATED = '2026-11-17';

const webCta = {
  title: 'Want a website that *works this hard?*',
  text: 'We design and build fast, accessible, search-ready websites — and set up the tracking that shows what brings customers in.',
  label: 'See web development',
  href: '/services/web-development',
};

export const webTools: Tool[] = [
  {
    slug: 'whatsapp-link-generator',
    group: 'website-marketing',
    name: 'WhatsApp Link Generator',
    title: 'WhatsApp link *generator*',
    seoTitle: 'WhatsApp Link Generator — wa.me Link & QR Code',
    description:
      'Make a WhatsApp click-to-chat link free: any country’s number plus a pre-filled message, as a wa.me link, a QR code and a website button.',
    keyword: 'WhatsApp link generator',
    keywords: ['WhatsApp link generator', 'wa.me link', 'WhatsApp click to chat', 'WhatsApp QR code', 'WhatsApp button for website', 'WhatsApp message link'],
    intro:
      'Let customers message you in one tap. Build a wa.me link with a pre-filled message, get a QR code for print, and copy a button for your website.',
    question: 'How do I create a WhatsApp link?',
    answer:
      'A WhatsApp click-to-chat link is https://wa.me/ followed by the full phone number in international format — country code first, no plus sign, spaces or dashes. Add ?text= and a URL-encoded message to pre-fill the chat. Anyone who opens it gets a chat with you, without saving your number.',
    steps: [
      'Choose the country code and type the WhatsApp number.',
      'Write the message customers will start with.',
      'Copy the link, download the QR code, or copy the website button code.',
      'Test it on your own phone before sharing.',
    ],
    faqs: [
      {
        q: 'Do customers need to save my number?',
        a: 'No. The link opens a chat with your number directly, in the app or on WhatsApp Web.',
      },
      {
        q: 'Does it work with WhatsApp Business?',
        a: 'Yes. wa.me links work with both WhatsApp and WhatsApp Business numbers.',
      },
      {
        q: 'Can I see who clicked my link?',
        a: 'WhatsApp does not report clicks. Add UTM tags to the page that carries the link, or use different messages for different campaigns so you can tell where chats came from.',
      },
      {
        q: 'Can I reply automatically to these chats?',
        a: 'Yes, with the WhatsApp Business Platform. We build WhatsApp AI agents that answer, qualify and book customers around the clock.',
      },
    ],
    related: ['google-review-link-generator', 'utm-builder', 'upi-qr-code-generator', 'color-contrast-checker'],
    cta: {
      title: 'Getting more chats than you *can answer?*',
      text: 'We build WhatsApp AI sales agents that reply instantly, answer questions, qualify leads and book appointments.',
      label: 'See the WhatsApp AI agent',
      href: '/solutions/whatsapp-ai-sales-agent',
    },
    market: 'Global',
    updated: UPDATED,
    component: 'wa-link',
    reserve: 'min-h-[28rem]',
  },
  {
    slug: 'utm-builder',
    group: 'website-marketing',
    name: 'UTM Builder',
    title: 'UTM link *builder*',
    seoTitle: 'UTM Builder — Campaign URL Builder for GA4',
    description:
      'Free UTM builder: add utm_source, utm_medium, utm_campaign, term and content to any link, with presets for WhatsApp, Instagram, email and creator campaigns.',
    keyword: 'UTM builder',
    keywords: ['UTM builder', 'campaign URL builder', 'UTM link generator', 'UTM parameters', 'Google Analytics UTM', 'GA4 UTM'],
    intro:
      'Tag your links so Google Analytics shows which post, creator, ad or WhatsApp message brought each visitor. Pick a preset or fill in your own.',
    question: 'What are UTM parameters?',
    answer:
      'UTM parameters are tags added to a link — utm_source (where: instagram), utm_medium (what kind: social), utm_campaign (which campaign: diwali-sale), plus optional utm_term and utm_content. Google Analytics reads them when someone arrives, so you can see which links bring visitors and sales.',
    steps: [
      'Paste the page address you are linking to.',
      'Pick a preset or fill in source, medium and campaign.',
      'Add content to tell apart two links in the same campaign.',
      'Copy the tagged link and use it in your post, ad or message.',
    ],
    faqs: [
      {
        q: 'Should UTM values be lowercase?',
        a: 'Yes. Analytics treats "Instagram" and "instagram" as two sources. Lowercase with hyphens keeps reports clean; the builder does this for you.',
      },
      {
        q: 'Should I use UTM tags on links inside my own website?',
        a: 'No. Tagging internal links starts a new session and breaks attribution. Use UTMs only on links from outside your site.',
      },
      {
        q: 'Which medium should I use for creator or influencer posts?',
        a: 'Use a consistent value such as "influencer" or "social", the creator’s name in utm_content, and the campaign in utm_campaign.',
      },
    ],
    related: ['whatsapp-link-generator', 'google-review-link-generator', 'color-contrast-checker', 'character-counter'],
    cta: {
      title: 'Not sure which marketing *works?*',
      text: 'We plan and run digital and creator campaigns with tracking set up from day one, so every rupee or dollar is accounted for.',
      label: 'See digital marketing',
      href: '/services/marketing',
    },
    sources: [{ name: 'Google Analytics Help: URL builders', url: 'https://support.google.com/analytics/answer/10917952' }],
    market: 'Global',
    updated: UPDATED,
    component: 'utm',
    reserve: 'min-h-[26rem]',
  },
  {
    slug: 'color-contrast-checker',
    group: 'website-marketing',
    name: 'Colour Contrast Checker',
    title: 'Colour contrast *checker*',
    seoTitle: 'Color Contrast Checker — WCAG AA & AAA',
    description:
      'Free colour contrast checker: the WCAG 2.2 contrast ratio of any text and background colour, AA and AAA pass or fail, and the nearest colour that passes.',
    keyword: 'color contrast checker',
    keywords: ['color contrast checker', 'contrast ratio checker', 'WCAG contrast', 'accessibility color checker', 'ADA color contrast', 'colour contrast checker'],
    intro:
      'Check whether text is readable on its background — the first thing accessibility audits test. See the ratio, the WCAG result, and a fix that passes.',
    question: 'What contrast ratio does WCAG require?',
    answer:
      'WCAG 2.2 level AA needs a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text (24 px, or 18.66 px bold) and for interface parts like icons and input borders. Level AAA needs 7:1 for normal text and 4.5:1 for large text. The ratio runs from 1:1 (no contrast) to 21:1 (black on white).',
    steps: [
      'Enter or pick the text colour and the background colour.',
      'Read the contrast ratio and the AA and AAA results.',
      'If it fails, use the suggested darker or lighter colour.',
      'Copy the colours that pass into your design.',
    ],
    formula: {
      title: 'How the ratio is worked out',
      lines: [
        'Each colour’s relative luminance L is calculated from its red, green and blue values',
        'Ratio = (L of the lighter colour + 0.05) ÷ (L of the darker colour + 0.05)',
      ],
    },
    faqs: [
      {
        q: 'Why does contrast matter beyond accessibility?',
        a: 'Low-contrast text is hard for everyone to read on a phone in sunlight. In the US, missing accessibility basics such as contrast is also a common reason for website accessibility complaints.',
      },
      {
        q: 'Does contrast apply to logos?',
        a: 'No. WCAG exempts logos and brand names, and decorative text that carries no information.',
      },
      {
        q: 'What counts as large text?',
        a: 'At least 24 px regular or about 18.66 px bold (18 pt and 14 pt). Large text only needs 3:1 for AA.',
      },
    ],
    related: ['utm-builder', 'whatsapp-link-generator', 'youtube-thumbnail-downloader', 'character-counter'],
    cta: webCta,
    sources: [{ name: 'W3C — WCAG 2.2', url: 'https://www.w3.org/TR/WCAG22/' }],
    market: 'Global',
    updated: UPDATED,
    component: 'contrast',
    reserve: 'min-h-[26rem]',
  },
  {
    slug: 'google-review-link-generator',
    group: 'website-marketing',
    name: 'Google Review Link Generator',
    title: 'Google review link *generator*',
    seoTitle: 'Google Review Link Generator — Link & QR Code',
    description:
      'Make a direct Google review link and QR code for your business free. Customers land straight on the review box — print a "review us" card for your counter.',
    keyword: 'Google review link',
    keywords: ['Google review link', 'Google review link generator', 'Google review QR code', 'get more Google reviews', 'review us QR code'],
    intro:
      'Send customers straight to the review box on your Google Business Profile. Get the link, a QR code and a printable "review us" card.',
    question: 'How do I get a direct link to my Google reviews?',
    answer:
      'Every business on Google Maps has a Place ID. The link https://search.google.com/local/writereview?placeid= followed by that ID opens the review box directly. Find your Place ID with Google’s free Place ID Finder, or copy the "Ask for reviews" link from your Google Business Profile, and paste either here.',
    steps: [
      'Find your Place ID with Google’s Place ID Finder, or copy your profile’s review link.',
      'Paste it here and add your business name.',
      'Test the link, then copy it or download the QR code.',
      'Print the "review us" card for your counter or packaging.',
    ],
    faqs: [
      {
        q: 'Is it allowed to ask customers for Google reviews?',
        a: 'Yes, asking is fine. Google’s rules forbid offering anything in return for reviews and asking only happy customers (review gating). Ask everyone.',
      },
      {
        q: 'Why is a direct link better than "search us on Google"?',
        a: 'Every extra step loses people. A direct link or QR opens the review box in one tap.',
      },
      {
        q: 'Do more reviews help my local ranking?',
        a: 'Reviews are one of the signals Google uses for local results, alongside relevance, distance and how complete your profile is.',
      },
    ],
    related: ['whatsapp-link-generator', 'utm-builder', 'upi-qr-code-generator', 'color-contrast-checker'],
    cta: {
      title: 'Want to show up in *local search?*',
      text: 'We optimise Google Business Profiles and build local landing pages that bring nearby customers to your door.',
      label: 'See digital marketing',
      href: '/services/marketing',
    },
    sources: [{ name: 'Google: Place IDs and the Place ID Finder', url: 'https://developers.google.com/maps/documentation/places/web-service/place-id' }],
    market: 'Global',
    updated: UPDATED,
    component: 'review-qr',
    reserve: 'min-h-[28rem]',
  },
];
