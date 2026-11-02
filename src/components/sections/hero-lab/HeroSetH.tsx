import Image from 'next/image';
import type { CSSProperties } from 'react';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { SplitWords } from '@/components/motion/SplitWords';
import { Ctas, Faces, Title, type Channels } from './parts';
import './hero-lab-7.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;
const projects = site.stats.projects.value;

/* ═══ 34 · Hyperspace: fly through a tunnel of real work ═══════════════════════ */
const warp: ({ img: string; tall?: boolean } | { word: string })[] = [
  { img: '/media/sites/daksh-desktop.webp' },
  { word: 'Websites' },
  { img: '/media/reviews/tsg-daksh.webp', tall: true },
  { img: '/media/sites/tecarc-desktop.webp' },
  { word: 'AI agents' },
  { img: '/media/reviews/xr-plays.webp', tall: true },
  { img: '/media/sites/iul-mobile.webp', tall: true },
  { word: 'Mobile apps' },
  { img: '/media/reviews/tsg-ronish.webp', tall: true },
  { img: '/media/sites/tecarc-mobile.webp', tall: true },
  { word: 'Video' },
  { img: '/media/reviews/oeyoutubers.webp', tall: true },
  { img: '/media/sites/daksh-mobile.webp', tall: true },
  { word: `${creatorCount} creators` },
  { img: '/media/reviews/hoxon.webp', tall: true },
  { word: 'Campaigns' },
];
const WARP_S = 7;

export function HeroWarp({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hwp relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div className="hwp-tunnel" aria-hidden="true">
        <div className="hwp-spin">
          {Array.from({ length: 40 }, (_, i) => (
            <i key={i} className="hwp-streak" style={v({ '--a': `${(i * 137.5) % 360}deg`, '--r': `${18 + ((i * 7) % 24)}vmin`, '--dl': `${(-i * 1.3) / 40}s` })} />
          ))}
          {warp.map((it, i) => (
            <span
              key={i}
              className={'word' in it ? 'hwp-item hwp-word' : it.tall ? 'hwp-item hwp-tall' : 'hwp-item'}
              style={v({ '--a': `${(i * 137.5 + 20) % 360}deg`, '--r': `${30 + ((i * 11) % 14)}vmin`, '--dl': `${(-i * WARP_S) / warp.length}s` })}
            >
              {'word' in it ? it.word : <Image src={it.img} alt="" fill sizes="22vmin" className="object-cover object-top" />}
            </span>
          ))}
        </div>
      </div>
      <span className="hwp-core" aria-hidden="true" />

      <div className="wrap hwp-in">
        <div className="hwp-zoom">
          <Title className="hwp-title mt-6" eyebrowClass="hwp-eyebrow">
            <SplitWords text="Idea to audience." now className="block" />
            <SplitWords text="*At warp speed.*" now delay={160} className="block" />
          </Title>
          <p className="hwp-lead fade-now" style={v({ '--d': '300ms' })}>
            Websites, apps and AI agents built in India — then launched into the feeds of millions by {creatorCount}{' '}
            creators.
          </p>
          <Ctas className="mt-8 justify-center" />
          <p className="hwp-faces fade-now" style={v({ '--d': '500ms' })}>
            <Faces channels={channels} size={28} ring="#05040f" />
            {projects}+ projects · {brandCount} brands · since {site.foundingYear}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══ 35 · Particles: thousands of points form the logo, then each service ═════ */
const logoPaths = [
  'M206 201 229 224h21v16L127 363v-51l18-18-2-34z',
  'm306 201-23 23h-21v16l123 123v-51l-18-18 2-34z',
  'm256 150 45 45-17 18h-56l-17-18z',
  'm256 249 44 45-16 18h-56l-16-18z',
];

export function HeroParticles({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hpt relative isolate overflow-clip" aria-labelledby="hero-title">
      <script src="/lab/fx-particles.js" async />
      <span className="hpt-grid" aria-hidden="true" />
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-8 gap-y-4 py-10 md:py-12 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="relative z-10">
          <Title className="hpt-title mt-6" eyebrowClass="hpt-eyebrow">
            <SplitWords text="Watch your idea" now className="block" />
            <SplitWords text="*take shape.*" now delay={160} className="block" />
          </Title>
          <p className="hpt-lead fade-now" style={v({ '--d': '250ms' })}>
            From a rough idea to a website, app or AI agent — then launched with {creatorCount} Indian creators. Built in
            India since {site.foundingYear}.
          </p>
          <Ctas className="mt-8" />
          <p className="hpt-faces fade-now" style={v({ '--d': '450ms' })}>
            <Faces channels={channels} size={30} ring="#06071a" />
            <span className="hpt-faces-t">
              {projects}+ projects · {brandCount} brands
              <small>Move your cursor through the shapes</small>
            </span>
          </p>
        </div>

        <div
          className="hpt-stage fade-now"
          aria-hidden="true"
          style={v({ '--d': '100ms' })}
          data-fx="particles"
          suppressHydrationWarning
          data-words={['WEBSITES', 'APPS', 'AI AGENTS', 'VIDEO', `${creatorCount} CREATORS`].join('|')}
          data-logo={logoPaths.join('|')}
          data-logo-box="120 140 272 232"
        >
          <svg viewBox="120 140 272 232" className="hpt-fallback">
            {logoPaths.map((d) => (
              <path key={d} d={d} />
            ))}
          </svg>
          <canvas suppressHydrationWarning />
        </div>
      </div>
    </section>
  );
}

/* ═══ 37 · Liquid: a live colour field, with real work in orbit ════════════════ */
const orbit: ({ img: string } | { word: string })[] = [
  { img: '/media/sites/daksh-desktop.webp' },
  { word: 'Websites' },
  { img: '/media/reviews/tsg-daksh.webp' },
  { word: 'AI agents' },
  { img: '/media/sites/tecarc-desktop.webp' },
  { word: 'Apps' },
  { img: '/media/reviews/xr-plays.webp' },
  { word: 'Video' },
  { img: '/media/sites/iul-mobile.webp' },
  { word: 'Creators' },
];

export function HeroLiquid({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hlq relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <script src="/lab/fx-liquid.js" async />
      {/* The effect script marks this element when it starts, sometimes before hydration */}
      <div className="hlq-bg" aria-hidden="true" data-fx="liquid" suppressHydrationWarning>
        <canvas suppressHydrationWarning />
      </div>
      <div className="hlq-orbit" aria-hidden="true">
        {orbit.map((o, i) => (
          <span key={i} className={'word' in o ? 'hlq-card hlq-word' : 'hlq-card'} style={v({ '--a': `${i * 36}deg`, '--dl': `${(-i * 28) / orbit.length}s` })}>
            {'word' in o ? o.word : <Image src={o.img} alt="" fill sizes="12vw" className="object-cover object-top" />}
          </span>
        ))}
      </div>
      <span className="hlq-shade" aria-hidden="true" />

      <div className="wrap hlq-in">
        <Title className="hlq-title mt-6" eyebrowClass="hlq-eyebrow">
          <SplitWords text="Brands that" now className="block" />
          <SplitWords text="*refuse to sit still.*" now delay={150} className="block" />
        </Title>
        <p className="hlq-lead fade-now" style={v({ '--d': '280ms' })}>
          Websites, apps and AI agents with life in them — built in India and launched with {creatorCount} creators.
        </p>
        <Ctas className="mt-8 justify-center" />
        <p className="hlq-faces fade-now" style={v({ '--d': '480ms' })}>
          <Faces channels={channels} size={28} ring="#0b0820" />
          {projects}+ projects · {brandCount} brands · since {site.foundingYear}
        </p>
      </div>
    </section>
  );
}

/* ═══ 38 · Glitch: an RGB-split signal of real work ═══════════════════════════ */
const glitchWords = ['websites', 'apps', 'AI agents', 'videos', 'campaigns'];
const tiles = [
  '/media/sites/daksh-desktop.webp',
  '/media/reviews/tsg-daksh.webp',
  '/media/sites/tecarc-desktop.webp',
  '/media/reviews/tsg-ronish.webp',
  '/media/reviews/xr-plays.webp',
  '/media/sites/iul-mobile.webp',
];

export function HeroGlitch({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hgl relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div className="hgl-tiles" aria-hidden="true">
        {tiles.map((src, i) => (
          <span key={src} className="hgl-tile" style={v({ '--k': i })}>
            <Image src={src} alt="" fill sizes="34vw" className="object-cover object-top" />
            <span className="hgl-slice">
              <Image src={src} alt="" fill sizes="34vw" className="object-cover object-top" />
            </span>
          </span>
        ))}
      </div>
      <span className="hgl-bars" aria-hidden="true" />
      <span className="hgl-scan" aria-hidden="true" />

      <div className="wrap hgl-in">
        <p className="hgl-status fade-now" aria-hidden="true">
          <span>● Rec</span>
          <span>Signal: Lucknow → India</span>
          <span>{creatorCount} channels live</span>
        </p>
        <Title className="hgl-title mt-6" eyebrowClass="hgl-eyebrow">
          <span className="block">We make</span>
          <span className="hgl-cycle">
            {glitchWords.map((w, i) => (
              <span key={w} className="hgl-w" data-t={w} style={v({ '--dl': `${i * 2 - 10}s` })}>
                {w}
              </span>
            ))}
          </span>
          <span className="hgl-sub block">
            that <em>stop the scroll.</em>
          </span>
        </Title>
        <p className="hgl-lead fade-now" style={v({ '--d': '250ms' })}>
          Websites, apps, AI agents and video — built in India, then pushed out by {creatorCount} creators with an audience.
        </p>
        <Ctas className="mt-8" />
        <p className="hgl-faces fade-now" style={v({ '--d': '450ms' })}>
          <Faces channels={channels} size={28} ring="#07060c" />
          {projects}+ projects · {brandCount} brands · since {site.foundingYear}
        </p>
      </div>
    </section>
  );
}
