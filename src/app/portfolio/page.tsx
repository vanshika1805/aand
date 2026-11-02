import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { caseStudies } from '@/content/work';
import { solutions as prototypes } from '@/content/solutions';
import { reviews } from '@/content/reviews';
import { getPortfolioKind, type PortfolioKind, type PortfolioKindInfo } from '@/content/portfolio';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';
import { getChannels } from '@/lib/youtube';
import { portfolioImages, portfolioSummary, sponsoredGroups, type SponsoredGroup } from '@/lib/portfolio';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';
import { Counter } from '@/components/motion/Counter';
import { WorkGrid } from '@/components/work/WorkGrid';
import { ReviewsWall } from '@/components/sections/ReviewsWall';
import { CtaBand } from '@/components/sections/CtaBand';
import { PortfolioNav } from '@/components/portfolio/PortfolioNav';
import { VideoRail } from '@/components/portfolio/VideoRail';
import { ImageTile } from '@/components/portfolio/ImageTile';
import { PhoneFrame, ScreenFrame } from '@/components/portfolio/ScreenFrames';
import { SamplesOnRequest } from '@/components/portfolio/SamplesOnRequest';
import { ProblemDesk } from '@/components/prototypes/ProblemDesk';
import { PrototypeCard } from '@/components/prototypes/PrototypeCard';
import { deskItems } from '@/components/prototypes/desk-items';
import { Rail } from '@/components/portfolio/Rail';

export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'Portfolio — Creator Videos, Websites, Apps & Software Demos',
  description:
    'Our work: sponsored creator videos for Samsung and Epomaker, edits for million-subscriber channels, websites, and live demos of ERP, CRM and AI software.',
  path: '/portfolio',
  keywords: [
    'digital agency portfolio India',
    'sponsored video examples',
    'influencer campaign case study',
    'video editing portfolio',
    'website development portfolio India',
    'thumbnail design portfolio',
    'ERP CRM software prototype',
    'AI agent demo',
  ],
});

/** A portfolio section: anchor, heading, link to the matching service, content. */
function KindSection({ info, theme, children }: { info: PortfolioKindInfo; theme: SectionTheme; children: ReactNode }) {
  return (
    <section id={info.id} className={`theme-${theme} section-y scroll-mt-24`}>
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading label={info.label} title={info.title} intro={info.intro} />
          <Link href={`/services/${info.service}`} className="btn btn-secondary reveal shrink-0">
            {info.label} service <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

/** Brand campaigns, each as a swipeable row of its videos. */
function SponsoredVideos({ groups }: { groups: SponsoredGroup[] }) {
  return (
    <div className="space-y-16">
      {groups.map((g) => (
        <div key={g.caseSlug}>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="t-label text-fg-3">
                {g.years} · {g.videos.length} videos · {g.creators.length} {g.creators.length === 1 ? 'creator' : 'creators'}
              </p>
              <h3 className="mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-[850] leading-[0.9] tracking-[-0.055em] [font-stretch:112%]">
                {g.client}
              </h3>
              <p className="mt-3 text-fg-2">with {g.creators.join(', ')}</p>
            </div>
            <Link href={`/portfolio/${g.caseSlug}`} className="btn btn-secondary btn-sm">
              Read the case study <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <VideoRail group={g} className="mt-6" />
        </div>
      ))}
    </div>
  );
}

/** Hero visual: real campaign covers fanned out (they spread on hover). Needs two covers + one poster. */
function heroFan(groups: SponsoredGroup[]): ReactNode {
  const covers = groups.flatMap((g) => g.videos.filter((v) => v.cover && v.vertical).map((v) => ({ ...v, client: g.client })));
  const poster = groups.find((g) => g.videos.some((v) => !v.cover));
  if (covers.length < 2 || !poster) return undefined;
  const cards = [
    { kind: 'cover' as const, item: covers[0]! },
    { kind: 'poster' as const, group: poster },
    { kind: 'cover' as const, item: covers[1]! },
  ];
  return (
    <div className="pf-fan relative mx-auto aspect-[5/4] w-full max-w-[34rem]" aria-hidden="true">
      {cards.map((c, i) => (
        <div key={i} className="pf-fan-card" style={{ '--i': i - 1, '--a': Math.abs(i - 1) } as CSSProperties}>
          {c.kind === 'cover' ? (
            <>
              <Image src={c.item.cover!} alt="" fill sizes="220px" className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
              <span className="absolute inset-x-3 bottom-3 text-white">
                <span className="block text-sm font-[750]">{c.item.client}</span>
                <span className="block text-xs text-white/75">{c.item.creator}</span>
              </span>
            </>
          ) : (
            <span
              className="flex size-full flex-col justify-between p-4 text-white"
              style={{ background: `radial-gradient(120% 70% at 50% 0%, ${c.group.accent}, #0d0d11 70%)` }}
            >
              <span className="text-xs text-white/80">{c.group.videos.length} sponsored Reels</span>
              <span className="text-[clamp(1.6rem,3vw,2.4rem)] font-[850] leading-[0.9] tracking-[-0.05em] [font-stretch:110%]">
                {c.group.client}
              </span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default async function PortfolioPage() {
  const channels = await getChannels(reviews.flatMap((r) => (r.handle ? [r.handle] : [])));
  const groups = sponsoredGroups();
  const summary = portfolioSummary();
  const images = (kind: PortfolioKind) => portfolioImages(getPortfolioKind(kind));
  const thumbnails = images('thumbnail');
  const websites = images('website');
  const apps = images('app');
  const software = images('software');
  const branding = images('branding');
  const empty = summary.filter((s) => s.count === 0).map((s) => s.info);

  const videoCount = groups.reduce((n, g) => n + g.videos.length, 0);
  const numbers = [
    { value: videoCount, label: 'Sponsored videos' },
    { value: groups.length, label: 'Global brands' },
    { value: new Set(groups.flatMap((g) => g.creators)).size, label: 'Creators cast' },
    { value: reviews.length, label: 'Creator video reviews' },
  ];

  // Sections in order; empty kinds are collected in "More work, on request".
  const yourNext = (label: string, service: string) => (
    <Link
      href={`/order-service?service=${service}`}
      className="theme-accent group flex min-h-[18rem] flex-col justify-between rounded-[var(--radius-lg)] p-8 md:p-10 lg:aspect-[16/11.2]"
    >
      <span className="t-label">Your project</span>
      <span className="t-h2 stretch-hover">{label}</span>
      <span className="inline-flex items-center gap-2 font-semibold">
        Start a project <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
      </span>
    </Link>
  );

  // The rail shows a dozen — the hand-built demos first; the catalogue has the rest
  const railDemos = [...prototypes.filter((p) => typeof p.demo === 'string'), ...prototypes.filter((p) => typeof p.demo !== 'string')].slice(0, 12);

  const blocks: { id: string; render: (theme: SectionTheme) => ReactNode }[] = [];
  if (groups.length > 0) {
    blocks.push({
      id: 'sponsored',
      render: (t) => (
        <KindSection info={getPortfolioKind('sponsored')} theme={t}>
          <SponsoredVideos groups={groups} />
        </KindSection>
      ),
    });
  }
  const editing = getPortfolioKind('editing');
  blocks.push({
    id: 'editing',
    render: (t) => <ReviewsWall id={editing.id} channels={channels} label={editing.label} title={editing.title} intro={editing.intro} theme={t} />,
  });
  if (thumbnails.length > 0) {
    blocks.push({
      id: 'thumbnails',
      render: (t) => (
        <KindSection info={getPortfolioKind('thumbnail')} theme={t}>
          <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {thumbnails.map((item, i) => (
              <li key={item.image} className="reveal" style={{ '--d': `${(i % 3) * 80}ms` } as CSSProperties}>
                <ImageTile src={item.image!} title={item.title} client={item.client} shape="video" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
              </li>
            ))}
          </ul>
        </KindSection>
      ),
    });
  }
  if (websites.length > 0) {
    blocks.push({
      id: 'websites',
      render: (t) => (
        <KindSection info={getPortfolioKind('website')} theme={t}>
          <div className="grid gap-x-8 gap-y-16 lg:grid-cols-2">
            {websites.map((item) => (
              <div key={item.title} className="reveal">
                <ScreenFrame item={item} variant="browser" sizes="(min-width: 1024px) 46vw, 92vw" />
              </div>
            ))}
            {websites.length % 2 === 1 && <div className="reveal">{yourNext('Your website, next.', 'web-development')}</div>}
          </div>
        </KindSection>
      ),
    });
  }
  blocks.push({
    id: 'prototypes',
    render: (t) => (
      <section id="prototypes" className={`theme-${t} section-y scroll-mt-24`}>
        <div className="wrap">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              label="Solutions · live demos"
              title="Business problems, *solved live.*"
              intro="Software, web apps, mobile apps and AI tools we built to show how we solve real business problems. Pick a problem — its demo opens right here."
            />
            <Link href="/solutions" className="btn btn-secondary reveal shrink-0">
              All solutions <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ProblemDesk items={deskItems()} className="mt-14" />
          <div className="mt-20 flex items-end justify-between gap-4 border-b border-line pb-5">
            <h3 className="t-h3">Read how each one works</h3>
            <p className="hidden text-sm text-fg-3 sm:block">{prototypes.length} live demos · in-house, with sample data</p>
          </div>
          <Rail label="Live demos" className="mt-6">
            {railDemos.map((p) => (
              <li key={p.slug} className="w-[min(19rem,80vw)] shrink-0 snap-start">
                <PrototypeCard prototype={p} size="sm" />
              </li>
            ))}
          </Rail>
          <Link href="/solutions#catalogue" className="link-underline mt-6 inline-flex items-center gap-1.5 font-semibold">
            See all {prototypes.length} live demos <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    ),
  });
  if (apps.length > 0) {
    blocks.push({
      id: 'apps',
      render: (t) => (
        <KindSection info={getPortfolioKind('app')} theme={t}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:grid-cols-4">
            {apps.map((item, i) => (
              <li key={item.image} className={i % 2 === 1 ? 'reveal lg:translate-y-14' : 'reveal'} style={{ '--d': `${(i % 4) * 80}ms` } as CSSProperties}>
                <PhoneFrame item={item} />
              </li>
            ))}
          </ul>
        </KindSection>
      ),
    });
  }
  if (software.length > 0) {
    blocks.push({
      id: 'software',
      render: (t) => (
        <KindSection info={getPortfolioKind('software')} theme={t}>
          <div className="grid gap-x-8 gap-y-16 lg:grid-cols-2">
            {software.map((item) => (
              <div key={item.title} className="reveal">
                <ScreenFrame item={item} variant="app" sizes="(min-width: 1024px) 46vw, 92vw" />
              </div>
            ))}
            {software.length % 2 === 1 && <div className="reveal">{yourNext('Your software, next.', 'software-solutions')}</div>}
          </div>
        </KindSection>
      ),
    });
  }
  if (branding.length > 0) {
    blocks.push({
      id: 'branding',
      render: (t) => (
        <KindSection info={getPortfolioKind('branding')} theme={t}>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {branding.map((item, i) => (
              <li key={item.image} className="reveal" style={{ '--d': `${(i % 4) * 80}ms` } as CSSProperties}>
                <ImageTile src={item.image!} title={item.title} client={item.client} shape="square" sizes="(min-width: 1024px) 23vw, (min-width: 768px) 30vw, 46vw" />
              </li>
            ))}
          </ul>
        </KindSection>
      ),
    });
  }
  blocks.push({
    id: 'case-studies',
    render: (t) => (
      <section id="case-studies" className={`theme-${t} section-y scroll-mt-24`}>
        <div className="wrap">
          <SectionHeading
            label="Case studies"
            title="The whole *story.*"
            intro="How each project came together — the brief, the creators, the work and the result."
          />
          <div className="mt-14">
            <WorkGrid studies={caseStudies} />
          </div>
        </div>
      </section>
    ),
  });

  const counts = new Map(summary.map((s) => [s.info.id, s.count]));
  const nav = [
    ...blocks.map((b) => ({
      id: b.id,
      label: b.id === 'case-studies' ? 'Case studies' : b.id === 'prototypes' ? 'Live demos' : summary.find((s) => s.info.id === b.id)!.info.label,
      count: b.id === 'case-studies' ? caseStudies.length : b.id === 'prototypes' ? prototypes.length : counts.get(b.id),
    })),
    ...(empty.length > 0 ? [{ id: 'more', label: 'More on request' }] : []),
  ];

  return (
    <Page>
      <PageHero
        crumbs={[{ name: 'Work', path: '/portfolio' }]}
        label="Portfolio"
        title="Everything we make, *in one place.*"
        doodle="underline"
        intro="Sponsored creator videos for global brands, edits for channels with millions of subscribers, the websites we build — and live prototypes of the business software we make."
        aside={heroFan(groups)}
      >
        <a href="#prototypes" className="lab-hero-link group mb-9">
          <span className="lab-hero-link-badge">New</span>
          Try {prototypes.length} live demos — ERP, CRM, billing, AI agents
          <ArrowDown size={16} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-y-0.5" />
        </a>
        <dl className="grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-fg-2">{n.label}</dt>
              <dd className="t-h2">
                <Counter value={n.value} />
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <div className="relative">
        <PortfolioNav items={nav} />
        {blocks.map((b, i) => (
          <Fragment key={b.id}>{b.render(i % 2 === 0 ? 'white' : 'sand')}</Fragment>
        ))}
        <SamplesOnRequest kinds={empty} theme={blocks.length % 2 === 0 ? 'white' : 'sand'} />
      </div>

      <CtaBand title="Your project could be *next.*" />
      <JsonLd data={webPageJsonLd('CollectionPage', '/portfolio', 'Portfolio — Arcade Alliance Network')} />
    </Page>
  );
}
