/**
 * Service catalogue — the single source of truth for /services, every category
 * and service page, the header mega-menu, footer links, sitemap and JSON-LD.
 *
 * Prices are hidden until the owner provides real ones (D-043): leave `priceFrom` null.
 * When real prices arrive, fill `priceFrom` (USD) — cards, service pages and schema show them again.
 * Timelines are typical ranges; adjust freely. See docs/05-CONTENT-GUIDE.md.
 */
import type { Faq } from './faqs';
import { creatorCount } from './creators';

export type CategorySlug = 'development' | 'ai-solutions' | 'marketing' | 'content-creation';

export type IllustrationKey =
  | 'development'
  | 'ai'
  | 'marketing'
  | 'content'
  | 'web'
  | 'app'
  | 'software'
  | 'agents'
  | 'automation'
  | 'custom-ai'
  | 'ai-apps'
  | 'influencer'
  | 'social'
  | 'growth'
  | 'pr'
  | 'ads'
  | 'branding'
  | 'video'
  | 'thumbnail'
  | 'script'
  | 'ugc';

export interface Seo {
  title: string;
  description: string;
  keywords: string[];
}

export interface ServiceCategory {
  slug: CategorySlug;
  name: string;
  number: string;
  h1: string;
  tagline: string;
  summary: string;
  intro: string[];
  reasons: { title: string; text: string }[];
  faqs: Faq[];
  seo: Seo;
  illustration: IllustrationKey;
  updated: string;
}

export interface Service {
  slug: string;
  category: CategorySlug;
  name: string;
  h1: string;
  tagline: string;
  summary: string;
  intro: string[];
  idealFor: string[];
  /** USD "starting at" price; null = not shown anywhere (D-043) */
  priceFrom: number | null;
  priceUnit?: string;
  timeline: string;
  deliverables: { title: string; text: string }[];
  included: string[];
  stackLabel?: string;
  stack: string[];
  process: { title: string; text: string }[];
  faqs: Faq[];
  related: string[];
  /** Related case-study slugs (src/content/work.ts) */
  work?: string[];
  /** Shown in the "Products" section (productised offerings) */
  product?: boolean;
  popular?: boolean;
  seo: Seo;
  illustration: IllustrationKey;
  updated: string;
}

const UPDATED = '2026-11-03';

// ════════════════════════════════════════════════════════════════════
// Categories
// ════════════════════════════════════════════════════════════════════
export const categories: ServiceCategory[] = [
  {
    slug: 'development',
    name: 'Development',
    number: '01',
    h1: 'Web, app & software development company in India',
    tagline: 'Websites, apps and software that are fast, secure and built to scale.',
    summary:
      'Custom websites, mobile apps and business software — designed, engineered and launched by one in-house team in India for clients worldwide.',
    intro: [
      'Arcade Alliance Network is a development company in Lucknow, India, building websites, mobile apps and custom software for startups, growing businesses and creators across India and around the world. One team handles the whole journey — discovery, UX, design, engineering, launch and support — so nothing gets lost between agencies.',
      'We build on modern, proven technology: Next.js and React for the web, React Native and Flutter for mobile, and Node.js, Python and cloud platforms for back ends. Every project ships with clean, documented code that you own, performance and SEO built in from day one, and a clear plan for what happens after launch.',
      'Working with an Indian development partner gives you strong engineering at a fraction of US or European rates, with calls scheduled in your working hours and written updates you can follow asynchronously.',
    ],
    reasons: [
      { title: 'Modern stack', text: 'Next.js, React, React Native, Flutter, Node.js and cloud infrastructure — chosen for speed, security and long-term maintainability.' },
      { title: 'Performance first', text: 'Fast pages and apps convert better and rank higher. We set a performance budget at the start and test against it before launch.' },
      { title: 'End-to-end', text: 'Strategy, design, development, deployment and maintenance under one roof, with one point of contact.' },
    ],
    faqs: [
      { q: 'Why hire a development company in India?', a: 'India has one of the largest pools of experienced engineers in the world. You get high-quality work at a lower cost, and with a structured process, clear documentation and regular demos, distance stops mattering. Our team in Lucknow works with clients in India and abroad.' },
      { q: 'Do I own the code and designs?', a: 'Yes. Once the project is paid for, all source code, designs and accounts are yours. We hand over repositories, credentials and documentation.' },
      { q: 'Can you work with our existing team or codebase?', a: 'Yes. We can take over an existing project after a short code audit, or work alongside your in-house developers on specific features.' },
    ],
    seo: {
      title: 'Software Company in India — Web, App & AI Development',
      description:
        'Software and IT company in Lucknow, India: websites, mobile apps, custom software and AI, built by one in-house team for clients across India and worldwide.',
      keywords: ['software company in India', 'IT services company in India', 'software company in Lucknow', 'IT company in Lucknow', 'web and app development company India', 'best development company in India'],
    },
    illustration: 'development',
    updated: UPDATED,
  },
  {
    slug: 'ai-solutions',
    name: 'AI & Automation',
    number: '02',
    h1: 'AI development company in India — agents, automation and AI apps',
    tagline: 'AI agents, automations and AI-powered products that save hours every week.',
    summary:
      'From chatbots that answer customers around the clock to automations that remove repetitive work and full AI-powered SaaS — practical AI, built and deployed by our team in India.',
    intro: [
      'AI is only useful when it does real work. We help businesses use large language models and machine learning to answer customers, qualify leads, process documents, generate content and make better decisions — with guardrails, measurable results and costs you can predict.',
      'Our AI team builds on the leading models (OpenAI, Anthropic Claude, Google Gemini and open-source models) and connects them to your data and tools: your website, WhatsApp, CRM, help desk, spreadsheets and internal systems. We start with a small, high-impact use case, prove the value, then scale.',
      'Every AI solution includes evaluation and monitoring, human handoff where it matters and data-privacy controls — so you can trust it in front of customers.',
    ],
    reasons: [
      { title: 'Practical first', text: 'We start with the use case that saves the most time or money, not the flashiest demo.' },
      { title: 'Model-agnostic', text: 'OpenAI, Claude, Gemini or open-source — chosen per task for quality, speed, cost and privacy.' },
      { title: 'Safe in production', text: 'Evaluation, monitoring, fallbacks and human handoff keep AI reliable in front of customers.' },
    ],
    faqs: [
      { q: 'What can AI realistically do for my business?', a: 'Common wins: answering customer questions 24/7, qualifying and routing leads, extracting data from documents, drafting content and replies, and automating repetitive back-office steps. We identify the best opportunities in a free consultation.' },
      { q: 'Is my data safe with AI?', a: 'We use providers’ business APIs that do not train on your data, keep sensitive data in your own systems, and add access controls and logging. For strict requirements we deploy self-hosted open-source models.' },
      { q: 'How long until we see results?', a: 'Focused automations and chatbots typically go live in 2–6 weeks, and we measure time saved, response times or conversions from day one.' },
    ],
    seo: {
      title: 'AI Development & AI Solutions Company in India',
      description:
        'AI development company in India: AI agents, chatbots, automation, custom AI and AI apps — practical, secure and measured. Based in Lucknow, serving worldwide.',
      keywords: ['AI development company in India', 'AI solutions company in India', 'AI company in India', 'AI agent development company', 'AI app development company in India', 'generative AI development company'],
    },
    illustration: 'ai',
    updated: UPDATED,
  },
  {
    slug: 'marketing',
    name: 'Marketing & Growth',
    number: '03',
    h1: 'Digital marketing agency in India for brands that want growth',
    tagline: 'Creator campaigns, social media, PR and ads that move real numbers.',
    summary:
      'Influencer campaigns, social media marketing, organic growth, PR, ad production and branding — strategy and execution from one team.',
    intro: [
      'Attention is the scarcest resource online. Our marketing team helps brands earn it — through creators audiences trust, social media people actually engage with, PR that builds credibility and ad creatives designed to stop the scroll.',
      `We are strongest where marketing meets creators. Through our network of ${creatorCount} Indian YouTube creators across gaming, tech, food, comedy and lifestyle, we have run sponsored campaigns for launches such as the Samsung Galaxy S25 Ultra and Epomaker keyboards, and our work has featured brands including Lenskart, Duolingo, Croma, Oppo and Mamaearth.`,
      'Every campaign starts with a measurable goal — reach, engagement, sign-ups or sales — and ends with a clear report on what worked and what we will do next.',
    ],
    reasons: [
      { title: 'Creator-powered', text: 'Direct relationships with creators mean faster campaigns and authentic content.' },
      { title: 'Data-driven', text: 'Every decision tied to analytics: reach, engagement, click-through, cost per result and revenue.' },
      { title: 'Full-funnel', text: 'From awareness (creators, PR) to conversion (ads, landing pages), planned as one system.' },
    ],
    faqs: [
      { q: 'What marketing services do you offer?', a: 'Influencer and creator marketing, social media marketing, organic growth, PR and brand marketing, ad creative production and branding & design — individually or as one combined plan.' },
      { q: 'How soon will we see results?', a: 'Creator and paid campaigns produce reach within days of launch. Organic growth and brand building compound over 60–90 days. You get a progress report every month.' },
      { q: 'Do you work with brands outside India?', a: 'Yes — including international brands reaching Indian audiences through local creators (Samsung and Epomaker campaigns are examples), and social and content work for brands worldwide.' },
    ],
    seo: {
      title: 'Digital Marketing Agency in India — Social, Creators & PR',
      description:
        'Digital marketing agency in India, based in Lucknow: social media marketing, influencer campaigns with Indian YouTubers, ad production, PR and branding.',
      keywords: ['digital marketing agency in India', 'digital marketing company in India', 'digital marketing agency in Lucknow', 'social media marketing agency', 'influencer marketing agency India', 'creator marketing agency'],
    },
    illustration: 'marketing',
    updated: UPDATED,
  },
  {
    slug: 'content-creation',
    name: 'Content & Creative',
    number: '04',
    h1: 'Content creation agency for brands and creators',
    tagline: 'Video editing, thumbnails, scripts and UGC that hold attention.',
    summary:
      'Post-production, VFX, thumbnails, scripts and UGC from an in-house creative team that edits for popular Indian gaming creators.',
    intro: [
      'Content is how brands and creators earn attention every day. Our creative team handles the parts that take the most time and skill — editing, VFX, motion graphics, thumbnails, scripts and UGC — so you can publish more often without lowering the bar.',
      'We edit for popular Indian gaming creators such as TSG Daksh, TSG Ronish and Dante Hindustani, so we know what keeps viewers watching: fast pacing, clear storytelling, sound design and packaging that earns the click.',
      'Brands get the same craft for product videos, ads, social content and launches.',
    ],
    reasons: [
      { title: 'Creator-grade editing', text: 'We edit for creators with millions of subscribers — pacing and retention are in our DNA.' },
      { title: 'In-house team', text: 'Editors, designers and writers working together, with one point of contact.' },
      { title: 'Reliable schedules', text: 'Weekly upload slots and campaign deadlines, planned in advance and delivered on time.' },
    ],
    faqs: [
      { q: 'Do you work with YouTubers as well as brands?', a: 'Yes. Many of our clients are YouTube creators who outsource editing, thumbnails and scripts; brands use the same team for product and social content.' },
      { q: 'What is your turnaround time?', a: 'It depends on length and complexity. Regular creators get a fixed weekly schedule so they never miss an upload slot.' },
      { q: 'How do revisions work?', a: 'Each package includes revision rounds. We share drafts as review links so you can comment on exact frames or lines.' },
    ],
    seo: {
      title: 'Content Creation Company in India — Video, Design & UGC',
      description:
        'Content creation company in India: video editing, VFX, YouTube thumbnails, scripts and UGC for brands and creators, by editors of top gaming YouTubers.',
      keywords: ['content creation companies in India', 'content creation agency', 'content creation company', 'video content creation services', 'content creation agency for startups', 'video editing company in India'],
    },
    illustration: 'content',
    updated: UPDATED,
  },
];

// ════════════════════════════════════════════════════════════════════
// Services
// ════════════════════════════════════════════════════════════════════
export const services: Service[] = [
  // ─── Development ────────────────────────────────────────────────
  {
    slug: 'web-development',
    category: 'development',
    name: 'Web Development',
    h1: 'Website development that loads fast, ranks and converts',
    tagline: 'Fast, SEO-ready websites and web apps that turn visitors into customers.',
    summary:
      'Custom websites, landing pages, e-commerce stores and web apps built with Next.js and React — designed around your customers, engineered for speed and SEO, and easy for your team to update.',
    intro: [
      'Your website is your hardest-working salesperson. We design and develop websites for startups, D2C brands, creators and service businesses that are built to load in under two seconds, rank on Google and make it obvious what to do next — book a call, buy or get in touch.',
      'As a web development company in India working with clients worldwide, we cover everything from a high-converting landing page to a multi-language e-commerce store or a custom web application with dashboards, logins and payments. You get modern, maintainable code — usually Next.js, React and TypeScript — on hosting that scales automatically.',
      'Every build includes technical SEO (clean URLs, metadata, structured data, sitemaps), analytics and a content management system, so your team can edit pages without calling a developer.',
    ],
    idealFor: ['Startups launching or relaunching', 'D2C and e-commerce brands', 'Service businesses that need leads'],
    priceFrom: null,
    timeline: '2–6 weeks',
    deliverables: [
      { title: 'Business websites', text: 'Multi-page company sites with clear messaging, strong calls to action and a CMS your team can use.' },
      { title: 'Landing pages', text: 'Campaign pages built for one goal — fast to launch and easy to A/B test.' },
      { title: 'E-commerce', text: 'Shopify, WooCommerce or custom headless stores with secure payments, inventory and shipping integrations.' },
      { title: 'Web applications', text: 'Portals, dashboards and SaaS products with authentication, roles, payments and APIs.' },
      { title: 'Performance & SEO', text: 'Core Web Vitals, technical SEO, structured data and analytics set up before launch.' },
      { title: 'Care & maintenance', text: 'Updates, backups, security monitoring and small improvements every month.' },
    ],
    included: [
      'Custom design tailored to your brand',
      'Mobile-first, responsive development',
      'Core Web Vitals and speed optimisation',
      'SEO-friendly structure, metadata and sitemap',
      'CMS so you can edit content yourself',
      'Analytics and conversion tracking',
      'SSL, security headers and backups',
      'Launch support and handover documentation',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'WordPress', 'Shopify', 'Sanity', 'Vercel', 'AWS'],
    process: [
      { title: 'Discover', text: 'Goals, audience, competitors and the pages you need — summarised in a one-page brief and sitemap.' },
      { title: 'Design', text: 'Wireframes, then high-fidelity designs for desktop and mobile that you review in the browser.' },
      { title: 'Build & test', text: 'Clean, typed code with weekly demos, tested on real devices, browsers and slow networks.' },
      { title: 'Launch & grow', text: 'Go-live, analytics and SEO checks, plus a support plan to keep improving conversions.' },
    ],
    faqs: [
      { q: 'How long does it take to build a website?', a: 'Most business websites take 2–6 weeks from kickoff to launch. Landing pages can go live in about a week; web apps and large stores are delivered in milestones.' },
      { q: 'Will my website be SEO-friendly?', a: 'Yes. Fast load times, clean URLs, metadata, structured data, sitemaps, mobile responsiveness and analytics are part of every build, not an add-on.' },
      { q: 'Can I update the website myself?', a: 'Yes. We connect a CMS (or the Shopify/WordPress admin) and show your team how to edit pages, posts and products.' },
      { q: 'Do you redesign existing websites?', a: 'Yes. We audit your current site’s speed, SEO and conversions, keep what works and protect your rankings with proper redirects.' },
      { q: 'How much does website development cost in India?', a: 'It depends on the number of pages, the design work, integrations and whether you need e-commerce or logins. A landing page is the smallest project; a business site with a CMS takes 2–6 weeks; stores and web apps take longer. After a short call you get a written proposal with scope, milestones and price.' },
    ],
    related: ['app-development', 'branding-design', 'software-solutions'],
    seo: {
      title: 'Website Development Company in India — Fast, SEO-Ready',
      description:
        'Website development company in India, based in Lucknow: fast, SEO-ready business websites, e-commerce stores and web apps that your team can update.',
      keywords: ['website development company in India', 'web development company', 'website development company in Lucknow', 'website designing company', 'e-commerce website development', 'WordPress and Shopify website development'],
    },
    illustration: 'web',
    updated: UPDATED,
  },
  {
    slug: 'app-development',
    category: 'development',
    name: 'App Development',
    h1: 'Mobile app development for iOS, Android and everything in between',
    tagline: 'Native and cross-platform mobile apps people actually keep using.',
    summary:
      'iOS, Android and cross-platform apps built with React Native, Flutter, Swift and Kotlin — from first prototype to App Store launch and every update after.',
    intro: [
      'Great apps feel simple because a lot of work went into them. We are an app development company in India that designs, builds and launches mobile apps for startups, consumer brands and businesses digitising their operations — with the polish users expect from the apps on their home screen.',
      'Most products ship faster and cost less with cross-platform development (React Native or Flutter), which gives you one codebase for iOS and Android. When an app needs deep hardware access or maximum performance, we build natively in Swift and Kotlin. Either way you get a scalable back end, secure authentication, analytics and push notifications.',
      'We stay with you after launch: App Store and Play Store releases, crash monitoring, feature updates and App Store Optimisation to grow installs.',
    ],
    idealFor: ['Founders building an MVP', 'Brands launching a customer app', 'Businesses digitising operations'],
    priceFrom: null,
    timeline: '8–16 weeks',
    deliverables: [
      { title: 'Cross-platform apps', text: 'One React Native or Flutter codebase for iOS and Android — faster to build and cheaper to maintain.' },
      { title: 'Native iOS & Android', text: 'Swift and Kotlin apps when you need maximum performance or deep device features.' },
      { title: 'UI/UX & prototypes', text: 'Clickable prototypes you can test with real users before production code is written.' },
      { title: 'Back end & APIs', text: 'Secure APIs, databases, authentication, payments and admin panels to run the app.' },
      { title: 'Real-time features', text: 'Chat, live updates, push notifications, offline mode and in-app purchases.' },
      { title: 'Launch & ASO', text: 'Store listings, screenshots, release management and App Store Optimisation.' },
    ],
    included: [
      'Native or cross-platform development',
      'UI/UX design and interactive prototype',
      'Scalable back end and admin panel',
      'Secure authentication and data storage',
      'Push notifications and analytics',
      'Offline support where needed',
      'App Store and Play Store submission',
      'Post-launch support and maintenance',
    ],
    stack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo', 'Firebase', 'Node.js', 'PostgreSQL', 'Supabase', 'AWS'],
    process: [
      { title: 'Discovery & scope', text: 'Users, core features and success metrics — turned into a prioritised MVP scope.' },
      { title: 'Design & prototype', text: 'User flows, UI design and a clickable prototype for early feedback.' },
      { title: 'Build & test', text: 'Sprints with weekly demos, plus automated and real-device testing on iOS and Android.' },
      { title: 'Launch & support', text: 'Store submission, monitoring, analytics and a roadmap for version two.' },
    ],
    faqs: [
      { q: 'How long does app development take?', a: 'Typically 8–16 weeks for a first release. We ship an MVP first so you can learn from real users, then iterate.' },
      { q: 'React Native or Flutter — which is better?', a: 'Both are excellent for cross-platform apps. We recommend one based on your team, existing code, design needs and integrations, and explain the trade-offs in plain language.' },
      { q: 'Will you publish the app to the App Store and Play Store?', a: 'Yes. We prepare store listings, handle review requirements and manage releases under your developer accounts.' },
      { q: 'Do you maintain apps after launch?', a: 'Yes. Monthly plans cover OS updates, bug fixes, monitoring and new features.' },
      { q: 'How much does it cost to make an app in India?', a: 'Cost follows scope: the number of screens, features such as payments, chat or maps, an admin panel, and whether you need iOS and Android. Most apps take 8–16 weeks, and one cross-platform app (React Native or Flutter) usually costs less than two native ones. After a short call you get a written proposal with scope, milestones and price.' },
    ],
    related: ['web-development', 'ai-apps', 'software-solutions'],
    seo: {
      title: 'Mobile App Development Company in India — iOS & Android',
      description:
        'Mobile app development company in India, based in Lucknow: iOS and Android apps in React Native and Flutter, designed, built, published and maintained.',
      keywords: ['mobile app development company in India', 'app development company in India', 'app development company in Lucknow', 'Android app development company', 'iOS app development company', 'Flutter app development company', 'React Native app development company'],
    },
    illustration: 'app',
    updated: UPDATED,
  },
  {
    slug: 'software-solutions',
    category: 'development',
    name: 'Software Solutions',
    h1: 'Custom software development that fits how your business works',
    tagline: 'CRMs, ERPs, dashboards and integrations built around your workflow.',
    summary:
      'Custom software, internal tools, SaaS platforms, APIs and integrations — engineered for reliability and built to scale with your business.',
    intro: [
      'Off-the-shelf software makes you change how you work. Custom software does the opposite. We build CRMs, ERPs, inventory systems, dashboards, customer portals and SaaS platforms for businesses that have outgrown spreadsheets and disconnected tools.',
      'As a custom software development company in India, we work with businesses at home and abroad. You get a dedicated team, a clear architecture, documented code and modern cloud infrastructure on AWS, Google Cloud or Azure — with security considered from the first sprint.',
      'Already have software? We integrate systems through APIs, automate data flows between tools and modernise legacy applications step by step, without stopping your business.',
    ],
    idealFor: ['Companies outgrowing spreadsheets', 'Teams juggling disconnected tools', 'Founders building a SaaS product'],
    priceFrom: null,
    timeline: '8–20 weeks',
    deliverables: [
      { title: 'Business systems', text: 'CRM, ERP, inventory, HR and booking systems designed around your processes.' },
      { title: 'SaaS platforms', text: 'Multi-tenant products with subscriptions, roles, billing and analytics.' },
      { title: 'Dashboards & BI', text: 'Live dashboards that pull data from every tool into one place.' },
      { title: 'APIs & integrations', text: 'Payment gateways, CRMs, ERPs, WhatsApp, email and third-party APIs connected reliably.' },
      { title: 'Cloud & DevOps', text: 'AWS, Google Cloud or Azure infrastructure with CI/CD, monitoring and backups.' },
      { title: 'Modernisation', text: 'Legacy applications rebuilt or migrated step by step — no big-bang downtime.' },
    ],
    included: [
      'Requirements workshop and technical specification',
      'System architecture and database design',
      'Admin panels and role-based access',
      'API development and third-party integrations',
      'Automated tests and code reviews',
      'CI/CD pipelines and cloud deployment',
      'Security best practices and audit logs',
      'Documentation, training and handover',
    ],
    stack: ['Node.js', 'TypeScript', 'Python', 'Next.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'Google Cloud'],
    process: [
      { title: 'Analyse', text: 'Map workflows, users and data; define scope and success metrics in a specification.' },
      { title: 'Architect', text: 'Choose the stack, design the data model and plan integrations and security.' },
      { title: 'Build', text: 'Agile sprints with demos, code review and automated tests.' },
      { title: 'Deploy & scale', text: 'Cloud deployment, monitoring, documentation, training and ongoing support.' },
    ],
    faqs: [
      { q: 'Can you integrate with the tools we already use?', a: 'Yes — CRMs, ERPs, accounting tools, payment gateways, WhatsApp Business, Google Workspace, Microsoft 365 and most software that offers an API.' },
      { q: 'Do you work with clients outside India?', a: 'Yes. We work across time zones with written updates, recorded demos and calls scheduled in your working hours.' },
      { q: 'How do you keep our data secure?', a: 'Role-based access, encryption in transit and at rest, audit logs, regular dependency updates and least-privilege cloud setups. We are happy to sign an NDA before discovery.' },
      { q: 'How much does custom software development cost?', a: 'It depends on the modules, the users and roles, integrations (payment gateways, WhatsApp, accounting tools) and any data migration. Most projects take 8–20 weeks and can start with a smaller first release. After a short call you get a written proposal with scope, milestones and price.' },
    ],
    related: ['web-development', 'ai-automation', 'app-development'],
    seo: {
      title: 'Custom Software Development Company in India',
      description:
        'Custom software development company in India, based in Lucknow: CRMs, ERPs, SaaS platforms, dashboards and integrations built around how you work.',
      keywords: ['custom software development company in India', 'software development company in India', 'ERP software development company', 'SaaS development company in India', 'CRM software development', 'software development company in Lucknow'],
    },
    illustration: 'software',
    updated: UPDATED,
  },

  // ─── AI & Automation ────────────────────────────────────────────
  {
    slug: 'ai-agents',
    category: 'ai-solutions',
    name: 'AI Agents & Chatbots',
    h1: 'AI agents and chatbots that answer, qualify and book — 24/7',
    tagline: 'Support, sales and WhatsApp agents trained on your business.',
    summary:
      'Custom AI agents and chatbots for your website, WhatsApp and internal tools — trained on your content, connected to your systems and handing over to humans when it matters.',
    intro: [
      'An AI agent is a chatbot that can actually do things: look up an order, book an appointment, qualify a lead, create a support ticket or update your CRM. We design and build agents that understand your products and policies, speak in your brand voice and work around the clock.',
      'We deploy agents where your customers already are — your website, WhatsApp Business, Instagram DMs, Slack or your help desk — and connect them to your knowledge with retrieval (RAG), so answers are grounded in your documents rather than guesses.',
      'Every agent ships with guardrails, analytics and human handoff, plus a review dashboard so your team can read conversations, improve answers and measure resolution rates.',
    ],
    idealFor: ['Support teams answering the same questions', 'Sales teams chasing inbound leads', 'Businesses selling on WhatsApp'],
    priceFrom: null,
    timeline: '2–6 weeks',
    deliverables: [
      { title: 'Customer support agents', text: 'Answer FAQs, track orders and resolve common issues instantly, with smooth handoff to your team.' },
      { title: 'Sales & lead agents', text: 'Qualify visitors, recommend products, capture details and book calls into your calendar.' },
      { title: 'WhatsApp & social agents', text: 'Agents on WhatsApp Business, Instagram and Messenger — where many customers prefer to talk.' },
      { title: 'Knowledge base (RAG)', text: 'Answers grounded in your documents, website and policies, with sources.' },
      { title: 'Tools & integrations', text: 'Agents that read and write to your CRM, help desk, calendar, sheets and databases.' },
      { title: 'Analytics & guardrails', text: 'Conversation analytics, safety filters, evaluation tests and cost monitoring.' },
    ],
    included: [
      'Use-case workshop and conversation design',
      'Training on your documents and website',
      'Website widget and/or WhatsApp deployment',
      'CRM, calendar or help-desk integration',
      'Human handoff and escalation rules',
      'Brand voice and safety guardrails',
      'Analytics dashboard',
      'Post-launch tuning from real conversations',
    ],
    stack: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'LangGraph', 'Vector databases', 'WhatsApp Business Platform', 'Next.js', 'Python'],
    process: [
      { title: 'Map conversations', text: 'Collect real customer questions and define what the agent should and should not do.' },
      { title: 'Build & connect', text: 'Connect your knowledge and tools; design prompts, flows and guardrails.' },
      { title: 'Test', text: 'Evaluate against real questions, edge cases and safety tests before launch.' },
      { title: 'Launch & improve', text: 'Deploy, monitor conversations and improve answers every week.' },
    ],
    faqs: [
      { q: 'What is the difference between a chatbot and an AI agent?', a: 'A traditional chatbot follows fixed scripts. An AI agent understands free-form questions, reasons over your knowledge base and takes actions in your tools — booking a call, updating a CRM or creating a ticket.' },
      { q: 'Can the agent work on WhatsApp?', a: 'Yes. We deploy on the official WhatsApp Business Platform as well as websites, Instagram, Messenger and Slack.' },
      { q: 'What if the AI does not know the answer?', a: 'It says so and hands the conversation to a person with the full context. You control which topics it may answer.' },
      { q: 'How much does an AI chatbot cost?', a: 'It depends on the channels (website, WhatsApp, voice), what it learns from, the systems it connects to and your monthly conversations, which set the AI running cost. Most agents go live in 2–6 weeks. After a short call you get a written proposal with the build price and the expected monthly running cost.' },
    ],
    related: ['ai-automation', 'ai-apps', 'web-development'],
    product: true,
    popular: true,
    seo: {
      title: 'AI Chatbot & Agent Development Company in India',
      description:
        'AI chatbot development company in India: AI agents for websites and WhatsApp, trained on your data, linked to your CRM and handing over to your team.',
      keywords: ['chatbot development company in India', 'AI chatbot development company', 'AI agent development company', 'WhatsApp chatbot development', 'AI voice agent', 'customer support chatbot'],
    },
    illustration: 'agents',
    updated: UPDATED,
  },
  {
    slug: 'ai-automation',
    category: 'ai-solutions',
    name: 'AI Automation Workflows',
    h1: 'AI and workflow automation that removes repetitive work',
    tagline: 'Workflows that read, decide and act — so your team does not have to.',
    summary:
      'Automate data entry, document processing, reporting, email triage and hand-offs between your tools with AI-powered workflows that run reliably in the background.',
    intro: [
      'Every business has work that is repetitive but too messy for traditional automation: reading invoices, sorting emails, updating spreadsheets, writing first drafts, copying data between tools. AI changes that. We build workflows that understand unstructured inputs, make simple decisions and pass work along — with people approving anything important.',
      'We use n8n, Make, Zapier or custom Python and Node.js services depending on volume, budget and privacy needs, connected to your email, Google Workspace or Microsoft 365, CRM, accounting software, WhatsApp and databases.',
      'Before we automate, we measure: how many hours a task takes today and what an error costs. That gives you a clear return on investment and tells us which workflow to build first.',
    ],
    idealFor: ['Operations teams drowning in admin', 'Agencies and service businesses', 'Finance and back-office teams'],
    priceFrom: null,
    timeline: '1–4 weeks',
    deliverables: [
      { title: 'Document processing', text: 'Extract data from invoices, forms, contracts and PDFs straight into your systems.' },
      { title: 'Email & ticket triage', text: 'Classify, summarise, route and draft replies to incoming messages.' },
      { title: 'Data sync between tools', text: 'Keep CRM, sheets, accounting and project tools in sync automatically.' },
      { title: 'Reporting on autopilot', text: 'Scheduled reports and summaries delivered to email, Slack or WhatsApp.' },
      { title: 'Content workflows', text: 'Drafts, product descriptions, captions and translations with human review.' },
      { title: 'Human-in-the-loop', text: 'Important steps wait for a person to approve — with full context.' },
    ],
    included: [
      'Process audit and ROI estimate',
      'Workflow design and documentation',
      'Integrations with your existing tools',
      'Error handling, retries and alerts',
      'Human approval steps where needed',
      'Usage and cost monitoring',
      'Team training',
      'Ongoing support options',
    ],
    stack: ['n8n', 'Make', 'Zapier', 'Python', 'Node.js', 'OpenAI', 'Claude', 'Google Workspace', 'Microsoft 365', 'Airtable'],
    process: [
      { title: 'Audit', text: 'List repetitive tasks, time spent and error costs; pick the highest-ROI workflow.' },
      { title: 'Design', text: 'Map triggers, steps, decisions and approvals; agree on success metrics.' },
      { title: 'Build', text: 'Connect your tools, add AI steps and handle errors and edge cases.' },
      { title: 'Run & measure', text: 'Go live with monitoring and a monthly report of hours saved.' },
    ],
    faqs: [
      { q: 'Which tasks are best to automate with AI?', a: 'High-volume tasks with loose rules: data entry from documents, sorting and answering routine emails, generating reports, updating records across tools and first drafts of content.' },
      { q: 'Do I need to change my software?', a: 'Usually not. We connect the tools you already use through their APIs or integration platforms.' },
      { q: 'What happens when the automation makes a mistake?', a: 'Workflows include validation, retries, alerts and human approval for sensitive steps, so errors are caught before they cause problems.' },
    ],
    related: ['ai-agents', 'software-solutions', 'custom-ai'],
    product: true,
    seo: {
      title: 'AI & Business Process Automation Services in India',
      description:
        'AI and business process automation services in India: documents, emails, reports and data entry automated, linked to your tools, measured in hours saved.',
      keywords: ['business process automation services', 'AI automation agency in India', 'workflow automation services', 'RPA company in India', 'AI automation agency', 'business process automation software'],
    },
    illustration: 'automation',
    updated: UPDATED,
  },
  {
    slug: 'custom-ai',
    category: 'ai-solutions',
    name: 'Custom AI Solutions',
    h1: 'Custom AI solutions built on your data',
    tagline: 'Predictive models, computer vision and NLP tailored to your business.',
    summary:
      'Recommendation engines, demand forecasting, computer vision, document intelligence and fine-tuned language models — designed for your data and deployed into your product or operations.',
    intro: [
      'When off-the-shelf AI is not enough, we build models around your data: predicting demand or churn, recommending products, detecting defects in images, classifying documents or adapting a language model to your industry.',
      'We follow a disciplined machine-learning process: understand the decision you want to improve, check the data, build a baseline, measure accuracy honestly and only then deploy — as an API, inside your app or as a dashboard your team uses every day.',
      'Models are monitored after launch for accuracy and drift and retrained as your data grows, so performance holds up in the real world.',
    ],
    idealFor: ['Companies with valuable historical data', 'Products that need personalisation', 'Operations that rely on manual inspection'],
    priceFrom: null,
    timeline: '6–12 weeks',
    deliverables: [
      { title: 'Predictive analytics', text: 'Forecast demand, sales, churn or risk from your historical data.' },
      { title: 'Recommendation engines', text: 'Personalised product and content recommendations that lift engagement.' },
      { title: 'Computer vision', text: 'Image and video recognition for quality checks, counting, OCR and moderation.' },
      { title: 'Natural language processing', text: 'Classification, entity extraction, sentiment and search across your text.' },
      { title: 'Fine-tuned & private LLMs', text: 'Language models adapted to your domain, hosted privately if required.' },
      { title: 'MLOps & monitoring', text: 'Deployment, monitoring, drift detection and retraining pipelines.' },
    ],
    included: [
      'Feasibility study and data audit',
      'Baseline model and success metrics',
      'Model development and evaluation report',
      'Deployment as an API or in-app feature',
      'Results dashboard',
      'Monitoring and retraining plan',
      'Documentation and knowledge transfer',
      'Data-privacy and security review',
    ],
    stack: ['Python', 'PyTorch', 'scikit-learn', 'Hugging Face', 'OpenAI', 'Vertex AI', 'AWS SageMaker', 'FastAPI', 'PostgreSQL', 'Docker'],
    process: [
      { title: 'Frame', text: 'Define the decision to improve and how success will be measured.' },
      { title: 'Data', text: 'Audit, clean and prepare the data; build a simple baseline first.' },
      { title: 'Model', text: 'Train, evaluate and explain results honestly before deployment.' },
      { title: 'Deploy & monitor', text: 'Ship as an API or feature, monitor accuracy and retrain over time.' },
    ],
    faqs: [
      { q: 'How much data do we need for custom AI?', a: 'It depends on the problem. Some projects work with a few thousand records or images; others need more. Our feasibility study checks your data before you invest in building.' },
      { q: 'Should we fine-tune a model or use RAG?', a: 'Most business-knowledge problems are best solved with retrieval (RAG) on top of a strong model. Fine-tuning helps when you need a specific style, format or domain behaviour. We recommend based on tests, not trends.' },
      { q: 'Can the AI run on our own servers?', a: 'Yes. We can deploy open-source models in your cloud or on-premise when privacy or compliance requires it.' },
    ],
    related: ['ai-apps', 'ai-automation', 'software-solutions'],
    product: true,
    popular: true,
    seo: {
      title: 'Machine Learning & Custom AI Development Company',
      description:
        'Machine learning development company in India: predictive analytics, recommendations, computer vision and fine-tuned LLMs built on your own data.',
      keywords: ['machine learning development company in India', 'custom AI solutions for business', 'computer vision development company in India', 'predictive analytics services', 'machine learning development company'],
    },
    illustration: 'custom-ai',
    updated: UPDATED,
  },
  {
    slug: 'ai-apps',
    category: 'ai-solutions',
    name: 'AI-Powered Apps',
    h1: 'AI-powered apps and SaaS products, from idea to launch',
    tagline: 'Full-stack SaaS with AI at the core — built to scale.',
    summary:
      'We design and build AI-native web and mobile products — copilots, smart dashboards, generators and assistants — with user accounts, subscriptions and scalable infrastructure.',
    intro: [
      'Many of the most exciting products today are AI-native: writing assistants, analytics copilots, design generators, tutoring apps and research tools. We help founders and companies turn those ideas into reliable products people pay for.',
      'Our team covers product design, front end, back end and AI engineering, so the AI is part of the product experience — not bolted on. We handle the hard parts: streaming responses, prompt and model management, usage-based billing, rate limits, cost control and evaluation.',
      'We build an MVP fast to test with real users, then scale the architecture as you grow.',
    ],
    idealFor: ['Founders with an AI product idea', 'SaaS companies adding AI features', 'Teams turning internal AI tools into products'],
    priceFrom: null,
    timeline: '8–16 weeks',
    deliverables: [
      { title: 'Product design', text: 'UX for AI: prompts, streaming, editing, history and trust signals.' },
      { title: 'SaaS foundations', text: 'Accounts, teams, roles, subscriptions, usage limits and admin.' },
      { title: 'AI features', text: 'Copilots, generators, summarisation, semantic search and agents inside your product.' },
      { title: 'Model operations', text: 'Prompt versioning, evaluation, caching and fallbacks across providers.' },
      { title: 'Cost control', text: 'Token budgets, caching and model routing to keep margins healthy.' },
      { title: 'Web & mobile', text: 'Next.js web apps and React Native mobile apps from one product team.' },
    ],
    included: [
      'Product discovery and MVP scope',
      'UI/UX design for AI interactions',
      'Full-stack development (web and/or mobile)',
      'Subscriptions and usage-based billing',
      'AI feature development and evaluation',
      'Analytics and product metrics',
      'Scalable cloud deployment',
      'Launch support and iteration roadmap',
    ],
    stack: ['Next.js', 'React Native', 'TypeScript', 'Python', 'OpenAI', 'Claude', 'Gemini', 'Vercel AI SDK', 'PostgreSQL + pgvector', 'Stripe / Razorpay'],
    process: [
      { title: 'Validate', text: 'Sharpen the idea, the users and the one job the AI must do brilliantly.' },
      { title: 'Prototype', text: 'A working prototype to test with real users quickly.' },
      { title: 'Build the MVP', text: 'A production-ready product with accounts, billing and analytics.' },
      { title: 'Launch & scale', text: 'Ship, learn from usage data and scale features and infrastructure.' },
    ],
    faqs: [
      { q: 'Can you build an MVP of my AI startup idea?', a: 'Yes. We scope a focused MVP that proves the core value — typically delivered in 8–16 weeks — then iterate with you based on user feedback.' },
      { q: 'Which payment gateways do you support?', a: 'Stripe for global subscriptions and Razorpay for India are the most common; we can integrate others.' },
      { q: 'How do you control AI running costs?', a: 'We route tasks to the cheapest model that meets quality targets, cache results, set per-user limits and track cost per feature.' },
    ],
    related: ['app-development', 'ai-agents', 'custom-ai'],
    product: true,
    seo: {
      title: 'AI App & SaaS Development Company in India',
      description:
        'AI app development company in India: AI-powered SaaS, copilots, generators and assistants with accounts, billing and scalable infrastructure.',
      keywords: ['AI app development company in India', 'AI SaaS development services', 'build an AI app', 'AI app development cost', 'AI SaaS development company'],
    },
    illustration: 'ai-apps',
    updated: UPDATED,
  },

  // ─── Marketing & Growth ─────────────────────────────────────────
  {
    slug: 'influencer-marketing',
    category: 'marketing',
    name: 'Influencer Marketing',
    h1: 'Influencer marketing with creators audiences actually trust',
    tagline: 'Creator campaigns with gaming, tech, food and lifestyle YouTubers.',
    summary: `We plan, cast and run creator campaigns end to end — brief, creator selection, scripts, approvals, publishing and reporting — with our network of ${creatorCount} Indian YouTube creators.`,
    intro: [
      'People trust people. A product recommended by a creator their audience has watched for years beats a polished advert — especially for gaming, tech, food and lifestyle brands. Arcade Alliance Network is an influencer marketing agency built around a network of Indian YouTube creators, so campaigns move faster and feel genuine.',
      'We have run sponsored integrations for launches such as the Samsung Galaxy S23 Ultra, Galaxy Z Fold 5 and Galaxy S25 Ultra, and for Epomaker mechanical keyboards, with creators like Dante Hindustani, Ausan Gaming, BlazeMG and Musical Gamerz. We handle casting, negotiation, scripting, approvals, scheduling, usage rights and reporting.',
      'Whether you want one hero video from a big creator or a group of micro-creators for launch week, we design the mix for your budget and goal — awareness, app installs, website traffic or sales — and report results in one place.',
    ],
    idealFor: ['Consumer tech and gaming brands', 'International brands entering India', 'Apps and D2C brands launching products'],
    priceFrom: null,
    timeline: 'Live in 2–4 weeks',
    deliverables: [
      { title: 'Creator casting', text: 'Shortlists based on audience fit, engagement and past brand work — not just follower counts.' },
      { title: 'Campaign strategy', text: 'Goals, formats (integrations, dedicated videos, Shorts, Reels), timeline and budget split.' },
      { title: 'Briefs & scripts', text: 'Clear briefs and script reviews that keep the creator’s voice and your key messages.' },
      { title: 'Contracts & usage rights', text: 'Negotiation, deliverables, timelines and rights for reusing content in ads.' },
      { title: 'Launch management', text: 'Approvals, publishing schedule, tracking links, promo codes and live monitoring.' },
      { title: 'Reporting', text: 'Views, engagement, clicks and conversions collected into one report with learnings.' },
    ],
    included: [
      'Campaign strategy and creator mix',
      'Creator shortlist with audience data',
      'Negotiation and contracts',
      'Brief, script and content approvals',
      'Tracking links and promo codes',
      'Publishing schedule management',
      'Content usage rights for ads',
      'End-of-campaign report',
    ],
    stackLabel: 'Channels & tools',
    stack: ['YouTube integrations', 'YouTube Shorts', 'Instagram Reels', 'Live streams', 'UTM tracking', 'Promo codes', 'YouTube Analytics', 'Google Analytics 4'],
    process: [
      { title: 'Brief', text: 'Your product, audience, goal and budget — turned into a campaign plan.' },
      { title: 'Cast', text: 'We shortlist creators with the right audience and negotiate deliverables.' },
      { title: 'Create', text: 'Creators produce the content; we review scripts and cuts against the brief.' },
      { title: 'Launch & report', text: 'Content goes live on schedule; we track results and share a report.' },
    ],
    faqs: [
      { q: 'Which niches do your creators cover?', a: 'Mostly gaming and tech, plus food, vlogs, comedy, education and lifestyle. The creator network page lists every channel.' },
      { q: 'Can you run campaigns for international brands entering India?', a: 'Yes — campaigns for Samsung and Epomaker are examples. We handle local creators, language and culture.' },
      { q: 'How do you measure campaign results?', a: 'With tracking links, promo codes and platform analytics — views, engagement, clicks, installs or sales — reported per creator so you know what to repeat.' },
      { q: 'Do we get rights to reuse creator content in ads?', a: 'Usage rights can be included in creator agreements. We agree the scope (platforms and duration) up front.' },
      { q: 'How much does influencer marketing cost in India?', a: 'It depends on each creator’s audience size and niche, the number of videos or integrations, usage rights for ads and the timeline. We plan the campaign around your budget and shortlist creators who fit it; you approve the creators and the costs before anything goes live.' },
    ],
    related: ['ugc-content', 'social-media-marketing', 'ads-productions'],
    work: ['samsung-galaxy-creator-campaigns', 'epomaker-keyboard-creator-campaign'],
    popular: true,
    seo: {
      title: 'Influencer Marketing Agency in India — YouTube & Gaming',
      description:
        'Influencer marketing agency in India: YouTube promotions with gaming, tech and lifestyle creators — casting, scripts, launch and reporting, as for Samsung.',
      keywords: ['influencer marketing agency in India', 'best influencer marketing agency in India', 'YouTube influencer marketing agency', 'YouTube promotion services', 'gaming influencer marketing', 'influencer marketing agency in Lucknow'],
    },
    illustration: 'influencer',
    updated: UPDATED,
  },
  {
    slug: 'social-media-marketing',
    category: 'marketing',
    name: 'Social Media Marketing',
    h1: 'Social media marketing that builds audiences and drives sales',
    tagline: 'Strategy, content and community management across every platform.',
    summary:
      'Data-driven social media marketing for Instagram, YouTube, LinkedIn, Facebook and X — strategy, content calendars, community management, paid campaigns and monthly reporting.',
    intro: [
      'Posting every day is not a strategy. We build social media programmes around what your audience actually watches and shares, then produce the content, manage the community and run paid campaigns that turn followers into customers.',
      'As a social media marketing agency in India, we work with startups, D2C brands, creators and B2B companies. You get a dedicated manager, a monthly content calendar, in-house designers and editors, and reports that connect social activity to traffic, leads and revenue.',
      'We also manage sponsorships and brand partnerships for creators and coordinate influencer collaborations for brands — one of our specialities.',
    ],
    idealFor: ['Brands that post but do not grow', 'Creators who want sponsorships', 'B2B companies building authority'],
    priceFrom: null,
    timeline: 'Starts in 1–2 weeks',
    deliverables: [
      { title: 'Strategy & targeting', text: 'Who you are for, what they care about and which platforms matter most.' },
      { title: 'Content calendar', text: 'Planned posts, Reels, Shorts and stories that keep your brand consistent.' },
      { title: 'Content production', text: 'Design, video editing and copywriting by our in-house team.' },
      { title: 'Community management', text: 'Replies, DMs and comments handled in your brand voice.' },
      { title: 'Paid social', text: 'Meta, YouTube and LinkedIn campaigns optimised for leads and sales.' },
      { title: 'Analytics & reporting', text: 'Monthly reports on reach, engagement, traffic and conversions.' },
    ],
    included: [
      'Brand and competitor analysis',
      'Platform strategy and content pillars',
      'Monthly content calendar',
      'Design and short-form video editing',
      'Captions and hashtag research',
      'Community management',
      'Sponsorship and partnership coordination',
      'Monthly performance report',
    ],
    stackLabel: 'Platforms',
    stack: ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'X (Twitter)', 'Meta Ads', 'YouTube Ads', 'LinkedIn Ads'],
    process: [
      { title: 'Brand analysis', text: 'Audit your accounts, competitors and audience.' },
      { title: 'Strategy', text: 'Content pillars, formats, posting cadence and KPIs.' },
      { title: 'Create', text: 'Design, edit and write content in monthly batches.' },
      { title: 'Manage & optimise', text: 'Publish, engage, run ads and improve based on data.' },
    ],
    faqs: [
      { q: 'Which platforms should my business be on?', a: 'The ones your customers use. For most consumer brands that means Instagram and YouTube; for B2B, LinkedIn. We recommend after an audit rather than spreading you thin.' },
      { q: 'Do you create the content as well?', a: 'Yes. Our in-house designers, video editors and writers produce the posts, Reels and Shorts.' },
      { q: 'When will we see results?', a: 'Engagement usually improves in the first month; follower growth, traffic and leads compound over 60–90 days.' },
    ],
    related: ['organic-growth', 'influencer-marketing', 'ads-productions'],
    work: ['creator-editing-and-growth'],
    seo: {
      title: 'Social Media Marketing Agency in India',
      description:
        'Social media marketing agency in India, based in Lucknow: strategy, content, community management and paid campaigns for Instagram, YouTube and LinkedIn.',
      keywords: ['social media marketing agency in India', 'social media management services', 'best social media marketing company in India', 'social media marketing agency in Lucknow', 'Instagram marketing agency'],
    },
    illustration: 'social',
    updated: UPDATED,
  },
  {
    slug: 'organic-growth',
    category: 'marketing',
    name: 'Organic Social Growth',
    h1: 'Organic YouTube and Instagram growth — real followers, real engagement',
    tagline: 'Grow authentically, without bought followers or bots.',
    summary:
      'Grow your Instagram, YouTube and social following organically with content strategy, hooks, keyword and hashtag research, engagement routines and creator collaborations.',
    intro: [
      'Bought followers do not buy anything. We grow accounts the sustainable way: content people want to share, packaged so platforms want to show it — sharper hooks, better formats, smart keywords and hashtags, consistent posting and genuine community engagement.',
      'We help creators and brands grow on YouTube and Instagram by analysing what already works, doubling down on it and testing new formats every month. Collaborations with creators in our network add a growth multiplier you cannot get from ads.',
      'It is the most cost-effective way to build an audience you own — and it makes every future campaign cheaper.',
    ],
    idealFor: ['Creators stuck at a plateau', 'Brands building an owned audience', 'Founders growing a personal brand'],
    priceFrom: null,
    timeline: 'Monthly plan',
    deliverables: [
      { title: 'Growth strategy', text: 'A plan based on your analytics, niche and competitors.' },
      { title: 'Hooks & formats', text: 'Titles, thumbnails, first-three-second hooks and formats that earn watch time.' },
      { title: 'Keyword & hashtag research', text: 'Discoverability on Instagram, YouTube search and Shorts.' },
      { title: 'Engagement routines', text: 'Community building that turns viewers into fans.' },
      { title: 'Creator collaborations', text: 'Collabs and shout-outs with creators in our network.' },
      { title: 'Monthly experiments', text: 'Test, measure and keep what works — reported every month.' },
    ],
    included: [
      'Account and analytics audit',
      'Content and format strategy',
      'Hook, title and caption optimisation',
      'Keyword and hashtag research',
      'Posting schedule',
      'Community engagement plan',
      'Collaboration outreach',
      'Monthly growth report',
    ],
    stack: ['YouTube Studio', 'Instagram Insights', 'YouTube Shorts', 'Instagram Reels', 'Keyword research tools', 'Analytics dashboards'],
    process: [
      { title: 'Audit', text: 'Find what already works in your analytics.' },
      { title: 'Plan', text: 'Formats, topics, hooks and posting cadence.' },
      { title: 'Execute', text: 'Publish, engage and collaborate consistently.' },
      { title: 'Review', text: 'Monthly report, new experiments, repeat.' },
    ],
    faqs: [
      { q: 'Do you buy followers or use bots?', a: 'Never. Fake followers damage reach and trust. All growth comes from content, discoverability and real engagement.' },
      { q: 'How fast can I grow organically?', a: 'It depends on your niche and starting point. Most accounts see better reach within the first month and compounding growth over 60–90 days of consistent execution.' },
      { q: 'Do you work with creators as well as brands?', a: 'Yes — many of our clients are YouTube creators who want to grow their channel, improve retention and land sponsorships.' },
    ],
    related: ['social-media-marketing', 'gfx-thumbnail-design', 'vfx-video-editing'],
    work: ['creator-editing-and-growth'],
    seo: {
      title: 'YouTube & Instagram Growth Services — Organic, No Bots',
      description:
        'Organic YouTube and Instagram growth services in India: channel management, YouTube SEO, hooks, formats, hashtags and creator collabs. No bots, ever.',
      keywords: ['Instagram growth service India', 'YouTube channel management services', 'YouTube channel growth service', 'YouTube SEO services', 'organic social media growth'],
    },
    illustration: 'growth',
    updated: UPDATED,
  },
  {
    slug: 'pr-brand-marketing',
    category: 'marketing',
    name: 'PR & Brand Marketing',
    h1: 'PR and brand marketing that builds trust before the sale',
    tagline: 'Press, positioning and reputation for startups and growing brands.',
    summary:
      'Brand positioning, press releases, media relations, launch communications, thought leadership and reputation management for startups and growing companies.',
    intro: [
      'People buy from brands they have heard of and trust. PR and brand marketing create that familiarity: the right story, told in the right places, by the right people — journalists, creators and your own leaders.',
      'We help startups and growing companies in India and abroad clarify their positioning, announce launches and funding, earn coverage, build founder thought leadership on LinkedIn and protect their reputation when something goes wrong.',
      'Because we also run creator campaigns, your PR moments can reach audiences through both media and creators — a combination most PR agencies cannot offer.',
    ],
    idealFor: ['Startups announcing launches or funding', 'Founders building a public profile', 'Brands repositioning or recovering trust'],
    priceFrom: null,
    timeline: '2–4 weeks per campaign',
    deliverables: [
      { title: 'Brand positioning', text: 'Messaging, story and differentiation that make you memorable.' },
      { title: 'Press releases', text: 'Newsworthy announcements written and distributed to the right outlets.' },
      { title: 'Media relations', text: 'Pitching journalists, podcasts and publications for coverage.' },
      { title: 'Launch communications', text: 'Product and funding launches coordinated across PR, social and creators.' },
      { title: 'Thought leadership', text: 'Founder LinkedIn content, articles and speaking opportunities.' },
      { title: 'Reputation management', text: 'Monitoring, response plans and crisis communication.' },
    ],
    included: [
      'Brand and reputation audit',
      'Positioning and messaging framework',
      'Press release writing',
      'Media list and outreach',
      'Launch plan across PR, social and creators',
      'Founder thought-leadership content',
      'Monitoring and crisis playbook',
      'Coverage report',
    ],
    stackLabel: 'Industries',
    stack: ['Technology', 'Gaming', 'D2C & retail', 'Fintech', 'Healthcare', 'Education', 'Entertainment', 'Hospitality'],
    process: [
      { title: 'Brand audit', text: 'How you are perceived today, by whom, and why.' },
      { title: 'Strategy', text: 'Story, messages, channels and calendar.' },
      { title: 'Execute', text: 'Releases, pitches, content and creator moments.' },
      { title: 'Monitor & refine', text: 'Track coverage and sentiment; adjust the plan.' },
    ],
    faqs: [
      { q: 'Can you guarantee press coverage?', a: 'No honest PR agency can guarantee coverage — journalists decide. We maximise your chances with genuinely newsworthy angles, good timing and targeted outreach, and we report every pitch and result.' },
      { q: 'Do you handle crisis communication?', a: 'Yes. We prepare response plans and help you communicate quickly and clearly when issues arise.' },
      { q: 'Is PR useful for early-stage startups?', a: 'Yes — for launches, funding announcements and founder visibility, PR builds credibility with customers, investors and future hires.' },
    ],
    related: ['branding-design', 'influencer-marketing', 'social-media-marketing'],
    seo: {
      title: 'PR Agency for Startups in India — PR & Brand Marketing',
      description:
        'PR agency for startups in India: positioning, press releases and distribution, media relations, launch PR and reputation management for growing brands.',
      keywords: ['PR agency for startups in India', 'PR agency in India', 'press release distribution services', 'brand marketing agency', 'PR agency in Lucknow'],
    },
    illustration: 'pr',
    updated: UPDATED,
  },
  {
    slug: 'ads-productions',
    category: 'marketing',
    name: 'Ad Productions',
    h1: 'Ad film and video ad production that stops the scroll',
    tagline: 'Performance creatives for Meta, YouTube and short-form platforms.',
    summary:
      'Video ads, UGC-style ads, motion graphics and display creatives produced for Meta, YouTube, Google and short-form platforms — in every size, with variations for A/B testing.',
    intro: [
      'Your ads are only as good as their first three seconds. We produce ad creatives built for performance: strong hooks, clear product moments, captions for silent viewing and a call to action that matches the landing page.',
      'From scripting and storyboarding to shooting, editing, motion graphics and resizing, our team delivers complete ad packages — multiple hooks, lengths and aspect ratios — so your media buyers can test what works and scale the winners.',
      'Because we work with creators every day, we can also produce UGC-style and creator-led ads that feel native to the feed.',
    ],
    idealFor: ['Brands running paid social', 'Apps chasing installs', 'Media buyers who need fresh creatives'],
    priceFrom: null,
    timeline: '1–3 weeks',
    deliverables: [
      { title: 'Video ad production', text: 'Scripted, shot and edited ads designed to grab attention in the first three seconds.' },
      { title: 'UGC & creator ads', text: 'Authentic, creator-led ads that perform on Reels and Shorts.' },
      { title: 'Motion graphics ads', text: 'Animated product and explainer ads — no shoot required.' },
      { title: 'Display & static creatives', text: 'Banners and static ads in every size your campaigns need.' },
      { title: 'Variations for testing', text: 'Multiple hooks, lengths and formats for A/B testing.' },
      { title: 'Performance iteration', text: 'Learn from results and produce the next round of winners.' },
    ],
    included: [
      'Creative strategy and hook ideas',
      'Scriptwriting and storyboarding',
      'Production or creator sourcing',
      'Editing, captions and sound design',
      'Motion graphics',
      'All aspect ratios (9:16, 1:1, 4:5, 16:9)',
      'Hook and length variations',
      'Revision rounds',
    ],
    stack: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Figma', 'Meta Ads', 'YouTube Ads', 'Google Ads', 'CapCut'],
    process: [
      { title: 'Discovery', text: 'Product, audience, offer and what has worked before.' },
      { title: 'Creative development', text: 'Hooks, scripts and storyboards for approval.' },
      { title: 'Production', text: 'Shoot or source footage, edit, animate and resize.' },
      { title: 'Test & scale', text: 'Launch variations, read the results and produce the next winners.' },
    ],
    faqs: [
      { q: 'Do you also run the ads?', a: 'We focus on creative production and can work with your media buyer, or manage paid social as part of our social media marketing service.' },
      { q: 'How quickly can you deliver ads?', a: 'Typically 1–3 weeks, depending on whether a shoot or creators are needed. Motion-graphics ads are the fastest.' },
      { q: 'Which formats do you deliver?', a: 'Every aspect ratio and length your platforms need: 9:16 for Reels and Shorts, 1:1 and 4:5 for feeds, 16:9 for YouTube.' },
    ],
    related: ['ugc-content', 'vfx-video-editing', 'social-media-marketing'],
    seo: {
      title: 'Ad Film & Video Ad Production Company in India',
      description:
        'Ad film and video ad production company in India: video ads, UGC ads, motion graphics and display creatives for Meta, YouTube and Reels, ready to test.',
      keywords: ['ad film production house', 'video ad production company', 'video production company in India', 'ad film production house in Lucknow', 'performance creative agency'],
    },
    illustration: 'ads',
    updated: UPDATED,
  },
  {
    slug: 'branding-design',
    category: 'marketing',
    name: 'Branding & Design',
    h1: 'Branding, logo and graphic design that make you impossible to ignore',
    tagline: 'Logos, identities and design systems with personality.',
    summary:
      'Logo design, visual identity, brand guidelines, social templates and marketing collateral — a complete, consistent brand system for startups, creators and businesses.',
    intro: [
      'A strong brand makes every other piece of marketing work harder. We create visual identities that are distinctive, flexible and easy to use — from the logo and colour palette to typography, illustration style, motion and templates.',
      'We work with startups launching their first brand, businesses outgrowing an old identity and creators turning a channel into a brand. Every project ends with clear guidelines and ready-to-use files, so your brand looks consistent everywhere — website, social, packaging and pitch decks.',
      'Need the brand to move? Our motion designers add logo animations, intros and social templates that bring the identity to life on video.',
    ],
    idealFor: ['Startups launching their first brand', 'Businesses outgrowing an old identity', 'Creators turning a channel into a brand'],
    priceFrom: null,
    timeline: '3–6 weeks',
    deliverables: [
      { title: 'Logo & identity', text: 'A distinctive logo with versions for every size and background.' },
      { title: 'Brand guidelines', text: 'Colours, typography, voice and usage rules in one guide.' },
      { title: 'Visual systems', text: 'Icons, illustration style, patterns and photography direction.' },
      { title: 'Social templates', text: 'Post, story and thumbnail templates your team can reuse.' },
      { title: 'Collateral', text: 'Business cards, letterheads, decks and packaging.' },
      { title: 'Motion branding', text: 'Logo animations, intros and lower-thirds for video.' },
    ],
    included: [
      'Brand discovery workshop',
      'Moodboards and creative directions',
      'Logo design with revision rounds',
      'Colour and typography system',
      'Brand guidelines document',
      'Social media templates',
      'Stationery and collateral design',
      'All source and export files',
    ],
    stack: ['Figma', 'Adobe Illustrator', 'Photoshop', 'After Effects', 'Blender'],
    process: [
      { title: 'Discover', text: 'Your audience, values, competitors and ambitions.' },
      { title: 'Explore', text: 'Moodboards and two or three creative directions.' },
      { title: 'Refine', text: 'Develop the chosen direction into a full identity.' },
      { title: 'Deliver', text: 'Guidelines, templates and every file you need.' },
    ],
    faqs: [
      { q: 'How long does branding take?', a: 'Typically 3–6 weeks from discovery to final files.' },
      { q: 'Will I own the logo and files?', a: 'Yes. You receive full ownership and all source files once the project is complete.' },
      { q: 'Can you refresh our existing brand?', a: 'Yes. We can evolve your current identity while keeping the recognition you have built.' },
      { q: 'How much does logo and brand design cost?', a: 'It depends on the scope: a logo on its own, a logo with a visual identity, or a full brand system with guidelines and templates. Branding projects take 3–6 weeks. After a short call you get a written proposal with what is included and the price.' },
    ],
    related: ['pr-brand-marketing', 'web-development', 'gfx-thumbnail-design'],
    seo: {
      title: 'Branding, Logo & Graphic Design Company in India',
      description:
        'Branding and graphic design company in India: logo design, visual identity, brand guidelines and templates for startups, creators and businesses.',
      keywords: ['graphic design company in India', 'logo design company', 'branding agency in India', 'logo designer in India', 'brand identity design agency', 'branding agency in Lucknow'],
    },
    illustration: 'branding',
    updated: UPDATED,
  },

  // ─── Content & Creative ─────────────────────────────────────────
  {
    slug: 'vfx-video-editing',
    category: 'content-creation',
    name: 'VFX & Video Editing',
    h1: 'Video editing and VFX that keep viewers watching',
    tagline: 'YouTube, Shorts, Reels and brand videos edited for retention.',
    summary:
      'Professional video editing, VFX, motion graphics, colour grading and sound design for YouTube creators, gaming channels and brands — long-form, Shorts and Reels.',
    intro: [
      'Editing is where a video wins or loses its audience. Our editors cut for retention: tight pacing, strong hooks, clear storytelling, sound design that adds energy, and captions and motion graphics that explain without slowing things down.',
      'We edit for popular Indian gaming creators including TSG Daksh, TSG Ronish and Dante Hindustani, and for brands that need product videos, launch films and social content — long-form YouTube, Shorts, Reels, podcasts and ads, delivered on a schedule that keeps your channel consistent.',
      'Send raw footage through a shared drive, get a review link, comment on exact frames and receive final exports in every format you need.',
    ],
    idealFor: ['YouTubers posting every week', 'Gaming and streaming channels', 'Brands producing product and social video'],
    priceFrom: null,
    timeline: 'Weekly schedules',
    deliverables: [
      { title: 'Long-form YouTube', text: 'Story-driven cuts with hooks, pacing and retention editing.' },
      { title: 'Shorts & Reels', text: 'Vertical edits with captions, zooms and sound design built for the feed.' },
      { title: 'VFX & motion graphics', text: 'Animated titles, effects, tracking and explainer graphics.' },
      { title: 'Colour grading', text: 'Consistent, cinematic colour that matches your brand or channel.' },
      { title: 'Sound design & mixing', text: 'Clean dialogue, music, effects and loudness for every platform.' },
      { title: 'Gaming content', text: 'Gameplay edits, highlights, montages and stream clips.' },
    ],
    included: [
      'Retention-focused editing',
      'Hooks, captions and on-screen text',
      'Motion graphics and VFX',
      'Colour correction and grading',
      'Sound design and audio mixing',
      'Thumbnail-ready frame exports',
      'Exports for every platform',
      'Revision rounds via review links',
    ],
    stack: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Final Cut Pro', 'CapCut', 'Frame.io'],
    process: [
      { title: 'Brief', text: 'Style references, pacing, branding and your upload schedule.' },
      { title: 'Edit', text: 'A first cut with structure, pacing and graphics.' },
      { title: 'Review', text: 'Frame-accurate feedback in a review link.' },
      { title: 'Deliver', text: 'Final exports, captions and thumbnail frames, on schedule.' },
    ],
    faqs: [
      { q: 'Do you edit gaming videos?', a: 'Yes — gaming is our speciality. We edit for gaming creators with millions of subscribers: gameplay highlights, montages, reactions and stream clips.' },
      { q: 'What is your turnaround time?', a: 'It depends on length and complexity; regular creators get a fixed weekly schedule agreed in advance so uploads never slip.' },
      { q: 'How do I send footage?', a: 'Upload to Google Drive, Dropbox or WeTransfer. We return drafts as review links where you can comment on exact frames.' },
      { q: 'Can you make Shorts from my long videos?', a: 'Yes. We cut vertical Shorts and Reels from long-form content, with captions and hooks to grow reach.' },
      { q: 'How much does video editing for YouTube cost?', a: 'It depends on video length, editing style (talking head, gaming, documentary), VFX and motion graphics, and how many videos you upload a month. Most channels work with us on a weekly schedule. Send a sample video and we will quote a per-video or monthly price.' },
    ],
    related: ['gfx-thumbnail-design', 'script-content-writing', 'ads-productions'],
    work: ['creator-editing-and-growth'],
    popular: true,
    seo: {
      title: 'Video Editing Services for YouTubers — Agency in India',
      description:
        'Video editing agency in India for YouTubers and brands: retention-focused edits, VFX, motion graphics and sound for YouTube, Shorts and Reels.',
      keywords: ['video editing services for YouTubers', 'video editing agency in India', 'hire video editor for YouTube', 'gaming video editor', 'VFX company in India', 'reels editing services'],
    },
    illustration: 'video',
    updated: UPDATED,
  },
  {
    slug: 'gfx-thumbnail-design',
    category: 'content-creation',
    name: 'GFX & Thumbnail Design',
    h1: 'YouTube thumbnail design and graphics that earn the click',
    tagline: 'Thumbnails, social graphics and channel art that stop the scroll.',
    summary:
      'Click-worthy YouTube thumbnails, channel art, social media graphics, templates and infographics — designed for gaming, tech, education and brand channels.',
    intro: [
      'A thumbnail is an advert for your video. If it does not earn the click, the content never gets a chance. Our designers create thumbnails with one clear idea, bold contrast, readable text and emotion — informed by what is winning in your niche.',
      'We design for creators and brands: YouTube thumbnails, banners and channel art, Instagram and LinkedIn graphics, stream overlays, infographics and reusable templates that keep your feed consistent.',
      'Pair thumbnails with our video editing and script services and every upload gets packaging that works with the content.',
    ],
    idealFor: ['YouTubers who want a higher click-through rate', 'Gaming and streaming channels', 'Brands with busy social feeds'],
    priceFrom: null,
    timeline: '1–3 days per design',
    deliverables: [
      { title: 'YouTube thumbnails', text: 'Concept-led thumbnails designed for click-through rate.' },
      { title: 'Channel art & banners', text: 'Banners, profile images and watermarks for a professional channel.' },
      { title: 'Social graphics', text: 'Posts, carousels and stories for Instagram, LinkedIn and X.' },
      { title: 'Templates', text: 'Reusable templates your team can update quickly.' },
      { title: 'Infographics', text: 'Complex ideas turned into clear visuals.' },
      { title: 'Stream & gaming graphics', text: 'Overlays, alerts and panels for live streams.' },
    ],
    included: [
      'Concept sketches before design',
      'Custom illustration and photo editing',
      'A/B thumbnail variants',
      'Brand-consistent type and colour',
      'Mobile-legibility checks',
      'Source files (PSD/Figma)',
      'Fast turnaround',
      'Revision rounds',
    ],
    stack: ['Photoshop', 'Illustrator', 'Figma', 'Blender', 'After Effects'],
    process: [
      { title: 'Brief', text: 'Video topic, title, audience and reference thumbnails.' },
      { title: 'Concept', text: 'Quick sketches of two or three ideas.' },
      { title: 'Design', text: 'The final design, with variants for testing.' },
      { title: 'Deliver', text: 'Exports and source files, ready to upload.' },
    ],
    faqs: [
      { q: 'Do you make A/B test variations?', a: 'Yes. We can deliver variants for YouTube’s built-in thumbnail testing.' },
      { q: 'What do you need from me?', a: 'The video topic or title, any face photos or screenshots, and examples of thumbnails you like.' },
      { q: 'Can you design for gaming channels?', a: 'Yes — gaming thumbnails are a core part of our work.' },
      { q: 'How much does YouTube thumbnail design cost?', a: 'It depends on the style (photo-based, illustrated or 3D), how many variations you want for A/B tests and how many thumbnails you need each month. Each design takes 1–3 days. Send your channel link and we will quote a per-thumbnail or monthly price.' },
    ],
    related: ['vfx-video-editing', 'branding-design', 'organic-growth'],
    seo: {
      title: 'YouTube Thumbnail Design Service in India',
      description:
        'YouTube thumbnail design service in India: click-worthy thumbnails, channel art and social graphics for gaming, tech and brand channels, with A/B tests.',
      keywords: ['YouTube thumbnail design service', 'YouTube thumbnail designer in India', 'thumbnail design price in India', 'gaming thumbnail designer', 'YouTube channel art design'],
    },
    illustration: 'thumbnail',
    updated: UPDATED,
  },
  {
    slug: 'script-content-writing',
    category: 'content-creation',
    name: 'Script & Content Writing',
    h1: 'Script and content writing that hooks, holds and converts',
    tagline: 'YouTube scripts, blogs and social copy written to perform.',
    summary:
      'YouTube and video scripts, storyboards, SEO blog articles, website copy and social captions — researched, structured and written in your voice.',
    intro: [
      'Great videos start on the page. We write scripts that open with a hook, keep the story moving and land a clear call to action — for YouTube creators, brand films, explainers and ads.',
      'For search and websites, our writers produce SEO-optimised articles, landing-page copy and product descriptions based on keyword research and search intent, so your content ranks and reads well.',
      'Everything is written in your voice — casual, technical or formal — and edited for clarity before you see it.',
    ],
    idealFor: ['Creators who want stronger hooks', 'Brands investing in SEO content', 'Companies launching new websites'],
    priceFrom: null,
    timeline: '3–7 days per piece',
    deliverables: [
      { title: 'YouTube scripts', text: 'Hooks, structure, retention beats and calls to action for long and short videos.' },
      { title: 'Storyboards', text: 'Shot-by-shot plans for ads, explainers and brand films.' },
      { title: 'SEO blog articles', text: 'Keyword-researched articles that answer real questions and rank.' },
      { title: 'Website & landing copy', text: 'Clear, persuasive copy that turns visitors into leads.' },
      { title: 'Social captions', text: 'Captions, threads and carousels that drive engagement.' },
      { title: 'Content strategy', text: 'Topic clusters, calendars and briefs tied to business goals.' },
    ],
    included: [
      'Topic and keyword research',
      'Outlines for approval',
      'Hook and title options',
      'Writing in your brand voice',
      'SEO optimisation',
      'Editing and proofreading',
      'Revision rounds',
      'Content calendar options',
    ],
    stack: ['Google Search Console', 'Ahrefs', 'Semrush', 'Google Docs', 'Notion', 'YouTube Analytics'],
    process: [
      { title: 'Research', text: 'Audience, keywords, competitors and sources.' },
      { title: 'Outline', text: 'Structure, hooks and key points for approval.' },
      { title: 'Write', text: 'Drafts in your voice, edited for clarity.' },
      { title: 'Refine', text: 'Revisions, SEO checks and final delivery.' },
    ],
    faqs: [
      { q: 'Will the content be original?', a: 'Yes. Every piece is researched and written for you and edited before delivery.' },
      { q: 'Can you write SEO blog posts for my website?', a: 'Yes. We research keywords and search intent, then write articles structured to rank and to convert readers.' },
      { q: 'How do you make scripts engaging?', a: 'Strong first-line hooks, open loops, pattern breaks and a clear payoff — the same retention techniques we use when editing for large YouTube channels.' },
    ],
    related: ['vfx-video-editing', 'gfx-thumbnail-design', 'social-media-marketing'],
    seo: {
      title: 'Content Writing & YouTube Script Writing Services',
      description:
        'Content writing services in India: YouTube scripts and storyboards, SEO blog articles and website copy, researched and written to hook and convert.',
      keywords: ['content writing services in India', 'YouTube script writing services', 'SEO content writing services', 'script writer for YouTube videos', 'website content writing services'],
    },
    illustration: 'script',
    updated: UPDATED,
  },
  {
    slug: 'ugc-content',
    category: 'content-creation',
    name: 'UGC Content',
    h1: 'UGC content that builds trust and sells',
    tagline: 'Authentic videos from real creators for ads, product pages and social.',
    summary:
      'User-generated content campaigns: creator sourcing, briefs, product coordination, authentic UGC videos and photos, and usage rights for ads, product pages and social media.',
    intro: [
      'People trust people more than brands. UGC — short, authentic videos and photos from real customers and creators — often outperforms polished brand content in social feeds and ads, and makes product pages more convincing.',
      'We run UGC campaigns end to end: finding creators who match your audience, writing briefs, coordinating products, reviewing content and securing the rights to use it in ads and on your website.',
      'Combine UGC with our ad production team and you get a steady supply of fresh creatives to test — the fuel performance marketing runs on.',
    ],
    idealFor: ['D2C and e-commerce brands', 'Apps running paid social', 'Brands that need social proof fast'],
    priceFrom: null,
    timeline: '2–4 weeks',
    deliverables: [
      { title: 'UGC strategy', text: 'Formats, angles and hooks for your product and audience.' },
      { title: 'Creator sourcing', text: 'Matching creators by niche, style and audience.' },
      { title: 'Briefs & coordination', text: 'Clear briefs, product shipping and timelines handled for you.' },
      { title: 'UGC videos & photos', text: 'Testimonials, unboxings, demos and how-tos.' },
      { title: 'Usage rights', text: 'Licences for ads, website and social, agreed up front.' },
      { title: 'Community UGC', text: 'Campaigns that encourage real customers to create and share.' },
    ],
    included: [
      'Campaign strategy and angles',
      'Creator sourcing and vetting',
      'Briefs and script guidance',
      'Product coordination',
      'Content review and edits',
      'Usage rights management',
      'Ad-ready exports',
      'Performance learnings',
    ],
    stackLabel: 'Formats',
    stack: ['Testimonials', 'Unboxings', 'Product demos', 'How-to videos', 'Before & after', 'Reaction videos'],
    process: [
      { title: 'Plan', text: 'Goals, angles and the creator profile you need.' },
      { title: 'Source', text: 'Shortlist, brief and onboard creators.' },
      { title: 'Produce', text: 'Creators film; we review and request edits.' },
      { title: 'Deliver', text: 'Edited, ad-ready content with usage rights.' },
    ],
    faqs: [
      { q: 'What is UGC content?', a: 'User-generated content is authentic content — usually short videos — made by customers or creators rather than the brand. It is used in ads, on product pages and on social media because it feels trustworthy.' },
      { q: 'Can we use the UGC in paid ads?', a: 'Yes. We agree usage rights with each creator up front for the platforms and duration you need.' },
      { q: 'What is the difference between UGC and influencer marketing?', a: 'Influencer marketing pays for a creator’s audience and reach. UGC pays for content you publish on your own channels and ads. Many brands use both.' },
    ],
    related: ['influencer-marketing', 'ads-productions', 'social-media-marketing'],
    seo: {
      title: 'UGC Agency in India — UGC Content Creators & Video Ads',
      description:
        'UGC agency in India: authentic UGC videos from vetted creators — testimonials, unboxings and demos with usage rights for ads, product pages and social.',
      keywords: ['UGC agency in India', 'UGC content creators India', 'UGC video ads', 'hire UGC creators', 'UGC agency for brands'],
    },
    illustration: 'ugc',
    updated: UPDATED,
  },
];

// ════════════════════════════════════════════════════════════════════
// Helpers
// ════════════════════════════════════════════════════════════════════
export function getCategory(slug: string): ServiceCategory | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function servicesIn(category: CategorySlug): Service[] {
  return services.filter((s) => s.category === category);
}

export const products: Service[] = services.filter((s) => s.product);

/** Lowest "from" price in a category (for cards). */
export function categoryFromPrice(category: CategorySlug): number | null {
  const prices = servicesIn(category)
    .map((s) => s.priceFrom)
    .filter((p): p is number => typeof p === 'number');
  return prices.length ? Math.min(...prices) : null;
}

/** "From $2,499" or "From $999/month" — or null when no price is published (D-043). */
export function priceLabel(service: Pick<Service, 'priceFrom' | 'priceUnit'>): string | null {
  if (service.priceFrom === null) return null;
  const amount = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    service.priceFrom,
  );
  return `From ${amount}${service.priceUnit ?? ''}`;
}

/** Options for the "Start a project" form. */
export const serviceOptions = services.map((s) => ({ value: s.slug, label: s.name }));
