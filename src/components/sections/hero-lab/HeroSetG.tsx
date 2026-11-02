import Image from 'next/image';
import type { CSSProperties } from 'react';
import { creatorCount, creators } from '@/content/creators';
import { brandCount, brands } from '@/content/brands';
import { site } from '@/content/site';
import { totalSubscribers } from '@/lib/youtube';
import { cx, formatCompact } from '@/lib/utils';
import { SplitWords } from '@/components/motion/SplitWords';
import { Ctas, Faces, Title, hand, type Channels } from './parts';
import { cabinSketch, specialElite } from './fonts';
import './hero-lab-6.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;
const projects = site.stats.projects.value;

/* ═══ 29 · Aurora glass: dark gradients and frosted cards ══════════════════════ */
export function HeroAurora({ channels = {} }: { channels?: Channels }) {
  const reach = totalSubscribers(channels);
  return (
    <section className="hag relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <span className="hag-aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <div className="wrap hag-in">
        <p className="hag-pill fade-now" aria-hidden="true">
          <span>New</span> AI agents that reply on WhatsApp, day and night
        </p>
        <Title className="hag-title mt-6" eyebrowClass="hag-eyebrow">
          <SplitWords text="Software that" now className="block" />
          <SplitWords text="*sells while you sleep.*" now delay={140} className="block" />
        </Title>
        <p className="hag-lead fade-now" style={v({ '--d': '250ms' })}>
          Websites, apps and AI agents that keep working after hours — built in India and launched with {creatorCount}{' '}
          creators.
        </p>
        <Ctas className="mt-8 justify-center" />

        <div className="hag-cards fade-now" aria-hidden="true" style={v({ '--d': '400ms' })}>
          <div className="hag-card hag-c1">
            <small>Sample chat · 2:14 am</small>
            <span className="hag-q">Can I book a table for 4 at 8 pm?</span>
            <span className="hag-a">Done ✓ Table for 4 at 8 pm. See you!</span>
          </div>
          <div className="hag-card hag-c2">
            <span className="relative block aspect-[16/10] overflow-hidden rounded-[0.7rem]">
              <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="16rem" className="object-cover object-top" />
            </span>
            <small>dakshhealthcare.in · live</small>
          </div>
          <div className="hag-card hag-c3">
            <b>{reach ? `${formatCompact(reach)}+` : `${brandCount}`}</b>
            <small>{reach ? 'subscribers across our creators' : 'brands featured'}</small>
            <svg viewBox="0 0 120 36" className="hag-spark">
              <path d="M2 32 C18 30 24 26 34 24 S52 22 60 16 S80 14 88 9 S108 6 118 3" />
            </svg>
          </div>
          <div className="hag-card hag-c4">
            <Faces channels={channels} size={30} ring="#1a1b3a" count={4} />
            <b>{creatorCount} creators</b>
            <small>{brandCount} brands · since {site.foundingYear}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 30 · Bento: everything under one roof, in tidy tiles ═════════════════════ */
export function HeroBento({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hbn relative isolate overflow-clip" aria-labelledby="hero-title">
      <div className="wrap py-6 md:py-8">
        <div className="hbn-grid">
          <div className="hbn-tile hbn-main" style={v({ '--d': '0ms' })}>
            <Title className="hbn-title mt-5" eyebrowClass="hbn-eyebrow">
              <SplitWords text="All of it," now className="block" />
              <SplitWords text="*under one roof.*" now delay={140} className="block" />
            </Title>
            <p className="hbn-lead fade-now" style={v({ '--d': '250ms' })}>
              Websites, mobile apps, AI agents, video editing and creator campaigns — one team in India, one plan, one
              point of contact.
            </p>
            <Ctas className="mt-7" />
          </div>

          <div className="hbn-tile hbn-video" aria-hidden="true" style={v({ '--d': '100ms' })}>
            <video src="/media/reviews/tsg-daksh-abhi-preview.mp4" poster="/media/reviews/tsg-daksh-abhi.webp" autoPlay muted loop playsInline preload="metadata" />
            <span className="hbn-tag">
              <b>Video editing</b>
              TSG Daksh &amp; Abhi on our team
            </span>
          </div>

          <div className="hbn-tile hbn-site" aria-hidden="true" style={v({ '--d': '160ms' })}>
            <span className="hbn-label">Websites</span>
            <span className="hbn-site-img">
              <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="18rem" className="object-cover object-left-top" priority />
            </span>
          </div>

          <div className="hbn-tile hbn-num" style={v({ '--d': '220ms' })}>
            <b>{projects}+</b>
            <span>projects delivered since {site.foundingYear}</span>
          </div>

          <div className="hbn-tile hbn-ai" aria-hidden="true" style={v({ '--d': '280ms' })}>
            <span className="hbn-label">AI agents</span>
            <span className="hbn-chat">
              <i className="hbn-them">Do you deliver to Gomti Nagar?</i>
              <i className="hbn-me">Yes! Today by 7 pm. Shall I place the order?</i>
            </span>
            <small>Sample chat</small>
          </div>

          <div className="hbn-tile hbn-people" style={v({ '--d': '340ms' })}>
            <Faces channels={channels} size={34} ring="#0e0e12" />
            <b>{creatorCount} creators</b>
            <span>to launch it</span>
          </div>

          <div className="hbn-tile hbn-brands" aria-hidden="true" style={v({ '--d': '400ms' })}>
            <span className="hbn-label">Brands featured in our work</span>
            <span className="hbn-marquee">
              <span className="hbn-track">
                {[0, 1].map((k) => (
                  <span key={k}>
                    {brands.map((b) => (
                      <b key={b.name}>{b.name}</b>
                    ))}
                  </span>
                ))}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 31 · Chalkboard: the plan, drawn up in chalk ═════════════════════════════ */
const star = 'M0 -9 L2.6 -2.8 L9 -2.8 L3.8 1.2 L5.6 7.6 L0 3.8 L-5.6 7.6 L-3.8 1.2 L-9 -2.8 L-2.6 -2.8 Z';
const chalkLines = [
  'M40 92 C28 92 26 70 42 68 C40 50 64 44 74 56 C82 38 112 40 116 58 C134 54 146 70 136 82 C146 96 128 106 116 100 C108 112 84 112 78 102 C66 112 44 106 40 92 Z',
  'M146 76 C172 62 196 62 222 70 M210 60 L224 70 L210 80',
  'M234 44 L398 40 L402 118 L236 122 Z',
  'M258 86 H298 V110 H258 Z M258 93 H298 M318 82 H336 V116 H318 Z M352 86 H382 V104 H362 L354 111 V104 H352 Z',
  'M330 130 C330 168 300 196 262 210 M276 200 L262 211 L278 217',
  'M190 186 C232 186 248 214 246 240 C244 272 214 294 186 292 C152 290 134 266 136 238 C138 208 160 186 194 188',
  'M250 268 C300 300 340 316 384 316 M372 304 L386 316 L370 326',
  'M398 340 C440 334 480 336 520 338 M404 350 C444 346 476 348 512 350',
];

export function HeroChalk({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hck relative isolate overflow-clip', cabinSketch.variable, hand.variable)} aria-labelledby="hero-title" data-loop="">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="hck-chalk">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" />
        </filter>
      </svg>
      <div className="wrap py-6 md:py-8">
        <div className="hck-board">
          <div className="hck-grid">
            <div>
              <p className="hck-date fade-now" aria-hidden="true">
                Today · Lesson 01
              </p>
              <Title className="hck-title mt-4" eyebrowClass="hck-eyebrow">
                <SplitWords text="Big idea?" now className="block" />
                <SplitWords text="*Let's draw it up.*" now delay={140} className="block" />
              </Title>
              <p className="hck-lead fade-now" style={v({ '--d': '250ms' })}>
                Every project starts on a board like this. We plan it with you, build the website, app or AI agent, then
                launch it with {creatorCount} Indian creators.
              </p>
              <Ctas className="mt-8" />
              <p className="hck-faces fade-now" style={v({ '--d': '450ms' })}>
                <Faces channels={channels} size={30} ring="#2b4a3d" />
                {projects}+ projects · since {site.foundingYear}
              </p>
            </div>

            <div className="hck-draw fade-now" aria-hidden="true" style={v({ '--d': '150ms' })}>
              <svg viewBox="0 0 560 420" className="hck-svg">
                <g className="hck-strokes">
                  {chalkLines.map((d, i) => (
                    <path key={i} d={d} pathLength="1" className={i === 7 ? 'hck-pink' : undefined} style={v({ '--i': i })} />
                  ))}
                  {[
                    [528, 292],
                    [506, 270],
                    [540, 262],
                  ].map(([x, y], i) => (
                    <path key={`s${i}`} d={star} transform={`translate(${x} ${y})`} pathLength="1" className="hck-yellow" style={v({ '--i': 8 + i * 0.3 })} />
                  ))}
                </g>
                <g className="hck-words">
                  <text x="88" y="86" textAnchor="middle" style={v({ '--i': 0.6 })}>
                    your idea
                  </text>
                  <text x="318" y="70" textAnchor="middle" style={v({ '--i': 2.6 })}>
                    we build it
                  </text>
                  <text x="318" y="146" textAnchor="middle" className="hck-yellow" style={v({ '--i': 3.4 })}>
                    website · app · AI agent
                  </text>
                  <text x="190" y="236" textAnchor="middle" style={v({ '--i': 5.6 })}>
                    {creatorCount} creators
                  </text>
                  <text x="190" y="262" textAnchor="middle" className="hck-blue" style={v({ '--i': 5.9 })}>
                    launch it
                  </text>
                  <text x="400" y="328" className="hck-pink hck-big" style={v({ '--i': 6.8 })}>
                    customers!
                  </text>
                  <text x="34" y="392" className="hck-small" style={v({ '--i': 8.6 })}>
                    {projects}+ projects ✓ since {site.foundingYear}
                  </text>
                </g>
              </svg>
            </div>
          </div>
          <div className="hck-ledge" aria-hidden="true">
            <i className="hck-stick" />
            <i className="hck-stick hck-stick-y" />
            <i className="hck-eraser" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 32 · Typewriter: a letter to the founder ═════════════════════════════════ */
export function HeroLetter({ channels = {} }: { channels?: Channels }) {
  const body = `You have the idea. We have the team to build it — websites, apps and AI agents — and ${creatorCount} Indian creators to put it in front of millions. Shall we begin?`;
  return (
    <section className={cx('htw relative isolate overflow-clip', specialElite.variable, hand.variable)} aria-labelledby="hero-title">
      <span className="htw-ring" aria-hidden="true" />
      <span className="htw-pencil" aria-hidden="true" />
      <div className="wrap py-10 md:py-12">
        <div className="htw-paper">
          <span className="htw-clip" aria-hidden="true">
            <span className="htw-photo">
              <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="12rem" className="object-cover object-top" />
            </span>
            <small>dakshhealthcare.in — ours</small>
            <svg viewBox="0 0 40 90" className="htw-wire">
              <path d="M14 82 V18 a8 8 0 0 1 16 0 V70 a5 5 0 0 1 -10 0 V24" />
            </svg>
          </span>
          <p className="htw-place" aria-hidden="true">
            Lucknow, India
          </p>
          <Title className="htw-title mt-8" eyebrowClass="htw-eyebrow">
            <SplitWords text="Dear founder," now className="block" />
            <SplitWords text="*let's build it.*" now delay={120} className="block" />
          </Title>
          <p className="htw-body">
            <span className="sr-only">{body}</span>
            <span aria-hidden="true">
              {[...body].map((ch, i) => (
                <span key={i} style={v({ '--c': i })}>
                  {ch}
                </span>
              ))}
            </span>
          </p>
          <div className="htw-ps">
            <span aria-hidden="true">P.S.</span>
            <Ctas d={600} />
          </div>
          <p className="htw-sign" aria-hidden="true">
            Team Arcade Alliance
            <svg viewBox="0 0 200 20" className="htw-flourish">
              <path d="M4 14 C40 4 80 18 120 9 S180 6 196 12" />
            </svg>
          </p>
          <p className="htw-cc fade-now" style={v({ '--d': '700ms' })}>
            <span aria-hidden="true">cc:</span>
            <Faces channels={channels} size={26} ring="#fbf8f1" count={4} />
            {creatorCount} creators · {projects}+ projects since {site.foundingYear}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══ 33 · Festival: the creator network as a line-up poster ═══════════════════ */
export function HeroFestival({ channels = {} }: { channels?: Channels }) {
  const partners = creators.filter((c) => c.tier === 'partner').map((c) => c.name);
  const network = creators.filter((c) => c.tier === 'network').map((c) => c.name);
  return (
    <section className="hfs relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <span className="hfs-sun" aria-hidden="true" />
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="hfs-hills" aria-hidden="true">
        <path d="M0 160 V96 C120 60 220 70 330 92 C460 118 560 40 700 52 C840 64 920 120 1060 100 C1200 80 1300 40 1440 70 V160 Z" />
      </svg>
      <div className="wrap hfs-in">
        <p className="hfs-presents fade-now" aria-hidden="true">
          Arcade Alliance presents
        </p>
        <Title className="hfs-title mt-3" eyebrowClass="hfs-eyebrow">
          <SplitWords text="Headlining:" now className="block" />
          <SplitWords text="*your brand.*" now delay={140} className="block" />
        </Title>
        <p className="hfs-lead fade-now" style={v({ '--d': '250ms' })}>
          We build the website, app or AI agent — then put it on stage with our creator network.
        </p>
        <Ctas className="mt-7 justify-center" />

        <div className="hfs-lineup fade-now" style={v({ '--d': '400ms' })}>
          <p className="hfs-lu-h">Our creator network · {creatorCount} creators</p>
          <p className="hfs-lu1">
            {partners.slice(0, 3).map((n) => (
              <span key={n}>{n}</span>
            ))}
          </p>
          <p className="hfs-lu2">
            {partners.slice(3).map((n) => (
              <span key={n}>{n}</span>
            ))}
          </p>
          <p className="hfs-lu3">
            {network.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </p>
        </div>
        <p className="hfs-foot fade-now" style={v({ '--d': '500ms' })}>
          <Faces channels={channels} size={24} ring="#3a1150" count={4} />
          Stages: websites · apps · AI agents · video · campaigns <i>✦</i> Lucknow, since {site.foundingYear}{' '}
          <i>✦</i> {brandCount} brands
        </p>
      </div>
    </section>
  );
}
