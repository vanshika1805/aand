import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { Check, CheckCheck, Play } from 'lucide-react';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { SplitWords } from '@/components/motion/SplitWords';
import { Doodle } from '@/components/motion/Doodle';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { LogoMark } from '@/components/layout/Logo';
import { cx } from '@/lib/utils';
import { Ctas, Faces, Title, hand, type Channels } from './parts';
import './hero-lab-2.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ═══ 7 · Pinboard: real work pinned up like a studio wall ═════════════════════ */
function Polaroid({ l, t, w, rot, d, caption, pin, children, className }: { l: number; t: number; w: number; rot: number; d: number; caption: string; pin: string; children: ReactNode; className?: string }) {
  return (
    <span className={cx('hpn-item hpn-polaroid', className)} style={v({ '--l': `${l}%`, '--t': `${t}%`, '--w': `${w}%`, '--rot': `${rot}deg`, '--d': `${d}ms` })}>
      <span className="hpn-pin" style={v({ '--pin': pin })} />
      <span className="hpn-photo">{children}</span>
      <span className="hpn-cap">{caption}</span>
    </span>
  );
}

export function HeroPin({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hpn relative isolate overflow-clip', hand.variable)} aria-labelledby="hero-title">
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-10 gap-y-10 py-12 md:py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <Title className="hpn-title mt-6">
            <SplitWords text="Crafted in India." now className="block" />
            <SplitWords text="*Launched to millions.*" now delay={140} className="block" />
          </Title>
          <p className="t-lead fade-now mt-7 max-w-lg text-fg-2" style={v({ '--d': '250ms' })}>
            We design and build websites, apps and AI tools by hand — then launch them with our network of {creatorCount}{' '}
            Indian creators.
          </p>
          <Ctas className="mt-8" />
          <div className="fade-now mt-9 flex items-center gap-3" style={v({ '--d': '450ms' })}>
            <Faces channels={channels} size={34} ring="#f4efe6" />
            <span className="text-sm text-fg-2">
              <strong className="text-fg">{creatorCount} creators</strong> · {brandCount} brands · since {site.foundingYear}
            </span>
          </div>
          <span className="hpn-note fade-now" aria-hidden="true" style={v({ '--d': '900ms' })}>
            real work, not mock-ups
            <Doodle kind="arrow" now delay={1000} className="hpn-note-arrow" />
          </span>
        </div>

        <div className="hpn-board" aria-hidden="true">
          <svg className="hpn-string" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M27 4 L76 1.5 L61 50 L22 56" />
          </svg>

          <Polaroid l={2} t={3} w={52} rot={-4} d={150} caption="dakshhealthcare.in — live ✓" pin="#e5484d">
            <span className="relative block aspect-[16/10]">
              <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover object-top" priority />
            </span>
          </Polaroid>

          <Polaroid l={60} t={0} w={33} rot={5} d={260} caption="editing for TSG Daksh" pin="#2f6fed">
            <span className="relative block aspect-[4/5]">
              <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="16vw" className="object-cover object-[50%_35%]" />
            </span>
          </Polaroid>

          <Polaroid l={47} t={49} w={31} rot={-3} d={380} caption="Samsung × Ausan Gaming" pin="#f2b33d">
            <span className="hpn-reel relative block aspect-[4/5]">
              <SocialIcon name="instagram" className="absolute right-[7%] top-[6%] size-[12%] text-white" />
              <span className="hpn-reel-play">
                <Play className="size-[40%] translate-x-[6%]" fill="currentColor" />
              </span>
              <span className="hpn-reel-t">
                <small>Samsung</small>
                <b>Galaxy S25 Ultra</b>
              </span>
            </span>
          </Polaroid>

          <span className="hpn-item hpn-sticky" style={v({ '--l': '7%', '--t': '55%', '--w': '31%', '--rot': '3deg', '--d': '480ms' })}>
            <span className="hpn-tape" />
            <b>This month</b>
            <span className="done">website</span>
            <span className="done">booking app</span>
            <span className="done">WhatsApp bot</span>
            <span>launch with creators →</span>
          </span>

          <span className="hpn-item hpn-card" style={v({ '--l': '77%', '--t': '60%', '--w': '21%', '--rot': '7deg', '--d': '560ms' })}>
            <span className="hpn-pin" style={v({ '--pin': '#1f9d63' })} />
            <b>{creatorCount}</b>
            creators on call
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 8 · Magazine: the studio as a cover story ════════════════════════════════ */

export function HeroMagazine({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hmg theme-sand relative isolate overflow-clip" aria-labelledby="hero-title">
      <div className="wrap py-6 md:py-8">
        <div className="hmg-cover">
          <p className="hmg-mast" aria-hidden="true">
            <span className="fade-now">Arcade</span>
          </p>
          <p className="hmg-meta fade-now" aria-hidden="true" style={v({ '--d': '120ms' })}>
            <span>Nº 06 · Websites, apps, AI &amp; creators</span>
            <span>Lucknow, India · since {site.foundingYear}</span>
          </p>

          <figure className="hmg-photo fade-now" aria-hidden="true" style={v({ '--d': '200ms' })}>
            <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="(min-width: 1024px) 30vw, 70vw" className="object-cover object-[50%_30%]" priority />
            <figcaption>Cover: TSG Daksh, 2.8M subscribers — edited by our team</figcaption>
          </figure>

          <div className="hmg-left">
            <Title className="hmg-title mt-4" eyebrowClass="hmg-eyebrow">
              <SplitWords text="We build it." now className="block" />
              <SplitWords text="*Then we make it famous.*" now delay={140} className="block" />
            </Title>
            <p className="fade-now mt-5 max-w-sm text-fg-2" style={v({ '--d': '260ms' })}>
              Websites, mobile apps and AI agents — launched through our network of {creatorCount} Indian creators.
            </p>
            <Ctas className="mt-6" />
          </div>

          <ul className="hmg-lines fade-now" style={v({ '--d': '320ms' })}>
            <li>
              <small>Inside</small>
              <b>Samsung&apos;s Galaxy launches, told by gaming creators</b>
            </li>
            <li>
              <small>Websites</small>
              <b>Daksh Healthcare: one site, every screen</b>
            </li>
            <li>
              <small>Network</small>
              <b>
                {creatorCount} creators. {brandCount} brands. One team.
              </b>
              <span className="mt-2 block">
                <Faces channels={channels} size={26} ring="#f3f1eb" />
              </span>
            </li>
            <li>
              <small>Also</small>
              <b>AI agents that answer on WhatsApp</b>
            </li>
          </ul>

          <span className="hmg-sticker fade-now" aria-hidden="true" style={v({ '--d': '500ms' })}>
            <b>New</b>
            AI agents inside
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 9 · Chat: how a project starts (a sample WhatsApp thread) ═════════════════ */
function Bubble({ me, n, typing, children }: { me?: boolean; n: number; typing?: boolean; children: ReactNode }) {
  const msg = (
    <span className={cx('hch-msg', me ? 'hch-me' : 'hch-them')} style={v({ '--n': n })} data-n={n}>
      {children}
      <span className="hch-time">
        10:0{n + 1}
        {me && <CheckCheck size={13} className="text-[#53bdeb]" />}
      </span>
    </span>
  );
  if (!typing) return msg;
  return (
    <span className="hch-slot">
      <span className="hch-typing" data-n={n}>
        <i />
        <i />
        <i />
      </span>
      {msg}
    </span>
  );
}

export function HeroChat({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hch theme-light relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-14 gap-y-12 py-12 md:py-14 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <Title className="t-mega mt-7">
            <SplitWords text="Tell us the idea." now className="block" />
            <SplitWords text="*We'll take it live.*" now delay={140} className="block" />
          </Title>
          <p className="t-lead fade-now mt-8 max-w-xl text-fg-2" style={v({ '--d': '250ms' })}>
            One message is enough to start. We design and build the website, app or AI agent, then launch it with our
            network of {creatorCount} Indian creators.
          </p>
          <Ctas className="mt-9" second={{ href: `https://wa.me/${site.whatsappNumber}`, label: 'Chat on WhatsApp' }} />
          <div className="fade-now mt-10 flex items-center gap-3" style={v({ '--d': '450ms' })}>
            <Faces channels={channels} size={34} />
            <span className="text-sm text-fg-2">
              Usually replies {site.responseTime}
            </span>
          </div>
        </div>

        <div className="hch-phone fade-now" aria-hidden="true" style={v({ '--d': '200ms' })}>
          <span className="hch-head">
            <span className="hch-ava">
              <LogoMark className="size-6" />
            </span>
            <span>
              <b>
                Arcade Alliance <Check size={12} strokeWidth={3} className="hch-verified" />
              </b>
              <small>online</small>
            </span>
          </span>
          <span className="hch-body">
            <span className="hch-day">Today · sample chat</span>
            <Bubble me n={0}>
              Hi! We run 3 dental clinics in Lucknow and need a new website 🙂
            </Bubble>
            <Bubble n={1} typing>
              Happy to help. Should patients book online and get WhatsApp reminders?
            </Bubble>
            <Bubble me n={2}>
              Yes, both. And we want more people to find us.
            </Bubble>
            <Bubble n={3} typing>
              Here&apos;s a first look — tap through it.
              <span className="hch-site">
                <span className="hch-site-nav">
                  <b>Mehra Dental</b>
                  <i />
                  <i />
                  <i />
                </span>
                <span className="hch-site-hero">
                  <span>
                    <b>Gentle care for the whole family</b>
                    <em>Book a visit</em>
                  </span>
                  <span className="hch-tooth" />
                </span>
              </span>
            </Bubble>
            <Bubble n={4} typing>
              When it&apos;s live, we can run the launch with creators too.
            </Bubble>
            <Bubble me n={5}>
              Perfect. Let&apos;s start 👍
            </Bubble>
          </span>
          <span className="hch-input">
            <span>Message</span>
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}
