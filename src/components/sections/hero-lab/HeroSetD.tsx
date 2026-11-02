import Image from 'next/image';
import type { CSSProperties } from 'react';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { reviews } from '@/content/reviews';
import { totalSubscribers } from '@/lib/youtube';
import { cx, formatCompact } from '@/lib/utils';
import { SplitWords } from '@/components/motion/SplitWords';
import { Ctas, Faces, PixelIcon, Title, type Channels } from './parts';
import { bricolage, mono, pixel } from './fonts';
import './hero-lab-3.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;
const projects = site.stats.projects.value;
const clients = site.stats.clients.value;

/* ═══ 14 · Arcade: the studio as an 8-bit arcade screen ════════════════════════ */
const icons = {
  web: ['##########', '#........#', '#.#####..#', '#........#', '#.###.##.#', '#........#', '##########', '....##....', '..######..'],
  app: ['#######', '#.....#', '#.###.#', '#.....#', '#.##..#', '#.....#', '#.....#', '#.....#', '#..#..#', '#######'],
  ai: ['....#....', '..#####..', '.#.....#.', '.#.#.#.#.', '.#.....#.', '.#.###.#.', '.#.....#.', '..#####..', '.##...##.'],
  video: ['#########', '#.......#', '#..#....#', '#..##...#', '#..###..#', '#..##...#', '#..#....#', '#.......#', '#########'],
  star: ['....#....', '...###...', '...###...', '#########', '.#######.', '..#####..', '..##.##..', '.##...##.', '.#.....#.'],
};
const powerUps = [
  { label: 'Websites', icon: icons.web, c: '#00aeef' },
  { label: 'Mobile apps', icon: icons.app, c: '#ffd23f' },
  { label: 'AI agents', icon: icons.ai, c: '#3dff8a' },
  { label: 'Video editing', icon: icons.video, c: '#ff4fa7' },
  { label: 'Creator campaigns', icon: icons.star, c: '#b69cff' },
];
const ranks = ['1ST', '2ND', '3RD', '4TH', '5TH'];

export function HeroArcade({ channels = {} }: { channels?: Channels }) {
  const reach = totalSubscribers(channels);
  const players = ['tsg-daksh', 'tsg-ronish', 'dante-hindustani', 'xr-plays', 'oeyoutubers'].map((id) => reviews.find((r) => r.id === id)!);
  return (
    <section className={cx('har relative isolate overflow-clip', pixel.variable)} aria-labelledby="hero-title" data-loop="">
      <span className="har-stars" aria-hidden="true" />
      <span className="har-stars har-stars-2" aria-hidden="true" />
      <span className="har-floor" aria-hidden="true">
        <i />
      </span>

      <div className="wrap har-in">
        <p className="har-hud fade-now" aria-hidden="true">
          <span>
            <small className="har-blink">1UP · Projects</small>
            <b>{projects}+</b>
          </span>
          <span>
            <small>Hi-score · Reach</small>
            <b>{reach ? formatCompact(reach) : `${brandCount} brands`}</b>
          </span>
          <span>
            <small>Players · Creators</small>
            <b>{creatorCount}</b>
          </span>
        </p>

        <div className="har-grid">
          <div>
            <Title className="har-title mt-6" eyebrowClass="har-eyebrow">
              <SplitWords text="Level up" now className="block" />
              <SplitWords text="your brand." now delay={140} className="har-title-2 block" />
            </Title>
            <p className="har-lead fade-now" style={v({ '--d': '250ms' })}>
              Websites, apps and AI agents built in India — then launched by {creatorCount} gaming and lifestyle creators
              who already have the audience.
            </p>
            <Ctas className="mt-8" />
          </div>

          <div className="har-screen fade-now" aria-hidden="true" style={v({ '--d': '200ms' })}>
            <p className="har-screen-h">Top players</p>
            <ol className="har-scores">
              {players.map((p, i) => (
                <li key={p.id} style={v({ '--d': `${500 + i * 160}ms` })}>
                  <span>{ranks[i]}</span>
                  <span>{p.name}</span>
                  <b>{p.audience.split(' ')[0]}</b>
                </li>
              ))}
            </ol>
            <p className="har-screen-f">Score = audience · creators we edit for</p>
            <p className="har-press har-blink">▶ Press start</p>
          </div>
        </div>

        <ul className="har-power fade-now" style={v({ '--d': '400ms' })}>
          {powerUps.map((p, i) => (
            <li key={p.label} style={v({ '--c': p.c, '--k': i })}>
              <PixelIcon rows={p.icon} className="har-icon" />
              <span>{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═══ 15 · Terminal: from idea to deployed, in one shell session ═══════════════ */
type Seg = [text: string, tone?: 'c' | 'f' | 's' | 'ok' | 'd' | 'u' | 'w' | 'a'];
type Line = { at: number; cmd?: boolean; segs: Seg[]; bar?: string };

const T = 16000;
const END = T - 700;
const pct = (ms: number) => `${+((ms / T) * 100).toFixed(2)}%`;
const chars = (segs: Seg[]) => segs.reduce((n, [s]) => n + s.length, 0);

/** One keyframes rule per line, so every line keeps its own place on the 16s loop. */
function termCss(lines: Line[], cardAt: number) {
  let css = '';
  lines.forEach((l, i) => {
    css += `@keyframes htm-l${i}{0%,${pct(l.at)}{opacity:0}${pct(l.at + 40)},${pct(END)}{opacity:1}100%{opacity:0}}`;
    if (l.cmd) {
      const n = chars(l.segs);
      css += `@keyframes htm-t${i}{0%,${pct(l.at + 300)}{clip-path:inset(0 100% 0 0);animation-timing-function:steps(${n},end)}${pct(l.at + 300 + n * 42)},100%{clip-path:inset(0)}}`;
    }
    if (l.bar) {
      css += `@keyframes htm-bar{0%,${pct(l.at + 200)}{transform:scaleX(0);animation-timing-function:cubic-bezier(.65,0,.35,1)}${pct(l.at + 1700)},100%{transform:scaleX(1)}}`;
    }
  });
  css += `@keyframes htm-card{0%,${pct(cardAt)}{opacity:0;transform:translate3d(0,1.2rem,0) scale(.97)}${pct(cardAt + 600)},${pct(END)}{opacity:1;transform:translate3d(0,0,0)}100%{opacity:0}}`;
  return css;
}

export function HeroTerminal({ channels = {} }: { channels?: Channels }) {
  const reach = totalSubscribers(channels);
  const lines: Line[] = [
    { at: 300, cmd: true, segs: [['arcade', 'c'], [' build '], ['website', 'w']] },
    { at: 1900, segs: [['  ✓ ', 'ok'], ['designed    ', 'd'], ['page by page, on brand']] },
    { at: 2300, segs: [['  ✓ ', 'ok'], ['responsive  ', 'd'], ['phone · tablet · desktop']] },
    { at: 2700, segs: [['  ✓ ', 'ok'], ['live        ', 'd'], ['dakshhealthcare.in', 'u']] },
    { at: 4300, cmd: true, segs: [['arcade', 'c'], [' build '], ['ai-agent', 'w'], [' --on ', 'f'], ['whatsapp', 's']] },
    { at: 6400, segs: [['  ✓ ', 'ok'], ['answers     ', 'd'], ['questions, orders, bookings']] },
    { at: 6800, segs: [['  ✓ ', 'ok'], ['speaks      ', 'd'], ['Hindi & English, 24×7']] },
    { at: 8200, cmd: true, segs: [['arcade', 'c'], [' launch '], ['--creators ', 'f'], [String(creatorCount), 'a']] },
    { at: 9600, bar: '1', segs: [['  ▸ ', 'a'], ['reach       ', 'd']] },
    { at: 11400, segs: [['  ✓ ', 'ok'], ['launched. ', 'w'], ['Your turn ↓', 'd']] },
  ];
  return (
    <section className={cx('htm relative isolate overflow-clip', mono.variable)} aria-labelledby="hero-title" data-loop="">
      <style dangerouslySetInnerHTML={{ __html: termCss(lines, 3000) }} />
      <span className="htm-dots" aria-hidden="true" />
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-14 gap-y-12 py-12 md:py-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="htm-path fade-now" aria-hidden="true">
            ~/arcade-alliance <span>main</span>
          </p>
          <Title className="htm-title mt-6" eyebrowClass="htm-eyebrow">
            <SplitWords text="From idea" now className="block" />
            <span className="block">
              <SplitWords text="to *deployed.*" now delay={140} />
              <i className="htm-caret" />
            </span>
          </Title>
          <p className="htm-lead fade-now" style={v({ '--d': '250ms' })}>
            We design, build and ship websites, apps and AI agents — then launch them with our network of{' '}
            {creatorCount} Indian creators.
          </p>
          <Ctas className="mt-8" />
          <ul className="htm-stats fade-now" style={v({ '--d': '450ms' })}>
            <li>{projects}+ projects shipped</li>
            <li>{clients}+ clients</li>
            <li>since {site.foundingYear}</li>
          </ul>
        </div>

        <div className="htm-stage fade-now" aria-hidden="true" style={v({ '--d': '150ms' })}>
          <div className="htm-term">
            <span className="htm-bar-top">
              <i />
              <i />
              <i />
              <span>arcade-alliance — zsh</span>
            </span>
            <span className="htm-body">
              {lines.map((l, i) => (
                <span key={i} className="htm-line" style={{ animationName: `htm-l${i}` }}>
                  {l.cmd && <span className="htm-p">$ </span>}
                  <span className={l.cmd ? 'htm-type' : undefined} style={l.cmd ? { animationName: `htm-t${i}` } : undefined}>
                    {l.segs.map(([s, tone], j) => (
                      <span key={j} className={tone && `htm-${tone}`}>
                        {s}
                      </span>
                    ))}
                  </span>
                  {l.bar && (
                    <>
                      <span className="htm-meter">
                        <i />
                      </span>
                      <span className="htm-w"> {reach ? `${formatCompact(reach)}+ subscribers` : `${brandCount} brands`}</span>
                    </>
                  )}
                </span>
              ))}
              <span className="htm-line" style={{ animationName: `htm-l${lines.length - 1}` }}>
                <span className="htm-p">$ </span>
                <i className="htm-caret" />
              </span>
            </span>
          </div>
          <span className="htm-card">
            <span className="htm-card-shot">
              <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="12rem" className="object-cover object-top" />
            </span>
            <span>
              <b>
                <i /> Ready
              </b>
              dakshhealthcare.in
              <small>Production · client site</small>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 16 · Brutalist: loud blocks, hard shadows, no apologies ══════════════════ */
const tape = ['Websites', 'Mobile apps', 'AI agents', 'Video editing', 'Creator campaigns'];

export function HeroBrutal({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hbr relative isolate overflow-clip" aria-labelledby="hero-title">
      <div className="wrap pb-10 pt-8 md:pb-12 md:pt-10">
        <div className="hbr-grid">
          <div className="hbr-card hbr-main" style={v({ '--d': '0ms' })}>
            <Title className="hbr-title mt-6" eyebrowClass="hbr-eyebrow">
              <SplitWords text="Built to" now className="block" />
              <span className="block">
                <SplitWords text="be" now delay={100} />{' '}
                <span className="hbr-hl">
                  <SplitWords text="seen." now delay={160} />
                </span>
              </span>
            </Title>
            <p className="hbr-lead fade-now" style={v({ '--d': '250ms' })}>
              Websites, apps and AI agents that refuse to blend in — designed and built in India, then launched by{' '}
              {creatorCount} creators.
            </p>
            <Ctas className="mt-7" />
            <span className="hbr-burst" aria-hidden="true">
              <span>
                Since
                <b>{site.foundingYear}</b>
              </span>
            </span>
          </div>

          <div className="hbr-card hbr-site" aria-hidden="true" style={v({ '--d': '120ms' })}>
            <span className="hbr-site-bar">
              <i />
              <i />
              <i />
              <span>dakshhealthcare.in</span>
            </span>
            <span className="relative block aspect-[16/10]">
              <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover object-top" priority />
            </span>
            <span className="hbr-sticker">Live ✓</span>
          </div>

          <div className="hbr-card hbr-stat hbr-pink" style={v({ '--d': '220ms' })}>
            <b>{projects}+</b>
            <span>projects delivered</span>
          </div>

          <div className="hbr-card hbr-stat hbr-cyan" style={v({ '--d': '300ms' })}>
            <Faces channels={channels} size={30} ring="#000" count={4} />
            <b>{creatorCount}</b>
            <span>
              creators · {brandCount} brands
            </span>
          </div>
        </div>

        <div className="hbr-tape" aria-hidden="true">
          <span className="hbr-track">
            {[0, 1].map((k) => (
              <span key={k}>
                {tape.map((t) => (
                  <span key={t}>
                    {t} <i>✸</i>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 17 · Blueprint: the site drawn up first, then built ══════════════════════ */
export function HeroBlueprint({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hbp relative isolate overflow-clip', mono.variable)} aria-labelledby="hero-title" data-loop="">
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-14 gap-y-10 py-12 md:py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="hbp-meta fade-now" aria-hidden="true">
            DWG AAN-01 <span>·</span> Sheet 01/01 <span>·</span> Scale 1:1
          </p>
          <Title className="hbp-title mt-5" eyebrowClass="hbp-eyebrow">
            <SplitWords text="Measure twice." now className="block" />
            <SplitWords text="*Build once.*" now delay={140} className="block" />
          </Title>
          <p className="hbp-lead fade-now" style={v({ '--d': '250ms' })}>
            Every website, app and AI agent starts as a plan on paper. Then we build it, test it on every screen and
            launch it with {creatorCount} Indian creators.
          </p>
          <Ctas className="mt-8" />
          <ol className="hbp-steps fade-now" style={v({ '--d': '420ms' })}>
            <li>
              <span>01</span>Plan — goals, pages, flows
            </li>
            <li>
              <span>02</span>Build — web, app or AI
            </li>
            <li>
              <span>03</span>Test — every screen size
            </li>
            <li>
              <span>04</span>Launch — with creators
            </li>
          </ol>
          <span className="hbp-faces fade-now" style={v({ '--d': '500ms' })}>
            <Faces channels={channels} size={28} ring="#0d3f8f" />
            {creatorCount} creators · {brandCount} brands
          </span>
        </div>

        <div className="fade-now" aria-hidden="true" style={v({ '--d': '150ms' })}>
          <div className="hbp-sheet">
            <svg viewBox="0 0 600 440" className="hbp-svg hbp-wire">
              <rect x="36" y="72" width="40" height="8" />
              <rect x="300" y="74" width="22" height="4" />
              <rect x="330" y="74" width="22" height="4" />
              <rect x="360" y="74" width="22" height="4" />
              <rect x="400" y="70" width="52" height="12" rx="6" />
              <rect x="36" y="102" width="170" height="14" />
              <rect x="36" y="122" width="140" height="14" />
              <rect x="36" y="148" width="180" height="4" />
              <rect x="36" y="158" width="150" height="4" />
              <rect x="36" y="176" width="64" height="16" rx="8" />
              <rect x="236" y="96" width="216" height="110" />
              <path d="M236 96 L452 206 M452 96 L236 206" />
              {[36, 182, 328].map((x) => (
                <g key={x}>
                  <rect x={x} y="224" width="124" height="98" />
                  <circle cx={x + 18} cy="244" r="8" />
                  <rect x={x + 10} y="262" width="90" height="5" />
                  <rect x={x + 10} y="273" width="70" height="5" />
                  <rect x={x + 10} y="296" width="40" height="10" rx="5" />
                </g>
              ))}
            </svg>
            <span className="hbp-img hbp-img-web hbp-built">
              <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 38vw, 75vw" className="object-cover object-top" priority />
            </span>
            <svg viewBox="0 0 600 440" className="hbp-svg hbp-frame">
              <rect className="hbp-draw" pathLength="1" x="20" y="40" width="448" height="300" rx="8" />
              <path className="hbp-draw" pathLength="1" d="M20 60 H468" />
              <circle cx="32" cy="50" r="3" />
              <circle cx="42" cy="50" r="3" />
              <circle cx="52" cy="50" r="3" />
              <rect x="70" y="45" width="180" height="10" rx="5" />
              <rect className="hbp-phone hbp-draw" pathLength="1" x="430" y="150" width="100" height="217" rx="14" />
              <rect x="436" y="160" width="88" height="197" rx="8" />
              <g className="hbp-wire">
                <rect x="465" y="166" width="30" height="5" rx="2.5" />
                <rect x="444" y="184" width="54" height="7" />
                <rect x="444" y="196" width="40" height="7" />
                <rect x="444" y="212" width="72" height="58" />
                <path d="M444 212 L516 270 M516 212 L444 270" />
                <rect x="444" y="280" width="72" height="30" />
                <rect x="444" y="318" width="72" height="30" />
              </g>
              <g className="hbp-dim">
                <path d="M20 22 H468 M20 15 V29 M468 15 V29 M548 150 H562 M548 367 H562 M555 150 V367" />
                <rect x="208" y="14" width="72" height="16" className="hbp-dim-bg" />
                <text x="244" y="26">1440 px</text>
                <rect x="547" y="236" width="16" height="44" className="hbp-dim-bg" />
                <text x="559" y="258" transform="rotate(-90 559 258)">
                  390 px
                </text>
              </g>
              {[
                [76, 76, 1],
                [212, 109, 2],
                [104, 228, 3],
                [418, 176, 4],
              ].map(([x, y, n]) => (
                <g key={n} className="hbp-call">
                  <circle cx={x} cy={y} r="10" />
                  <text x={x} y={y + 4}>
                    {n}
                  </text>
                </g>
              ))}
            </svg>
            <span className="hbp-img hbp-img-phone hbp-built">
              <Image src="/media/sites/daksh-mobile.webp" alt="" fill sizes="8rem" className="object-cover object-top" />
            </span>
            <span className="hbp-stamp hbp-built">Built ✓</span>
          </div>
          <div className="hbp-legend">
            <span>① Nav</span>
            <span>② Hero + call to action</span>
            <span>③ Services</span>
            <span>④ Phone layout</span>
          </div>
          <dl className="hbp-block">
            <div>
              <dt>Project</dt>
              <dd>dakshhealthcare.in</dd>
            </div>
            <div>
              <dt>Client</dt>
              <dd>Daksh Healthcare</dd>
            </div>
            <div>
              <dt>Drawn by</dt>
              <dd>Arcade Alliance</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Live</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ═══ 18 · Riso: a two-ink risograph poster ════════════════════════════════════ */
const zine = ['Websites', 'Mobile apps', 'AI agents', 'Video editing', 'Creator campaigns'];

export function HeroRiso({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hrs relative isolate overflow-clip', bricolage.variable)} aria-labelledby="hero-title" data-loop="">
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-12 gap-y-10 py-12 md:py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative">
          <Title className="hrs-title relative mt-6" eyebrowClass="hrs-eyebrow">
            <span className="hrs-ghost" aria-hidden="true">
              <span className="block">Loud work</span>
              <span className="block">for bold</span>
              <span className="block">brands.</span>
            </span>
            <SplitWords text="Loud work" now className="block" />
            <SplitWords text="for bold" now delay={90} className="block" />
            <SplitWords text="brands." now delay={180} className="block" />
          </Title>
          <div className="hrs-row">
            <div>
              <p className="hrs-lead fade-now" style={v({ '--d': '250ms' })}>
                Websites, apps and AI agents with real character — designed and built in Lucknow, then launched by{' '}
                {creatorCount} Indian creators.
              </p>
              <Ctas className="mt-7" />
            </div>
            <ol className="hrs-zine fade-now" style={v({ '--d': '380ms' })}>
              {zine.map((z, i) => (
                <li key={z}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {z}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="hrs-art fade-now" aria-hidden="true" style={v({ '--d': '150ms' })}>
          <span className="hrs-print hrs-blue">
            <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="(min-width: 1024px) 26vw, 60vw" className="object-cover object-[50%_30%]" priority />
            <i />
          </span>
          <span className="hrs-print hrs-pink">
            <Image src="/media/sites/tecarc-desktop.webp" alt="" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover object-top" />
            <i />
          </span>
          <span className="hrs-cap hrs-cap-1">TSG Daksh · 2.8M subs · we edit his videos</span>
          <span className="hrs-cap hrs-cap-2">TecARC · built by us</span>
          <svg viewBox="0 0 120 120" className="hrs-stamp">
            <defs>
              <path id="hrs-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
            </defs>
            <text>
              <textPath href="#hrs-circle" textLength="272" lengthAdjust="spacing">
                ARCADE ALLIANCE ✸ LUCKNOW ✸ EST. {site.foundingYear} ✸
              </textPath>
            </text>
            <path d="M60 42 L64 56 L78 60 L64 64 L60 78 L56 64 L42 60 L56 56 Z" />
          </svg>
          <span className="hrs-faces">
            <Faces channels={channels} size={30} ring="#f2ecdf" />
            <b>{creatorCount} creators</b>
          </span>
        </div>
      </div>
    </section>
  );
}
