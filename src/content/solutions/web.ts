import type { CatalogueEntry } from './types';
import { webLiveWave3 } from './live/apps-web-wave3';
import { webLiveWave2 } from './live/apps-web-wave2';
import { webLive } from './live/web';

/** Web development samples. Groups: Business websites · E-commerce · Industry websites · Portals & platforms. */

export const web: CatalogueEntry[] = [
  ...webLiveWave3,
  ...webLiveWave2,
  ...webLive,



  // ─── Portals & platforms ────────────────────────────────────────
];
