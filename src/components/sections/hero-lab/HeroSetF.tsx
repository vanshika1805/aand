import Image from 'next/image';
import type { CSSProperties } from 'react';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { reviews } from '@/content/reviews';
import { totalSubscribers } from '@/lib/youtube';
import { cx, formatCompact } from '@/lib/utils';
import { SplitWords } from '@/components/motion/SplitWords';
import { Ctas, Faces, Title, hand, type Channels } from './parts';
import { bangers, comicNeue, neonScript, tiltNeon, yellowtail } from './fonts';
import './hero-lab-5.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;
const projects = site.stats.projects.value;
const clients = site.stats.clients.value;

/* ═══ 24 · Neon: glowing tubes on a brick wall ═════════════════════════════════ */
const signs = [
  { t: 'Websites', c: '#43f4ff' },
  { t: 'Mobile apps', c: '#ffe45c' },
  { t: 'AI agents', c: '#66ff9e' },
  { t: 'Video editing', c: '#ff5fcb' },
  { t: 'Creator campaigns', c: '#b98cff' },
];

export function HeroNeon({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hne relative isolate overflow-clip', tiltNeon.variable, neonScript.variable)} aria-labelledby="hero-title" data-loop="">
      <span className="hne-light" aria-hidden="true" />
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-14 gap-y-12 py-12 md:py-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="hne-open fade-now" aria-hidden="true">
            <span>we&apos;re open</span>
          </p>
          <Title className="hne-title mt-6" eyebrowClass="hne-eyebrow mt-5">
            <SplitWords text="Open for" now className="block" />
            <SplitWords text="*big ideas.*" now delay={160} className="block" />
          </Title>
          <p className="hne-lead fade-now" style={v({ '--d': '250ms' })}>
            Websites, apps and AI agents, built in Lucknow and lit up by {creatorCount} Indian creators. Bring the idea —
            we&apos;ll keep the lights on.
          </p>
          <Ctas className="mt-9" />
          <p className="hne-faces fade-now" style={v({ '--d': '450ms' })}>
            <Faces channels={channels} size={30} ring="#1a1113" />
            {creatorCount} creators · {brandCount} brands · since {site.foundingYear}
          </p>
        </div>

        <div className="hne-board fade-now" aria-hidden="true" style={v({ '--d': '200ms' })}>
          <ul>
            {signs.map((s, i) => (
              <li key={s.t} style={v({ '--c': s.c, '--k': i })}>
                {s.t}
              </li>
            ))}
          </ul>
          <span className="hne-plate">
            Est. {site.foundingYear} <i>·</i> Lucknow
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 25 · Metro: one line from idea to audience ═══════════════════════════════ */
const lineA = 'M50 90 H230 L320 180 V290 L400 370 H580';
const lineB = 'M570 80 V130 L500 200 H400 V430';
/** Where the train stops along line A (0–1), and how long it waits at each. */
const stops = [0, 0.127, 0.253, 0.461, 0.559, 0.747, 0.873, 1];
function trainTiming() {
  const move = 10;
  const dwell = 0.7;
  const total = move + dwell * stops.length;
  const times: number[] = [];
  const points: number[] = [];
  let t = 0;
  stops.forEach((p, i) => {
    if (i > 0) t += (p - stops[i - 1]) * move;
    times.push(t, t + dwell);
    points.push(p, p);
    t += dwell;
  });
  return { dur: `${total}s`, keyTimes: times.map((x) => +(x / total).toFixed(4)).join(';'), keyPoints: points.join(';') };
}
const strip = [
  { name: 'Idea', note: 'You tell us the goal', c: 'a' },
  { name: 'Plan & design', note: 'Pages, flows, look', c: 'a' },
  { name: 'Build', note: 'Website, app or AI agent', c: 'a' },
  { name: 'Launch', note: 'Change here for the Creator line', c: 'x' },
  { name: `${creatorCount} creators`, note: 'Shorts, Reels and videos', c: 'b' },
  { name: 'Audience', note: 'Customers find you', c: 'b' },
];

export function HeroMetro({ channels = {} }: { channels?: Channels }) {
  const train = trainTiming();
  return (
    <section className="hmt relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-12 gap-y-10 py-12 md:py-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="hmt-line fade-now" aria-hidden="true">
            <span className="hmt-badge">A</span>
            Arcade Line <small>towards Millions</small>
          </p>
          <Title className="hmt-title mt-6" eyebrowClass="hmt-eyebrow">
            <SplitWords text="Next stop:" now className="block" />
            <SplitWords text="*your launch.*" now delay={140} className="block" />
          </Title>
          <p className="hmt-lead fade-now" style={v({ '--d': '250ms' })}>
            One line from idea to audience — we plan, design and build your website, app or AI agent, then launch it with{' '}
            {creatorCount} Indian creators.
          </p>
          <Ctas className="mt-8" />
          <div className="hmt-status fade-now" aria-hidden="true" style={v({ '--d': '450ms' })}>
            <b>Service status</b>
            {[
              ['Web line', '#009fe3'],
              ['App line', '#f5a300'],
              ['AI line', '#00a651'],
              ['Creator line', '#e6007e'],
            ].map(([n, c]) => (
              <span key={n}>
                <i style={v({ '--c': c })} />
                {n}
                <em>Good service</em>
              </span>
            ))}
          </div>
        </div>

        <div className="hmt-wrap fade-now" aria-hidden="true" style={v({ '--d': '150ms' })}>
          <svg viewBox="0 0 620 460" className="hmt-map">
            <path d={lineA} className="hmt-path hmt-a" pathLength="1" />
            <path d={lineB} className="hmt-path hmt-b" pathLength="1" />
            {[
              [140, 90],
              [230, 90],
              [320, 200],
              [320, 270],
              [490, 370],
            ].map(([x, y]) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r="7" className="hmt-stn hmt-stn-a" />
            ))}
            {[
              [535, 165],
              [450, 200],
            ].map(([x, y]) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r="7" className="hmt-stn hmt-stn-b" />
            ))}
            <rect x="40" y="80" width="20" height="20" rx="10" className="hmt-end hmt-stn-a" />
            <rect x="570" y="360" width="20" height="20" rx="10" className="hmt-end hmt-stn-a" />
            <rect x="560" y="70" width="20" height="20" rx="10" className="hmt-end hmt-stn-b" />
            <rect x="390" y="420" width="20" height="20" rx="10" className="hmt-end hmt-stn-b" />
            <rect x="386" y="356" width="28" height="28" rx="14" className="hmt-x" />

            <g className="hmt-label">
              <text x="36" y="66">
                Idea
              </text>
              <text x="140" y="66" textAnchor="middle">
                Plan
              </text>
              <text x="230" y="66" textAnchor="middle">
                Design
              </text>
              <text x="302" y="205" textAnchor="end">
                Build
              </text>
              <text x="302" y="275" textAnchor="end">
                Test
              </text>
              <text x="374" y="365" textAnchor="end" className="hmt-big">
                Launch
              </text>
              <text x="490" y="398" textAnchor="middle">
                Live
              </text>
              <text x="604" y="398" textAnchor="end">
                Customers
              </text>
              <text x="550" y="76" textAnchor="end">
                {creatorCount} creators
              </text>
              <text x="522" y="163" textAnchor="end">
                Shorts &amp; Reels
              </text>
              <text x="450" y="226" textAnchor="middle">
                Campaigns
              </text>
              <text x="420" y="446">
                Audience
              </text>
            </g>
            <g className="hmt-note">
              <text x="302" y="222" textAnchor="end">
                e.g. dakshhealthcare.in
              </text>
              <text x="522" y="179" textAnchor="end">
                e.g. Samsung, Epomaker
              </text>
            </g>

            <g className="hmt-train">
              <rect x="-15" y="-8" width="30" height="16" rx="8" />
              <rect x="5" y="-4.5" width="6" height="9" rx="2" className="hmt-win" />
              <animateMotion dur={train.dur} repeatCount="indefinite" rotate="auto" path={lineA} keyPoints={train.keyPoints} keyTimes={train.keyTimes} calcMode="linear" />
            </g>
          </svg>

          <ol className="hmt-strip">
            {strip.map((s) => (
              <li key={s.name} className={`hmt-s-${s.c}`}>
                <b>{s.name}</b>
                <span>{s.note}</span>
              </li>
            ))}
          </ol>

          <p className="hmt-legend">
            <span>
              <i className="hmt-li-a" /> Build line
            </span>
            <span>
              <i className="hmt-li-b" /> Creator line
            </span>
            <span className="hmt-faces">
              <Faces channels={channels} size={24} ring="#f7f5ef" count={4} />
              {creatorCount} creators on the line
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══ 26 · Spreadsheet: the growth plan, already filled in ═════════════════════ */
const sheetCols = 'ABCDEFGH'.split('');
const builds = ['Website', 'Mobile app', 'AI agent', 'Video editing', 'Creator campaign'];

export function HeroSheet({ channels = {} }: { channels?: Channels }) {
  const reach = totalSubscribers(channels);
  const audiences = ['tsg-daksh', 'tsg-ronish', 'dante-hindustani', 'xr-plays', 'oeyoutubers'].map((id) => {
    const r = reviews.find((x) => x.id === id)!;
    const [n] = r.audience.split(' ');
    const value = parseFloat(n) * (n.endsWith('M') ? 1000 : 1);
    return { name: r.name, label: n, value };
  });
  const max = Math.max(...audiences.map((a) => a.value));
  const stats: [string, string][] = [
    ['Projects delivered', `${projects}+`],
    ['Clients served', `${clients}+`],
    ['Creators in network', String(creatorCount)],
    ['Brands featured', String(brandCount)],
    reach ? ['Combined subscribers', `${formatCompact(reach)}+`] : ['Since', String(site.foundingYear)],
  ];
  return (
    <section className="hss relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div className="wrap py-6 md:py-8">
        <div className="hss-app fade-now">
          <div className="hss-top" aria-hidden="true">
            <span className="hss-file">
              <i />
              growth-plan
            </span>
            <span className="hss-menu">
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
              <span>Insert</span>
              <span>Data</span>
            </span>
            <span className="hss-share">Share</span>
          </div>
          <div className="hss-fx" aria-hidden="true">
            <span className="hss-ref">A1</span>
            <i>fx</i>
            <span className="hss-formula">
              =LAUNCH(BUILD(<b>your idea</b>), {creatorCount} creators)
              <i className="hss-caret" />
            </span>
          </div>

          <div className="hss-sheet">
            <div className="hss-cols" aria-hidden="true">
              <span />
              {sheetCols.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <div className="hss-body">
              <div className="hss-rows" aria-hidden="true">
                {Array.from({ length: 30 }, (_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
              <div className="hss-grid">
                <span className="hss-a1" aria-hidden="true">
                  Your brand · growth plan
                </span>
                <div className="hss-cell hss-head">
                  <Title className="hss-title mt-2" eyebrowClass="hss-eyebrow">
                    <SplitWords text="Make the numbers" now className="block" />
                    <SplitWords text="*go up.*" now delay={140} className="block" />
                  </Title>
                </div>
                <div className="hss-cell hss-lead">
                  <p className="fade-now" style={v({ '--d': '250ms' })}>
                    Websites, apps and AI agents built around how your business runs — then launched with {creatorCount}{' '}
                    Indian creators.
                  </p>
                </div>
                <div className="hss-cell hss-cta">
                  <Ctas />
                </div>
                <dl className="hss-cell hss-stats">
                  <div className="hss-th" aria-hidden="true">
                    <span>Real numbers</span>
                    <span />
                  </div>
                  {stats.map(([k, val]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="hss-cell hss-list" aria-hidden="true">
                  <li className="hss-th">
                    <span>What we build</span>
                    <span>Status</span>
                  </li>
                  {builds.map((b, i) => (
                    <li key={b} style={v({ '--k': i })}>
                      <span>{b}</span>
                      <span>
                        <i>✓</i> Ready
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="hss-chart" aria-hidden="true">
                  <b>Audience of creators we work with</b>
                  {audiences.map((a, i) => (
                    <span key={a.name} className="hss-bar" style={v({ '--w': `${(a.value / max) * 100}%`, '--k': i })}>
                      <small>{a.name}</small>
                      <span>
                        <i />
                      </span>
                      <em>{a.label}</em>
                    </span>
                  ))}
                </div>
                <span className="hss-sel" aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="hss-tabs" aria-hidden="true">
            <span className="is-on">Plan</span>
            <span>Work</span>
            <span>Creators</span>
            <span>+</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 27 · Postcard: greetings from Lucknow ════════════════════════════════════ */
export function HeroPostcard({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hpc relative isolate overflow-clip', yellowtail.variable, hand.variable)} aria-labelledby="hero-title">
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-12 gap-y-14 py-14 md:py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="hpc-kicker fade-now" aria-hidden="true">
            Par avion · By air mail
          </p>
          <Title className="hpc-title mt-5" eyebrowClass="hpc-eyebrow">
            <SplitWords text="From Lucknow" now className="block" />
            <SplitWords text="*to millions.*" now delay={140} className="block" />
          </Title>
          <p className="hpc-lead fade-now" style={v({ '--d': '250ms' })}>
            We design and build websites, apps and AI agents here in Lucknow — then send them out to millions with{' '}
            {creatorCount} Indian creators.
          </p>
          <Ctas className="mt-8" />
          <p className="hpc-faces fade-now" style={v({ '--d': '450ms' })}>
            <Faces channels={channels} size={30} ring="#e7eef0" />
            {projects}+ projects · since {site.foundingYear}
          </p>
        </div>

        <div className="hpc-stage fade-now" aria-hidden="true" style={v({ '--d': '150ms' })}>
          <div className="hpc-card hpc-back">
            <p className="hpc-msg">
              Hi there! We build websites, apps &amp; AI agents in Lucknow — then {creatorCount} creators send them out to
              millions. Write back?
              <span>— Team Arcade</span>
            </p>
            <div className="hpc-addr">
              <span className="hpc-stamps">
                <span className="hpc-stamp hpc-st1">
                  <span>
                    <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="5rem" className="object-cover object-[50%_30%]" />
                    <b>2.8M</b>
                  </span>
                </span>
                <span className="hpc-stamp hpc-st2">
                  <span>
                    <Image src="/media/sites/daksh-mobile.webp" alt="" fill sizes="5rem" className="object-cover object-top" />
                    <b>Web</b>
                  </span>
                </span>
              </span>
              <svg viewBox="0 0 120 120" className="hpc-post">
                <defs>
                  <path id="hpc-ring" d="M60 60 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
                </defs>
                <circle cx="60" cy="60" r="50" />
                <circle cx="60" cy="60" r="31" />
                <text>
                  <textPath href="#hpc-ring" textLength="240" lengthAdjust="spacing">
                    LUCKNOW · INDIA · {site.foundingYear} ·
                  </textPath>
                </text>
                <text x="60" y="66" textAnchor="middle" className="hpc-post-c">
                  AAN
                </text>
              </svg>
              <i>To: Your brand</i>
              <i>Everywhere, India</i>
            </div>
          </div>
          <div className="hpc-card hpc-front">
            <span className="hpc-greet">Greetings from</span>
            <span className="hpc-big">
              {'LUCKNOW'.split('').map((c, i) => (
                <b key={i} className={`hpc-l${i}`}>
                  {c}
                </b>
              ))}
            </span>
            <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="hpc-sky">
              <path d="M0 100 V80 H40 V58 L44 50 L48 58 V80 H90 V72 Q110 40 130 72 V80 H160 V58 Q200 4 240 58 V80 H270 V72 Q290 40 310 72 V80 H352 V58 L356 50 L360 58 V80 H400 V100 Z" />
            </svg>
            <span className="hpc-sub">Websites · Apps · AI · Video · Creators</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 28 · Comic: every brand needs a hero ═════════════════════════════════════ */
export function HeroComic({ channels = {} }: { channels?: Channels }) {
  const reach = totalSubscribers(channels);
  return (
    <section className={cx('hcm relative isolate overflow-clip', bangers.variable, comicNeue.variable)} aria-labelledby="hero-title" data-loop="">
      <div className="wrap py-8 md:py-10">
        <div className="hcm-page">
          <div className="hcm-panel hcm-p1" style={v({ '--d': '0ms' })}>
            <span className="hcm-cap" aria-hidden="true">
              Meanwhile, in Lucknow…
            </span>
            <Title className="hcm-title mt-5" eyebrowClass="hcm-eyebrow mt-4">
              <SplitWords text="Every brand" now className="block" />
              <SplitWords text="needs a *hero.*" now delay={140} className="block" />
            </Title>
            <p className="hcm-lead fade-now" style={v({ '--d': '250ms' })}>
              We build the website, app or AI agent — then {creatorCount} Indian creators launch it to millions of fans.
            </p>
            <Ctas className="mt-7" />
          </div>

          <div className="hcm-panel hcm-p2" aria-hidden="true" style={v({ '--d': '180ms' })}>
            <span className="hcm-cap">1. You bring the idea.</span>
            <svg viewBox="0 0 120 140" className="hcm-bulb">
              <path className="hcm-rays" d="M60 4 V16 M18 22 L27 31 M102 22 L93 31 M4 62 H16 M104 62 H116" />
              <path className="hcm-glass" d="M60 22 C34 22 22 42 22 60 C22 76 34 84 40 96 H80 C86 84 98 76 98 60 C98 42 86 22 60 22 Z" />
              <path className="hcm-base" d="M42 100 H78 V110 H42 Z M45 114 H75 V122 H45 Z M52 126 H68 V132 H52 Z" />
              <path className="hcm-shine" d="M44 52 C46 42 54 36 62 35" />
            </svg>
            <span className="hcm-sfx hcm-sfx-1">Click!</span>
          </div>

          <div className="hcm-panel hcm-p3" aria-hidden="true" style={v({ '--d': '320ms' })}>
            <span className="hcm-cap">2. We build it.</span>
            <span className="hcm-shot">
              <span className="hcm-shot-bar">
                <i />
                <i />
                <i />
              </span>
              <span className="relative block aspect-[16/10]">
                <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover object-top" priority />
              </span>
            </span>
            <span className="hcm-sfx hcm-sfx-2">Ka-chunk!</span>
          </div>

          <div className="hcm-panel hcm-p4" aria-hidden="true" style={v({ '--d': '460ms' })}>
            <span className="hcm-cap">3. {creatorCount} creators launch it.</span>
            <span className="hcm-crowd">
              {['tsg-daksh', 'tsg-ronish', 'xr-plays'].map((id) => (
                <span key={id}>
                  <Image src={`/media/reviews/${id}.webp`} alt="" fill sizes="12vw" className="object-cover object-[50%_30%]" />
                </span>
              ))}
            </span>
            <span className="hcm-sfx hcm-sfx-3">Boom!</span>
            <span className="hcm-tag">{reach ? `${formatCompact(reach)}+ subscribers` : `${brandCount} brands`}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
