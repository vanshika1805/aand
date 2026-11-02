import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { creators, creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import type { ChannelStats } from '@/lib/youtube';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { SplitWords } from '@/components/motion/SplitWords';
import { cx } from '@/lib/utils';
import { HeroIndexPointer } from './HeroIndexPointer';
import './hero-lab.css';

const faceTones = ['theme-accent', 'theme-white', 'theme-sand', 'theme-accent', 'theme-white'];

interface Row {
  name: string;
  href: string;
  proof: string;
  shape: 'wide' | 'tall';
  preview: ReactNode;
}

const rows: Row[] = [
  {
    name: 'Websites',
    href: '/services/web-development',
    proof: 'Daksh Healthcare · TecARC · Integral University',
    shape: 'wide',
    preview: (
      <>
        <span className="hx-bar">
          <i />
          <i />
          <i />
        </span>
        <span className="relative block aspect-[16/10]">
          <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="18rem" className="object-cover object-top" />
        </span>
      </>
    ),
  },
  {
    name: 'Mobile apps',
    href: '/services/app-development',
    proof: 'iOS & Android, prototype to store',
    shape: 'tall',
    preview: (
      <span className="hx-app">
        <span className="hx-app-hero">
          <small>Today&apos;s lunch</small>
          <b>Rajma chawal thali</b>
        </span>
        <span className="hx-app-row">
          <i />
          <span>
            <b>Ghar wali thali</b>
            <small>₹129</small>
          </span>
        </span>
        <span className="hx-app-row">
          <i />
          <span>
            <b>Paneer do pyaza</b>
            <small>₹149</small>
          </span>
        </span>
        <span className="hx-app-cart">2 items · View cart →</span>
      </span>
    ),
  },
  {
    name: 'AI agents',
    href: '/services/ai-agents',
    proof: 'WhatsApp agents · chatbots · document AI',
    shape: 'tall',
    preview: (
      <span className="hx-chat">
        <span className="hx-msg me">Is the blue kurta there in M?</span>
        <span className="hx-msg">Yes — 3 left. Want me to keep one for you?</span>
        <span className="hx-msg me">Yes please</span>
        <span className="hx-msg">Done. Order #2041 is booked.</span>
      </span>
    ),
  },
  {
    name: 'Video editing',
    href: '/services/vfx-video-editing',
    proof: 'TSG Daksh · TSG Ronish · Dante Hindustani',
    shape: 'tall',
    preview: (
      <>
        <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="12rem" className="object-cover" />
        <span className="hx-shade" />
        <span className="hx-cap">
          <b>TSG Daksh</b>
          2.8M subscribers
        </span>
      </>
    ),
  },
  {
    name: 'Creator campaigns',
    href: '/services/influencer-marketing',
    proof: `Samsung · Epomaker · ${creatorCount} creators`,
    shape: 'tall',
    preview: (
      <span className="hx-reel">
        <span className="hx-reel-play">
          <Play className="size-5 translate-x-[6%]" fill="currentColor" />
        </span>
        <span className="hx-cap">
          <small>Samsung</small>
          <b>Galaxy S25 Ultra</b>× Ausan Gaming
        </span>
      </span>
    ),
  },
];

/**
 * Hero option 3 — "Index": a dark editorial panel. One big line, then the five things we do
 * as a numbered index; each row links to its service and shows real work on hover
 * (and cycles through them on its own until someone points at the list).
 */
export function HeroIndex({ channels = {} }: { channels?: Record<string, ChannelStats> }) {
  const faces = creators.filter((c) => c.tier === 'partner').slice(0, 5);

  return (
    <section className="hx-outer" aria-labelledby="hero-title">
      <div className="hx theme-ink relative isolate overflow-clip" data-loop="">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
        <div aria-hidden="true" className="hx-glow absolute -z-10" />

        <div className="hx-inner">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="t-label fade-now flex items-center gap-3 text-fg-2">
              <span className="eyebrow-dot" aria-hidden="true" />
              Web, app &amp; AI development company in India
            </p>
            <div className="fade-now hidden items-center gap-3 sm:flex" style={{ '--d': '300ms' } as CSSProperties}>
              <span className="flex" aria-hidden="true">
                {faces.map((c, i) => (
                  <span key={c.handle} className={cx(faceTones[i], 'rounded-full ring-2 ring-[#050507]', i > 0 && '-ml-2.5')}>
                    <Avatar name={c.name} src={channels[c.handle]?.avatar} size={30} />
                  </span>
                ))}
              </span>
              <p className="text-[0.8rem] leading-snug text-fg-2">
                <strong className="font-semibold text-fg">{creatorCount} creators</strong> · {brandCount} brands · since {site.foundingYear}
              </p>
            </div>
          </div>

          <h1 id="hero-title" className="hx-title mt-6 md:mt-8">
            <span className="sr-only">
              Web, app &amp; AI development company in India — websites, mobile apps, AI agents, video editing and creator
              campaigns from one team, from idea to audience.
            </span>
            <span aria-hidden="true" className="block">
              <SplitWords text="One team, from" now className="block" />
              <SplitWords text="idea *to audience.*" now delay={120} className="block" />
            </span>
          </h1>

          <div className="mt-10 grid gap-x-14 gap-y-10 lg:mt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:items-end">
            <div className="fade-now order-2 lg:order-1" style={{ '--d': '300ms' } as CSSProperties}>
              <p className="t-lead max-w-md text-fg-2">
                We design and build websites, apps and AI tools — then put them in front of millions through our network of{' '}
                {creatorCount} Indian creators.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Magnetic>
                  <Button href="/order-service">Start a project</Button>
                </Magnetic>
                <Button href="/portfolio" variant="secondary">
                  See our work
                </Button>
              </div>
            </div>

            <HeroIndexPointer className="order-1 lg:order-2">
              <ol className="hx-list">
                {rows.map((r, i) => (
                  <li key={r.href} className="fade-now" style={{ '--i': i, '--d': `${200 + i * 70}ms` } as CSSProperties}>
                    <Link href={r.href} className="hx-row" prefetch={false}>
                      <span className="hx-n">{String(i + 1).padStart(2, '0')}</span>
                      <span className="hx-name">{r.name}</span>
                      <span className="hx-proof">{r.proof}</span>
                      <ArrowUpRight className="hx-arrow" size={22} strokeWidth={1.75} aria-hidden="true" />
                      <span className={cx('hx-pv', `hx-${r.shape}`)} aria-hidden="true">
                        {r.preview}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </HeroIndexPointer>
          </div>
        </div>
      </div>
    </section>
  );
}
