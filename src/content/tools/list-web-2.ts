import type { Tool } from './types';

/** D-082: favicon, structured data and crawler files (group: website-marketing). */

const UPDATED = '2026-11-18';

const seoCta = {
  title: 'Want to rank *higher on Google?*',
  text: 'We build fast, search-ready websites with schema, sitemaps and AI-search readiness built in — and run SEO that brings real enquiries.',
  label: 'See web development',
  href: '/services/web-development',
};

export const webTools2: Tool[] = [
  {
    slug: 'favicon-generator',
    group: 'website-marketing',
    name: 'Favicon Generator',
    title: 'Favicon *generator*',
    seoTitle: 'Favicon Generator — ICO, PNG & Apple Icons Free',
    description: 'Make a favicon from letters, an emoji or your logo: favicon.ico, PNGs, Apple touch icon, Android icons and a web manifest in one ZIP, with the HTML to paste.',
    keyword: 'favicon generator',
    keywords: ['favicon generator', 'favicon maker', 'favicon.ico generator', 'apple touch icon', 'website icon generator', 'favicon from text'],
    intro: 'Design the little icon that sits in browser tabs, bookmarks and Google results — then download every size browsers and phones need in one ZIP.',
    question: 'What favicon sizes do I need?',
    answer:
      'A modern site needs a favicon.ico (with 16, 32 and 48 px inside), an SVG icon for browsers that support it, a 180 × 180 apple-touch-icon for iPhones, and 192 and 512 px PNGs listed in a web app manifest for Android. Google Search shows favicons that are a multiple of 48 px square.',
    steps: [
      'Make your icon from letters, an emoji or an uploaded logo.',
      'Pick the shape and colours, and check the tab, Google and phone previews.',
      'Download the ZIP and put the files in your site’s root folder.',
      'Paste the HTML into the <head> of your pages.',
    ],
    faqs: [
      {
        q: 'Why isn’t my favicon showing in Google?',
        a: 'Google needs a favicon that is a multiple of 48 px square, linked from your home page and crawlable. It can take days or weeks to update after Google recrawls the page.',
      },
      {
        q: 'Does a favicon help SEO?',
        a: 'It is not a ranking factor, but it appears next to your result in Google, so a clear, recognisable icon can help more people click.',
      },
      {
        q: 'What is a maskable icon?',
        a: 'An Android icon with extra padding, so the phone can crop it to a circle or rounded square without cutting off your logo. It is included in the ZIP.',
      },
    ],
    related: ['schema-markup-generator', 'robots-txt-generator', 'color-contrast-checker', 'letterhead-maker'],
    cta: seoCta,
    sources: [{ name: 'Google Search Central — favicons', url: 'https://developers.google.com/search/docs/appearance/favicon-in-search' }],
    market: 'Global',
    updated: UPDATED,
    component: 'favicon',
    clientOnly: true,
    reserve: 'min-h-[40rem]',
  },
  {
    slug: 'schema-markup-generator',
    group: 'website-marketing',
    name: 'Schema Markup Generator',
    title: 'Schema markup *generator*',
    seoTitle: 'Schema Markup Generator — JSON-LD for Google',
    description: 'Free JSON-LD schema generator for local businesses, products, FAQs, articles, events, people, breadcrumbs and videos, with Google’s required-field checks.',
    keyword: 'schema markup generator',
    keywords: ['schema markup generator', 'JSON-LD generator', 'structured data generator', 'local business schema', 'FAQ schema generator', 'product schema'],
    intro: 'Fill in a form and get valid JSON-LD structured data to paste into your page, so Google and AI assistants understand your business, products and content.',
    question: 'What is schema markup?',
    answer:
      'Schema markup is structured data, written in the schema.org vocabulary, that describes a page in a form search engines read directly — a business’s address and hours, a product’s price and rating, an event’s date. Google recommends the JSON-LD format, and it can make a page eligible for rich results such as star ratings and event listings.',
    steps: [
      'Choose what the page is about: a business, product, article, event and so on.',
      'Fill in the details — the checks show what Google requires.',
      'Copy the JSON-LD and paste it into that page.',
      'Test it with Google’s Rich Results Test.',
    ],
    faqs: [
      {
        q: 'Where do I paste the JSON-LD?',
        a: 'Anywhere in the page’s HTML, usually the head. In WordPress, use your SEO plugin’s custom schema box or a header-code plugin.',
      },
      {
        q: 'Will schema get me rich results?',
        a: 'It makes a page eligible, not guaranteed: Google decides when to show them, and some types are restricted. FAQ rich results, for example, now appear only for well-known government and health sites.',
      },
      {
        q: 'Does schema help with AI search?',
        a: 'Structured data makes facts like your address, prices and opening hours unambiguous for any system that reads the page, including AI assistants.',
      },
    ],
    related: ['robots-txt-generator', 'llms-txt-generator', 'favicon-generator', 'utm-builder'],
    cta: seoCta,
    sources: [
      { name: 'Google Search Central — structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
      { name: 'schema.org', url: 'https://schema.org/' },
    ],
    market: 'Global',
    updated: UPDATED,
    component: 'schema',
    reserve: 'min-h-[44rem]',
  },
  {
    slug: 'robots-txt-generator',
    group: 'website-marketing',
    name: 'Robots.txt Generator',
    title: 'Robots.txt *generator*',
    seoTitle: 'Robots.txt Generator — With AI Crawler Controls',
    description: 'Make a robots.txt free: block admin and cart pages, add sitemaps, and allow or block AI crawlers such as GPTBot, ClaudeBot and Google-Extended one by one.',
    keyword: 'robots.txt generator',
    keywords: ['robots.txt generator', 'robots.txt', 'block GPTBot', 'block AI crawlers', 'robots.txt for AI', 'robots.txt sitemap'],
    intro: 'Create a correct robots.txt in a minute — keep crawlers out of private pages, point them to your sitemap, and decide which AI bots may read your site.',
    question: 'Should I block AI crawlers in robots.txt?',
    answer:
      'It depends on what you want. Blocking training bots such as GPTBot, ClaudeBot, Google-Extended and CCBot keeps your content out of future model training. Blocking AI search bots such as OAI-SearchBot, Claude-SearchBot or PerplexityBot also stops those assistants citing and linking to your pages. Many businesses block training but allow search.',
    steps: [
      'Enter your website address and choose a starting preset.',
      'List the paths crawlers should skip, and your sitemap.',
      'Allow or block each AI crawler.',
      'Download robots.txt and upload it to your domain’s root.',
    ],
    faqs: [
      {
        q: 'Does robots.txt remove a page from Google?',
        a: 'No — it stops crawling, not indexing. A blocked page can still appear if other sites link to it. To keep a page out of results, use a noindex tag and let Google crawl the page.',
      },
      {
        q: 'Will blocking Google-Extended hurt my Google rankings?',
        a: 'No. Google-Extended only controls use in Gemini models. Google Search uses Googlebot, which this setting does not touch.',
      },
      {
        q: 'Do AI bots obey robots.txt?',
        a: 'OpenAI, Anthropic, Google, Apple and Perplexity say their crawlers respect it. It is a voluntary standard, so some lesser-known bots ignore it.',
      },
    ],
    related: ['llms-txt-generator', 'schema-markup-generator', 'favicon-generator', 'utm-builder'],
    cta: seoCta,
    sources: [
      { name: 'Google — robots.txt introduction', url: 'https://developers.google.com/search/docs/crawling-indexing/robots/intro' },
      { name: 'OpenAI — crawlers', url: 'https://platform.openai.com/docs/bots' },
    ],
    market: 'Global',
    updated: UPDATED,
    component: 'robots',
    props: { mode: 'robots' },
    reserve: 'min-h-[44rem]',
  },
  {
    slug: 'llms-txt-generator',
    group: 'website-marketing',
    name: 'llms.txt Generator',
    title: 'llms.txt *generator*',
    seoTitle: 'llms.txt Generator — Make Your Site AI-Readable',
    description: 'Create an llms.txt file free: a clean markdown summary and link map of your site for ChatGPT, Claude, Perplexity and other AI tools, in the llmstxt.org format.',
    keyword: 'llms.txt generator',
    keywords: ['llms.txt generator', 'llms.txt', 'llms.txt example', 'AI SEO', 'generative engine optimization', 'llms.txt format'],
    intro: 'Write the short, plain summary of your site that AI assistants can read in one go — who you are, the key facts and the pages that matter.',
    question: 'What is llms.txt?',
    answer:
      'llms.txt is a proposed standard (llmstxt.org) for a markdown file at the root of a website. It gives AI tools a short summary — a title, a one-paragraph description and key facts — and a curated list of the most useful pages with notes. It does not replace robots.txt or a sitemap; it complements them.',
    steps: [
      'Enter your site name and a one-paragraph summary.',
      'Add the key facts you want AI assistants to get right.',
      'Add sections of important pages with short notes.',
      'Download llms.txt and upload it to your domain’s root.',
    ],
    faqs: [
      {
        q: 'Do ChatGPT and Google read llms.txt?',
        a: 'It is still a proposal. Some AI tools and developer platforms read it, and it costs nothing to add, but no major search engine has said it uses it for ranking.',
      },
      {
        q: 'What is the “Optional” section?',
        a: 'In the llmstxt.org format, links under an “## Optional” heading are ones a tool can skip when it is short on space.',
      },
      {
        q: 'Should llms.txt list every page?',
        a: 'No — list the pages that answer the questions people ask most: services, pricing, docs and contact. Your sitemap covers the rest.',
      },
    ],
    related: ['robots-txt-generator', 'schema-markup-generator', 'favicon-generator', 'utm-builder'],
    cta: seoCta,
    sources: [{ name: 'llmstxt.org', url: 'https://llmstxt.org/' }],
    market: 'Global',
    updated: UPDATED,
    component: 'robots',
    props: { mode: 'llms' },
    reserve: 'min-h-[44rem]',
  },
];
