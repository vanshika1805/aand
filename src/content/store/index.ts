/**
 * Video store data (D-089). Edit this file to manage the catalogue — see ./types.ts for the shape.
 * The example products below are placeholders with realistic copy: replace the `title`, `hook`,
 * `description`, `bestFor` and `tags` with your real videos, and add a `thumbnail` when you have one.
 */
import type { StoreCategory, VideoProduct } from './types';

export * from './types';

/** Flat price for every video, in rupees. One number, used everywhere (card, checkout, schema). */
export const PRICE_INR = 29;
/** Same price in paise — what Razorpay charges in (₹29 = 2900 paise). */
export const PRICE_PAISE = PRICE_INR * 100;
/** Most orders ship far faster; this is the promise shown to buyers. */
export const DELIVERY_PROMISE = 'within 24–48 hours (most in 3–4 hours)';
/** The most a single order can contain, to keep checkout and delivery sane. */
export const MAX_CART = 20;

export const categories: StoreCategory[] = [
  { slug: 'motivation', name: 'Motivation', tagline: 'Discipline, mindset and grind edits that get saved and shared.', icon: 'flame', accent: ['#f97316', '#db2777'] },
  { slug: 'fitness', name: 'Fitness', tagline: 'Gym, transformation and workout Reels for coaches and pages.', icon: 'dumbbell', accent: ['#2563eb', '#06b6d4'] },
  { slug: 'food', name: 'Food & Recipe', tagline: 'Fast recipe and food-porn cuts made for taps and saves.', icon: 'utensils', accent: ['#ea580c', '#eab308'] },
  { slug: 'business', name: 'Business & Finance', tagline: 'Money, startup and side-hustle hooks that pull followers.', icon: 'trending', accent: ['#059669', '#10b981'] },
  { slug: 'tech', name: 'Tech & AI', tagline: 'Gadget, app and AI tips packaged as snackable Shorts.', icon: 'smartphone', accent: ['#7c3aed', '#6366f1'] },
  { slug: 'fashion', name: 'Fashion & Style', tagline: 'Outfit, grooming and style transitions that stop the scroll.', icon: 'shirt', accent: ['#db2777', '#9333ea'] },
];

export const products: VideoProduct[] = [
  // ─── Motivation ───────────────────────────────────────────────────────────
  {
    slug: 'discipline-over-motivation',
    title: 'Discipline Over Motivation',
    category: 'motivation',
    hook: 'Motivation is a lie. Here is what actually works.',
    description: 'A punchy 25-second mindset edit with captions, trending audio cues and a strong CTA — ready to post.',
    formats: ['reel', 'short'],
    duration: '25s',
    bestFor: 'Coaches & personal brands',
    tags: ['discipline', 'mindset', 'grind', 'self improvement'],
    featured: true,
  },
  {
    slug: '5am-club-reset',
    title: 'The 5 AM Reset',
    category: 'motivation',
    hook: 'Win the morning, win the day — do these 3 things.',
    description: 'Three-step morning routine edit with on-screen text and a save-worthy ending frame.',
    formats: ['reel', 'short'],
    duration: '30s',
    bestFor: 'Lifestyle & productivity pages',
    tags: ['morning routine', 'productivity', 'habits'],
  },

  // ─── Fitness ──────────────────────────────────────────────────────────────
  {
    slug: 'gym-glow-transformation',
    title: '30-Day Glow-Up Transformation',
    category: 'fitness',
    hook: 'What 30 days of showing up actually looks like.',
    description: 'Before/after style transformation Reel with beat-synced cuts, progress captions and a follow CTA.',
    formats: ['reel'],
    duration: '22s',
    bestFor: 'Gyms & fitness coaches',
    tags: ['transformation', 'gym', 'weight loss', 'fitness'],
    featured: true,
  },
  {
    slug: 'home-workout-no-equipment',
    title: 'No-Equipment Home Workout',
    category: 'fitness',
    hook: 'No gym? No excuses. Save this 4-move circuit.',
    description: 'Clean circuit demo with rep counters and timers burned in — ideal for a save-and-share post.',
    formats: ['reel', 'short'],
    duration: '28s',
    bestFor: 'Trainers & wellness pages',
    tags: ['home workout', 'no equipment', 'circuit'],
  },

  // ─── Food ─────────────────────────────────────────────────────────────────
  {
    slug: '2-minute-maggi-upgrade',
    title: '2-Minute Maggi Upgrade',
    category: 'food',
    hook: 'Stop making boring Maggi. Do this instead.',
    description: 'Overhead recipe cut with sizzle sounds, step captions and an irresistible final plating shot.',
    formats: ['reel', 'short'],
    duration: '24s',
    bestFor: 'Food pages & home cooks',
    tags: ['recipe', 'quick food', 'maggi', 'snack'],
  },
  {
    slug: 'high-protein-breakfast',
    title: '40g-Protein Breakfast',
    category: 'food',
    hook: 'The breakfast that keeps me full till 2 PM.',
    description: 'Fast recipe Reel with macro call-outs and a bold text hook — tuned for fitness-food crossover.',
    formats: ['reel'],
    duration: '26s',
    bestFor: 'Fitness & food creators',
    tags: ['high protein', 'breakfast', 'healthy recipe'],
  },

  // ─── Business & Finance ─────────────────────────────────────────────────────
  {
    slug: 'side-hustle-ideas-2026',
    title: '3 Side Hustles for 2026',
    category: 'business',
    hook: '3 side hustles you can start this weekend with ₹0.',
    description: 'List-style value Reel with animated text cards and a strong "follow for part 2" ending.',
    formats: ['reel', 'short'],
    duration: '32s',
    bestFor: 'Finance & business pages',
    tags: ['side hustle', 'make money', 'business ideas'],
    featured: true,
  },
  {
    slug: 'money-mistake-20s',
    title: 'The Money Mistake in Your 20s',
    category: 'business',
    hook: 'The one money habit that quietly keeps you broke.',
    description: 'Talking-point finance edit with captions and a bold stat overlay, built to spark comments.',
    formats: ['reel', 'short'],
    duration: '27s',
    bestFor: 'Personal finance creators',
    tags: ['personal finance', 'saving', 'money tips'],
  },

  // ─── Tech & AI ──────────────────────────────────────────────────────────────
  {
    slug: 'ai-tools-that-feel-illegal',
    title: '5 AI Tools That Feel Illegal',
    category: 'tech',
    hook: '5 free AI tools that feel illegal to know.',
    description: 'Fast-cut list Short with screen-capture overlays and a hook-heavy intro, ready to upload.',
    formats: ['short', 'reel'],
    duration: '34s',
    bestFor: 'Tech & AI pages',
    tags: ['ai tools', 'tech tips', 'productivity'],
    featured: true,
  },
  {
    slug: 'phone-settings-speed',
    title: 'Hidden Phone Settings',
    category: 'tech',
    hook: 'Turn this setting off — your phone will thank you.',
    description: 'Screen-recorded tips edit with zoom highlights and captions for silent autoplay.',
    formats: ['short', 'reel'],
    duration: '29s',
    bestFor: 'Gadget & how-to pages',
    tags: ['phone tips', 'android', 'iphone', 'tech'],
  },

  // ─── Fashion & Style ────────────────────────────────────────────────────────
  {
    slug: 'outfit-transition-3-looks',
    title: '3 Outfits, One Transition',
    category: 'fashion',
    hook: 'One base, three looks — which one are you?',
    description: 'Beat-synced outfit transition Reel with snap cuts and a poll-style ending to drive comments.',
    formats: ['reel'],
    duration: '18s',
    bestFor: 'Fashion & lifestyle creators',
    tags: ['outfit', 'transition', 'ootd', 'style'],
  },
  {
    slug: 'grooming-glow-up-men',
    title: 'Men’s 5-Step Glow-Up',
    category: 'fashion',
    hook: '5 grooming habits that instantly level you up.',
    description: 'Clean grooming checklist edit with captions and a confident CTA — made for saves.',
    formats: ['reel', 'short'],
    duration: '26s',
    bestFor: 'Men’s grooming & style pages',
    tags: ['grooming', 'glow up', 'mens style'],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────
export const storeHref = (slug?: string) => (slug ? `/store#${slug}` : '/store');

const bySlug = new Map(products.map((p) => [p.slug, p] as const));
export const getProduct = (slug: string): VideoProduct | undefined => bySlug.get(slug);
export const productsIn = (category: string): VideoProduct[] => products.filter((p) => p.category === category);
export const getCategory = (slug: string): StoreCategory | undefined => categories.find((c) => c.slug === slug);

/** "₹29" */
export const formatINR = (amount: number): string => `₹${amount.toLocaleString('en-IN')}`;

export const STORE_UPDATED = '2026-12-06';
