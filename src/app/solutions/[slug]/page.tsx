import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { ArrowDown, ArrowRight, Gauge } from 'lucide-react';
import { site } from '@/content/site';
import { getService, type Service } from '@/content/services';
import { getIndustry, type Industry } from '@/content/industries';
import { getSolution, orderHref, questionFor, relatedTo, solutions, toneColors } from '@/content/solutions';
import { pageMetadata, solutionDemoJsonLd, solutionServiceJsonLd, webApplicationJsonLd } from '@/lib/seo';
import { formatDate } from '@/lib/utils';
import { getAllPosts } from '@/lib/blog';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SplitWords } from '@/components/motion/SplitWords';
import { SectionHeading } from '@/components/ui/Section';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { PortfolioNav } from '@/components/portfolio/PortfolioNav';
import { ResultTicker } from '@/components/solutions/ResultTicker';
import { StoryScroll } from '@/components/solutions/StoryScroll';
import { DemoStage } from '@/components/solutions/DemoStage';
import { BeforeAfterScrub } from '@/components/solutions/BeforeAfterScrub';
import { SavingsCalculator } from '@/components/solutions/SavingsCalculator';
import { BuildBrief } from '@/components/solutions/BuildBrief';
import { BenchTimer } from '@/components/solutions/BenchTimer';
import { BuiltAroundYou } from '@/components/solutions/BuiltAroundYou';
import { CatalogueList } from '@/components/solutions/CatalogueList';
import { PostCard } from '@/components/blog/PostCard';

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return pageMetadata({
    title: s.seoTitle,
    description: s.summary,
    path: `/solutions/${s.slug}`,
    keywords: [s.keyword, s.name, `${s.keyword} India`, `custom ${s.keyword}`, s.audience, ...s.modules.slice(0, 3), 'live demo'],
  });
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();

  const index = solutions.findIndex((x) => x.slug === slug);
  const next = solutions[(index + 1) % solutions.length]!;
  const usedServices = s.services.map(getService).filter((x): x is Service => Boolean(x));
  const industryList = s.industries.map(getIndustry).filter((x): x is Industry => Boolean(x));
  const { accent, accentInk } = toneColors(s.tone);
  const brand = { '--brand': accent, '--brand-ink': accentInk } as CSSProperties;
  const order = orderHref(s);
  // Drafts are left out by getAllPosts, so a linked post only shows once it is published
  const posts = getAllPosts().filter((p) => s.posts?.includes(p.slug));
  const nav = [
    { id: 'problem', label: 'Problem' },
    { id: 'try', label: s.usable ? 'Use it' : 'Try it' },
    ...(s.calculator ? [{ id: 'numbers', label: 'Your numbers' }] : []),
    { id: 'customise', label: 'Make it yours' },
    { id: 'how', label: 'How it works' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <Page>
      {/* ─── Hero: the promise, the answer, the headline result; the problem pinned beside it ─── */}
      <section className="theme-light relative isolate overflow-clip" style={brand}>
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-60" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(50% 60% at 90% 10%, color-mix(in oklab, var(--brand) 24%, transparent), transparent 70%)' }}
        />
        <div className="wrap grid gap-12 pb-16 pt-10 md:pb-20 md:pt-14 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs
              items={[
                { name: 'Solutions', path: '/solutions' },
                { name: s.name, path: `/solutions/${s.slug}` },
              ]}
            />
            <p className="t-label fade-now mt-10 flex flex-wrap items-center gap-3 text-fg-2">
              <span className="eyebrow-dot" aria-hidden="true" />
              {s.usable ? 'Free tool' : 'Live demo'} · {s.kind} · {s.audience}
            </p>
            <h1 className="t-h1 mt-6 max-w-4xl">
              <SplitWords text={s.title} now doodle="underline" />
            </h1>
            <p className="t-lead fade-now mt-8 max-w-2xl text-fg-2" style={{ ['--d' as string]: '300ms' }}>
              {s.hero}
            </p>
            <div className="fade-now mt-9 flex flex-wrap gap-3" style={{ ['--d' as string]: '420ms' }}>
              <a href="#try" className="btn btn-primary">
                {s.usable ? 'Use it now' : 'Try it live'} <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a href="#customise" className="btn btn-secondary">
                Make it yours
              </a>
            </div>
          </div>

          <figure className="proto-note fade-now relative mx-auto w-full max-w-md" style={{ ['--d' as string]: '250ms' }}>
            <span aria-hidden="true" className="proto-note-tape" />
            <p className="t-label text-fg-3">The problem</p>
            <blockquote className="t-serif mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] text-fg">“{s.pain}”</blockquote>
            <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm text-fg-3">
              <span>The problem this demo is built to solve</span>
              <span className="chip">Live demo · sample data</span>
            </figcaption>
          </figure>
        </div>

        <div className="wrap grid gap-6 pb-16 md:pb-24 lg:grid-cols-[1.35fr_1fr]">
          {/* Answer box: the plain answer engines quote (AEO) */}
          <div className="answer-box fade-now" style={{ ['--d' as string]: '480ms' }}>
            <h2 className="t-label text-fg-3">{questionFor(s)}</h2>
            <p className="mt-3 text-lg leading-relaxed text-fg">{s.answer}</p>
            <p className="mt-4 text-sm text-fg-2">
              <strong className="text-fg">Built around your workflow:</strong> this demo is a starting point — screens, fields, rules and integrations are made to fit
              your business.
            </p>
          </div>
          <ResultTicker result={s.result} animate className="fade-now card self-start p-6" />
        </div>
      </section>

      <div className="relative" style={brand}>
        <PortfolioNav items={nav} label="On this page" />

        <StoryScroll solution={s} style={brand} />

        {/* ─── Live demo ─── */}
        <section id="try" className="theme-sand section-y scroll-mt-20">
          <div className="wrap">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                label={s.usable ? 'Free to use' : 'Live demo'}
                title={s.usable ? 'Use it — *right here.*' : 'Try it *live.*'}
                intro={
                  s.usable
                    ? 'Everything works: edit, print or save a PDF. Your draft stays on this device — nothing is uploaded.'
                    : s.kind === 'AI tool'
                      ? 'A scripted demo with sample data, so it behaves the same for everyone. Nothing you do here is saved or sent anywhere.'
                      : 'Clickable, with sample data. Nothing you do here is saved or sent anywhere.'
                }
              />
              <ol className="reveal grid max-w-xl gap-2.5 text-sm text-fg-2 lg:mb-1">
                {s.tryThis.map((step, i) => (
                  <li key={step} className="flex gap-3 rounded-[var(--radius-sm)] bg-surface px-4 py-3 shadow-[var(--shadow-sm)]">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-fg text-xs font-bold text-bg">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <DemoStage demo={s.demo} slug={s.slug} accent={accent} accentInk={accentInk} className="mt-12" />
          </div>
          <BenchTimer target="try" />
        </section>

        {/* ─── Before / after ─── */}
        <section className="theme-white section-y">
          <div className="wrap">
            <SectionHeading label="Before & after" title="The same day, *two ways.*" intro="Watch each task move from the way it’s done today to the way it runs on the system — or drag the slider yourself." />
            <div className="reveal mt-12">
              <BeforeAfterScrub rows={s.beforeAfter} />
            </div>
          </div>
        </section>

        {/* ─── Your numbers ─── */}
        {s.calculator && (
          <section id="numbers" className="theme-light section-y scroll-mt-20">
            <div className="wrap">
              <SectionHeading
                label="Your numbers"
                title="What could it *save you?*"
                intro="Put in your own volume and timing. It’s your estimate, worked out in your browser — not a promise from us."
              />
              <div className="reveal mt-12">
                <SavingsCalculator calc={s.calculator} />
              </div>
            </div>
          </section>
        )}

        {/* ─── Make it yours ─── */}
        <section id="customise" className="theme-sand section-y scroll-mt-20">
          <div className="wrap">
            <SectionHeading
              label="Make it yours"
              title="Built around *your business.*"
              intro={`Choose what your version of ${s.name} needs. Your brief builds itself — send it, and we reply with a plan.`}
            />
            <div className="reveal mt-8 rounded-[var(--radius-md)] border border-line bg-surface p-6">
              <p className="t-label text-fg-3">Often asked for by businesses like yours</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {s.customise.typical.map((t) => (
                  <li key={t} className="flex gap-2.5 text-fg-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12">
              <BuildBrief slug={s.slug} name={s.name} customise={s.customise} orderBase={order} />
            </div>
          </div>
        </section>

        {/* ─── Under the hood ─── */}
        <section id="how" className="theme-white section-y scroll-mt-20">
          <div className="wrap">
            <SectionHeading label="Under the hood" title="How is it *built?*" intro="Where the data comes from, what the system does with it, and what comes out." />
            <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
              {(
                [
                  ['Inputs', s.flow.inputs],
                  ['The engine', s.flow.engine],
                  ['Outputs', s.flow.outputs],
                ] as const
              ).map(([label, list], i) => (
                <div key={label} className="contents">
                  {i > 0 && (
                    <span aria-hidden="true" className="proto-flow-arrow">
                      <ArrowRight size={20} />
                    </span>
                  )}
                  <div className={i === 1 ? 'proto-flow proto-flow-core reveal' : 'proto-flow reveal'} style={{ ['--d' as string]: `${i * 120}ms` }}>
                    <h3 className="t-label">{label}</h3>
                    <ul className="mt-4 space-y-2">
                      {list.map((x) => (
                        <li key={x} className="proto-flow-item">
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <div className="reveal">
                <h3 className="t-label text-fg-3">Modules</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.modules.map((m) => (
                    <li key={m} className="chip bg-surface text-fg">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal" style={{ ['--d' as string]: '80ms' }}>
                <h3 className="t-label text-fg-3">Connects to</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.customise.integrations.map((x) => (
                    <li key={x} className="chip bg-surface text-fg">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal" style={{ ['--d' as string]: '160ms' }}>
                <h3 className="t-label text-fg-3">Stack</h3>
                <ul className="mt-4 flex flex-wrap gap-2 [&>.chip]:whitespace-normal">
                  {s.stack.map((x) => (
                    <li key={x} className="chip font-mono text-[0.8rem]">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─── What we track ─── */}
        <section className="theme-light section-y">
          <div className="wrap">
            <SectionHeading
              label="Proof, the honest way"
              title="What would you *measure?*"
              intro="This is a demo, so we don’t claim client results. In a real roll-out, these are the numbers we track from week one — before and after."
            />
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {s.measures.map((m, i) => (
                <li key={m.title} className="card spotlight reveal flex flex-col p-6" style={{ ['--d' as string]: `${i * 80}ms` }}>
                  <Gauge size={22} className="text-[var(--brand-ink)]" aria-hidden="true" />
                  <h3 className="mt-8 text-xl font-[700] tracking-[-0.02em]">{m.title}</h3>
                  <p className="mt-2 text-fg-2">{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div id="faq" className="scroll-mt-20">
          {/* The headline question leads the FAQ (and its FAQPage schema) — the one answer engines match most often */}
          <FaqSection faqs={[{ q: questionFor(s), a: s.answer }, ...s.faqs]} title={`${s.name} *FAQ*`} />
        </div>
      </div>

      <BuiltAroundYou compact />

      {/* ─── Keep exploring ─── */}
      <section className="theme-white section-y">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading label="Keep exploring" title="Related *solutions*" />
            <div className="reveal flex flex-wrap gap-2">
              {industryList.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className="chip hover:border-[var(--line-strong)] hover:text-fg">
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>
          <CatalogueList entries={relatedTo(s)} groupBy="none" className="reveal mt-10" />
          <Link href="/solutions" className="link-underline reveal mt-8 inline-flex items-center gap-1.5 font-semibold">
            All solutions <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {posts.length > 0 && (
            <div className="mt-16">
              <h3 className="t-label text-fg-3">Go deeper</h3>
              <ul className="mt-5 grid gap-5 md:grid-cols-2">
                {posts.map((p) => (
                  <li key={p.slug} className="reveal">
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {usedServices.length > 0 && (
        <section className="theme-sand section-y">
          <div className="wrap">
            <SectionHeading label="Services behind it" title="How we can *help.*" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {usedServices.map((x, i) => (
                <ServiceCard key={x.slug} service={x} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="theme-light border-t border-line">
        <Link href={`/solutions/${next.slug}`} className="wrap group flex flex-col gap-4 py-16 md:py-24">
          <span className="t-label text-fg-3">Next solution</span>
          <span className="t-display stretch-hover flex items-center gap-6 group-hover:text-accent-text">
            {next.system}
            <ArrowRight className="size-[0.6em] shrink-0 transition-transform duration-500 group-hover:translate-x-3" aria-hidden="true" />
          </span>
          <span className="text-fg-2">
            {next.name} — “{next.pain}”
          </span>
        </Link>
        <p className="wrap border-t border-line py-6 text-sm text-fg-3">
          Updated {formatDate(s.updated)} · {site.name} is a web, app, software and AI development company in {site.address.locality}, India, building custom
          software for businesses in India and worldwide.
        </p>
      </section>

      <CtaBand
        title="Got a problem like *this?*"
        text="Tell us how your team works today. We’ll show you a prototype of the fix — with your own terms and sample data — before anything is built."
        primaryLabel="Start a project"
        primaryHref={order}
        whatsappMessage={`Hi! I saw your ${s.name} demo and want something similar for my business.`}
      />
      <JsonLd data={solutionServiceJsonLd(s, industryList.map((i) => i.name))} />
      <JsonLd data={solutionDemoJsonLd(s)} />
      {s.usable && <JsonLd data={webApplicationJsonLd(s)} />}
    </Page>
  );
}
