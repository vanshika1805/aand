import type { CSSProperties, ReactNode } from 'react';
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
import { cx } from '@/lib/utils';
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

// Throw order: shuffled so the screen fills organically instead of column by column.
const order = [3, 14, 0, 9, 16, 6, 1, 12, 10, 4, 17, 7, 2, 13, 11, 5, 15, 8];
// Fold order: a different shuffle, so the cards fold and drop in a ripple, not in sequence.
const foldOrder = [9, 2, 15, 6, 0, 12, 4, 17, 11, 1, 8, 14, 3, 16, 7, 13, 5, 10];

// Timeline (D-049, ≈ 4.1 s): throw-in 0–1.8 s · short hold · folds ripple 2.25–3.4 s ·
// pieces lift and fall 2.6–3.95 s while the backdrop lifts · intro-end 4.1 s (globals.css).
const THROW_STAGGER = 55;
const FOLD_START = 2250; // ms — every card has landed and settled
const FOLD_STAGGER = 26;
const FALL_AFTER_FOLD = 380;

function timing(index: number): CSSProperties {
  const fold = FOLD_START + foldOrder.indexOf(index) * FOLD_STAGGER;
  return {
    '--t': `${order.indexOf(index) * THROW_STAGGER}ms`,
    '--lift': `${((index * 37) % 30) - 15}vh`,
    '--spin': `${index % 2 ? 38 : -26}deg`,
    '--fold': `${fold}ms`,
    '--fall': `${fold + FALL_AFTER_FOLD}ms`,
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
  } as CSSProperties;
}

interface FoldProps {
  style: CSSProperties;
  /** Classes of the visible face (size, colour, layout) */
  face: string;
  /** Classes of the paper back that the fold reveals */
  back: string;
  axis: 'x' | 'y';
  variant?: string;
  children: ReactNode;
}

/**
 * One intro piece that folds like paper (D-039): the face is drawn twice — the in-flow copy
 * shows one half, the copy on the flap shows the other half and swings over it — then the
 * folded piece drops off the screen.
 */
function Fold({ style, face, back, axis, variant, children }: FoldProps) {
  return (
    <div className="intro-item" style={style}>
      <div className={cx('fold', axis === 'y' && 'fold-y', variant)}>
        <span className="fold-shadow" />
        <div className={cx('fold-face', face)}>{children}</div>
        <div className="fold-flap">
          <div className={cx('fold-face', face)}>{children}</div>
          <span className={cx('fold-back', back)} />
        </div>
      </div>
    </div>
  );
}

/**
 * First-visit intro (D-034, D-039): service cards and social icons are thrown in from the
 * right until they fill the screen, then every piece folds in half like paper and drops
 * away, revealing the page. Pure CSS — the page is fully rendered underneath (no effect on
 * SEO/LCP). Shown once per browser session (inline script in the layout adds `intro-seen`),
 * skipped with any click or key, never shown with reduced motion.
 */
export function IntroLoader() {
  const brandFold = FOLD_START + foldOrder.length * FOLD_STAGGER + 80;
  return (
    <div id="intro" className="intro" aria-hidden="true">
      {cards.map((c, i) => (
        <Fold
          key={c.label}
          style={{ ...place(c.land, c.port), ...timing(i) }}
          face={`intro-card theme-${c.tone}`}
          back={`theme-${c.tone}`}
          axis={i % 3 === 1 ? 'y' : 'x'}
        >
          <span className="intro-card-icon">
            <c.Icon size={20} strokeWidth={1.75} />
          </span>
          <span className="mt-auto block">
            <span className="intro-card-label">{c.label}</span>
            <span className="intro-card-note">{c.note}</span>
          </span>
        </Fold>
      ))}
      {socials.map((s, i) => (
        <Fold
          key={s.name}
          style={{ ...place(s.land, s.port), ...timing(cards.length + i) }}
          face={`intro-social intro-social-${s.name}`}
          back={`intro-social-${s.name}`}
          axis={i % 2 ? 'y' : 'x'}
          variant="fold-social"
        >
          <SocialIcon name={s.name} size={44} className="size-[46%]" />
        </Fold>
      ))}
      <Fold
        style={
          {
            ...place([50, 50, -2], [50, 50, -2]),
            '--t': '1000ms',
            '--lift': '0vh',
            '--spin': '24deg',
            '--fold': `${brandFold}ms`,
            '--fall': `${brandFold + FALL_AFTER_FOLD}ms`,
            '--fx': '0vw',
            '--fr': '-12deg',
          } as CSSProperties
        }
        face="intro-brand"
        back="theme-white"
        axis="x"
        variant="fold-brand"
      >
        <LogoMark className="h-9 w-auto shrink-0 sm:h-11" />
        <span className="leading-none">
          <span className="block text-[clamp(1.05rem,2vw,1.6rem)] font-[780] tracking-[-0.035em] [font-stretch:112%]">Arcade Alliance</span>
          <span className="t-label mt-1.5 block text-fg-3">Build · Grow · Amplify</span>
        </span>
      </Fold>
      <IntroSkip />
    </div>
  );
}
