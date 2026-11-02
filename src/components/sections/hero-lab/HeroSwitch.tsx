import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { Check, Play } from 'lucide-react';
import { creators, creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { getCaseStudy } from '@/content/work';
import type { ChannelStats } from '@/lib/youtube';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { Magnetic } from '@/components/motion/Magnetic';
import { SplitWords } from '@/components/motion/SplitWords';
import { cx } from '@/lib/utils';
import './hero-lab.css';

const faceTones = ['theme-ink', 'theme-accent', 'theme-sand', 'theme-ink', 'theme-white'];

const picks = [
  { k: 'web', word: 'websites', label: 'Websites' },
  { k: 'app', word: 'mobile apps', label: 'Apps' },
  { k: 'ai', word: 'AI agents', label: 'AI agents' },
  { k: 'video', word: 'brand videos', label: 'Videos' },
  { k: 'camp', word: 'creator campaigns', label: 'Campaigns' },
] as const;

/** Something that pops in a moment after its scene appears (t = seconds into the scene). */
function Pop({ t, className, children }: { t: number; className?: string; children: ReactNode }) {
  return (
    <span className={cx('hs-pop hs-cyc', className)} style={{ '--t': `${t}s` } as CSSProperties}>
      {children}
    </span>
  );
}

function Scene({ k, i, children }: { k: string; i: number; children: ReactNode }) {
  return (
    <div className={cx('hs-scene hs-cyc', i === 0 && 'hs-first')} data-k={k} style={{ '--i': i } as CSSProperties}>
      {children}
    </div>
  );
}

function Phone({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cx('hs-phone', className)}>
      <span className="hs-phone-screen">{children}</span>
    </span>
  );
}

/* ── 1 · Websites: a real client site scrolling, with its phone view ─────────── */
function WebScene() {
  return (
    <Scene k="web" i={0}>
      <span className="hs-browser">
        <span className="hs-bar">
          <i />
          <i />
          <i />
          <span>dakshhealthcare.in</span>
        </span>
        <span className="hs-view">
          <span className="hs-scroll hs-cyc">
            <Image src="/portfolio/websites/dakshhealthcare-in.webp" alt="" fill sizes="(min-width: 1024px) 36vw, 80vw" className="object-cover object-top" priority />
          </span>
        </span>
      </span>
      <Phone className="hs-web-phone">
        <Image src="/media/sites/daksh-mobile.webp" alt="" fill sizes="(min-width: 1024px) 13vw, 30vw" className="object-cover object-top" />
      </Phone>
      <span className="hs-sticker theme-ink" style={{ left: '3%', top: '2%', rotate: '-4deg' }}>
        Daksh Healthcare
      </span>
      <span className="hs-chip" style={{ left: '60%', top: '88%' }}>
        <span className="hs-live" /> Live site · phone &amp; desktop
      </span>
    </Scene>
  );
}

/* ── 2 · Apps: a sample tiffin app, ordering on one phone, tracking on the other ── */
function AppScene() {
  return (
    <Scene k="app" i={1}>
      <Phone className="hs-app-back">
        <span className="ha-map">
          <svg viewBox="0 0 100 160" preserveAspectRatio="none" className="ha-roads">
            <path d="M-5 40 H105 M-5 96 H105 M30 -5 V165 M74 -5 V165 M-5 140 L60 60 L105 20" />
          </svg>
          <svg viewBox="0 0 100 160" preserveAspectRatio="none" className="ha-route">
            <path d="M20 132 L30 132 L30 96 L74 96 L74 40 L84 40" />
          </svg>
          <span className="ha-pin ha-home" />
          <span className="ha-rider hs-cyc" />
        </span>
        <span className="ha-sheet">
          <b>Arriving in 12 min</b>
          <span>Suresh is on the way · Dabba #418</span>
          <span className="ha-steps">
            <i className="on" />
            <i className="on" />
            <i className="on" />
            <i />
          </span>
        </span>
      </Phone>

      <Phone className="hs-app-front">
        <span className="ha-top">
          <span>
            <small>Deliver to</small>
            <b>Gomti Nagar ▾</b>
          </span>
          <span className="ha-ava">R</span>
        </span>
        <span className="ha-hero">
          <span>
            <small>Today&apos;s lunch</small>
            <b>Rajma chawal thali</b>
            <em>Ready by 1:00 pm</em>
          </span>
          <svg viewBox="0 0 60 60" className="ha-thali">
            <circle cx="30" cy="30" r="28" className="t0" />
            <circle cx="30" cy="30" r="22" className="t1" />
            <circle cx="20" cy="22" r="7" className="t2" />
            <circle cx="38" cy="20" r="6" className="t3" />
            <circle cx="40" cy="38" r="8" className="t4" />
            <circle cx="22" cy="39" r="6.5" className="t5" />
          </svg>
        </span>
        <span className="ha-cats">
          <i className="on">Thalis</i>
          <i>Rotis</i>
          <i>Sweets</i>
        </span>
        <span className="ha-item">
          <span className="ha-veg" />
          <span>
            <b>Ghar wali thali</b>
            <small>Dal, sabzi, 3 roti, rice</small>
          </span>
          <em>₹129</em>
        </span>
        <span className="ha-item">
          <span className="ha-veg" />
          <span>
            <b>Paneer do pyaza</b>
            <small>With 2 lachha paratha</small>
          </span>
          <em>₹149</em>
        </span>
        <span className="ha-item">
          <span className="ha-veg" />
          <span>
            <b>Gulab jamun</b>
            <small>2 pieces, warm</small>
          </span>
          <em>₹49</em>
        </span>
        <Pop t={0.9} className="ha-cart">
          <span>2 items · ₹278</span>
          <b>View cart →</b>
        </Pop>
      </Phone>

      <Pop t={1.8} className="hs-note" >
        <span className="hs-note-icon">D</span>
        <span>
          <b>Dabba</b> Your lunch is out for delivery
        </span>
      </Pop>
      <span className="hs-sticker theme-white" style={{ left: '6%', top: '6%', rotate: '-5deg' }}>
        Sample app · iOS &amp; Android
      </span>
    </Scene>
  );
}

/* ── 3 · AI agents: a WhatsApp shop assistant that checks stock and books the order ── */
function AiScene() {
  return (
    <Scene k="ai" i={2}>
      <span className="hs-chat">
        <span className="hc-head">
          <span className="hc-ava">M</span>
          <span>
            <b>Mehr Boutique</b>
            <small>AI assistant · replies instantly</small>
          </span>
        </span>
        <span className="hc-body">
          <Pop t={0.15} className="hc-msg hc-me">
            Is the blue chanderi kurta there in M?
          </Pop>
          <span className="hc-slot">
            <span className="hc-msg hc-typing hs-cyc" style={{ '--t': '0.55s' } as CSSProperties}>
              <i />
              <i />
              <i />
            </span>
            <Pop t={1.25} className="hc-msg hc-bot">
              Yes — 3 left in M. Want me to keep one for you?
              <span className="hc-prod">
                <span className="hc-swatch" />
                <span>
                  <b>Chanderi kurta · Indigo</b>
                  <small>M · ₹2,450</small>
                </span>
              </span>
            </Pop>
          </span>
          <Pop t={2.05} className="hc-msg hc-me">
            Yes please, I&apos;ll pay on UPI
          </Pop>
          <Pop t={2.7} className="hc-msg hc-bot">
            Done. Order #2041 is booked — pay here when you&apos;re ready.
            <span className="hc-pay">Pay ₹2,450 · UPI</span>
          </Pop>
        </span>
      </span>
      <span className="hs-tools">
        <Pop t={1.0} className="hs-tool">
          <Check size={12} strokeWidth={3} /> Stock checked
        </Pop>
        <Pop t={2.85} className="hs-tool">
          <Check size={12} strokeWidth={3} /> Order created
        </Pop>
        <Pop t={3.1} className="hs-tool">
          <Check size={12} strokeWidth={3} /> UPI link sent
        </Pop>
      </span>
      <span className="hs-sticker theme-accent" style={{ right: '4%', top: '4%', rotate: '5deg' }}>
        Sample AI agent · WhatsApp
      </span>
    </Scene>
  );
}

/* ── 4 · Videos: an edit timeline for a creator we edit for ─────────────────── */
const clips = [9, 14, 6, 11, 8, 16, 7, 12, 10];
const caps = [6, 10, 0, 8, 12, 0, 9, 7];
const wave = Array.from({ length: 48 }, (_, i) => 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) * 0.75);

function VideoScene() {
  return (
    <Scene k="video" i={3}>
      <span className="hs-edit">
        <span className="he-top">
          <span className="he-prev">
            <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="(min-width: 1024px) 12vw, 30vw" className="object-cover" />
            <span className="he-safe" />
            <span className="he-tc">00:00:14:08</span>
          </span>
          <span className="he-side">
            <span className="he-title">
              <b>TSG Daksh</b>
              <small>Short · 1080 × 1920</small>
            </span>
            {['Hook in 2 s', 'Jump cuts', 'Captions', 'Sound design', 'Colour grade'].map((x, i) => (
              <Pop key={x} t={0.2 + i * 0.35} className="he-tag">
                <Check size={11} strokeWidth={3} /> {x}
              </Pop>
            ))}
            <Pop t={2.4} className="he-export">
              <span>Exporting</span>
              <span className="he-bar">
                <span className="he-fill hs-cyc" />
              </span>
            </Pop>
          </span>
        </span>
        <span className="he-tl">
          <span className="he-ruler">
            {Array.from({ length: 13 }, (_, i) => (
              <i key={i}>{i % 3 === 0 ? `${Math.floor((i * 5) / 60)}:${String((i * 5) % 60).padStart(2, '0')}` : ''}</i>
            ))}
          </span>
          <span className="he-track he-v">
            {clips.map((w, i) => (
              <i key={i} style={{ flexGrow: w }} />
            ))}
          </span>
          <span className="he-track he-c">
            {caps.map((w, i) => (
              <i key={i} style={{ flexGrow: w || 4 }} className={w ? undefined : 'gap'} />
            ))}
          </span>
          <span className="he-track he-a">
            {wave.map((h, i) => (
              <i key={i} style={{ scale: `1 ${h.toFixed(2)}` }} />
            ))}
          </span>
          <span className="he-head hs-cyc" />
        </span>
      </span>
      <span className="hs-sticker theme-ink" style={{ left: '2%', top: '3%', rotate: '-4deg' }}>
        Video editing · 2.8M subscribers
      </span>
    </Scene>
  );
}

/* ── 5 · Campaigns: the real Samsung creator campaign ───────────────────────── */
function CampaignScene() {
  const study = getCaseStudy('samsung-galaxy-creator-campaigns');
  const rows = study?.deliverables.slice(0, 5) ?? [];
  return (
    <Scene k="camp" i={4}>
      <span className="hs-reel">
        <span className="hs-reel-glow" />
        <span className="relative flex justify-end">
          <SocialIcon name="instagram" className="size-[4cqw] text-white" />
        </span>
        <span className="hs-reel-play">
          <Play className="size-[5cqw] translate-x-[6%]" fill="currentColor" />
        </span>
        <span className="relative block text-white">
          <small>Samsung</small>
          <b>Galaxy S25 Ultra</b>
          <small>× Ausan Gaming</small>
        </span>
      </span>
      <span className="hs-board">
        <span className="hb-head">
          <b>Samsung Galaxy</b>
          <small>Creator Reels · {study?.years}</small>
        </span>
        {rows.map((r, i) => (
          <Pop key={r.url} t={0.25 + i * 0.4} className="hb-row">
            <span className="hb-n">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <b>{r.title}</b>
              <small>{r.creator}</small>
            </span>
            <em>{r.date}</em>
            <span className="hb-ok">
              <Check size={11} strokeWidth={3} />
            </span>
          </Pop>
        ))}
      </span>
      <span className="hs-sticker theme-accent" style={{ right: '3%', top: '2%', rotate: '4deg' }}>
        Real campaign · Instagram
      </span>
    </Scene>
  );
}

/**
 * Hero option 2 — "Switchboard": the rotating word drives a stage that shows that kind of
 * work. It cycles on its own (CSS only); picking a tab (radio buttons) pins it.
 */
export function HeroSwitch({ channels = {} }: { channels?: Record<string, ChannelStats> }) {
  const faces = creators.filter((c) => c.tier === 'partner').slice(0, 5);

  return (
    <section className="hs theme-light relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow absolute right-[-18rem] top-[-12rem] -z-10 h-[50rem] w-[60rem] [--glow:0.16]" />

      <div className="wrap">
        <div className="grid min-h-[calc(100svh-7.5rem)] items-center gap-x-12 gap-y-12 py-12 md:py-14 lg:grid-cols-[1fr_1.08fr]">
          <div>
            <h1 id="hero-title">
              <span className="t-label fade-now flex items-center gap-3 text-fg-2">
                <span className="eyebrow-dot" aria-hidden="true" />
                Web, app &amp; AI development company in India
              </span>
              <span className="sr-only"> — we build websites, mobile apps, AI agents, brand videos and creator campaigns that sell.</span>
              <span className="t-mega mt-7 block" aria-hidden="true">
                <SplitWords text="We build" now className="block" />
                <span className="word-rotator fade-now" style={{ '--d': '120ms' } as CSSProperties}>
                  <span className="word-rotator-track hs-cyc">
                    {[...picks, picks[0]].map((p, i) => (
                      <span key={i} className="t-serif text-accent-text">
                        {p.word}
                      </span>
                    ))}
                  </span>
                </span>
                <SplitWords text="that sell." now delay={160} className="block" />
              </span>
            </h1>

            <p className="t-lead fade-now mt-7 max-w-xl text-fg-2" style={{ '--d': '250ms' } as CSSProperties}>
              Fast websites, mobile apps and AI automations — then put in front of millions through our network of{' '}
              {creatorCount} Indian creators.
            </p>

            <fieldset className="hs-picks fade-now mt-7" style={{ '--d': '320ms' } as CSSProperties}>
              <legend className="sr-only">Show an example of our work</legend>
              {picks.map((p, i) => (
                <label key={p.k} className="hs-pick" style={{ '--i': i } as CSSProperties}>
                  <input type="radio" name="hero-pick" value={p.k} className="sr-only" />
                  <span>{p.label}</span>
                  <i className="hs-prog hs-cyc" aria-hidden="true" />
                </label>
              ))}
            </fieldset>

            <div className="fade-now mt-8 flex flex-wrap items-center gap-x-7 gap-y-5" style={{ '--d': '380ms' } as CSSProperties}>
              <div className="flex flex-wrap gap-3">
                <Magnetic>
                  <Button href="/order-service">Start a project</Button>
                </Magnetic>
                <Button href="/portfolio" variant="secondary">
                  See our work
                </Button>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex" aria-hidden="true">
                  {faces.map((c, i) => (
                    <span key={c.handle} className={cx(faceTones[i], 'rounded-full ring-2 ring-[#faf9f6]', i > 0 && '-ml-2.5')}>
                      <Avatar name={c.name} src={channels[c.handle]?.avatar} size={32} />
                    </span>
                  ))}
                </span>
                <p className="text-[0.8rem] leading-snug text-fg-2">
                  <strong className="font-semibold text-fg">{creatorCount} creators</strong> · {brandCount} brands
                  <br />
                  since {site.foundingYear}
                </p>
              </div>
            </div>
          </div>

          <div className="hs-stage fade-now" aria-hidden="true" style={{ '--d': '200ms' } as CSSProperties}>
            <WebScene />
            <AppScene />
            <AiScene />
            <VideoScene />
            <CampaignScene />
          </div>
        </div>
      </div>
    </section>
  );
}
