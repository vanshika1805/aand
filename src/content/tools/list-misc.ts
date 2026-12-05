import type { Tool } from './types';

/** D-086: colour palette, MSME late-payment interest, construction cost and YouTube earnings. */

const UPDATED = '2026-11-19';

export const miscTools: Tool[] = [
  {
    slug: 'color-palette-generator',
    group: 'website-marketing',
    name: 'Color Palette Generator',
    title: 'Color palette *generator*',
    seoTitle: 'Color Palette Generator — Shades, Harmonies & Export',
    description: 'Free color palette generator: 50–950 shades from any colour, harmonies and random palettes, with HEX, RGB, HSL, OKLCH, contrast checks and CSS/Tailwind export.',
    keyword: 'color palette generator',
    keywords: ['color palette generator', 'colour palette generator', 'tailwind color generator', 'color shades generator', 'color scheme generator', 'brand color palette'],
    intro: 'Turn one brand colour into a full palette — an even 50–950 shade scale, matching accent colours or a fresh random set — with every code and contrast check ready to copy.',
    question: 'How do I create a colour palette for a website?',
    answer:
      'Start with your brand colour, build a scale of lighter and darker shades for backgrounds, borders and text, then add one or two harmony colours for accents. Check contrast: body text needs at least 4.5:1 against its background (WCAG AA). This tool builds the scale in OKLCH so the steps look even, and exports it as CSS variables or Tailwind tokens.',
    steps: ['Pick or paste your base colour.', 'Choose shades, a harmony or a random palette.', 'Check each colour’s contrast on white and black.', 'Copy the codes or export CSS, Tailwind, SCSS or JSON.'],
    faqs: [
      {
        q: 'What is OKLCH?',
        a: 'A colour space built around how people see lightness, so shades made in it step evenly — unlike HSL, where yellow and blue at the same “lightness” look very different. Modern browsers support oklch() in CSS.',
      },
      { q: 'How many colours should a palette have?', a: 'Usually one brand colour with its shades, one accent, and neutrals for text and backgrounds. More colours make a site harder to keep consistent.' },
      { q: 'Which shade should I use for text?', a: 'One with a contrast ratio of 4.5 or more against its background — the table marks every shade AA, AA large or Fail.' },
    ],
    related: ['color-contrast-checker', 'favicon-generator', 'letterhead-maker', 'website-speed-seo-checker'],
    cta: {
      title: 'Want a brand that *looks the part?*',
      text: 'Our designers create logos, colour systems and full brand kits — and the websites to match.',
      label: 'See branding & design',
      href: '/services/branding-design',
    },
    market: 'Global',
    updated: UPDATED,
    component: 'palette',
    reserve: 'min-h-[36rem]',
  },
  {
    slug: 'msme-interest-calculator',
    group: 'gst-tax-payroll',
    name: 'MSME Delayed Payment Interest Calculator',
    title: 'MSME late payment *interest calculator*',
    seoTitle: 'MSME Interest Calculator — 45-Day Rule, 3× Bank Rate',
    description: 'Work out interest on late payments to MSMEs: the 45-day limit, compound interest at three times the RBI bank rate (17.25% now) and the date payment was due.',
    keyword: 'MSME interest calculator',
    keywords: ['MSME interest calculator', 'MSME 45 days payment rule', 'MSMED Act section 16 interest', 'delayed payment interest MSME', 'MSME late payment interest', 'MSME payment due date'],
    intro: 'If a customer paid your micro or small business late, see the date payment was due and the interest the law says they owe you.',
    question: 'How much interest does a buyer owe for paying an MSME late?',
    answer:
      'If a buyer pays a registered micro or small enterprise after the agreed date — never more than 45 days after accepting the goods or services, or 15 days without a written agreement — it owes compound interest with monthly rests at three times the RBI bank rate. With the bank rate at 5.75%, that is 17.25% a year, under sections 15 and 16 of the MSMED Act, 2006.',
    steps: ['Enter the amount due and the date the buyer accepted the goods or services.', 'Say whether credit days were agreed in writing.', 'Enter the payment date, or leave today’s date.', 'Read the due date, days late and interest owed.'],
    formula: {
      title: 'The rule',
      lines: ['Due date = acceptance date + agreed days (45 at most; 15 without a written agreement)', 'Rate = 3 × RBI bank rate = 3 × 5.75% = 17.25% a year', 'Interest = amount × (1 + rate ÷ 12)^months − amount (monthly rests)'],
      example: ['₹2,50,000 accepted 120 days ago on 45-day terms', '75 days late: 2 full months and 14 days', 'Interest ≈ ₹8,941'],
    },
    faqs: [
      {
        q: 'Who is covered?',
        a: 'Suppliers registered on Udyam as micro or small enterprises. Medium enterprises are not covered, and retail or wholesale traders on Udyam get only priority-sector lending benefits, not this protection.',
      },
      { q: 'Can the buyer deduct this interest for income tax?', a: 'No. Section 23 of the MSMED Act says the interest cannot be deducted when the buyer works out its taxable income.' },
      {
        q: 'What if the buyer still doesn’t pay?',
        a: 'File a case on the MSME Samadhaan portal. The Micro and Small Enterprises Facilitation Council first tries conciliation and then arbitration.',
      },
    ],
    related: ['payment-reminder-letter', 'msme-classification', 'gst-late-fee-calculator', 'gst-invoice-generator'],
    cta: {
      title: 'Chasing payments *by hand?*',
      text: 'We build invoicing software that tracks due dates, sends reminders on WhatsApp and email, and shows who owes what.',
      label: 'See payment reminder software',
      href: '/solutions/invoicing-payment-reminders',
    },
    sources: [
      { name: 'MSME Samadhaan', url: 'https://samadhaan.msme.gov.in/' },
      { name: 'RBI — current rates', url: 'https://www.rbi.org.in/' },
    ],
    market: 'IN',
    updated: UPDATED,
    component: 'msme-interest',
    clientOnly: true,
    reserve: 'min-h-[32rem]',
  },
  {
    slug: 'construction-cost-calculator',
    group: 'business-operations',
    name: 'House Construction Cost Calculator',
    title: 'House construction *cost calculator*',
    seoTitle: 'House Construction Cost Calculator 2026 — India',
    description: 'Estimate house construction cost in India: total cost by area and quality, plus the cement, steel, sand, aggregate and bricks needed at your local rates.',
    keyword: 'construction cost calculator',
    keywords: ['construction cost calculator', 'house construction cost calculator', 'construction cost per sq ft', 'cement calculator', 'steel calculator for house', 'building material calculator'],
    intro: 'Plan your budget before you meet a builder: the total cost for your area and quality, and how much cement, steel, sand, aggregate and bricks the house will need.',
    question: 'How much does it cost to build a house in India?',
    answer:
      'City builders usually quote by built-up area — roughly ₹1,600–1,900 per sq ft for basic construction, ₹2,000–2,500 for standard and ₹2,800 or more for premium in 2026, including labour. A 1,000 sq ft floor at ₹2,200 costs about ₹22 lakh. Materials follow thumb rules: about 0.4 bag of cement and 4 kg of steel per sq ft.',
    steps: ['Enter the built-up area per floor and the number of floors.', 'Choose the quality or enter your builder’s rate.', 'Put in your local material rates.', 'Read the total cost and the material quantities.'],
    formula: {
      title: 'The thumb rules',
      lines: ['Total cost = built-up area × rate per sq ft + extras', 'Per sq ft: cement 0.4 bag, steel 4 kg, sand 0.816 cft, aggregate 0.608 cft, bricks 8'],
      example: ['2 floors × 1,000 sq ft at ₹2,200 per sq ft', 'Cost = 2,000 × ₹2,200 = ₹44,00,000', 'Cement 800 bags · steel 8,000 kg'],
    },
    faqs: [
      { q: 'Is the rate for carpet area or built-up area?', a: 'Builders quote on built-up area — the floor area including the walls. Carpet area is usually 70–80% of it.' },
      { q: 'Do these thumb rules replace a structural design?', a: 'No. They are planning estimates for a typical RCC-framed house; the engineer’s design and bill of quantities decide the real figures.' },
      { q: 'What else adds to the cost?', a: 'Plan approval, soil testing, borewell, boundary wall, gate, interiors and GST on materials and contracts — add them under extras.' },
    ],
    related: ['quotation-maker', 'purchase-order-generator', 'reorder-point-calculator', 'fuel-cost-calculator'],
    cta: {
      title: 'Running *construction projects?*',
      text: 'We build construction software for site progress, material indents, contractor bills and project costs.',
      label: 'See construction ERP',
      href: '/solutions/construction-erp',
    },
    market: 'IN',
    updated: UPDATED,
    component: 'construction',
    reserve: 'min-h-[40rem]',
  },
  {
    slug: 'youtube-earnings-calculator',
    group: 'creators',
    name: 'YouTube Earnings Calculator',
    title: 'YouTube earnings *calculator*',
    seoTitle: 'YouTube Money Calculator — Earnings from Views (2026)',
    description: 'Estimate YouTube earnings from long-form and Shorts views with your RPM or audience mix (US, UK, India and more) — monthly, yearly and views needed for a goal.',
    keyword: 'YouTube money calculator',
    keywords: ['YouTube money calculator', 'YouTube earnings calculator', 'how much do YouTubers earn', 'YouTube RPM calculator', 'YouTube Shorts earnings', 'YouTube income India'],
    intro: 'See what your views could earn from ads — using your own RPM from YouTube Studio, or an estimate from where your viewers are.',
    question: 'How much does YouTube pay per 1,000 views?',
    answer:
      'It depends mostly on where viewers are and the topic. Commonly reported long-form RPMs are around $3–12 per 1,000 views for US, UK, Canadian and Australian audiences and $0.20–1.50 for Indian audiences; Shorts pay far less, often a few cents. RPM is already after YouTube’s share — creators keep 55% of long-form ad revenue. Your exact RPM is in YouTube Studio.',
    steps: ['Enter your monthly long-form and Shorts views.', 'Enter your RPM from YouTube Studio, or your audience split.', 'Adjust the RPM ranges for your niche if you know them.', 'Read the monthly and yearly range, and the views needed for your goal.'],
    formula: {
      title: 'The formula',
      lines: ['Earnings = views ÷ 1,000 × RPM', 'Blended RPM = Σ (share of views from a region × that region’s RPM)'],
      example: ['300,000 long-form views at a $6 RPM (mostly US viewers)', '300 × $6 = $1,800 a month', 'The same views at a $1.20 RPM (mostly Indian viewers): $360'],
    },
    faqs: [
      {
        q: 'What is the difference between RPM and CPM?',
        a: 'CPM is what advertisers pay per 1,000 ad impressions, before YouTube’s share. RPM is what you earn per 1,000 views after YouTube’s share, counting views with no ads too — so RPM is lower, and it is the figure to use.',
      },
      { q: 'Why do Indian views pay less?', a: 'Advertisers pay less to reach audiences in India than in the US or UK, so ad rates — and RPM — are lower, even for the same video.' },
      {
        q: 'How are Shorts paid?',
        a: 'Ad revenue from the Shorts feed is pooled; creators in the Partner Program receive 45% of their allocated share, based on their share of eligible Shorts views in each country.',
      },
    ],
    related: ['youtube-monetization-checker', 'creator-media-kit', 'youtube-tag-extractor', 'youtube-thumbnail-downloader'],
    cta: {
      title: 'Want views that *pay more?*',
      text: 'We grow YouTube channels organically and line up brand deals through our creator network.',
      label: 'See organic growth',
      href: '/services/organic-growth',
    },
    sources: [{ name: 'YouTube Help — YouTube Partner Program', url: 'https://support.google.com/youtube/answer/72851' }],
    market: 'Global',
    updated: UPDATED,
    component: 'yt-earnings',
    reserve: 'min-h-[36rem]',
  },
];
