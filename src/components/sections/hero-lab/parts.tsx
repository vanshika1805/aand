import { Caveat } from 'next/font/google';
import type { CSSProperties, ReactNode } from 'react';
import { creators } from '@/content/creators';
import type { ChannelStats } from '@/lib/youtube';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { cx } from '@/lib/utils';

/** Handwriting for the pinboard option only (not preloaded). */
export const hand = Caveat({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-hand', display: 'swap', preload: false });

export type Channels = Record<string, ChannelStats>;

/** What every option's <h1> says to search engines and screen readers. */
export const seoLine = ' — websites, mobile apps, AI agents, brand videos and creator campaigns from one team in India.';

export function Eyebrow({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span className={cx('t-label fade-now flex items-center gap-3 text-fg-2', className)} style={style}>
      <span className="eyebrow-dot" aria-hidden="true" />
      Web, app &amp; AI development company in India
    </span>
  );
}

/** The h1: eyebrow + full sentence for crawlers + the visual headline (hidden from screen readers). */
export function Title({ children, className, eyebrowClass }: { children: ReactNode; className?: string; eyebrowClass?: string }) {
  return (
    <h1 id="hero-title">
      <Eyebrow className={eyebrowClass} />
      <span className="sr-only">{seoLine}</span>
      <span aria-hidden="true" className={cx('block', className)}>
        {children}
      </span>
    </h1>
  );
}

export function Ctas({ className, second = { href: '/portfolio', label: 'See our work' }, d = 350 }: { className?: string; second?: { href: string; label: string }; d?: number }) {
  return (
    <div className={cx('fade-now flex flex-wrap gap-3', className)} style={{ '--d': `${d}ms` } as CSSProperties}>
      <Magnetic>
        <Button href="/order-service">Start a project</Button>
      </Magnetic>
      <Button href={second.href} variant="secondary">
        {second.label}
      </Button>
    </div>
  );
}

const tones = ['theme-ink', 'theme-accent', 'theme-sand', 'theme-ink', 'theme-white'];

export function Faces({ channels, size = 32, ring = '#faf9f6', count = 5 }: { channels: Channels; size?: number; ring?: string; count?: number }) {
  const faces = creators.filter((c) => c.tier === 'partner').slice(0, count);
  return (
    <span className="flex" aria-hidden="true">
      {faces.map((c, i) => (
        <span key={c.handle} className={cx(tones[i % tones.length], 'rounded-full', i > 0 && '-ml-2.5')} style={{ boxShadow: `0 0 0 2px ${ring}` }}>
          <Avatar name={c.name} src={channels[c.handle]?.avatar} size={size} />
        </span>
      ))}
    </span>
  );
}

/** Tiny pixel-art icon: each string is a row, `#` is a filled pixel. */
export function PixelIcon({ rows, className }: { rows: string[]; className?: string }) {
  return (
    <svg viewBox={`0 0 ${rows[0].length} ${rows.length}`} className={className} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)))}
    </svg>
  );
}

export function Dots() {
  return (
    <>
      <i className="hl-dot" />
      <i className="hl-dot" />
      <i className="hl-dot" />
    </>
  );
}
