/**
 * General FAQs (home page + /faq). Service-specific FAQs live in services.ts.
 * Migrated from the old FAQ page and home FAQ; unverifiable claims removed.
 */
export interface Faq {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: Faq[];
}

export const faqGroups: FaqGroup[] = [
  {
    id: 'general',
    title: 'General',
    items: [
      {
        q: 'What does Arcade Alliance Network do?',
        a: 'We are a development and creator-marketing company based in Lucknow, India. We build websites, mobile apps, custom software and AI solutions, and we help brands and creators grow with influencer campaigns, social media marketing, video editing, design and content — one team from idea to audience.',
      },
      {
        q: 'Where are you based, and do you work with clients outside India?',
        a: 'Our studio is in Lucknow, Uttar Pradesh, India. We work with startups, businesses, brands and creators across India and internationally — remotely, with calls scheduled in your working hours, written progress updates and shared project boards.',
      },
      {
        q: 'How long have you been in business?',
        a: 'Arcade Alliance Network has worked with brands and creators since 2020 and is an MSME-registered firm in India.',
      },
      {
        q: 'What industries do you work with?',
        a: 'Startups, SaaS and technology companies, D2C and e-commerce brands, gaming and entertainment, education, real estate, service businesses and individual creators. Our processes are industry-agnostic; our creator network is strongest in gaming, tech, food and lifestyle.',
      },
    ],
  },
  {
    id: 'process',
    title: 'Process',
    items: [
      {
        q: 'How long does a typical project take?',
        a: 'Social media and creator campaigns can start within 1–2 weeks, websites usually take 2–6 weeks, AI automations 1–4 weeks and mobile apps 8–16 weeks for a first release. You get a timeline with milestones in your proposal.',
      },
      {
        q: 'How do I get started?',
        a: 'Fill in the “Start a project” form, message us on WhatsApp or email us. We reply within 24 hours, schedule a short call to understand your goals and then send a proposal with scope, timeline and milestones.',
      },
      {
        q: 'How do you communicate during a project?',
        a: 'You get one dedicated point of contact and a shared channel — WhatsApp, Slack, Discord or email, whichever you prefer — plus regular demos or review links so you always know where things stand.',
      },
      {
        q: 'What if I need revisions?',
        a: 'Revision rounds are included in every package. We share drafts early so feedback shapes the work while it is still easy to change.',
      },
      {
        q: 'Do I own the work you create?',
        a: 'Yes. Once the project is paid for, you own the code, designs, videos and files we create for you, and we hand over all source files and accounts.',
      },
    ],
  },
  {
    id: 'technical',
    title: 'Technical & support',
    items: [
      {
        q: 'Which technologies and tools do you use?',
        a: 'Next.js, React, TypeScript and Node.js for the web; React Native, Flutter, Swift and Kotlin for mobile; Python and leading AI models (OpenAI, Claude, Gemini, open-source) for AI; Adobe Premiere Pro, After Effects, DaVinci Resolve and Figma for creative work. We choose the right tool for each project.',
      },
      {
        q: 'Do you provide support after launch?',
        a: 'Yes. We offer maintenance and growth plans for websites, apps and AI systems, and monthly retainers for marketing and content.',
      },
      {
        q: 'How do you ensure quality?',
        a: 'Clear briefs, staged reviews, testing on real devices, code review for development work and a second pair of eyes on every creative deliverable before it reaches you.',
      },
    ],
  },
  {
    id: 'creators',
    title: 'Creators & careers',
    items: [
      {
        q: 'How can I join the creator network?',
        a: 'Apply through the “Join as creator” page with your channel details. We review every application and get back to you if there is a fit with our brand partners and services.',
      },
      {
        q: 'What do creators get from the network?',
        a: 'Access to brand sponsorships, professional editing and thumbnails, channel growth strategy and collaborations with other creators in the network.',
      },
      {
        q: 'How do I apply to work with Arcade Alliance Network?',
        a: 'Developers, designers, editors, writers and marketers can apply through the Careers page. We look for a strong portfolio, clear communication and reliability.',
      },
    ],
  },
];

export const allFaqs: Faq[] = faqGroups.flatMap((g) => g.items);

function pick(question: string): Faq {
  const faq = allFaqs.find((f) => f.q === question);
  if (!faq) throw new Error(`FAQ not found: ${question}`);
  return faq;
}

/** The six questions shown on the home page. */
export const homeFaqs: Faq[] = [
  pick('What does Arcade Alliance Network do?'),
  pick('How long does a typical project take?'),
  pick('How do I get started?'),
  pick('Where are you based, and do you work with clients outside India?'),
  pick('How do you communicate during a project?'),
  pick('Do I own the work you create?'),
];
