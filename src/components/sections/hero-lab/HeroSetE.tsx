import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { creatorCount } from '@/content/creators';
import { brandCount } from '@/content/brands';
import { site } from '@/content/site';
import { cx } from '@/lib/utils';
import { SplitWords } from '@/components/motion/SplitWords';
import { LogoMark } from '@/components/layout/Logo';
import { Ctas, Faces, PixelIcon, Title, type Channels } from './parts';
import { bodoni, fredoka, pixelSans, rozha } from './fonts';
import './hero-lab-4.css';

const v = (o: Record<string, string | number>) => o as CSSProperties;
const projects = site.stats.projects.value;
const clients = site.stats.clients.value;

/* ═══ 19 · Noir: black, gold and a tall serif ══════════════════════════════════ */
const collection = [
  { n: '01', title: 'Websites & apps', who: 'Daksh Healthcare · Integral University · TecARC' },
  { n: '02', title: 'Creator video', who: 'TSG Daksh · TSG Ronish · Dante Hindustani' },
  { n: '03', title: 'Brand campaigns', who: 'Samsung · Epomaker' },
];

export function HeroNoir({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hnr relative isolate overflow-clip', bodoni.variable)} aria-labelledby="hero-title" data-loop="">
      <div className="wrap hnr-in">
        <p className="hnr-top fade-now" aria-hidden="true">
          <span>Arcade Alliance</span>
          <i />
          <span>Est. {site.foundingYear}</span>
          <i />
          <span>Lucknow, India</span>
        </p>

        <div className="hnr-grid">
          <div>
            <Title className="hnr-title mt-8" eyebrowClass="hnr-eyebrow">
              <SplitWords text="Digital work," now className="block" />
              <SplitWords text="*made to measure.*" now delay={180} className="block" />
            </Title>
            <span className="hnr-rule" aria-hidden="true" />
            <p className="hnr-lead fade-now" style={v({ '--d': '400ms' })}>
              Websites, apps and AI agents tailored to how your business really works — then introduced to the world by{' '}
              {creatorCount} of India&apos;s creators.
            </p>
            <Ctas className="mt-9" d={550} />
            <p className="hnr-faces fade-now" style={v({ '--d': '700ms' })}>
              <Faces channels={channels} size={30} ring="#0b0a09" />
              {creatorCount} creators · {brandCount} brands · {projects}+ projects
            </p>
          </div>

          <figure className="hnr-frame fade-now" aria-hidden="true" style={v({ '--d': '250ms' })}>
            <span className="hnr-media">
              <video src="/media/reviews/tsg-ronish-preview.mp4" poster="/media/reviews/tsg-ronish.webp" autoPlay muted loop playsInline preload="metadata" />
              <span className="hnr-sheen" />
            </span>
            <figcaption>
              <em>TSG Ronish</em>, 1.5M followers — on working with our editors
            </figcaption>
          </figure>
        </div>

        <ol className="hnr-coll fade-now" style={v({ '--d': '650ms' })}>
          {collection.map((c) => (
            <li key={c.n}>
              <span>N° {c.n}</span>
              <b>{c.title}</b>
              <em>{c.who}</em>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═══ 20 · Desktop: the studio as a retro computer, with a setup wizard ═══════ */
const desk = {
  folder: ['.####.......', '#....#######', '#..........#', '############', '#..........#', '#..........#', '#..........#', '############'],
  case: ['...#####...', '...#...#...', '###########', '#.........#', '#....#....#', '###########', '#.........#', '###########'],
  people: ['..##...##..', '.####.####.', '.####.####.', '..##...##..', '...........', '.####.####.', '###########', '###########'],
  star: ['....#....', '...###...', '#########', '.#######.', '..#####..', '.##...##.', '#.......#'],
};
const parts = ['Website', 'Mobile app', 'AI agent', 'Video editing', 'Creator campaign'];

function WinBar({ title, icon }: { title: string; icon?: ReactNode }) {
  return (
    <span className="hdt-bar" aria-hidden="true">
      <span>
        {icon}
        {title}
      </span>
      <span className="hdt-ctl">
        <i>_</i>
        <i>□</i>
        <i>×</i>
      </span>
    </span>
  );
}

export function HeroDesktop({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hdt relative isolate overflow-clip', pixelSans.variable)} aria-labelledby="hero-title" data-loop="">
      <div className="hdt-desk wrap">
        <ul className="hdt-icons fade-now" aria-hidden="true">
          <li>
            <PixelIcon rows={desk.folder} className="hdt-ic hdt-ic-y" />
            <span>Projects ({projects}+)</span>
          </li>
          <li>
            <PixelIcon rows={desk.case} className="hdt-ic hdt-ic-b" />
            <span>Clients ({clients}+)</span>
          </li>
          <li>
            <PixelIcon rows={desk.people} className="hdt-ic hdt-ic-g" />
            <span>Creators ({creatorCount})</span>
          </li>
          <li>
            <PixelIcon rows={desk.star} className="hdt-ic hdt-ic-p" />
            <span>Brands ({brandCount})</span>
          </li>
        </ul>

        <div className="hdt-win hdt-main">
          <WinBar title="Arcade Alliance Setup" icon={<LogoMark className="hdt-logo" />} />
          <div className="hdt-body">
            <div className="hdt-side" aria-hidden="true">
              <LogoMark className="hdt-side-logo" />
              <b>Arcade Alliance</b>
              <small>Setup wizard · v{site.foundingYear}</small>
            </div>
            <div className="hdt-content">
              <Title className="hdt-h1 mt-4" eyebrowClass="hdt-eyebrow">
                <SplitWords text="Let's set up your" now className="block" />
                <SplitWords text="next big launch." now delay={140} className="block" />
              </Title>
              <p className="hdt-lead fade-now" style={v({ '--d': '250ms' })}>
                This wizard designs and builds your website, app or AI agent — then launches it with {creatorCount} Indian
                creators.
              </p>
              <div className="hdt-check fade-now" aria-hidden="true" style={v({ '--d': '320ms' })}>
                <span className="hdt-legend">Select components:</span>
                {parts.map((p, i) => (
                  <span key={p} className="hdt-item" style={v({ '--k': i })}>
                    <i />
                    {p}
                  </span>
                ))}
              </div>
              <div className="hdt-progress fade-now" aria-hidden="true" style={v({ '--d': '400ms' })}>
                <span>Building your launch…</span>
                <span className="hdt-meter">
                  <i />
                </span>
              </div>
              <div className="hdt-btns">
                <span className="hdt-back" aria-hidden="true">
                  &lt; Back
                </span>
                <Ctas d={450} />
              </div>
            </div>
          </div>
        </div>

        <div className="hdt-win hdt-web fade-now" aria-hidden="true" style={v({ '--d': '500ms' })}>
          <WinBar title="dakshhealthcare.in — Browser" />
          <span className="hdt-addr">
            <small>Address</small>
            <b>https://dakshhealthcare.in</b>
          </span>
          <span className="hdt-view relative block aspect-[16/10]">
            <Image src="/media/sites/daksh-desktop.webp" alt="" fill sizes="(min-width: 1024px) 26vw, 80vw" className="object-cover object-top" priority />
          </span>
        </div>

        <div className="hdt-win hdt-media fade-now" aria-hidden="true" style={v({ '--d': '650ms' })}>
          <WinBar title="review.mp4 — Media Player" />
          <span className="hdt-view relative block aspect-[16/11] bg-black">
            <video className="absolute inset-0 size-full object-cover object-[50%_30%]" src="/media/reviews/tsg-daksh-abhi-preview.mp4" poster="/media/reviews/tsg-daksh-abhi.webp" autoPlay muted loop playsInline preload="metadata" />
          </span>
          <span className="hdt-seek">
            <i />
          </span>
          <span className="hdt-mctl">
            <i>▶</i>
            <i>■</i>
            <span>TSG Daksh &amp; Abhi on our editing</span>
          </span>
        </div>

        <span className="hdt-toast" aria-hidden="true">
          <Faces channels={channels} size={26} ring="#fffbe6" count={3} />
          <span>
            <b>Creator network</b>
            {creatorCount} creators · {brandCount} brands
          </span>
        </span>
      </div>

      <div className="hdt-task" aria-hidden="true">
        <span className="hdt-start">
          <LogoMark className="hdt-logo" />
          Start
        </span>
        <span className="hdt-tab is-on">Setup</span>
        <span className="hdt-tab">dakshhealthcare.in</span>
        <span className="hdt-tab">review.mp4</span>
        <span className="hdt-tray">EN · IST</span>
      </div>
    </section>
  );
}

/* ═══ 21 · Desi: a hand-painted Indian poster ══════════════════════════════════ */
const chips = [
  ['वेबसाइट', 'Websites'],
  ['ऐप', 'Mobile apps'],
  ['AI एजेंट', 'AI agents'],
  ['वीडियो', 'Video editing'],
  ['क्रिएटर', 'Creator campaigns'],
];

function Garland({ className }: { className: string }) {
  return (
    <span className={cx('hds-garland', className)}>
      {Array.from({ length: 11 }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  );
}

export function HeroDesi({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hds relative isolate overflow-clip', rozha.variable)} aria-labelledby="hero-title" data-loop="">
      <span className="hds-bunting" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => (
          <i key={i} style={v({ '--k': i })} />
        ))}
      </span>
      <div className="wrap pb-10 pt-12 md:pb-12 md:pt-14">
        <div className="hds-frame">
          <div className="hds-grid">
            <div>
              <p className="hds-hindi fade-now" aria-hidden="true">
                भारत में बना <span>·</span> Made in India
              </p>
              <Title className="hds-title mt-4" eyebrowClass="hds-eyebrow">
                <SplitWords text="Desi dil." now className="block" />
                <SplitWords text="*Digital dimaag.*" now delay={140} className="block" />
              </Title>
              <p className="hds-trans fade-now" aria-hidden="true" style={v({ '--d': '220ms' })}>
                An Indian heart. A digital brain.
              </p>
              <p className="hds-lead fade-now" style={v({ '--d': '280ms' })}>
                Websites, apps and AI agents made in Lucknow — and launched with {creatorCount} Indian creators to
                audiences across the country.
              </p>
              <Ctas className="mt-8" />
              <ul className="hds-chips fade-now" style={v({ '--d': '450ms' })}>
                {chips.map(([hi, en]) => (
                  <li key={en}>
                    <span lang="hi">{hi}</span>
                    {en}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hds-art fade-now" aria-hidden="true" style={v({ '--d': '200ms' })}>
              <svg viewBox="-50 -50 100 100" className="hds-mandala">
                {Array.from({ length: 16 }, (_, i) => (
                  <ellipse key={`p${i}`} rx="4.6" ry="13" transform={`rotate(${i * 22.5}) translate(0 -33)`} className={i % 2 ? 'hds-m1' : 'hds-m2'} />
                ))}
                {Array.from({ length: 24 }, (_, i) => (
                  <circle key={`d${i}`} r="1.5" transform={`rotate(${i * 15}) translate(0 -47)`} className="hds-m3" />
                ))}
                <circle r="20" className="hds-m4" />
              </svg>
              <span className="hds-arch">
                <span className="hds-arch-in">
                  <Image src="/media/reviews/tsg-daksh.webp" alt="" fill sizes="(min-width: 1024px) 28vw, 70vw" className="object-cover object-[50%_30%]" priority />
                </span>
              </span>
              <Garland className="hds-g1" />
              <Garland className="hds-g2" />
              <span className="hds-ribbon">TSG Daksh · 2.8M · we edit his videos</span>
              <span className="hds-plate">
                <Faces channels={channels} size={26} ring="#2a0a12" count={4} />
                {creatorCount} creators
              </span>
              <span className="hds-since">
                Since <b>{site.foundingYear}</b>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══ 22 · Clay: soft, friendly 3D ═════════════════════════════════════════════ */
export function HeroClay({ channels = {} }: { channels?: Channels }) {
  return (
    <section className={cx('hcl relative isolate overflow-clip', fredoka.variable)} aria-labelledby="hero-title" data-loop="">
      <span className="hcl-blob hcl-b1" aria-hidden="true" />
      <span className="hcl-blob hcl-b2" aria-hidden="true" />
      <div className="wrap grid min-h-[calc(100svh-7.5rem)] items-center gap-x-12 gap-y-10 py-12 md:py-14 lg:grid-cols-[1fr_1fr]">
        <div>
          <Title className="hcl-title mt-6" eyebrowClass="hcl-eyebrow">
            <SplitWords text="Websites & apps" now className="block" />
            <SplitWords text="that feel *easy.*" now delay={140} className="block" doodle="underline" />
          </Title>
          <p className="hcl-lead fade-now" style={v({ '--d': '250ms' })}>
            Friendly websites, apps and AI helpers for growing Indian businesses — shaped around how you work, then
            launched with {creatorCount} creators.
          </p>
          <Ctas className="mt-8" />
          <div className="hcl-proof fade-now" style={v({ '--d': '450ms' })}>
            <Faces channels={channels} size={34} ring="#f4f0ff" />
            <span>
              <b>{creatorCount} creators</b> · {projects}+ projects · since {site.foundingYear}
            </span>
          </div>
        </div>

        <div className="hcl-scene fade-now" aria-hidden="true" style={v({ '--d': '150ms' })}>
          <span className="hcl-orb hcl-o1" />
          <span className="hcl-orb hcl-o2" />
          <span className="hcl-orb hcl-o3" />
          <span className="hcl-ring" />
          <span className="hcl-phone">
            <span className="hcl-screen">
              <Image src="/media/sites/daksh-mobile.webp" alt="" fill sizes="14rem" className="object-cover object-top" priority />
            </span>
          </span>
          <span className="hcl-card hcl-toggle">
            <span>
              <b>AI agent</b>
              <small>Replies on WhatsApp</small>
            </span>
            <span className="hcl-switch">
              <i />
            </span>
          </span>
          <span className="hcl-card hcl-chat">
            Hi! Want to book a visit?
            <span className="hcl-dots">
              <i />
              <i />
              <i />
            </span>
          </span>
          <span className="hcl-card hcl-stat">
            <b>{projects}+</b>
            <small>projects delivered</small>
          </span>
          <span className="hcl-card hcl-bars">
            <span>
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <small>Your dashboard</small>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═══ 23 · Cinema: the brand as the lead, credits and all ══════════════════════ */
export function HeroCinema({ channels = {} }: { channels?: Channels }) {
  return (
    <section className="hcn relative isolate overflow-clip" aria-labelledby="hero-title" data-loop="">
      <div className="hcn-screen">
        <span className="hcn-reels" aria-hidden="true">
          {['tsg-daksh', 'tsg-ronish', 'xr-plays'].map((id) => (
            <span key={id}>
              <video src={`/media/reviews/${id}-preview.mp4`} poster={`/media/reviews/${id}.webp`} autoPlay muted loop playsInline preload="metadata" />
            </span>
          ))}
        </span>
        <span className="hcn-shade" aria-hidden="true" />
        <span className="hcn-grain" aria-hidden="true" />
        <span className="hcn-lb hcn-lb-t" aria-hidden="true" />
        <span className="hcn-lb hcn-lb-b" aria-hidden="true" />

        <div className="wrap hcn-in">
          <p className="hcn-presents fade-now" aria-hidden="true" style={v({ '--d': '500ms' })}>
            Arcade Alliance Network <em>presents</em>
          </p>
          <Title className="hcn-title mt-5" eyebrowClass="hcn-eyebrow">
            <SplitWords text="Your brand," now delay={700} className="block" />
            <SplitWords text="*the main character.*" now delay={850} className="block" />
          </Title>
          <p className="hcn-lead fade-now" style={v({ '--d': '1050ms' })}>
            We build the website, app or AI agent — then cast it in videos by {creatorCount} Indian creators, cut by our
            own editors.
          </p>
          <Ctas className="mt-8" d={1200} second={{ href: '/portfolio', label: 'Watch our work' }} />
          <p className="hcn-cast fade-now" style={v({ '--d': '1400ms' })}>
            <Faces channels={channels} size={30} ring="#000" />
            Starring {creatorCount} creators
          </p>
        </div>

        <p className="hcn-sub fade-now" aria-hidden="true" style={v({ '--d': '1500ms' })}>
          TSG Daksh · TSG Ronish · XR Plays — on working with our team
        </p>
        <p className="hcn-meta fade-now" aria-hidden="true" style={v({ '--d': '900ms' })}>
          <span>Scene 01</span>
          <span>2.39 : 1</span>
        </p>
      </div>

      <p className="hcn-billing wrap fade-now" style={v({ '--d': '1300ms' })}>
        <small>Arcade Alliance Network</small> <small>in association with</small> <b>{creatorCount} Indian creators</b>{' '}
        <small>websites, apps &amp; AI agents by</small> <b>Arcade Alliance</b> <small>featuring</small>{' '}
        <b>TSG Daksh · TSG Ronish · Dante Hindustani · XR Plays</b> <small>campaigns for</small> <b>Samsung · Epomaker</b>{' '}
        <small>and</small> <b>{brandCount - 2} more brands</b> <small>made in</small> <b>Lucknow, India</b>{' '}
        <small>since</small> <b>{site.foundingYear}</b>
      </p>
    </section>
  );
}
