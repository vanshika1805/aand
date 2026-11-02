import type { CSSProperties } from 'react';
import { creators, creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import type { ChannelStats } from '@/lib/youtube';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { ScrollZoom } from '@/components/motion/ScrollZoom';
import { SplitWords } from '@/components/motion/SplitWords';
import { Doodle } from '@/components/motion/Doodle';
import { cx } from '@/lib/utils';
import { HeroCollage } from '@/components/sections/HeroCollage';

/** The rotating middle of the headline (all words stay in the HTML for SEO and screen readers). */
const outcomes = ['websites', 'mobile apps', 'AI agents', 'brand videos', 'creator campaigns'];
/** Monogram tones for the creator stack (real channel photos replace them when the YouTube API key is set). */
const faceTones = ['theme-ink', 'theme-accent', 'theme-sand', 'theme-ink', 'theme-white'];
/** Light beams travelling along the background grid lines (72 px cells). */
const beams = [
  { axis: 'x', at: 216, duration: 7, delay: 0 },
  { axis: 'x', at: 504, duration: 9, delay: 3.2 },
  { axis: 'y', at: 288, duration: 8, delay: 1.4 },
  { axis: 'y', at: 1008, duration: 10, delay: 4.6 },
] as const;

/**
 * The previous home hero (D-036; replaced by the title sequence, D-067): say what we build, show it immediately.
 * Left: keyword eyebrow, "We build [rotating] that sell.", CTAs and creator proof.
 * Right: a 3-D collage of our kinds of work that follows the pointer.
 */
export function HeroPrevious({ channels = {} }: { channels?: Record<string, ChannelStats> }) {
  const faces = creators.filter((c) => c.tier === 'partner').slice(0, 5);

  return (
    <section className="theme-light relative isolate overflow-clip" aria-labelledby="hero-title">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden="true" className="beams absolute inset-0 -z-10" data-loop="">
        {beams.map((b, i) => (
          <span
            key={i}
            className={b.axis === 'x' ? 'beam beam-x' : 'beam beam-y'}
            style={{ [b.axis === 'x' ? 'top' : 'left']: b.at, '--dur': `${b.duration}s`, '--delay': `${b.delay}s` } as CSSProperties}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        data-loop=""
        className="glow glow-drift absolute right-[-16rem] top-[-14rem] -z-10 h-[52rem] w-[64rem] [--glow:0.2]"
      />

      <ScrollZoom className="wrap" mode="exit">
        <div className="grid min-h-[calc(100svh-7.5rem)] items-center gap-x-10 gap-y-14 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 id="hero-title">
              <span className="t-label fade-now flex items-center gap-3 text-fg-2">
                <span className="eyebrow-dot" aria-hidden="true" />
                Web, app &amp; AI development company in India
              </span>
              <span className="sr-only">
                {' '}
                — we build websites, mobile apps, AI agents, brand videos and creator campaigns that sell.
              </span>
              <span className="t-mega mt-7 block" aria-hidden="true">
                <SplitWords text="We build" now className="block" />
                <span className="relative block">
                  <span className="word-rotator fade-now" style={{ '--d': '120ms' } as CSSProperties}>
                    <span className="word-rotator-track">
                      {[...outcomes, outcomes[0]].map((word, i) => (
                        <span key={i} className="t-serif text-accent-text">
                          {word}
                        </span>
                      ))}
                    </span>
                  </span>
                  <Doodle kind="underline" now delay={650} className="absolute bottom-[0.02em] left-0 h-[0.24em] w-[3.4em]" />
                </span>
                <span className="block">
                  <SplitWords text="that sell." now delay={160} />
                  <Doodle kind="star" now delay={950} className="ml-[0.14em] inline-block size-[0.4em] align-[0.62em]" />
                </span>
              </span>
            </h1>

            <p className="t-lead fade-now mt-8 max-w-xl text-fg-2" style={{ '--d': '250ms' } as CSSProperties}>
              We design and build fast websites, mobile apps and AI automations — then put them in front of millions
              through our network of {creatorCount} Indian creators. One team, from idea to audience.
            </p>

            <div className="fade-now mt-9 flex flex-wrap gap-3" style={{ '--d': '350ms' } as CSSProperties}>
              <Magnetic>
                <Button href="/order-service">Start a project</Button>
              </Magnetic>
              <Button href="/portfolio" variant="secondary">
                See our work
              </Button>
            </div>

            <div className="fade-now mt-10 flex items-center gap-4" style={{ '--d': '450ms' } as CSSProperties}>
              <span className="flex" aria-hidden="true">
                {faces.map((c, i) => (
                  <span key={c.handle} className={cx(faceTones[i], 'rounded-full ring-2 ring-[#faf9f6]', i > 0 && '-ml-3')}>
                    <Avatar name={c.name} src={channels[c.handle]?.avatar} size={40} />
                  </span>
                ))}
              </span>
              <p className="text-sm leading-snug text-fg-2">
                <strong className="font-semibold text-fg">{creatorCount} creators</strong> in our network
                <br />
                {brandCount} brands featured · since {site.foundingYear}
              </p>
            </div>
          </div>

          <HeroCollage className="mx-auto w-full max-w-[34rem] lg:max-w-none" />
        </div>
      </ScrollZoom>
    </section>
  );
}
