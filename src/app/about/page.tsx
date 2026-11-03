import type { Metadata } from 'next';
import Image from 'next/image';
import { site } from '@/content/site';
import { creatorCount } from '@/content/creators';
import { categories } from '@/content/services';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { ScrubText } from '@/components/motion/ScrubText';
import { StatsSection } from '@/components/sections/StatsSection';
import { CtaBand } from '@/components/sections/CtaBand';

export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'About Us — Development & Creator Studio in Lucknow, India',
  description: `Arcade Alliance Network is a web, app & AI development company and creator-marketing studio in Lucknow, India, working with brands and creators since ${site.foundingYear}.`,
  path: '/about',
  keywords: ['about Arcade Alliance Network', 'digital agency in Lucknow', 'development company Lucknow', 'creator marketing studio India'],
});

// From the old About page (principles + 5-phase framework), tightened.
const principles = [
  { title: 'Performance-focused', text: 'Revenue, leads and retention drive every decision — not vanity metrics.' },
  { title: 'Client-first', text: 'Your success is our metric. We win when you win.' },
  { title: 'Innovation-led', text: 'New platforms, AI and formats — tested early, adopted when they work.' },
  { title: 'Quality-obsessed', text: 'Every deliverable gets a second pair of eyes before it reaches you.' },
  { title: 'Speed-enabled', text: 'Fast execution without cutting corners: days and weeks, not months.' },
  { title: 'Honest by default', text: 'Clear scopes, real timelines and no promises we cannot keep.' },
];

const phases = [
  { phase: 'Discovery & strategy', text: 'Your business, audience and competitors, turned into a plan with clear KPIs.', deliverables: ['Strategy brief', 'Competitor scan', 'KPI framework'] },
  { phase: 'Creative development', text: 'Concepts, designs, scripts and prototypes you can react to early.', deliverables: ['Concepts', 'Designs', 'Prototypes'] },
  { phase: 'Technical execution', text: 'We build, edit and produce with care — tested on real devices and audiences.', deliverables: ['Development', 'Production', 'QA'] },
  { phase: 'Launch & optimisation', text: 'Go live with tracking in place, then improve with real data.', deliverables: ['Launch', 'Analytics', 'A/B tests'] },
  { phase: 'Scale & growth', text: 'Double down on what works — creators, content, features and new markets.', deliverables: ['Growth plan', 'Roadmap', 'Retainers'] },
];

const { founder } = site;
const initials = founder.name
  .split(' ')
  .map((word) => word[0])
  .join('');

export default function AboutPage() {
  return (
    <Page>
      <PageHero
        doodle="underline"
        crumbs={[{ name: 'About', path: '/about' }]}
        label="About us"
        title="One team, from *idea to audience.*"
        intro={`${site.name} is a development and creator-marketing studio in ${site.address.locality}, India. Since ${site.foundingYear} we have helped brands and creators build products, make content and reach millions.`}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/order-service">Work with us</Button>
          <Button href="/apply-freelancer" variant="secondary">
            Join the team
          </Button>
        </div>
      </PageHero>

      <section className="theme-white section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="space-y-8">
            <p className="t-label reveal text-fg-3">Our story</p>
            {founder.portrait && (
              <figure className="reveal w-full max-w-md">
                <Image
                  src={founder.portrait.src}
                  alt={`${founder.name}, ${founder.role} of ${site.name}, ${founder.portrait.caption}`}
                  width={founder.portrait.width}
                  height={founder.portrait.height}
                  sizes="(min-width: 1024px) 28rem, 100vw"
                  className="w-full rounded-[var(--radius-lg)]"
                />
                <figcaption className="mt-3 text-sm text-fg-3">
                  {founder.name}, {founder.role}, {founder.portrait.caption}
                </figcaption>
              </figure>
            )}
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-fg-2">
            <p className="reveal">
              Arcade Alliance Network was founded in {site.foundingYear} by {founder.name} with a simple idea: bridge the gap between
              creativity and technology. What started as a small team of passionate digital creators has grown into a
              studio that brands and creators trust with their products, their content and their growth.
            </p>
            <p className="reveal">
              Our roots are in the creator economy. We edit, package and grow channels for creators such as TSG Daksh,
              TSG Ronish and Dante Hindustani, work with a network of {creatorCount} YouTube creators, and have managed
              creator campaigns for launches from brands like Samsung and Epomaker. Alongside that, our development and
              AI teams build the websites, apps, software and automations that turn attention into customers.
            </p>
            <p className="reveal">
              Today we are {categories.length} specialist teams — {categories.map((c) => c.name).join(', ')} — working as
              one. We are an {site.legalNote}, based in {site.address.locality}, {site.address.region}, and we work with
              clients across India and around the world.
            </p>
            {/* The founder (D-074): initials until site.founder.photo is set */}
            <figure className="reveal flex flex-wrap items-center gap-5 rounded-[var(--radius-lg)] border border-line p-5 md:p-6">
              {founder.photo ? (
                <Image src={founder.photo} alt="" width={128} height={128} className="size-16 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-accent text-xl font-bold text-[#001018]" aria-hidden="true">
                  {initials}
                </span>
              )}
              {/* min width: on phones the LinkedIn button moves to its own line instead of squeezing the name */}
              <figcaption className="min-w-48 flex-1 text-base leading-snug">
                <span className="block text-lg font-semibold text-fg">{founder.name}</span>
                <span className="block text-fg-3">
                  {founder.role}, {site.name}
                </span>
              </figcaption>
              <Button href={founder.linkedin} variant="secondary" size="sm" track="founder_linkedin_click" ariaLabel={`${founder.name} on LinkedIn`}>
                <span className="inline-flex items-center gap-2">
                  <SocialIcon name="linkedin" size={16} /> LinkedIn
                </span>
              </Button>
            </figure>
          </div>
        </div>
      </section>

      <section className="theme-sand section-y">
        <div className="wrap">
          <ScrubText
            className="t-h2 max-w-6xl"
            text="We are not a vendor. We act like your *in-house* growth team — product, content and distribution under one roof."
          />
        </div>
      </section>

      <section className="theme-white section-y">
        <div className="wrap">
          <SectionHeading label="Principles" title="What *drives us*" />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="reveal bg-bg p-8 md:p-10" style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
                <span className="t-label text-accent-text">0{i + 1}</span>
                <h3 className="t-h3 mt-5">{p.title}</h3>
                <p className="mt-3 text-fg-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading label="Our method" title="From strategy to *scale*" intro="A five-phase framework we adapt to every project — big or small." />
          <ol className="mt-14 space-y-4">
            {phases.map((p, i) => (
              <li
                key={p.phase}
                className="reveal grid gap-6 rounded-[var(--radius-md)] border border-line p-7 md:grid-cols-[auto_1fr_1.2fr] md:items-center md:p-9"
                style={{ ['--d' as string]: `${i * 70}ms` }}
              >
                <span className="t-h2 text-fg-3 [font-stretch:80%]">0{i + 1}</span>
                <div>
                  <h3 className="t-h3">{p.phase}</h3>
                  <p className="mt-2 text-fg-2">{p.text}</p>
                </div>
                <ul className="flex flex-wrap gap-2 md:justify-end">
                  {p.deliverables.map((d) => (
                    <li key={d} className="chip">
                      {d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-white section-y relative overflow-clip">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              label="Where we are"
              title={`${site.address.locality} → *the world.*`}
              intro="Our studio is in Lucknow, Uttar Pradesh. We work remotely with clients everywhere — calls in your working hours, written updates you can read asynchronously, and shared boards so you always see progress."
            />
            <div className="mt-8">
              <Button href={site.googleBusiness} variant="secondary" track="google_business_click">
                Find us on Google
              </Button>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
            <svg viewBox="0 0 400 400" className="ill size-full" fill="none" stroke="currentColor" strokeWidth="1.2">
              {[60, 110, 160, 195].map((r, i) => (
                <circle key={r} cx="200" cy="200" r={r} opacity={0.5 - i * 0.1} strokeDasharray={i % 2 ? '3 7' : undefined} />
              ))}
              <circle cx="200" cy="200" r="10" fill="currentColor" stroke="none" />
              <circle cx="200" cy="200" r="24" className="a-pulse" />
              <g className="a-orbit" style={{ transformBox: 'view-box', transformOrigin: '200px 200px', ['--orbit-duration' as string]: '18s' }}>
                <circle cx="360" cy="200" r="7" fill="currentColor" stroke="none" />
                <path d="M210 200h140" strokeDasharray="4 6" opacity=".6" />
              </g>
              <g className="a-orbit" style={{ transformBox: 'view-box', transformOrigin: '200px 200px', ['--orbit-duration' as string]: '28s', animationDirection: 'reverse' }}>
                <circle cx="200" cy="40" r="5" fill="currentColor" stroke="none" />
                <path d="M200 190V50" strokeDasharray="4 6" opacity=".5" />
              </g>
              <text x="200" y="236" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" stroke="none" letterSpacing="2">
                LUCKNOW
              </text>
            </svg>
          </div>
        </div>
      </section>

      <StatsSection />
      <CtaBand title="Let’s build something *together.*" />
      <JsonLd data={webPageJsonLd('AboutPage', '/about', `About ${site.name}`)} />
    </Page>
  );
}
