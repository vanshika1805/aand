import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { reviews } from '@/content/reviews';
import { SplitWords } from '@/components/motion/SplitWords';
import { LogoMark } from '@/components/layout/Logo';
import { cx } from '@/lib/utils';
import { Ctas, Faces, Title, type Channels } from './parts';
import './hero-lab-2.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ═══ 4 · Split: we build it | we broadcast it ═════════════════════════════════ */
export function HeroSplit({ channels = {} }: { channels?: Channels }) {
  const reels = ['tsg-daksh', 'tsg-ronish', 'xr-plays'].map((id) => reviews.find((r) => r.id === id)!);
  return (
    <section className="hsp relative isolate overflow-clip" aria-labelledby="hero-title">
      <div className="hsp-half theme-light">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
        <div className="hsp-in">
          <Title className="hsp-big mt-6">
            <SplitWords text="We build it." now />
          </Title>
          <p className="hsp-tags fade-now" style={v({ '--d': '200ms' })}>
            Websites · Mobile apps · AI agents
          </p>
          <div className="hsp-stage fade-now" aria-hidden="true" style={v({ '--d': '260ms' })}>
            <span className="hsp-browser">
              <span className="hl-bar">
                <i />
                <i />
                <i />
                <span>dakshhealthcare.in</span>
              </span>
              <span className="relative block aspect-[16/10]">
                <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 28vw, 80vw" className="object-cover object-top" priority />
              </span>
            </span>
            <span className="hsp-phone">
              <Image src="/media/sites/daksh-mobile.webp" alt="" fill sizes="10vw" className="object-cover object-top" />
            </span>
            <span className="hsp-chip">Daksh Healthcare · live site</span>
          </div>
        </div>
      </div>

      <div className="hsp-half theme-ink">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-60" />
        <div className="hsp-in">
          <p className="t-label fade-now flex items-center gap-3 text-fg-2">
            <Faces channels={channels} size={24} ring="#050507" />
            {creatorCount} creators · {brandCount} brands
          </p>
          <p className="hsp-big mt-6" aria-hidden="true">
            <SplitWords text="We *broadcast* it." now delay={180} />
          </p>
          <p className="hsp-tags fade-now" style={v({ '--d': '300ms' })}>
            Video editing · Creator campaigns · Social
          </p>
          <div className="hsp-reels fade-now" aria-hidden="true" style={v({ '--d': '340ms' })}>
            {reels.map((r, i) => (
              <span key={r.id} className="hsp-reel" style={v({ '--k': i })}>
                <Image src={`/media/reviews/${r.id}.webp`} alt="" fill sizes="10vw" className="object-cover" />
                <span className="hl-shade" />
                <span className="hsp-reel-t">
                  <b>{r.name}</b>
                  {r.audience}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hsp-seam" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="hsp-ring">
          <defs>
            <path id="hsp-circle" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
          </defs>
          <text>
            <textPath href="#hsp-circle" textLength="286" lengthAdjust="spacing">
              ONE TEAM · IDEA TO AUDIENCE · BUILD · BROADCAST ·
            </textPath>
          </text>
        </svg>
        <span className="hsp-mark">
          <LogoMark className="size-8" />
        </span>
      </div>

      <div className="hsp-foot">
        <p className="fade-now text-fg-2" style={v({ '--d': '380ms' })}>
          One team in India that builds your product, then gets it seen.
        </p>
        <Ctas d={420} />
      </div>
    </section>
  );
}

/* ═══ 5 · Flapboard: real work on a split-flap board ═══════════════════════════ */
const board: { type: string; project: string; where: string; status: string }[] = [
  { type: 'WEBSITE', project: 'DAKSH HEALTHCARE', where: 'DAKSHHEALTHCARE.IN', status: 'LIVE' },
  { type: 'WEBSITE', project: 'INTEGRAL UNIV.', where: 'IUL.AC.IN', status: 'LIVE' },
  { type: 'AI SITE', project: 'TECARC', where: 'TECARC.IN', status: 'LIVE' },
  { type: 'REEL', project: 'GALAXY S25 ULTRA', where: 'SAMSUNG × AUSAN', status: 'LIVE' },
  { type: 'SHORT', project: 'MAGCORE 87', where: 'EPOMAKER × DANTE', status: 'LIVE' },
  { type: 'EDITING', project: 'TSG DAKSH', where: '2.8M SUBSCRIBERS', status: 'DONE' },
];
const cols = [
  { k: 'type', w: 8, label: 'Type' },
  { k: 'project', w: 16, label: 'Project' },
  { k: 'where', w: 18, label: 'Where' },
  { k: 'status', w: 4, label: 'Status' },
] as const;

function FlapRow({ row, r }: { row: (typeof board)[number]; r: number }) {
  let c = 0;
  return (
    <div className="hfb-row" role="row">
      {cols.map((col) => (
        <span key={col.k} className={cx('hfb-cell', `hfb-${col.k}`)} role="cell">
          <span className="sr-only">{row[col.k]}</span>
          <span aria-hidden="true" className="hfb-chars">
            {row[col.k]
              .padEnd(col.w, ' ')
              .slice(0, col.w)
              .split('')
              .map((ch, i) => (
                <span key={i} className="hfb-ch" style={v({ '--r': r, '--c': c++ })}>
                  <i>{ch === ' ' ? ' ' : ch}</i>
                </span>
              ))}
          </span>
        </span>
      ))}
    </div>
  );
}

export function HeroFlap({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hfb theme-ink relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div aria-hidden="true" className="hfb-glow absolute -z-10" />
      <div className="wrap py-12 md:py-16">
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.2fr_1fr]">
          <Title className="hfb-title mt-6">
            <SplitWords text="Real work." now className="block" />
            <SplitWords text="*Live right now.*" now delay={140} className="block" />
          </Title>
          <div>
            <p className="t-lead fade-now max-w-md text-fg-2" style={v({ '--d': '250ms' })}>
              Websites, apps, AI and creator campaigns from one team in India. Every line on this board is a real
              project.
            </p>
            <Ctas className="mt-6" />
          </div>
        </div>

        <div className="hfb-board fade-now mt-10 md:mt-12" style={v({ '--d': '200ms' })}>
          <div className="hfb-top" aria-hidden="true">
            <span className="hfb-lamp" /> Arcade Alliance · Now showing
            <span className="ml-auto flex items-center gap-3">
              <Faces channels={channels} size={22} ring="#151517" />
              {creatorCount} creators · since {site.foundingYear}
            </span>
          </div>
          <div role="table" aria-label="Recent projects">
            <div className="hfb-row hfb-head" role="row">
              {cols.map((col) => (
                <span key={col.k} className={cx('hfb-cell', `hfb-${col.k}`)} role="columnheader">
                  {col.label}
                </span>
              ))}
            </div>
            {board.map((row, r) => (
              <FlapRow key={row.project} row={row} r={r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 6 · Kinetic type: the services as moving type, with work set into the lines ═ */
function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('hk-pill', className)}>{children}</span>;
}

function KRow({ dir, dur, children, outline }: { dir: 'l' | 'r'; dur: number; children: ReactNode; outline?: boolean }) {
  return (
    <div className={cx('hk-row', outline && 'hk-outline')} data-dir={dir} style={v({ '--dur': `${dur}s` })}>
      <div className="hk-track">
        <div className="hk-set">{children}</div>
        <div className="hk-set">{children}</div>
      </div>
    </div>
  );
}

export function HeroKinetic({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hk theme-white relative isolate overflow-clip" aria-labelledby="hero-title">
      <div className="wrap pt-10 md:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title className="hk-lede mt-5">
            <SplitWords text="We build things" now className="block" />
            <SplitWords text="*that sell —*" now delay={100} className="block" />
          </Title>
          <div className="fade-now flex items-center gap-3 text-sm text-fg-2" style={v({ '--d': '300ms' })}>
            <Faces channels={channels} size={34} ring="#ffffff" />
            <span>
              <strong className="text-fg">{creatorCount} creators</strong> · {brandCount} brands
            </span>
          </div>
        </div>
      </div>

      <div className="hk-rows fade-now" aria-hidden="true" data-loop="" style={v({ '--d': '150ms' })}>
        <KRow dir="l" dur={38}>
          <span>Websites</span>
          <Pill>
            <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="16rem" className="object-cover object-top" priority />
          </Pill>
          <span>Mobile apps</span>
          <Pill className="hk-pill-app">
            <i />
            <i />
            <i />
          </Pill>
        </KRow>
        <KRow dir="r" dur={44} outline>
          <span>AI agents</span>
          <Pill className="hk-pill-chat">
            <i>3 left in M</i>
            <i>Book it</i>
          </Pill>
          <span>Brand videos</span>
          <Pill>
            <Image src="/portfolio/youtube/QD6qA-wmxHk.webp" alt="" fill sizes="16rem" className="object-cover" />
          </Pill>
        </KRow>
        <KRow dir="l" dur={50}>
          <span>Creator campaigns</span>
          <Pill>
            <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="16rem" className="object-cover object-[50%_42%]" />
          </Pill>
          <span>Social</span>
          <Pill className="hk-pill-reel">
            <b>Samsung × Ausan Gaming</b>
          </Pill>
        </KRow>
      </div>

      <div className="wrap pb-12 md:pb-16">
        <div className="hk-foot">
          <p className="t-lead fade-now max-w-xl text-fg-2" style={v({ '--d': '300ms' })}>
            Design, code, video and a network of {creatorCount} Indian creators — one team from idea to audience.
          </p>
          <Ctas />
        </div>
      </div>
    </section>
  );
}
