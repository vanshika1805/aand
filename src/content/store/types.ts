/**
 * Video store (D-089): ready-to-upload viral Shorts & Reels sold for a flat ₹29 each.
 * One record = one buyable video concept. Delivery is manual: after payment the buyer's
 * order is recorded and the team emails the finished video within 24–48 h (src/lib/store).
 *
 * To add a real product: copy an entry in src/content/store/index.ts, give it a unique
 * `slug`, fill the copy, and (optionally) drop a 9:16 thumbnail in /public/store/ and set
 * `thumbnail`. With no thumbnail a styled gradient from the category is shown, so the grid
 * always looks finished.
 */
export type VideoFormat = 'reel' | 'short';

export interface StoreCategory {
  slug: string;
  /** Menu and card name */
  name: string;
  /** One line under the category heading */
  tagline: string;
  /** Lucide icon name registered in src/components/store/icons.ts */
  icon: StoreIconKey;
  /** Two CSS colours for the placeholder thumbnail gradient */
  accent: [string, string];
}

export type StoreIconKey =
  | 'flame'
  | 'dumbbell'
  | 'utensils'
  | 'trending'
  | 'smartphone'
  | 'shirt'
  | 'plane'
  | 'sparkles';

export interface VideoProduct {
  slug: string;
  /** Card title — the video concept */
  title: string;
  /** Category slug (see categories below) */
  category: string;
  /** The scroll-stopping hook/first line, shown in quotes on the card */
  hook: string;
  /** 1–2 sentences: what the buyer receives */
  description: string;
  /** Which platforms the cut is sized for */
  formats: VideoFormat[];
  /** Human duration, e.g. "22s" */
  duration: string;
  /** Who it suits, e.g. "Gyms & coaches" */
  bestFor: string;
  /** Search/discovery tags */
  tags: string[];
  /** Optional 9:16 image served from /public, e.g. "/store/gym-glow.jpg" */
  thumbnail?: string;
  /** Optional public preview link (watermarked sample) */
  preview?: string;
  /** Set true for a few standout items */
  featured?: boolean;
}
