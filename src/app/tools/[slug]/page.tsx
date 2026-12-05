import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { site } from '@/content/site';
import { getTool, getToolGroup, marketLabel, relatedTools, toolCountries, toolGroups, toolHref, tools, toolsFor, toolsIn, type Tool, type ToolGroup } from '@/content/tools';
import { collectionJsonLd, pageMetadata, toolJsonLd } from '@/lib/seo';
import { formatDate } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SplitWords } from '@/components/motion/SplitWords';
import { SectionHeading } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { ToolCard, groupIcon } from '@/components/tools/ToolCard';
import { ToolLoader } from '@/components/tools/ToolLoader';

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

/** /tools/{slug} serves both the five group hubs and every tool (slugs are unique across both — checked in content). */
export function generateStaticParams() {
  return [...toolGroups.map((g) => ({ slug: g.slug })), ...tools.map((t) => ({ slug: t.slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const group = getToolGroup(slug);
  if (group) {
    return pageMetadata({ title: group.seoTitle, description: group.description, path: toolHref(group.slug), keywords: toolsIn(group.slug).map((t) => t.keyword) });
  }
  const tool = getTool(slug);
  if (!tool) return {};
  return pageMetadata({ title: tool.seoTitle, description: tool.description, path: toolHref(tool.slug), keywords: tool.keywords });
}

export default async function ToolRoute({ params }: Props) {
  const { slug } = await params;
  const group = getToolGroup(slug);
  if (group) return <GroupHub group={group} />;
  const tool = getTool(slug);
  if (!tool) notFound();
  return <ToolPage tool={tool} />;
}

// ─── A group hub ───────────────────────────────────────────────────────────────────────────────────────────────
function GroupHub({ group }: { group: ToolGroup }) {
  const list = toolsIn(group.slug);
  return (
    <Page>
      <PageHero
        crumbs={[
          { name: 'Free tools', path: '/tools' },
          { name: group.name, path: toolHref(group.slug) },
        ]}
        label={`${list.length} free tools · ${group.audience}`}
        title={group.title}
        doodle="underline"
        intro={group.intro}
      />
      <section className="theme-white section-y">
        <div className="wrap">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((t, i) => (
              <li key={t.slug} className="reveal" style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
                <ToolCard tool={t} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="theme-sand section-y">
        <div className="wrap">
          <SectionHeading label="More free tools" title="Other *tool groups*" />
          <ul className="mt-8 flex flex-wrap gap-3">
            {toolGroups
              .filter((g) => g.slug !== group.slug)
              .map((g) => {
                const Icon = groupIcon[g.slug];
                return (
                  <li key={g.slug}>
                    <Link href={toolHref(g.slug)} prefetch={false} className="chip px-4 py-2 text-base hover:border-[var(--line-strong)] hover:text-fg">
                      <Icon size={16} aria-hidden="true" /> {g.name}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      </section>
      <CtaBand title={group.cta.title} text={group.cta.text} primaryLabel={group.cta.label} primaryHref={group.cta.href} whatsappMessage={`Hi! I used your free ${group.name.toLowerCase()} and have a question.`} />
      <JsonLd
        data={collectionJsonLd({
          name: group.name,
          path: toolHref(group.slug),
          description: group.description,
          items: list.map((t) => ({ name: t.name, path: toolHref(t.slug) })),
        })}
      />
    </Page>
  );
}

// ─── A tool ───────────────────────────────────────────────────────────────────────────────────────────────────
function ToolPage({ tool }: { tool: Tool }) {
  const group = getToolGroup(tool.group)!;
  const related = relatedTools(tool);
  const privacy = tool.privacy ?? 'Runs in your browser — nothing you type is uploaded.';
  // D-087: every country tool links to the rest of that country's tools, so each market reads as one cluster
  const country = toolCountries.find((c) => c.market === tool.market);
  const sameCountry = country ? toolsFor(tool.market).filter((t) => t.slug !== tool.slug && !tool.related.includes(t.slug)).slice(0, 12) : [];

  return (
    <Page>
      <section className="theme-light relative isolate overflow-clip">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50" />
        <div aria-hidden="true" className="glow absolute right-[-14rem] top-[-14rem] -z-10 h-[40rem] w-[52rem] [--glow:0.14]" />
        <div className="wrap pb-10 pt-10 md:pb-14 md:pt-14">
          <Breadcrumbs
            items={[
              { name: 'Free tools', path: '/tools' },
              { name: group.name, path: toolHref(group.slug) },
              { name: tool.name, path: toolHref(tool.slug) },
            ]}
          />
          <p className="t-label fade-now mt-8 flex flex-wrap items-center gap-3 text-fg-2">
            <span className="eyebrow-dot" aria-hidden="true" />
            Free tool · {group.name} · {marketLabel[tool.market]}
          </p>
          <h1 className="t-h1 mt-5 max-w-4xl">
            <SplitWords text={tool.title} now doodle="underline" />
          </h1>
          <p className="t-lead fade-now mt-6 max-w-3xl text-fg-2" style={{ ['--d' as string]: '250ms' }}>
            {tool.intro}
          </p>
          <div className="fade-now mt-7 flex flex-wrap items-center gap-3" style={{ ['--d' as string]: '380ms' }}>
            <a href="#use" className="btn btn-primary">
              Use it now <ArrowDown size={18} aria-hidden="true" />
            </a>
            <span className="chip">
              <ShieldCheck size={14} aria-hidden="true" /> Free · no sign-up
            </span>
          </div>
        </div>
      </section>

      <section id="use" className="theme-sand scroll-mt-20 py-8 md:py-12">
        <div className="wrap">
          <ToolLoader component={tool.component} props={tool.props} reserve={tool.reserve} />
          <p className="mt-4 flex items-center gap-2 text-sm text-fg-3">
            <Lock size={14} aria-hidden="true" /> {privacy}
          </p>
        </div>
      </section>

      <section className="theme-white section-y">
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            {/* Answer box: the plain answer engines quote (AEO) */}
            <div className="answer-box reveal">
              <h2 className="t-label text-fg-3">{tool.question}</h2>
              <p className="mt-3 text-lg leading-relaxed text-fg">{tool.answer}</p>
            </div>
            {tool.formula && (
              <div className="card reveal mt-6 p-6" style={{ ['--d' as string]: '80ms' }}>
                <h3 className="t-label text-fg-3">{tool.formula.title}</h3>
                <ul className="mt-4 space-y-2 font-mono text-[0.9rem] leading-relaxed text-fg">
                  {tool.formula.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                {tool.formula.example && (
                  <div className="mt-5 rounded-[var(--radius-sm)] bg-surface-2 p-4">
                    <p className="t-label text-fg-3">Worked example</p>
                    <ul className="mt-2 space-y-1 text-fg-2">
                      {tool.formula.example.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="reveal" style={{ ['--d' as string]: '120ms' }}>
            <h2 className="t-h3">How to use it</h2>
            <ol className="mt-5 grid gap-2.5 text-fg-2">
              {tool.steps.map((step, i) => (
                <li key={step} className="flex gap-3 rounded-[var(--radius-sm)] bg-surface-2 px-4 py-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-fg text-xs font-bold text-bg">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FaqSection faqs={[{ q: tool.question, a: tool.answer }, ...tool.faqs]} title={`${tool.name} *FAQ*`} theme="light" showAllLink={false} />

      <section className="theme-sand section-y">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading label="Keep going" title="Related *free tools*" />
            <Link href={toolHref(group.slug)} prefetch={false} className="link-underline reveal inline-flex items-center gap-1.5 font-semibold">
              All {group.name.toLowerCase()} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((t, i) => (
              <li key={t.slug} className="reveal" style={{ ['--d' as string]: `${i * 60}ms` }}>
                <ToolCard tool={t} />
              </li>
            ))}
          </ul>
          {country && sameCountry.length > 0 && (
            <div className="reveal mt-10">
              <h3 className="t-label text-fg-3">
                More free tools for {country.short}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {sameCountry.map((t) => (
                  <li key={t.slug}>
                    <Link href={toolHref(t.slug)} prefetch={false} className="chip px-3.5 py-1.5 hover:border-[var(--line-strong)] hover:text-fg">
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <CtaBand title={tool.cta.title} text={tool.cta.text} primaryLabel={tool.cta.label} primaryHref={tool.cta.href} whatsappMessage={`Hi! I used your free ${tool.name} and would like something similar for my business.`} />

      <section className="theme-light border-t border-line">
        <div className="wrap space-y-2 py-6 text-sm text-fg-3">
          <p>
            Updated {formatDate(tool.updated)} · Free tool by {site.name}, a web, app, software and AI development company in {site.address.locality}, India.
            {tool.market !== 'Global' ? ' Results are estimates based on the rules in force on the date shown — check with your accountant or the official source before you file.' : ' Results are estimates — check with a professional where it matters.'}
          </p>
          {tool.sources && tool.sources.length > 0 && (
            <p>
              Sources:{' '}
              {tool.sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && ' · '}
                  <a href={s.url} className="link-underline" target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>
      <JsonLd data={toolJsonLd(tool)} />
    </Page>
  );
}
