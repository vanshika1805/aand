import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { Heart, MessageCircle, Music2, Play, Send } from 'lucide-react';
import { creatorCount } from '@/content/creators';
import { brandCount, brands } from '@/content/brands';
import { site } from '@/content/site';
import { totalSubscribers } from '@/lib/youtube';
import { SplitWords } from '@/components/motion/SplitWords';
import { Counter } from '@/components/motion/Counter';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { cx } from '@/lib/utils';
import { Ctas, Faces, Title, type Channels } from './parts';
import './hero-lab-2.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ═══ 10 · Build: the hero is a web page that designs and publishes itself ═════ */
function Sk({ at, label, children, className }: { at: number; label: string; children?: ReactNode; className?: string }) {
  return (
    <span className={cx('hbd-sk', className)} aria-hidden="true" style={v({ '--at': `${at}ms` })}>
      <span className="hbd-sk-label">{label}</span>
      {children}
    </span>
  );
}

export function HeroBuild({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hbd theme-light relative isolate overflow-clip" aria-labelledby="hero-title">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
      <div className="wrap py-6 md:py-8">
        <div className="hbd-win">
          <div className="hbd-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="hbd-url">
              <span className="hbd-url-text">your-brand.in</span>
            </span>
            <span className="hbd-status">
              <span className="hbd-s1">● Building…</span>
              <span className="hbd-s2">● Live</span>
            </span>
            <span className="hbd-pub">
              <span className="hbd-p1">Publish</span>
              <span className="hbd-p2">Published</span>
              <svg viewBox="0 0 24 24" className="hbd-cursor">
                <path d="M4 2 L4 19 L8.5 14.8 L11.6 21.5 L14.4 20.2 L11.4 13.7 L17.6 13.4 Z" />
              </svg>
            </span>
          </div>

          <div className="hbd-page">
            <div>
              <div className="hbd-block">
                <Title className="t-mega mt-6">
                  <SplitWords text="We build" now className="block" delay={900} />
                  <SplitWords text="*websites*" now className="block" delay={980} />
                  <SplitWords text="that sell." now className="block" delay={1060} />
                </Title>
                <Sk at={850} label="H1 · Archivo 800" className="hbd-sk-h1">
                  <i />
                  <i />
                  <i />
                </Sk>
              </div>
              <div className="hbd-block mt-7">
                <p className="t-lead fade-now max-w-xl text-fg-2" style={v({ '--d': '1250ms' })}>
                  You&apos;re watching how we work: plan, design, build, publish. Websites, apps and AI agents — then
                  launched with our network of {creatorCount} Indian creators.
                </p>
                <Sk at={1200} label="Lead · 2 lines">
                  <i />
                  <i />
                </Sk>
              </div>
              <div className="hbd-block mt-8 inline-block">
                <Ctas d={1500} />
                <Sk at={1450} label="Buttons" className="hbd-sk-btn">
                  <i />
                  <i />
                </Sk>
              </div>
              <div className="fade-now mt-8 flex items-center gap-3" style={v({ '--d': '1700ms' })}>
                <Faces channels={channels} size={32} />
                <span className="text-sm text-fg-2">
                  <strong className="text-fg">{creatorCount} creators</strong> · {brandCount} brands
                </span>
              </div>
            </div>

            <div className="hbd-block hbd-art" aria-hidden="true">
              <span className="hbd-shot fade-now" style={v({ '--d': '1850ms' })}>
                <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 34vw, 80vw" className="object-cover object-top" priority />
              </span>
              <span className="hbd-phone fade-now" style={v({ '--d': '2000ms' })}>
                <Image src="/media/sites/daksh-mobile.webp" alt="" fill sizes="10vw" className="object-cover object-top" />
              </span>
              <span className="hbd-tag fade-now" style={v({ '--d': '2150ms' })}>
                Real client site · Daksh Healthcare
              </span>
              <Sk at={1800} label="Hero image · 16:10" className="hbd-sk-img">
                <svg viewBox="0 0 48 32">
                  <path d="M2 30 L16 14 L26 24 L33 17 L46 30 Z" />
                  <circle cx="35" cy="8" r="4" />
                </svg>
              </Sk>
            </div>
          </div>

          <span className="hbd-toast" aria-hidden="true">
            <b>✓ Published</b> Live on phone, tablet &amp; desktop
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 11 · Proof: the numbers, set big, each with the work behind it ═══════════ */
export function HeroProof({ channels = {} }: { channels?: Channels }) {
  const reach = totalSubscribers(channels);
  const stats = [
    { value: site.stats.projects.value, suffix: '+', label: site.stats.projects.label, compact: false, k: 'sites' },
    { value: site.stats.clients.value, suffix: '+', label: site.stats.clients.label, compact: false, k: 'brands' },
    { value: creatorCount, suffix: '', label: 'Creators in our network', compact: false, k: 'faces' },
    reach
      ? { value: reach, suffix: '+', label: 'Combined subscribers', compact: true, k: 'reels' }
      : { value: brandCount, suffix: '', label: 'Brands featured', compact: false, k: 'reels' },
  ];
  return (
    <section className="hpf theme-sand relative isolate overflow-clip" aria-labelledby="hero-title">
      <div className="wrap py-12 md:py-16">
        <div className="grid items-end gap-x-12 gap-y-8 lg:grid-cols-[1.25fr_1fr]">
          <Title className="hpf-title mt-6">
            <SplitWords text="Real work." now className="block" />
            <SplitWords text="*Real reach.*" now delay={140} className="block" />
          </Title>
          <div>
            <p className="t-lead fade-now max-w-md text-fg-2" style={v({ '--d': '250ms' })}>
              Websites, apps and AI agents built in India since {site.foundingYear} — and a creator network to launch them.
            </p>
            <Ctas className="mt-6" />
          </div>
        </div>

        <dl className="hpf-grid mt-14 md:mt-16">
          {stats.map((s, i) => (
            <div key={s.label} className="hpf-col fade-now" style={v({ '--d': `${300 + i * 90}ms` })}>
              <dt className="hpf-label">{s.label}</dt>
              <dd className="hpf-num">
                <Counter value={s.value} suffix={s.suffix} compact={s.compact} />
              </dd>
              <dd className="hpf-proof" aria-hidden="true">
                {s.k === 'sites' &&
                  ['daksh-desktop', 'tecarc-desktop'].map((f) => (
                    <span key={f} className="hpf-thumb">
                      <Image src={`/media/sites/${f}.webp`} alt="" fill sizes="8rem" className="object-cover object-top" />
                    </span>
                  ))}
                {s.k === 'brands' && (
                  <span className="hpf-brands">
                    {brands.slice(0, 6).map((b) => (
                      <span key={b.name}>{b.name}</span>
                    ))}
                  </span>
                )}
                {s.k === 'faces' && <Faces channels={channels} size={34} ring="#f3f1eb" />}
                {s.k === 'reels' &&
                  ['tsg-daksh', 'dante-hindustani', 'xr-plays'].map((f) => (
                    <span key={f} className="hpf-reel">
                      <Image src={`/media/reviews/${f}.webp`} alt="" fill sizes="4rem" className="object-cover" />
                    </span>
                  ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ═══ 12 · Reels: a phone feed of real creator work ════════════════════════════ */
const posts = [
  { kind: 'video', src: '/media/reviews/tsg-daksh', handle: 'TSG Daksh', note: 'Edited by Arcade Alliance', sub: '2.8M subscribers' },
  { kind: 'reel', handle: 'Ausan Gaming', note: 'Sponsored · Samsung Galaxy S25 Ultra', sub: 'Instagram Reel' },
  { kind: 'img', src: '/media/reviews/dante-hindustani.webp', handle: 'Dante Hindustani', note: 'Edited by Arcade Alliance', sub: '850K subscribers' },
  { kind: 'img', src: '/portfolio/youtube/WG2sA6-lWBw.webp', handle: 'Dante Hindustani', note: 'Sponsored · Epomaker', sub: 'YouTube Short' },
  { kind: 'img', src: '/media/reviews/xr-plays.webp', handle: 'XR Plays', note: 'Growth by Arcade Alliance', sub: '650K subscribers' },
] as const;

function Post({ p, copy }: { p: (typeof posts)[number]; copy?: boolean }) {
  return (
    <span className="hrl-post">
      {p.kind === 'video' &&
        (copy ? (
          <Image src={`${p.src}.webp`} alt="" fill sizes="16rem" className="object-cover" />
        ) : (
          <video className="absolute inset-0 size-full object-cover" src={`${p.src}-preview.mp4`} poster={`${p.src}.webp`} autoPlay muted loop playsInline preload="metadata" />
        ))}
      {p.kind === 'img' && <Image src={p.src} alt="" fill sizes="16rem" className="object-cover" />}
      {p.kind === 'reel' && (
        <span className="hrl-reel">
          <span className="hrl-reel-play">
            <Play className="size-[45%] translate-x-[6%]" fill="currentColor" />
          </span>
          <b>Galaxy S25 Ultra</b>
        </span>
      )}
      <span className="hrl-shade" />
      <span className="hrl-rail">
        <Heart />
        <MessageCircle />
        <Send />
      </span>
      <span className="hrl-meta">
        <b>{p.handle}</b>
        <span>{p.note}</span>
        <small>
          <Music2 /> {p.sub}
        </small>
      </span>
    </span>
  );
}

export function HeroReels({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hrl theme-light relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow absolute left-[30%] top-[-10rem] -z-10 h-[46rem] w-[60rem] [--glow:0.14]" />
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-12 gap-y-12 py-12 md:py-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Title className="t-mega mt-7">
            <SplitWords text="We build it." now className="block" />
            <SplitWords text="*Creators get it seen.*" now delay={140} className="block" />
          </Title>
          <p className="t-lead fade-now mt-8 max-w-xl text-fg-2" style={v({ '--d': '250ms' })}>
            Websites, apps and AI agents — plus the editors and {creatorCount} creators who put brands in the feed of
            millions.
          </p>
          <Ctas className="mt-9" />
          <div className="fade-now mt-10 flex items-center gap-3" style={v({ '--d': '450ms' })}>
            <Faces channels={channels} size={34} />
            <span className="text-sm text-fg-2">
              <strong className="text-fg">{creatorCount} creators</strong> · {brandCount} brands
            </span>
          </div>
        </div>

        <div className="hrl-stage fade-now" aria-hidden="true" style={v({ '--d': '200ms' })}>
          <span className="hrl-phone">
            <span className="hrl-screen">
              <span className="hrl-feed hrl-cyc">
                {posts.map((p, i) => (
                  <Post key={i} p={p} />
                ))}
                <Post p={posts[0]} copy />
              </span>
              <span className="hrl-top">
                <span>Following</span>
                <b>For you</b>
              </span>
              <span className="hrl-burst hrl-cyc">
                <Heart fill="currentColor" />
              </span>
            </span>
          </span>
          <span className="hrl-card hrl-c1">
            <SocialIcon name="youtube" className="size-4 text-[#ff0000]" />
            <span>
              <b>Video editing</b>
              TSG Daksh · Dante Hindustani
            </span>
          </span>
          <span className="hrl-card hrl-c2">
            <SocialIcon name="instagram" className="size-4" />
            <span>
              <b>Sponsored Reels</b>
              Samsung · Epomaker
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 13 · Swiss: a typographic poster on a visible grid ════════════════════════ */
const index = ['Websites', 'Mobile apps', 'AI agents', 'Video editing', 'Creator campaigns'];

export function HeroSwiss({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hsw theme-white relative isolate overflow-clip" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hsw-grid">
          <span className="hsw-cols" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} />
            ))}
          </span>

          <p className="hsw-meta fade-now" aria-hidden="true">
            <span>Arcade Alliance Network</span>
            <span>Lucknow, India</span>
            <span>Est. {site.foundingYear}</span>
            <span className="hidden md:inline">Web · Apps · AI · Video · Creators</span>
          </p>

          <div className="hsw-head">
            <Title className="hsw-title mt-5" eyebrowClass="hsw-eyebrow">
              <SplitWords text="Build." now className="block" />
              <span className="hsw-out block">
                <SplitWords text="Launch." now delay={90} />
              </span>
              <span className="hsw-block block">
                <SplitWords text="Grow." now delay={180} />
              </span>
            </Title>
          </div>

          <div className="hsw-side">
            <ol className="hsw-index fade-now" style={v({ '--d': '300ms' })}>
              {index.map((s, i) => (
                <li key={s}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
            <span className="hsw-img fade-now" aria-hidden="true" style={v({ '--d': '400ms' })}>
              <span className="hsw-img-in">
                <Image src="/media/sites/tecarc-desktop.webp" alt="" fill sizes="(min-width: 1024px) 22vw, 80vw" className="object-cover object-left-top" priority />
              </span>
              <span className="hsw-img-cap">Fig. 1 — TecARC, AI platform (client site)</span>
            </span>
          </div>

          <div className="hsw-foot">
            <p className="fade-now max-w-md text-fg-2" style={v({ '--d': '350ms' })}>
              One team that designs and builds your website, app or AI agent — and launches it through {creatorCount}{' '}
              Indian creators.
            </p>
            <Ctas d={420} />
            <span className="fade-now flex items-center gap-3 text-sm text-fg-2" style={v({ '--d': '480ms' })}>
              <Faces channels={channels} size={30} ring="#ffffff" />
              {creatorCount} creators · {brandCount} brands
            </span>
          </div>

          <svg viewBox="0 0 40 40" className="hsw-star" aria-hidden="true">
            <path d="M20 0 V40 M0 20 H40 M5.9 5.9 L34.1 34.1 M34.1 5.9 L5.9 34.1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
