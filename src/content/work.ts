/**
 * Case studies for /portfolio and /portfolio/[slug].
 * Everything here comes from the old site's portfolio + testimonials data.
 * Rule (D-010): only facts we can prove — counts, dates, links. No invented results.
 *
 * To add a development project: add a CaseStudy with category 'Development'
 * (see docs/05-CONTENT-GUIDE.md). The filter on /portfolio appears automatically.
 */
export type WorkCategory = 'Creator campaigns' | 'Video & editing' | 'Development';

export interface WorkItem {
  title: string;
  creator: string;
  platform: 'Instagram' | 'YouTube';
  format: 'Reel' | 'Short' | 'Video';
  url: string;
  date: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: WorkCategory;
  years: string;
  summary: string;
  hero: string;
  stats: { value: string; label: string }[];
  sections: { heading: string; body: string[] }[];
  deliverables: WorkItem[];
  services: string[];
  creatorHandles: string[];
  reviewIds?: string[];
  /** Colour used for the generated poster art (brand colour when known) */
  accent: string;
  featured: boolean;
  updated: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'samsung-galaxy-creator-campaigns',
    title: 'Samsung Galaxy launches, told by gaming creators',
    client: 'Samsung',
    category: 'Creator campaigns',
    years: '2023 – 2025',
    summary:
      'Six sponsored Instagram Reels across five Galaxy flagship launches, created with gaming creators from our network between 2023 and 2025.',
    hero: 'Five Galaxy launches. Six creator videos. One partnership that kept coming back.',
    stats: [
      { value: '6', label: 'Sponsored Reels' },
      { value: '5', label: 'Galaxy launches' },
      { value: '2', label: 'Creators' },
      { value: '2023–25', label: 'Partnership span' },
    ],
    sections: [
      {
        heading: 'The challenge',
        body: [
          'A flagship phone launch competes with every other launch that week. The aim for each Galaxy release was to reach young, mobile-first Indian audiences where they already spend their time — inside the videos of creators they follow and trust.',
        ],
      },
      {
        heading: 'What we did',
        body: [
          'We managed the brand partnerships and content creation with creators from our network: Dante Hindustani for the Galaxy S23 Ultra, S23 FE, Z Fold 5 and S24 Ultra, and Ausan Gaming for the Galaxy S25 Ultra.',
          'Each Reel shows the phone in the creator’s own style and voice, focused on what a gaming audience cares about — performance, display, camera and battery — rather than a scripted advert.',
        ],
      },
      {
        heading: 'The result',
        body: [
          'Six sponsored Reels went live across five launches between July 2023 and 2025. The partnership returned for every new flagship — repeat collaborations are the clearest sign that a creator partnership is working for a brand.',
        ],
      },
    ],
    deliverables: [
      { title: 'Galaxy S23 Ultra', creator: 'Dante Hindustani', platform: 'Instagram', format: 'Reel', url: 'https://www.instagram.com/reel/CvjUhFLOb8u/', date: 'Jul 2023' },
      { title: 'Galaxy S23 FE', creator: 'Dante Hindustani', platform: 'Instagram', format: 'Reel', url: 'https://www.instagram.com/reel/CylQGtevyHk/', date: 'Oct 2023' },
      { title: 'Galaxy Z Fold 5', creator: 'Dante Hindustani', platform: 'Instagram', format: 'Reel', url: 'https://www.instagram.com/reel/Cy3NuKlvHaj/', date: 'Nov 2023' },
      { title: 'Galaxy S24 Ultra', creator: 'Dante Hindustani', platform: 'Instagram', format: 'Reel', url: 'https://www.instagram.com/reel/C5IxpQtP2uU/', date: 'Apr 2024' },
      { title: 'Galaxy S25 Ultra', creator: 'Ausan Gaming', platform: 'Instagram', format: 'Reel', url: 'https://www.instagram.com/reel/DF2nESXTxk_/', date: 'Jan 2025' },
      { title: 'Galaxy S25 Ultra — part 2', creator: 'Ausan Gaming', platform: 'Instagram', format: 'Reel', url: 'https://www.instagram.com/reel/DHxyDpVxCg6/', date: '2025' },
    ],
    services: ['influencer-marketing'],
    creatorHandles: ['@DHindustani', '@AusanGaming'],
    accent: '#1F4FFF',
    featured: true,
    updated: '2026-10-13',
  },
  {
    slug: 'epomaker-keyboard-creator-campaign',
    title: 'Epomaker keyboards, heard and seen by gamers',
    client: 'Epomaker',
    category: 'Creator campaigns',
    years: '2024',
    summary:
      'Three YouTube videos with three gaming creators introducing Epomaker’s Magcore 87, G84 and QK81 mechanical keyboards to Indian gamers.',
    hero: 'Three creators. Three formats. Keyboards you can almost hear through the screen.',
    stats: [
      { value: '3', label: 'Creator videos' },
      { value: '3', label: 'Creators' },
      { value: '3', label: 'Keyboard models' },
      { value: '2024', label: 'Year' },
    ],
    sections: [
      {
        heading: 'The challenge',
        body: [
          'A mechanical keyboard is a considered purchase. Gamers want to hear the switches, see the lighting and trust the person recommending it before they buy.',
        ],
      },
      {
        heading: 'What we did',
        body: [
          'We cast three gaming creators with different audiences and formats: Dante Hindustani and Musical Gamerz with fast YouTube Shorts, and BlazeMG with a longer video for viewers researching a purchase.',
          'Each creator featured the keyboards in their own setup and style — the sound test, the lighting, the feel in real gameplay.',
        ],
      },
      {
        heading: 'The result',
        body: [
          'Three creator videos featuring the Magcore 87, G84 and QK81 went live on YouTube, where they stay discoverable through search long after launch week.',
        ],
      },
    ],
    deliverables: [
      { title: 'Magcore 87 & G84', creator: 'Dante Hindustani', platform: 'YouTube', format: 'Short', url: 'https://www.youtube.com/shorts/WG2sA6-lWBw', date: '2024' },
      { title: 'G84 & QK81', creator: 'BlazeMG', platform: 'YouTube', format: 'Video', url: 'https://www.youtube.com/watch?v=QD6qA-wmxHk', date: '2024' },
      { title: 'Magcore 87', creator: 'Musical Gamerz', platform: 'YouTube', format: 'Short', url: 'https://www.youtube.com/shorts/qsBHgsoeAWE', date: '2024' },
    ],
    services: ['influencer-marketing'],
    creatorHandles: ['@DHindustani', '@Blaze-MG-'],
    accent: '#FF6A13',
    featured: true,
    updated: '2026-10-13',
  },
  {
    slug: 'creator-editing-and-growth',
    title: 'The editing & growth team behind India’s gaming creators',
    client: 'TSG Daksh, TSG Ronish, Dante Hindustani & more',
    category: 'Video & editing',
    years: '2023 – present',
    summary:
      'Video editing and social media growth for creators including TSG Daksh, TSG Ronish, Dante Hindustani, XR Plays, OeYoutubers and Hoxon — reviewed by them on camera.',
    hero: 'Creators with millions of subscribers trust us with their edits — here they are, in their own words.',
    stats: [
      { value: '7', label: 'Video reviews' },
      { value: '6', label: 'Creator clients' },
      { value: '2.8M', label: 'Largest channel' },
      { value: '2', label: 'Services: editing & growth' },
    ],
    sections: [
      {
        heading: 'Who we work with',
        body: [
          'Gaming creators publish constantly and their audiences notice everything — pacing, sound, captions, thumbnails. TSG Daksh, TSG Ronish and Dante Hindustani work with our editors; XR Plays, OeYoutubers and Hoxon work with our social media growth team.',
        ],
      },
      {
        heading: 'How we work',
        body: [
          'Editors learn each channel’s style — the humour, the cuts, the sound design — and work to the creator’s upload schedule. Raw footage arrives through shared drives, drafts go back as review links, and finals land in time for every upload.',
        ],
      },
      {
        heading: 'In their words',
        body: ['The videos below are reviews recorded by the creators themselves. Tap any of them to watch with sound.'],
      },
    ],
    deliverables: [],
    services: ['vfx-video-editing', 'social-media-marketing'],
    creatorHandles: ['@tsg_daksh', '@TSGRONISH', '@DHindustani', '@itshoxon'],
    reviewIds: ['tsg-daksh', 'tsg-daksh-abhi', 'tsg-ronish', 'dante-hindustani', 'xr-plays', 'oeyoutubers', 'hoxon'],
    accent: '#00AEEF',
    featured: true,
    updated: '2026-10-13',
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export const workCategories: WorkCategory[] = Array.from(new Set(caseStudies.map((c) => c.category)));

