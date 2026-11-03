import type { CSSProperties } from 'react';
import {
  Bot,
  Clapperboard,
  Film,
  Globe,
  ImageIcon,
  LayoutDashboard,
  Megaphone,
  Palette,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SocialIcon, type SocialIconName } from '@/components/ui/SocialIcon';
import { LogoMark } from './Logo';
import { IntroSkip } from './IntroSkip';

/** [x %, y %, rotation °] — one set for landscape screens, one for portrait (phones). */
type Spot = [number, number, number];

interface CardItem {
  label: string;
  note: string;
  Icon: LucideIcon;
  tone: 'white' | 'ink' | 'accent' | 'sand';
  land: Spot;
  port: Spot;
}

interface SocialItem {
  name: SocialIconName;
  land: Spot;
  port: Spot;
}

const cards: CardItem[] = [
  { label: 'Websites', note: 'Next.js · SEO', Icon: Globe, tone: 'white', land: [11, 19, -6], port: [20, 12, -6] },
  { label: 'Mobile apps', note: 'iOS · Android', Icon: Smartphone, tone: 'ink', land: [37, 15, 4], port: [52, 14, 5] },
  { label: 'AI agents', note: 'Chat · Voice', Icon: Bot, tone: 'accent', land: [63, 20, -3], port: [83, 11, -4] },
  { label: 'Sponsored videos', note: 'Brand × creator', Icon: Clapperboard, tone: 'white', land: [89, 17, 7], port: [16, 37, 6] },
  { label: 'Thumbnails', note: 'Made to be clicked', Icon: ImageIcon, tone: 'sand', land: [13, 52, 5], port: [50, 35, -7] },
  { label: 'Video editing', note: 'Shorts · Long-form', Icon: Film, tone: 'ink', land: [36, 55, -8], port: [84, 38, 4] },
  { label: 'Branding', note: 'Logo · Identity', Icon: Palette, tone: 'white', land: [67, 58, 6], port: [18, 62, -5] },
  { label: 'Software', note: 'SaaS · Dashboards', Icon: LayoutDashboard, tone: 'white', land: [88, 53, -5], port: [50, 65, 7] },
  { label: 'Creator campaigns', note: 'Influencer marketing', Icon: Megaphone, tone: 'accent', land: [10, 84, -4], port: [83, 63, -6] },
  { label: 'Growth', note: 'Ads · Social · SEO', Icon: TrendingUp, tone: 'white', land: [38, 83, 8], port: [17, 88, 5] },
  { label: 'UGC', note: 'Real people, real reviews', Icon: Sparkles, tone: 'sand', land: [62, 86, -6], port: [51, 87, -4] },
  { label: 'Automation', note: 'Workflows that run 24/7', Icon: Workflow, tone: 'ink', land: [90, 84, 4], port: [84, 89, 7] },
];

const socials: SocialItem[] = [
  { name: 'youtube', land: [25, 35, -12], port: [34, 24, -12] },
  { name: 'instagram', land: [76, 33, 10], port: [70, 25, 10] },
  { name: 'whatsapp', land: [24, 69, 9], port: [30, 76, 9] },
  { name: 'x', land: [50, 29, -8], port: [70, 51, -8] },
  { name: 'linkedin', land: [77, 70, -10], port: [71, 77, -10] },
  { name: 'discord', land: [51, 74, 12], port: [28, 50, 12] },
];

// Throw order: shuffled so the screen fills organically, not row by row. Fall order: a different shuffle.
const order = [3, 14, 0, 9, 16, 6, 1, 12, 10, 4, 17, 7, 2, 13, 11, 5, 15, 8];
const fallOrder = [9, 2, 15, 6, 0, 12, 4, 17, 11, 1, 8, 14, 3, 16, 7, 13, 5, 10];

// Timeline (D-069, ≈ 4.1 s; the overlay's own end, backdrop fade and --intro-delay are unchanged in globals.css):
// logo assembles + engine ignites 0–1 s · lift-off 1 s, gone by 2.1 s · the exhaust throws the pieces 1–1.5 s, they
// land by 2.4 s · the brand badge pops 2.05 s · everything falls 2.85–4 s while the backdrop lifts (2.95–3.6 s).
const LIFT = 1000;
const ASCENT = 1100; // matches .rk-rocket's lift animation
const THROW_STAGGER = 30;
const FALL_START = 2850;
const FALL_STAGGER = 22;
/** How far the rocket has climbed (vh) at a moment of its lift-off (the climb accelerates, quadratic ease-in).
 *  Pieces fly out of the flame — its height (--exhaust, set per orientation in CSS) minus this — so later ones
 *  start higher up the trail. */
const climbAt = (ms: number) => 185 * Math.max(0, (ms - LIFT) / ASCENT) ** 2;

function timing(index: number): CSSProperties {
  const t = LIFT + order.indexOf(index) * THROW_STAGGER;
  return {
    '--t': `${t}ms`,
    '--climb': climbAt(t).toFixed(1),
    '--spin': `${index % 2 ? 160 : -140}deg`,
    '--fall': `${FALL_START + fallOrder.indexOf(index) * FALL_STAGGER}ms`,
    '--fx': `${((index * 53) % 21) - 10}vw`,
    '--fr': `${((index * 37) % 70) - 35}deg`,
  } as CSSProperties;
}

function place(land: Spot, port: Spot): CSSProperties {
  return {
    '--x': `${land[0]}%`,
    '--y': `${land[1]}%`,
    '--r': `${land[2]}deg`,
    '--xp': `${port[0]}%`,
    '--yp': `${port[1]}%`,
    '--rp': `${port[2]}deg`,
    // the same spots as plain numbers, for the throw's vw/vh maths
    '--xn': land[0],
    '--yn': land[1],
    '--xpn': port[0],
    '--ypn': port[1],
  } as CSSProperties;
}

/** Smoke rolling out along the ground at ignition and lift-off: [dx vw, dy vh, size vmax, delay ms]. */
const puffs: [number, number, number, number][] = [
  [-9, -2, 11, 420], [9, -1, 11, 460], [-18, -3, 14, 560], [17, -2, 14, 600], [-5, -6, 12, 700], [6, -7, 12, 760],
  [-28, -4, 18, 960], [27, -3, 18, 980], [-42, -2, 21, 1040], [41, -3, 21, 1060], [-18, -10, 16, 1100], [19, -9, 16, 1120],
];
/** Sparks flung out of the flame at lift-off: [dx vw, dy vh, delay ms, colour]. */
const sparkColours = ['#ffb53d', '#ff4fa7', '#00aeef', '#ffd23f'];
const sparks = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  return [Math.round(Math.cos(a) * (22 + (i % 3) * 9)), Math.round(Math.abs(Math.sin(a)) * (14 + (i % 4) * 5) - 2), 1000 + (i % 5) * 70, sparkColours[i % 4]] as const;
});

/**
 * Intro (D-034, D-069, D-072): the logo is a rocket. It assembles on a launch pad, ignites and lifts off;
 * its exhaust throws the service cards and social icons out until they fill the screen, the brand badge lands
 * in the middle, then everything falls away under gravity as the backdrop lifts and the site appears. Pure CSS —
 * the page is fully rendered underneath (no effect on SEO/LCP). Shown on every load of the home page and on a
 * first visit elsewhere (inline script in the layout adds `intro-seen` otherwise), skipped with any click or key,
 * never shown with reduced motion.
 */
export function IntroLoader() {
  return (
    <div id="intro" className="intro" aria-hidden="true">
      <span className="rk-shadow" />
      {puffs.map(([dx, dy, size, d], i) => (
        <span key={i} className="rk-puff" style={{ '--dx': `${dx}vw`, '--dy': `${dy}vh`, '--s': `${size}vmax`, '--d': `${d}ms` } as CSSProperties} />
      ))}
      {sparks.map(([dx, dy, d, c], i) => (
        <span key={i} className="rk-spark" style={{ '--dx': `${dx}vw`, '--dy': `${dy}vh`, '--d': `${d}ms`, background: c } as CSSProperties} />
      ))}

      {cards.map((c, i) => (
        <div key={c.label} className="intro-item" style={{ ...place(c.land, c.port), ...timing(i) }}>
          <div className="rk-x">
            <div className={`rk-y intro-card theme-${c.tone}`}>
              <span className="intro-card-icon">
                <c.Icon size={20} strokeWidth={1.75} />
              </span>
              <span className="mt-auto block">
                <span className="intro-card-label">{c.label}</span>
                <span className="intro-card-note">{c.note}</span>
              </span>
            </div>
          </div>
        </div>
      ))}
      {socials.map((s, i) => (
        <div key={s.name} className="intro-item" style={{ ...place(s.land, s.port), ...timing(cards.length + i) }}>
          <div className="rk-x">
            <div className={`rk-y intro-social intro-social-${s.name}`}>
              <SocialIcon name={s.name} size={44} className="size-[46%]" />
            </div>
          </div>
        </div>
      ))}

      <div
        className="intro-item rk-brand"
        style={{ ...place([50, 50, -2], [50, 50, -2]), '--fall': `${FALL_START + fallOrder.length * FALL_STAGGER}ms`, '--fx': '0vw', '--fr': '-12deg' } as CSSProperties}
      >
        <div className="rk-pop intro-brand">
          <LogoMark className="h-9 w-auto shrink-0 sm:h-11" />
          <span className="leading-none">
            <span className="block text-[clamp(1.05rem,2vw,1.6rem)] font-[780] tracking-[-0.035em] [font-stretch:112%]">Arcade Alliance</span>
            <span className="t-label mt-1.5 block text-fg-3">Build · Grow · Amplify</span>
          </span>
        </div>
      </div>

      {/* The rocket: the logo itself, with its engine flame and exhaust trail */}
      <div className="rk-rocket">
        <span className="rk-trail" />
        <span className="rk-flame">
          <svg viewBox="0 0 40 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rk-fire" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff6cf" />
                <stop offset="0.3" stopColor="#ffc24a" />
                <stop offset="0.65" stopColor="#ff6a2b" stopOpacity="0.85" />
                <stop offset="1" stopColor="#ff4fa7" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="rk-core" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.45" stopColor="#6ad8ff" />
                <stop offset="1" stopColor="#00aeef" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M20 0C34 9 39 29 34 51 30 70 24 86 20 100 16 86 10 70 6 51 1 29 6 9 20 0Z" fill="url(#rk-fire)" />
            <path d="M20 3C28 10 30 25 27 40 25 50 22 59 20 68 18 59 15 50 13 40 10 25 12 10 20 3Z" fill="url(#rk-core)" />
          </svg>
        </span>
        <LogoMark className="rk-ship" />
      </div>
      <IntroSkip />
    </div>
  );
}
