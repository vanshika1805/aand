import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { creators, creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import type { ChannelStats } from '@/lib/youtube';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { SplitWords } from '@/components/motion/SplitWords';
import { cx } from '@/lib/utils';
import './hero-lab.css';

const faceTones = ['theme-ink', 'theme-accent', 'theme-sand', 'theme-ink', 'theme-white'];

/** One tile on the wall: real work with a small caption under it. */
function Tile({ kind, label, sub, children }: { kind: 'site' | 'tall' | 'wide'; label: string; sub: string; children: ReactNode }) {
  return (
    <figure className={cx('hw-tile', `hw-${kind}`)}>
      <div className="hw-frame">{children}</div>
      <figcaption className="hw-cap">
        <b>{label}</b> {sub}
      </figcaption>
    </figure>
  );
}

function Site({ src, url }: { src: string; url: string }) {
  return (
    <>
      <span className="hw-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </span>
      <span className="hw-shot">
        <Image src={src} alt="" fill loading="eager" sizes="(min-width: 1024px) 26vw, 60vw" className="object-cover object-top" />
      </span>
    </>
  );
}

function Still({ src, title, who }: { src: string; title: string; who: string }) {
  return (
    <>
      <Image src={src} alt="" fill loading="eager" sizes="(min-width: 1024px) 12vw, 30vw" className="object-cover" />
      <span className="hw-shade" />
      <span className="hw-still-text">
        <b>{title}</b>
        {who}
      </span>
    </>
  );
}

const rowA = (
  <>
    <Tile kind="site" label="Website" sub="Daksh Healthcare">
      <Site src="/media/sites/daksh-desktop.webp" url="dakshhealthcare.in" />
    </Tile>
    <Tile kind="tall" label="Video editing" sub="TSG Daksh">
      <Still src="/media/reviews/tsg-daksh.webp" title="TSG Daksh" who="2.8M subscribers" />
    </Tile>
    <Tile kind="site" label="Website" sub="Integral University">
      <Site src="/portfolio/websites/iul-ac-in.webp" url="iul.ac.in" />
    </Tile>
    <Tile kind="tall" label="Sponsored Short" sub="Epomaker × Dante Hindustani">
      <Still src="/portfolio/youtube/WG2sA6-lWBw.webp" title="Magcore 87 & G84" who="× Dante Hindustani" />
    </Tile>
    <Tile kind="site" label="AI platform" sub="TecARC">
      <Site src="/media/sites/tecarc-desktop.webp" url="tecarc.in" />
    </Tile>
    <Tile kind="tall" label="Growth" sub="XR Plays">
      <Still src="/media/reviews/xr-plays.webp" title="XR Plays" who="650K subscribers" />
    </Tile>
  </>
);

const rowB = (
  <>
    <Tile kind="tall" label="Mobile site" sub="Integral University">
      <span className="hw-phone">
        <Image src="/media/sites/iul-mobile.webp" alt="" fill loading="eager" sizes="12vw" className="object-cover object-top" />
      </span>
    </Tile>
    <Tile kind="wide" label="Sponsored video" sub="Epomaker × BlazeMG">
      <Still src="/portfolio/youtube/QD6qA-wmxHk.webp" title="G84 & QK81" who="× BlazeMG" />
    </Tile>
    <Tile kind="tall" label="Video editing" sub="Dante Hindustani">
      <Still src="/media/reviews/dante-hindustani.webp" title="Dante Hindustani" who="850K subscribers" />
    </Tile>
    <Tile kind="tall" label="Mobile site" sub="Daksh Healthcare">
      <span className="hw-phone">
        <Image src="/media/sites/daksh-mobile.webp" alt="" fill loading="eager" sizes="12vw" className="object-cover object-top" />
      </span>
    </Tile>
    <Tile kind="tall" label="Video editing" sub="TSG Ronish">
      <Still src="/media/reviews/tsg-ronish.webp" title="TSG Ronish" who="1.5M followers" />
    </Tile>
    <Tile kind="tall" label="Sponsored Short" sub="Epomaker × Musical Gamerz">
      <Still src="/portfolio/youtube/qsBHgsoeAWE.webp" title="Magcore 87" who="× Musical Gamerz" />
    </Tile>
    <Tile kind="tall" label="Mobile site" sub="TecARC">
      <span className="hw-phone">
        <Image src="/media/sites/tecarc-mobile.webp" alt="" fill loading="eager" sizes="12vw" className="object-cover object-top" />
      </span>
    </Tile>
    <Tile kind="tall" label="Growth" sub="Hoxon">
      <Still src="/media/reviews/hoxon.webp" title="Hoxon" who="125K subscribers" />
    </Tile>
  </>
);

function Row({ children, dir, dur }: { children: ReactNode; dir: 'l' | 'r'; dur: number }) {
  return (
    <div className="hw-row" data-dir={dir} style={{ '--dur': `${dur}s` } as CSSProperties}>
      <div className="hw-track">
        <div className="hw-set">{children}</div>
        <div className="hw-set">{children}</div>
      </div>
    </div>
  );
}

/**
 * Hero option 1 — "Wall": a centred two-line promise, then a slow wall of real work
 * (client sites, creators we edit for, sponsored videos) drifting on a tilted plane.
 */
export function HeroWall({ channels = {} }: { channels?: Record<string, ChannelStats> }) {
  const faces = creators.filter((c) => c.tier === 'partner').slice(0, 5);

  return (
    <section className="hw theme-light relative isolate overflow-clip" aria-labelledby="hero-title">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />

      <div className="wrap relative pt-6 text-center md:pt-9">
        <h1 id="hero-title">
          <span className="t-label fade-now inline-flex items-center gap-3 text-fg-2">
            <span className="eyebrow-dot" aria-hidden="true" />
            Web, app &amp; AI development company in India
          </span>
          <span className="sr-only"> — websites, apps and AI agents built to sell, and seen by millions through our creators.</span>
          <span className="hw-title mt-6 block" aria-hidden="true">
            <SplitWords text="Built to sell." now className="block" />
            <SplitWords text="*Seen by millions.*" now delay={140} className="block" />
          </span>
        </h1>

        <p className="t-lead fade-now mx-auto mt-6 max-w-[44rem] text-fg-2" style={{ '--d': '250ms' } as CSSProperties}>
          We design and build websites, mobile apps and AI agents — then launch them through our network of {creatorCount}{' '}
          Indian creators. One team, from idea to audience.
        </p>

        <div className="fade-now mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-5" style={{ '--d': '350ms' } as CSSProperties}>
          <div className="flex flex-wrap justify-center gap-3">
            <Magnetic>
              <Button href="/order-service">Start a project</Button>
            </Magnetic>
            <Button href="/portfolio" variant="secondary">
              See our work
            </Button>
          </div>
          <div className="flex items-center gap-3 text-left">
            <span className="flex" aria-hidden="true">
              {faces.map((c, i) => (
                <span key={c.handle} className={cx(faceTones[i], 'rounded-full ring-2 ring-[#faf9f6]', i > 0 && '-ml-2.5')}>
                  <Avatar name={c.name} src={channels[c.handle]?.avatar} size={34} />
                </span>
              ))}
            </span>
            <p className="text-[0.82rem] leading-snug text-fg-2">
              <strong className="font-semibold text-fg">{creatorCount} creators</strong> · {brandCount} brands
            </p>
          </div>
        </div>
      </div>

      <div className="hw-wall fade-now" aria-hidden="true" data-loop="" style={{ '--d': '300ms' } as CSSProperties}>
        <div className="hw-plane">
          <Row dir="l" dur={70}>
            {rowA}
          </Row>
          <Row dir="r" dur={84}>
            {rowB}
          </Row>
        </div>
      </div>
    </section>
  );
}
