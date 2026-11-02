/**
 * Video reviews from creators we work with (migrated from the old testimonials.ts).
 * Videos are compressed by `pnpm media` into /public/media/reviews:
 *   <id>.mp4          full 720p with sound (loaded on click)
 *   <id>-preview.mp4  ~5 s muted 480p loop (autoplays in view)
 *   <id>.webp         poster frame
 * The six text "testimonials" of the old site looked like placeholders and are not used (D-010).
 */
export interface Review {
  id: string;
  name: string;
  /** YouTube @handle, used to show live subscriber counts */
  handle?: string;
  /** Shown when live stats are unavailable (owner-provided figure from the old site) */
  audience: string;
  platform: 'YouTube' | 'Instagram';
  /** What we did for them — links to the matching service */
  serviceLabel: string;
  serviceSlug: string;
  /** Same review on YouTube Shorts */
  youtubeUrl: string;
}

export const reviews: Review[] = [
  {
    id: 'tsg-daksh',
    name: 'TSG Daksh',
    handle: '@tsg_daksh',
    audience: '2.8M subscribers',
    platform: 'YouTube',
    serviceLabel: 'Video editing',
    serviceSlug: 'vfx-video-editing',
    youtubeUrl: 'https://youtube.com/shorts/7T6JXEepYsk',
  },
  {
    id: 'tsg-daksh-abhi',
    name: 'TSG Daksh & Abhi',
    handle: '@tsg_daksh',
    audience: '2.8M subscribers',
    platform: 'YouTube',
    serviceLabel: 'Video editing',
    serviceSlug: 'vfx-video-editing',
    youtubeUrl: 'https://youtube.com/shorts/q5qBdtPFTHs',
  },
  {
    id: 'tsg-ronish',
    name: 'TSG Ronish',
    handle: '@TSGRONISH',
    audience: '1.5M followers',
    platform: 'YouTube',
    serviceLabel: 'Video editing',
    serviceSlug: 'vfx-video-editing',
    youtubeUrl: 'https://youtube.com/shorts/nino8OkUgxM',
  },
  {
    id: 'dante-hindustani',
    name: 'Dante Hindustani',
    handle: '@DHindustani',
    audience: '850K subscribers',
    platform: 'YouTube',
    serviceLabel: 'Video editing',
    serviceSlug: 'vfx-video-editing',
    youtubeUrl: 'https://youtube.com/shorts/Ya55w5CMDYI',
  },
  {
    id: 'xr-plays',
    name: 'XR Plays',
    audience: '650K subscribers',
    platform: 'YouTube',
    serviceLabel: 'Social media growth',
    serviceSlug: 'social-media-marketing',
    youtubeUrl: 'https://youtube.com/shorts/IShWJ_4_fR4',
  },
  {
    id: 'oeyoutubers',
    name: 'OeYoutubers',
    audience: '320K followers',
    platform: 'Instagram',
    serviceLabel: 'Social media growth',
    serviceSlug: 'social-media-marketing',
    youtubeUrl: 'https://youtube.com/shorts/jjzaafuDHmc',
  },
  {
    id: 'hoxon',
    name: 'Hoxon',
    handle: '@itshoxon',
    audience: '125K subscribers',
    platform: 'YouTube',
    serviceLabel: 'Social media growth',
    serviceSlug: 'social-media-marketing',
    youtubeUrl: 'https://youtube.com/shorts/Zikw_XEQvRI',
  },
];

export function reviewMedia(id: string) {
  return {
    full: `/media/reviews/${id}.mp4`,
    preview: `/media/reviews/${id}-preview.mp4`,
    poster: `/media/reviews/${id}.webp`,
  };
}
