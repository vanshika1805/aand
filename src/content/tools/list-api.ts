import type { Tool } from './types';

/** D-085: tools backed by Google APIs — YouTube Data API (server-side key) and PageSpeed Insights (no key). */

const UPDATED = '2026-11-18';

const ytData = { name: 'YouTube Data API', url: 'https://developers.google.com/youtube/v3/docs' };

export const apiTools: Tool[] = [
  {
    slug: 'youtube-tag-extractor',
    group: 'creators',
    name: 'YouTube Tag Extractor',
    title: 'YouTube tag *extractor*',
    seoTitle: 'YouTube Tag Extractor — See Any Video’s Tags Free',
    description: 'See the tags, hashtags and stats of any YouTube video or Short. Copy them one by one or all at once, with YouTube’s 500-character tag limit counted for you.',
    keyword: 'YouTube tag extractor',
    keywords: ['YouTube tag extractor', 'YouTube tags finder', 'see YouTube video tags', 'YouTube tag viewer', 'copy YouTube tags', 'YouTube hashtags'],
    intro: 'Paste any video or Shorts link to see the tags its creator added — hidden on YouTube itself — along with the hashtags and stats.',
    question: 'How can I see the tags on a YouTube video?',
    answer:
      'YouTube hides tags on the watch page, but they are part of each video’s public data. Paste the video link here and the tool reads them through the official YouTube Data API, together with the hashtags in the description and the video’s views, likes and comments. Use them as research for your own titles and tags, not as a copy.',
    steps: ['Paste a YouTube video or Shorts link.', 'Press Get tags.', 'Click a tag to copy it, or copy them all.', 'Check the hashtags and the 500-character budget.'],
    faqs: [
      {
        q: 'Do tags still matter on YouTube?',
        a: 'A little. YouTube says tags play a minimal role in discovery compared with the title, thumbnail and description; they help most when your topic is often misspelled.',
      },
      {
        q: 'How many tags can a video have?',
        a: 'Up to 500 characters in total. Multi-word tags count with their quotes, and the commas between tags count too — the tool counts it for you.',
      },
      { q: 'Why does a video show no tags?', a: 'Many creators don’t add any — Shorts and music videos often have none.' },
    ],
    related: ['youtube-channel-id-finder', 'youtube-thumbnail-downloader', 'youtube-comment-picker', 'character-counter'],
    cta: {
      title: 'Want your videos *found?*',
      text: 'We research keywords, titles, tags and thumbnails for creators and grow channels organically.',
      label: 'See organic growth',
      href: '/services/organic-growth',
    },
    sources: [ytData],
    market: 'Global',
    updated: UPDATED,
    component: 'yt-tags',
    reserve: 'min-h-[30rem]',
    privacy: 'Video details come from the official YouTube Data API. We don’t store your searches.',
  },
  {
    slug: 'youtube-channel-id-finder',
    group: 'creators',
    name: 'YouTube Channel ID Finder',
    title: 'YouTube channel ID *finder*',
    seoTitle: 'YouTube Channel ID Finder — From @Handle or Link',
    description: 'Find the UC… channel ID of any YouTube channel from its @handle, channel link or one of its videos — plus the uploads playlist ID, RSS feed and channel stats.',
    keyword: 'YouTube channel ID finder',
    keywords: ['YouTube channel ID finder', 'find YouTube channel ID', 'YouTube channel ID from handle', 'YouTube channel ID lookup', 'YouTube RSS feed', 'uploads playlist ID'],
    intro: 'Turn an @handle, a channel link or a video link into the channel’s permanent ID — the one embeds, APIs, RSS readers and ad platforms ask for.',
    question: 'How do I find a YouTube channel ID?',
    answer:
      'Every channel has a permanent ID that starts with UC and is 24 characters long, separate from its @handle. Paste the handle, the channel link or a link to any of its videos here and the tool looks it up through the YouTube Data API. For your own channel, it is also shown in YouTube’s Settings under Advanced settings.',
    steps: ['Paste an @handle, a channel link or a video link.', 'Press Find channel ID.', 'Copy the ID, the uploads playlist ID or the RSS feed.'],
    faqs: [
      { q: 'Is the channel ID the same as the handle?', a: 'No. The @handle can change; the UC… channel ID never does, which is why tools and APIs use it.' },
      { q: 'What is the uploads playlist ID?', a: 'Every channel’s uploads sit in a playlist whose ID starts with UU. Developers use it to list all of a channel’s videos.' },
      {
        q: 'How do I get a channel’s RSS feed?',
        a: 'Add the channel ID to https://www.youtube.com/feeds/videos.xml?channel_id= — the tool builds the address for you.',
      },
    ],
    related: ['youtube-tag-extractor', 'youtube-monetization-checker', 'youtube-comment-picker', 'youtube-banner-size'],
    cta: {
      title: 'Building on *YouTube data?*',
      text: 'We build dashboards, creator CRMs and apps on the YouTube API — like the live creator stats on our own site.',
      label: 'See custom software',
      href: '/services/software-solutions',
    },
    sources: [ytData],
    market: 'Global',
    updated: UPDATED,
    component: 'yt-channel',
    reserve: 'min-h-[24rem]',
    privacy: 'Channel details come from the official YouTube Data API. We don’t store your searches.',
  },
  {
    slug: 'youtube-comment-picker',
    group: 'creators',
    name: 'YouTube Comment Picker',
    title: 'YouTube comment *picker*',
    seoTitle: 'YouTube Comment Picker — Free Random Giveaway Winner',
    description: 'Pick random giveaway winners from YouTube comments: one entry per person, keyword filter, minimum likes and up to 10 winners, drawn with secure randomness.',
    keyword: 'YouTube comment picker',
    keywords: ['YouTube comment picker', 'YouTube giveaway picker', 'random comment picker', 'YouTube random winner', 'giveaway winner picker', 'pick a winner from comments'],
    intro: 'Run a fair giveaway: load your video’s comments, set the rules and draw one or more winners at random — then share the result.',
    question: 'How do I pick a random winner from YouTube comments?',
    answer:
      'Paste the giveaway video’s link to load its top-level comments — up to the newest 3,000. Choose how many winners you want, keep one entry per person, add a keyword if your rules ask for one, then press Pick. Winners are drawn with your browser’s cryptographic random generator, so every eligible comment has the same chance.',
    steps: ['Paste your giveaway video’s link and load the comments.', 'Set the number of winners and any rules.', 'Press Pick a winner.', 'Copy the result to announce it.'],
    faqs: [
      { q: 'Is the draw really random?', a: 'Yes. It uses the Web Crypto random generator built into your browser, with no weighting — every eligible comment has the same chance.' },
      { q: 'Are replies counted?', a: 'No — only top-level comments, which is how most giveaways run. Ask people to comment rather than reply.' },
      { q: 'Can someone enter many times?', a: 'Keep “One entry per person” on and each account counts once, however many times it comments.' },
      {
        q: 'What are YouTube’s rules for giveaways?',
        a: 'YouTube’s contest policies ask you to publish clear official rules, follow local laws and make clear that YouTube is not the sponsor.',
      },
    ],
    related: ['youtube-tag-extractor', 'youtube-channel-id-finder', 'creator-media-kit', 'instagram-grid-planner'],
    cta: {
      title: 'Get *brand deals* through our network',
      text: 'Join our creator network for sponsorships, professional editing and growth support.',
      label: 'Join the creator network',
      href: '/join-creator',
    },
    sources: [ytData, { name: 'YouTube contest policies', url: 'https://support.google.com/youtube/answer/1620498' }],
    market: 'Global',
    updated: UPDATED,
    component: 'yt-comments',
    reserve: 'min-h-[16rem]',
    privacy: 'Comments are read from the official YouTube Data API; the draw happens in your browser and nothing is stored.',
  },
  {
    slug: 'website-speed-seo-checker',
    group: 'website-marketing',
    name: 'Website Speed & SEO Checker',
    title: 'Website speed & *SEO checker*',
    seoTitle: 'Website Speed Test & SEO Checker — Core Web Vitals',
    description: 'Free website speed and SEO checker powered by Google PageSpeed Insights: performance, SEO and accessibility scores, Core Web Vitals and the fixes that matter.',
    keyword: 'website speed test',
    keywords: ['website speed test', 'SEO checker', 'page speed checker', 'Core Web Vitals test', 'website SEO audit', 'Google PageSpeed test'],
    intro: 'Test any page on mobile or desktop and get Google’s scores for speed, SEO, accessibility and best practices — with the fixes that will make the biggest difference.',
    question: 'What is a good PageSpeed score?',
    answer:
      'Lighthouse scores of 90–100 are good, 50–89 need work and 0–49 are poor. For rankings, Google looks at Core Web Vitals from real visitors: Largest Contentful Paint under 2.5 seconds, Interaction to Next Paint under 200 milliseconds and Cumulative Layout Shift under 0.1 count as good. Mobile scores are usually lower than desktop.',
    steps: ['Enter your page’s address.', 'Choose mobile or desktop.', 'Wait 15–40 seconds while Google loads the page.', 'Fix the top items in “What to fix first”, then test again.'],
    faqs: [
      {
        q: 'Why is my mobile score lower than desktop?',
        a: 'The mobile test simulates a mid-range phone on a slower connection, so heavy images and scripts hurt more. Most visitors now browse on phones, so fix the mobile score first.',
      },
      {
        q: 'Does page speed affect Google rankings?',
        a: 'Yes, as part of page experience — Core Web Vitals are a ranking signal, though relevant, helpful content matters more. Faster pages also convert better.',
      },
      { q: 'Why does the score change each time?', a: 'Lab tests vary by a few points with network and server conditions. Run it two or three times and look at the trend.' },
    ],
    related: ['schema-markup-generator', 'robots-txt-generator', 'favicon-generator', 'color-contrast-checker'],
    cta: {
      title: 'Want a site that *scores 90+?*',
      text: 'We build fast, search-ready websites and fix slow ones — images, scripts, hosting and Core Web Vitals.',
      label: 'See web development',
      href: '/services/web-development',
    },
    sources: [
      { name: 'Google PageSpeed Insights', url: 'https://pagespeed.web.dev/' },
      { name: 'web.dev — Core Web Vitals', url: 'https://web.dev/articles/vitals' },
    ],
    market: 'Global',
    updated: UPDATED,
    component: 'pagespeed',
    reserve: 'min-h-[10rem]',
    privacy: 'The page is tested by Google PageSpeed Insights. We don’t store the addresses you test.',
  },
];
