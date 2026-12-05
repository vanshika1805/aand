import type { Tool } from './types';

const UPDATED = '2026-11-17';

export const creatorTools: Tool[] = [
  {
    slug: 'youtube-thumbnail-downloader',
    group: 'creators',
    name: 'YouTube Thumbnail Downloader & Preview',
    title: 'YouTube thumbnail downloader & *preview*',
    seoTitle: 'YouTube Thumbnail Downloader — HD + Preview',
    description:
      'Get any YouTube video’s thumbnail in every size, up to HD 1280×720, and preview your own thumbnail and title in the home feed, search and mobile — free.',
    keyword: 'YouTube thumbnail downloader',
    keywords: ['YouTube thumbnail downloader', 'YouTube thumbnail download', 'thumbnail grabber', 'download YouTube thumbnail HD', 'YouTube thumbnail preview', 'thumbnail tester'],
    intro:
      'Paste a video link to get its thumbnail in every size. Then upload your own thumbnail and title to see how they look next to others in the feed, in search and on a phone.',
    question: 'How do I download a YouTube thumbnail?',
    answer:
      'Every YouTube video’s thumbnail is published at a fixed address built from the video ID: img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg for HD (1280×720), plus smaller sizes. Paste the video link here to see every size, then open or save the one you need. Use thumbnails for reference and research; they belong to the channel that made them.',
    steps: [
      'Paste a YouTube video or Shorts link.',
      'Pick a size and save it — HD 1280×720 when the creator uploaded one.',
      'Upload your own thumbnail and type your title.',
      'Check it in the home feed, search results and mobile view, in light and dark mode.',
    ],
    faqs: [
      {
        q: 'Why is the HD thumbnail missing for some videos?',
        a: 'The maxresdefault (1280×720) size only exists when the creator uploaded a large enough thumbnail. If it is missing, use the 640×480 or 480×360 size.',
      },
      {
        q: 'Can I use someone else’s thumbnail?',
        a: 'Thumbnails are the channel’s creative work. Use them for reference, research or commentary — don’t reupload them as your own.',
      },
      {
        q: 'What size should my thumbnail be?',
        a: '1280×720 pixels (16:9) is YouTube’s recommended size; at least 640 pixels wide. Keep text large — it is shown as small as 168×94 on some screens.',
      },
      {
        q: 'How long can a title be before it gets cut off?',
        a: 'YouTube allows 100 characters, but feeds usually show about two lines — roughly 50–70 characters depending on the screen. The preview shows you where yours is cut.',
      },
    ],
    related: ['character-counter', 'words-to-minutes', 'online-teleprompter', 'color-contrast-checker'],
    cta: {
      title: 'Want thumbnails that *get clicked?*',
      text: 'Our designers make thumbnails for gaming, tech and lifestyle channels — tested against the competition before you publish.',
      label: 'See thumbnail design',
      href: '/services/gfx-thumbnail-design',
    },
    market: 'Global',
    updated: UPDATED,
    component: 'thumbnail',
    reserve: 'min-h-[36rem]',
    privacy: 'Thumbnails load straight from YouTube. Your own image stays in your browser — nothing is uploaded.',
  },
  {
    slug: 'words-to-minutes',
    group: 'creators',
    name: 'Words to Minutes',
    title: 'Words to *minutes*',
    seoTitle: 'Words to Minutes — Script & Speech Timer',
    description:
      'How long does a script or speech take? Convert words to minutes at your pace for YouTube, Reels and talks — or find the words you need for a target length.',
    keyword: 'words to minutes',
    keywords: ['words to minutes', 'speech length calculator', 'how long is a 1000 word speech', 'script timer', 'words per minute', 'video script length'],
    intro:
      'Paste your script or type a word count to see how long it takes to say. Plan a 60-second Short or a 10-minute video by working backwards from the length you want.',
    question: 'How many words is a one-minute script?',
    answer:
      'At a typical speaking pace of about 150 words a minute, a one-minute script is around 150 words, a 10-minute video about 1,500 words, and a 60-second Short about 140–160 words. Presentations run slower (about 130 wpm); fast YouTube narration can reach 170–180 wpm.',
    steps: [
      'Paste your script or enter a word count.',
      'Choose a pace — slow, conversational, fast — or set your own.',
      'Read the speaking and reading time.',
      'Or enter a target length to see how many words to write.',
    ],
    formula: {
      title: 'The formula',
      lines: ['Minutes = words ÷ words per minute', 'Words needed = target minutes × words per minute'],
      example: ['1,200 words at 150 wpm', '1,200 ÷ 150 = 8 minutes'],
    },
    faqs: [
      {
        q: 'How fast do people read silently?',
        a: 'A 2019 review of 190 studies found adults read English non-fiction silently at about 238 words a minute, and aloud at about 183.',
      },
      {
        q: 'Is Hindi read at the same pace?',
        a: 'Pace depends more on the speaker and style than the language. Time yourself reading 150 words and set your own pace for the most accurate plan.',
      },
      {
        q: 'How do I find my own speaking pace?',
        a: 'Read a 300-word section aloud the way you record, time it, and divide 300 by the minutes. Enter that as your custom pace.',
      },
    ],
    related: ['character-counter', 'online-teleprompter', 'youtube-thumbnail-downloader', 'utm-builder'],
    cta: {
      title: 'Need scripts that *hold attention?*',
      text: 'Our writers script YouTube videos, Shorts and ads with hooks and pacing built for retention.',
      label: 'See script writing',
      href: '/services/script-content-writing',
    },
    sources: [{ name: 'Brysbaert (2019), How many words do we read per minute?', url: 'https://doi.org/10.1016/j.jml.2019.104047' }],
    market: 'Global',
    updated: UPDATED,
    component: 'words-time',
    reserve: 'min-h-[24rem]',
  },
  {
    slug: 'character-counter',
    group: 'creators',
    name: 'Character Counter',
    title: 'Character *counter*',
    seoTitle: 'Character Counter — With Social Media Limits',
    description:
      'Free character and word counter with live limits for YouTube titles and descriptions, Instagram captions, X, LinkedIn, SMS and Google search snippets.',
    keyword: 'character counter',
    keywords: ['character counter', 'word counter', 'character count', 'YouTube title length', 'Instagram caption length', 'meta description length'],
    intro:
      'Type or paste your text to see characters, words, sentences and hashtags — and how it fits each platform’s limit before you post.',
    question: 'What are the character limits on social media?',
    answer:
      'YouTube titles can be 100 characters and descriptions 5,000. Instagram captions allow 2,200 characters, an X post 280 for standard accounts, and a LinkedIn post 3,000. For Google, keep page titles near 60 characters and meta descriptions near 155–160 so they are not cut off.',
    steps: [
      'Type or paste your text.',
      'Watch the counts update as you type.',
      'Check the bar for each platform — green fits, red is over.',
    ],
    faqs: [
      {
        q: 'Do emojis count as one character?',
        a: 'Platforms count differently. Many emojis are made of two or more code units, so some counters, including X, count them as two. This tool shows the visible characters and warns you when emojis are present.',
      },
      {
        q: 'Do spaces count as characters?',
        a: 'Yes. Every platform limit counts spaces. The tool also shows the count without spaces.',
      },
      {
        q: 'How long should a YouTube title be?',
        a: 'Up to 100 characters are allowed, but keep the important words in the first 50–60 so they show in feeds and search.',
      },
    ],
    related: ['words-to-minutes', 'youtube-thumbnail-downloader', 'utm-builder', 'online-teleprompter'],
    cta: {
      title: 'Want captions and titles *that convert?*',
      text: 'We write titles, descriptions and captions for creators and brands — and grow channels with them.',
      label: 'See organic growth',
      href: '/services/organic-growth',
    },
    market: 'Global',
    updated: UPDATED,
    component: 'char-count',
    reserve: 'min-h-[26rem]',
  },
  {
    slug: 'online-teleprompter',
    group: 'creators',
    name: 'Online Teleprompter',
    title: 'Online *teleprompter*',
    seoTitle: 'Free Online Teleprompter — Mirror & Full Screen',
    description:
      'Free online teleprompter for YouTube, Reels and talks: smooth scrolling, speed and text size, mirror mode, countdown and full screen. Nothing to install.',
    keyword: 'teleprompter',
    keywords: ['teleprompter', 'online teleprompter', 'free teleprompter', 'teleprompter app', 'mirror teleprompter', 'script scroller'],
    intro:
      'Paste your script and read it to camera. Control the speed, text size and mirror mode, start with a countdown, and go full screen on a laptop, tablet or phone.',
    question: 'How do I use an online teleprompter?',
    answer:
      'Paste your script, set a comfortable speed and text size, and place the screen as close to the camera lens as you can so your eyes stay near the lens. Press Start, read along at your own pace, and use the keyboard to pause or adjust speed. Turn on mirror mode if you use a beam-splitter glass rig.',
    steps: [
      'Paste or type your script.',
      'Set speed, text size and line width; turn on mirror mode for a glass rig.',
      'Press Start — a countdown gives you time to get ready.',
      'Space pauses, the arrow keys change speed, Esc leaves full screen.',
    ],
    faqs: [
      {
        q: 'How do I keep eye contact while reading?',
        a: 'Put the text right under or beside the camera, keep the line width narrow so your eyes move less, and sit far enough back that small eye movements don’t show.',
      },
      {
        q: 'What speed should I use?',
        a: 'Start slow and speed up until it matches how you talk — most people settle between 120 and 160 words a minute.',
      },
      {
        q: 'Is my script saved?',
        a: 'It stays on this device so it is there next time. Nothing is uploaded.',
      },
    ],
    related: ['words-to-minutes', 'character-counter', 'youtube-thumbnail-downloader', 'utm-builder'],
    cta: {
      title: 'Recorded it? *We’ll edit it.*',
      text: 'Send the raw footage — our editors cut, caption and polish YouTube videos, Shorts and Reels on a weekly schedule.',
      label: 'See video editing',
      href: '/services/vfx-video-editing',
    },
    market: 'Global',
    updated: UPDATED,
    component: 'teleprompter',
    clientOnly: true,
    reserve: 'min-h-[30rem]',
    privacy: 'Runs in your browser. Your script is saved on this device only — nothing is uploaded.',
  },
];
