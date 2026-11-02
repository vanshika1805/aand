import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { reviews } from '@/content/reviews';
import { totalSubscribers } from '@/lib/youtube';
import { formatCompact } from '@/lib/utils';
import { SplitWords } from '@/components/motion/SplitWords';
import { LogoMark } from '@/components/layout/Logo';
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

/* ═══ 36 · Title sequence: a 15-second promo cut on one CSS clock ══════════════ */
type Fx = 'slam' | 'drop' | 'left' | 'right' | 'pop' | 'flip' | 'rise';
const PT = 15000;
const SCENES = [0, 2000, 4200, 6400, 8400, 10800, 12800];
const sceneEnd = (i: number) => SCENES[i + 1] ?? PT;
const FROM: Record<Fx, string> = {
  slam: 'scale(2.8) rotate(-10deg)',
  drop: 'translate3d(0,-160%,0) rotate(6deg)',
  left: 'translate3d(-140%,0,0)',
  right: 'translate3d(140%,0,0)',
  pop: 'scale(0) rotate(-12deg)',
  flip: 'perspective(900px) rotateY(100deg)',
  rise: 'translate3d(0,90%,0)',
};
const EASE: Record<Fx, string> = {
  slam: 'cubic-bezier(.2,1.45,.35,1)',
  drop: 'cubic-bezier(.3,1.55,.5,1)',
  left: 'cubic-bezier(.16,1,.3,1)',
  right: 'cubic-bezier(.16,1,.3,1)',
  pop: 'cubic-bezier(.3,1.8,.5,1)',
  flip: 'cubic-bezier(.2,1.25,.3,1)',
  rise: 'cubic-bezier(.16,1,.3,1)',
};
const pp = (ms: number) => `${+((ms / PT) * 100).toFixed(3)}%`;

function promoCss(items: { at: number; fx: Fx; end: number; zoom?: boolean }[]) {
  let css = '';
  SCENES.forEach((a, i) => {
    const b = sceneEnd(i);
    css +=
      i === 0
        ? `@keyframes hpm-s0{0%,${pp(b - 1)}{opacity:1}${pp(b)},100%{opacity:0}}`
        : `@keyframes hpm-s${i}{0%,${pp(a - 1)}{opacity:0}${pp(a)},${pp(b - 1)}{opacity:1}${pp(b)},100%{opacity:0}}`;
  });
  items.forEach((it, i) => {
    const out = it.zoom
      ? `${pp(it.end)}{opacity:1;transform:none;animation-timing-function:cubic-bezier(.7,0,.84,0)}${pp(it.end + 380)},100%{opacity:0;transform:scale(9)}`
      : `${pp(it.end - 1)}{opacity:1;transform:none}${pp(it.end)},100%{opacity:0;transform:none}`;
    css += `@keyframes hpm-e${i}{0%,${pp(it.at)}{opacity:0;transform:${FROM[it.fx]};animation-timing-function:${EASE[it.fx]}}${pp(it.at + 560)}{opacity:1;transform:none}${out}}`;
  });
  // A skewed bar sweeps across every cut, so scene changes land under it
  const at = (x: string) => `transform:translate3d(${x},0,0) skewX(-14deg)`;
  let w = `0%{${at('0%')}}${pp(260)}{${at('105%')}}${pp(262)}{${at('-105%')}}`;
  SCENES.slice(1).forEach((b) => {
    w += `${pp(b - 260)}{${at('-105%')}}${pp(b)}{${at('0%')}}${pp(b + 260)}{${at('105%')}}${pp(b + 262)}{${at('-105%')}}`;
  });
  css += `@keyframes hpm-wipe{${w}${pp(PT - 260)}{${at('-105%')}}100%{${at('0%')}}}`;
  return css;
}

export function HeroPromo({ channels = {} }: { channels?: Channels }) {
  const reach = totalSubscribers(channels);
  const items: { at: number; fx: Fx; end: number; zoom?: boolean }[] = [];
  /** Registers one animated element: enters at `at` with `fx`, leaves at its scene's end (or zooms out). */
  const E = (scene: number, at: number, fx: Fx, zoom?: number) => {
    items.push({ at, fx, end: zoom ?? sceneEnd(scene), zoom: zoom !== undefined });
    return { animationName: `hpm-e${items.length - 1}` } as CSSProperties;
  };
  const S = (i: number) => ({ animationName: `hpm-s${i}` }) as CSSProperties;
  const crew = ['tsg-daksh', 'tsg-ronish', 'xr-plays', 'oeyoutubers', 'hoxon'].map((id) => reviews.find((r) => r.id === id)!);
  const row = (words: string[]) => (
    <span className="hpm-row-in">
      {[0, 1].map((k) => (
        <span key={k}>
          {words.map((w) => (
            <b key={w}>{w}</b>
          ))}
        </span>
      ))}
    </span>
  );

  const scenes: ReactNode = (
    <>
      <div className="hpm-scene hpm-c1" style={S(0)}>
        <span className="hpm-burst" style={E(0, 520, 'pop')} />
        <span className="hpm-line">
          <b className="hpm-w1" style={E(0, 100, 'slam')}>
            Got
          </b>
          <b className="hpm-w1" style={E(0, 300, 'slam')}>
            an
          </b>
        </span>
        <b className="hpm-w2" style={E(0, 560, 'slam')}>
          idea?
        </b>
      </div>

      <div className="hpm-scene hpm-c2" style={S(1)}>
        <span className="hpm-row hpm-r1" style={E(1, 2060, 'left')}>
          {row(['Websites', 'Mobile apps', 'AI agents'])}
        </span>
        <span className="hpm-row hpm-r2" style={E(1, 2120, 'right')}>
          {row(['Booking systems', 'Stores', 'Dashboards'])}
        </span>
        <span className="hpm-row hpm-r3" style={E(1, 2180, 'left')}>
          {row(['Chatbots', 'CRMs', 'Billing software'])}
        </span>
        <b className="hpm-w3" style={E(1, 2380, 'slam')}>
          We build it.
        </b>
      </div>

      <div className="hpm-scene hpm-c3" style={S(2)}>
        <span className="hpm-browser" style={E(2, 4300, 'flip')}>
          <span className="hpm-bar">
            <i />
            <i />
            <i />
            dakshhealthcare.in
          </span>
          <span className="relative block aspect-[16/10]">
            <Image loading="eager" src="/media/sites/daksh-desktop.webp" alt="" fill sizes="50vw" className="object-cover object-top" />
          </span>
        </span>
        <span className="hpm-phone" style={E(2, 4620, 'pop')}>
          <Image loading="eager" src="/media/sites/daksh-mobile.webp" alt="" fill sizes="16vw" className="object-cover object-top" />
        </span>
        <span className="hpm-chip" style={E(2, 4950, 'right')}>
          Phone · tablet · desktop
        </span>
        <span className="hpm-stamp" style={E(2, 5350, 'slam')}>
          Live ✓
        </span>
        <span className="hpm-cap" style={E(2, 5100, 'rise')}>
          Real client site · Daksh Healthcare
        </span>
      </div>

      <div className="hpm-scene hpm-c4" style={S(3)}>
        <span className="hpm-line">
          <b className="hpm-w4" style={E(3, 6500, 'drop')}>
            Then
          </b>
          <b className="hpm-w4" style={E(3, 6660, 'drop')}>
            we
          </b>
        </span>
        <b className="hpm-w5" style={E(3, 6820, 'drop', 8020)}>
          launch
        </b>
        <b className="hpm-w4" style={E(3, 6980, 'drop')}>
          it.
        </b>
      </div>

      <div className="hpm-scene hpm-c5" style={S(4)}>
        <span className="hpm-crew">
          {crew.map((c, i) => (
            <span key={c.id} className="hpm-card" style={E(4, 8480 + i * 140, i % 2 ? 'drop' : 'pop')}>
              <span className="relative block aspect-[3/4]">
                <Image loading="eager" src={`/media/reviews/${c.id}.webp`} alt="" fill sizes="16vw" className="object-cover object-[50%_30%]" />
              </span>
              <b>{c.name}</b>
              <small>{c.audience}</small>
            </span>
          ))}
        </span>
        <b className="hpm-w6" style={E(4, 9400, 'left')}>
          {creatorCount} creators
        </b>
      </div>

      <div className="hpm-scene hpm-c6" style={S(5)}>
        <span className="hpm-rays" />
        <b className="hpm-w7" style={E(5, 10950, 'slam')}>
          {reach ? `${formatCompact(reach)}+` : `${brandCount}`}
        </b>
        <span className="hpm-w8" style={E(5, 11400, 'rise')}>
          {reach ? 'subscribers across our creators' : 'brands featured in our work'}
        </span>
      </div>

      <div className="hpm-scene hpm-c7" style={S(6)}>
        <span className="hpm-logo" style={E(6, 12900, 'pop')}>
          <LogoMark className="size-full" />
        </span>
        <b className="hpm-w9" style={E(6, 13150, 'rise')}>
          Arcade Alliance
        </b>
        <span className="hpm-w10" style={E(6, 13400, 'rise')}>
          Websites · Apps · AI · Video · Creators
        </span>
      </div>
    </>
  );

  return (
    <section className="hpm relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <style dangerouslySetInnerHTML={{ __html: promoCss(items) }} />
      <div className="hpm-stage" aria-hidden="true">
        {scenes}
        <span className="hpm-wipe" />
      </div>
      <div className="hpm-third">
        <div className="wrap hpm-third-in">
          <div>
            <Title className="hpm-title mt-2" eyebrowClass="hpm-eyebrow">
              <SplitWords text="Ideas, *launched loud.*" now />
            </Title>
            <p className="hpm-lead">
              Websites, apps and AI agents — built in India, launched by {creatorCount} creators.
            </p>
          </div>
          <Ctas />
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
