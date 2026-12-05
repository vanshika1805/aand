import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { getToolGroup, toolHref } from '@/content/tools';
import { HSN_TOTAL, SAC_HEADINGS, SAC_TOTAL, type HsnChapter } from '@/content/tools/data/hsn-chapters';
import { HSN_TOOL_SLUG, SAC_SUB, chapterRows, chapterSub, hsnData, hsnSubHref, liveChapters } from '@/content/tools/hsn';
import { collectionJsonLd, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Page } from '@/components/layout/Page';
import { PageHero } from '@/components/pages/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';

/**
 * /tools/hsn-code-finder/chapter-NN and /tools/hsn-code-finder/sac-codes (D-084): the official HSN list chapter by
 * chapter, and every SAC code, as plain server-rendered pages that search engines can read. The interactive search
 * lives on the tool page; these pages link back to it.
 */

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string; sub: string }>;
}

export function generateStaticParams() {
  return [...liveChapters().map((c) => ({ slug: HSN_TOOL_SLUG, sub: chapterSub(c.code) })), { slug: HSN_TOOL_SLUG, sub: SAC_SUB }];
}

/** "Nuclear reactors, boilers, machinery and mechanical appliances; parts thereof" → "Nuclear reactors, boilers, machinery" */
function shortName(name: string, max = 34): string {
  const first = name.split(/[;:(]/)[0]!.trim().replace(/[.,]$/, '');
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;]$/, '');
}

function chapterFor(sub: string): HsnChapter | undefined {
  const code = sub.replace(/^chapter-/, '');
  return liveChapters().find((c) => c.code === code);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub } = await params;
  if (slug !== HSN_TOOL_SLUG) return {};
  if (sub === SAC_SUB) {
    return pageMetadata({
      title: 'SAC Code List for GST — All Service Codes',
      description: `All ${SAC_TOTAL} SAC codes for services under GST, by heading — construction, transport, IT, consulting, restaurants and more — from the official list.`,
      path: hsnSubHref(SAC_SUB),
      keywords: ['SAC code list', 'SAC code for services', 'SAC code GST', 'service accounting code'],
    });
  }
  const ch = chapterFor(sub);
  if (!ch) return {};
  const name = shortName(ch.name);
  const desc = `HSN codes in chapter ${ch.code} — ${ch.name.toLowerCase()}`;
  return pageMetadata({
    title: `HSN Code Chapter ${ch.code} — ${name}`,
    description: `${desc.length > 100 ? `${desc.slice(0, desc.lastIndexOf(' ', 100))}…` : desc}: ${ch.headings} headings and ${ch.codes} 8-digit codes from the official GST list.`,
    path: hsnSubHref(sub),
    keywords: [`HSN code chapter ${ch.code}`, `chapter ${ch.code} HSN code list`, `HSN code for ${name.toLowerCase()}`, 'HSN code list'],
  });
}

const crumbsBase = () => {
  const group = getToolGroup('gst-tax-payroll')!;
  return [
    { name: 'Free tools', path: '/tools' },
    { name: group.name, path: toolHref(group.slug) },
    { name: 'HSN code finder', path: toolHref(HSN_TOOL_SLUG) },
  ];
};

export default async function HsnSubPage({ params }: Props) {
  const { slug, sub } = await params;
  if (slug !== HSN_TOOL_SLUG) notFound();
  if (sub === SAC_SUB) return <SacPage />;
  const ch = chapterFor(sub);
  if (!ch) notFound();
  return <ChapterPage ch={ch} />;
}

function SearchCta() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Link href={toolHref(HSN_TOOL_SLUG)} className="btn btn-primary">
        <Search size={18} aria-hidden="true" /> Search all {HSN_TOTAL.toLocaleString('en-IN')} codes
      </Link>
      <Link href="/tools/gst-calculator" className="btn btn-secondary" prefetch={false}>
        GST calculator
      </Link>
    </div>
  );
}

/**
 * Codes as one pre-built HTML string per heading: chapters hold up to ~1,900 codes, and as React elements every row
 * was sent twice with its element structure (HTML and React payload). As a string it is just the text, twice.
 * `.hsn-dl` in globals.css styles the rows; `s` marks 6-digit sub-headings. Text comes from the official list and
 * is escaped.
 */
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function CodeList({ rows }: { rows: [string, string][] }) {
  const html = rows.map(([c, d]) => (c.length === 6 ? `<dt class="s">${esc(c)}</dt><dd class="s">${esc(d)}</dd>` : `<dt>${esc(c)}</dt><dd>${esc(d)}</dd>`)).join('');
  return <dl className="hsn-dl" dangerouslySetInnerHTML={{ __html: html }} />;
}

function DigitsNote() {
  return (
    <div className="answer-box">
      <h2 className="t-label text-fg-3">Which digits go on a GST invoice?</h2>
      <p className="mt-3 leading-relaxed text-fg">
        Businesses with turnover up to ₹5 crore show the 4-digit heading on B2B invoices; above ₹5 crore, the 6-digit sub-heading on every tax invoice. Exports and imports use the full 8-digit code. The GST rate depends on the exact description — check it on CBIC’s rate list.
      </p>
    </div>
  );
}

function ChapterPage({ ch }: { ch: HsnChapter }) {
  const rows = chapterRows(ch.code);
  const headings = rows.filter(([c]) => c.length === 4);
  const all = liveChapters();
  const i = all.findIndex((c) => c.code === ch.code);
  const prev = all[i - 1];
  const next = all[i + 1];
  const openAll = headings.length <= 12;

  return (
    <Page>
      <PageHero
        crumbs={[...crumbsBase(), { name: `Chapter ${ch.code}`, path: hsnSubHref(chapterSub(ch.code)) }]}
        label={`Chapter ${ch.code} · ${ch.headings} headings · ${ch.codes} tariff codes`}
        title={`HSN codes, *chapter ${ch.code}*`}
        size="h1"
        doodle="underline"
        intro={ch.name}
      >
        <SearchCta />
      </PageHero>
      <section className="theme-white section-y">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0 space-y-3">
            {headings.map(([hc, hd]) => {
              const kids = rows.filter(([c]) => c.length > 4 && c.startsWith(hc));
              return (
                <details key={hc} id={`h${hc}`} className="card overflow-hidden" open={openAll}>
                  <summary className="flex cursor-pointer list-none gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="w-14 shrink-0 font-mono text-lg font-bold">{hc}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug">{hd}</span>
                      <span className="text-sm text-fg-3">{kids.filter(([c]) => c.length === 8).length} tariff codes</span>
                    </span>
                  </summary>
                  {kids.length > 0 && <CodeList rows={kids} />}
                </details>
              );
            })}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <DigitsNote />
            <nav aria-label="Other chapters" className="flex gap-3">
              {prev && (
                <Link href={hsnSubHref(chapterSub(prev.code))} prefetch={false} className="chip flex-1 justify-center">
                  <ArrowLeft size={14} aria-hidden="true" /> Chapter {prev.code}
                </Link>
              )}
              {next && (
                <Link href={hsnSubHref(chapterSub(next.code))} prefetch={false} className="chip flex-1 justify-center">
                  Chapter {next.code} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </nav>
          </aside>
        </div>
      </section>
      <AllChapters current={ch.code} />
      <CtaBand
        title="GST invoices with the *right HSN codes*"
        text="We build GST billing software that stores HSN and SAC codes with each product, fills in the rate and generates e-invoices."
        primaryLabel="See GST billing software"
        primaryHref="/solutions/gst-billing-software"
        whatsappMessage="Hi! I used your HSN code finder and would like GST billing software."
      />
      <JsonLd
        data={collectionJsonLd({
          name: `HSN codes — chapter ${ch.code}: ${ch.name}`,
          path: hsnSubHref(chapterSub(ch.code)),
          description: `${ch.headings} headings and ${ch.codes} tariff codes in chapter ${ch.code} of the HSN, from the GST portal’s HSN master.`,
          items: headings.map(([c, d]) => ({ name: `${c} — ${d}` })),
        })}
      />
    </Page>
  );
}

function AllChapters({ current }: { current?: string }) {
  return (
    <section className="theme-sand section-y">
      <div className="wrap">
        <h2 className="t-h3">All HSN chapters</h2>
        <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {liveChapters().map((c) => (
            <li key={c.code}>
              <Link href={hsnSubHref(chapterSub(c.code))} prefetch={false} aria-current={c.code === current ? 'page' : undefined} className="flex gap-2 py-1 text-sm hover:text-fg aria-[current=page]:font-semibold">
                <span className="w-7 shrink-0 font-mono text-fg-3">{c.code}</span>
                <span className="truncate text-fg-2">{c.name}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={hsnSubHref(SAC_SUB)} prefetch={false} className="flex gap-2 py-1 text-sm font-semibold hover:text-fg">
              <span className="w-7 shrink-0 font-mono text-fg-3">99</span>
              <span className="truncate">SAC codes for services</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

function SacPage() {
  const { sac } = hsnData();
  return (
    <Page>
      <PageHero
        crumbs={[...crumbsBase(), { name: 'SAC codes', path: hsnSubHref(SAC_SUB) }]}
        label={`${SAC_HEADINGS.length} headings · ${SAC_TOTAL} service codes`}
        title="SAC codes for *services*"
        size="h1"
        doodle="underline"
        intro="Every Services Accounting Code (SAC) used under GST, grouped by heading. Service codes have six digits and start with 99."
      >
        <SearchCta />
      </PageHero>
      <section className="theme-white section-y">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0 space-y-3">
            {SAC_HEADINGS.map((h) => {
              const kids = sac.filter(([c]) => c.length === 6 && c.startsWith(h.code));
              return (
                <details key={h.code} id={`s${h.code}`} className="card overflow-hidden" open>
                  <summary className="flex cursor-pointer list-none gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="w-14 shrink-0 font-mono text-lg font-bold">{h.code}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug">{h.name}</span>
                      <span className="text-sm text-fg-3">{h.codes} service codes</span>
                    </span>
                  </summary>
                  <CodeList rows={kids} />
                </details>
              );
            })}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <DigitsNote />
          </aside>
        </div>
      </section>
      <AllChapters />
      <CtaBand
        title="GST invoices with the *right SAC codes*"
        text="We build GST billing software for service businesses — SAC codes, rates, e-invoices and payment reminders in one place."
        primaryLabel="See GST billing software"
        primaryHref="/solutions/gst-billing-software"
        whatsappMessage="Hi! I used your SAC code list and would like GST billing software."
      />
      <JsonLd
        data={collectionJsonLd({
          name: 'SAC codes for services under GST',
          path: hsnSubHref(SAC_SUB),
          description: `${SAC_TOTAL} Services Accounting Codes by heading, from the GST portal’s SAC master.`,
          items: SAC_HEADINGS.map((h) => ({ name: `${h.code} — ${h.name}` })),
        })}
      />
    </Page>
  );
}
