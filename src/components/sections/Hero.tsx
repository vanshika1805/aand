import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { site } from '@/content/site';
import { reviews } from '@/content/reviews';
import { formatCompact } from '@/lib/utils';
import { LogoMark } from '@/components/layout/Logo';
import './hero.css';

/* A 15-second promo cut on one CSS clock: every scene and element gets its own generated keyframes. */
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

/**
 * Home hero (D-067): a title sequence. "Got an idea?" → what we build → a real client site going
 * live → "Then we launch it." → our creators → their combined reach → the end card. The motion
 * graphic is the whole hero (owner's call): the stage is decorative (aria-hidden) and the page's h1
 * is visually hidden, so crawlers and screen readers still get the keyword sentence.
 * Reach and creator figures are the owner's network-wide numbers (site.stats, D-068).
 */
export function Hero() {
  const { reach, creatorsInTouch } = site.stats;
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
            tecarc.in
          </span>
          <span className="relative block aspect-[16/10]">
            <Image loading="eager" src="/media/sites/tecarc-desktop.webp" alt="" fill sizes="50vw" className="object-cover object-top" />
          </span>
        </span>
        <span className="hpm-phone" style={E(2, 4620, 'pop')}>
          <Image loading="eager" src="/media/sites/tecarc-mobile.webp" alt="" fill sizes="16vw" className="object-cover object-top" />
        </span>
        <span className="hpm-chip" style={E(2, 4950, 'right')}>
          Phone · tablet · desktop
        </span>
        <span className="hpm-stamp" style={E(2, 5350, 'slam')}>
          Live ✓
        </span>
        <span className="hpm-cap" style={E(2, 5100, 'rise')}>
          Real client site · TecARC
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
        <b className="hpm-w6" style={E(4, 9300, 'left')}>
          {creatorsInTouch.value.toLocaleString('en-IN')}
          {creatorsInTouch.suffix} creators
        </b>
        <span className="hpm-sub" style={E(4, 9550, 'rise')}>
          In touch · and still counting
        </span>
      </div>

      <div className="hpm-scene hpm-c6" style={S(5)}>
        <span className="hpm-rays" />
        <b className="hpm-w7" style={E(5, 10950, 'slam')}>
          {formatCompact(reach.value)}
          {reach.suffix}
        </b>
        <span className="hpm-w8" style={E(5, 11400, 'rise')}>
          subscribers across our creators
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
      <h1 id="hero-title" className="sr-only">
        Web, app &amp; AI development company in India — websites, mobile apps, AI agents, brand videos and
        creator campaigns from one team in India.
      </h1>
      <div className="hpm-stage" aria-hidden="true">
        {scenes}
        <span className="hpm-wipe" />
      </div>
    </section>
  );
}
