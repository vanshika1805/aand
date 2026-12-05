'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Search } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { HSN_CHAPTERS, HSN_TOTAL, SAC_TOTAL } from '@/content/tools/data/hsn-chapters';
import { cx } from '@/lib/utils';
import { CopyButton, Panel, ToolFrame, plain } from '../kit';

/**
 * HSN / SAC code finder (D-084): searches the GST portal's full HSN and SAC master (21,900+ goods codes, 680 service
 * codes) by words or digits, with everyday synonyms ("mobile" → cellular telephones, "laptop" → portable data
 * processing machines), shows each code's chapter / heading path and the 4- and 6-digit forms used on invoices.
 * The list (about 300 KB compressed) is downloaded from /data/hsn-sac.json when the tool opens.
 */

interface Row {
  code: string;
  desc: string;
  hay: string;
  sac: boolean;
}

type Scope = 'all' | 'hsn' | 'sac';

const STOP = new Set(['of', 'for', 'and', 'the', 'a', 'an', 'in', 'on', 'to', 'code', 'codes', 'hsn', 'sac', 'gst', 'rate', 'number', 'no', 'what', 'is']);

/** Everyday words → words used in the official descriptions (any of them matches). */
const SYNONYMS: Record<string, string[]> = {
  mobile: ['mobile', 'cellular', 'smartphone'],
  phone: ['phone', 'telephone', 'smartphone'],
  phones: ['telephone', 'smartphone'],
  laptop: ['portable automatic data processing'],
  laptops: ['portable automatic data processing'],
  computer: ['computer', 'automatic data processing'],
  tv: ['television'],
  fridge: ['refrigerator'],
  ac: ['air conditioning'],
  paneer: ['cheese'],
  bulb: ['lamp', 'bulb'],
  bulbs: ['lamp', 'bulb'],
  led: ['led', 'light emitting'],
  toothpaste: ['dentifrice'],
  shoes: ['footwear'],
  shoe: ['footwear'],
  chappal: ['footwear', 'sandal'],
  saree: ['saree', 'sari'],
  medicine: ['medicament', 'medicine'],
  medicines: ['medicament', 'medicine'],
  solar: ['solar', 'photovoltaic'],
  hotel: ['hotel', 'accommodation'],
  rent: ['rent', 'rental', 'leasing'],
  consultancy: ['consulting', 'consultancy'],
  consultant: ['consulting', 'consultancy'],
  ca: ['accounting'],
  accountant: ['accounting'],
  website: ['web', 'website'],
  ads: ['advertising'],
  cab: ['taxi'],
  coaching: ['coaching', 'education'],
  tuition: ['education', 'coaching'],
  salon: ['beauty', 'hairdressing'],
  software: ['software'],
  app: ['software', 'application'],
  sweets: ['sweetmeat', 'sugar confectionery'],
  mithai: ['sweetmeat'],
};

const POPULAR = ['Mobile phone', 'Laptop', 'Ghee', 'Paneer', 'Gold jewellery', 'Cement', 'Saree', 'Furniture', 'Software', 'Restaurant', 'Consulting', 'Goods transport'];

function stem(t: string) {
  return t.length > 4 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t;
}

function tokens(q: string): string[][] {
  return q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t && !STOP.has(t))
    .map((t) => (SYNONYMS[t] ?? [stem(t)]).map((x) => x.toLowerCase()));
}

function matches(hay: string, alts: string[]) {
  return alts.some((a) => (a.length <= 3 ? hay.includes(` ${a} `) : hay.includes(` ${a}`)));
}

function level(r: Row) {
  if (r.sac) return r.code.length === 4 ? 'Heading' : r.code.length === 6 ? 'Service code' : 'Section';
  return r.code.length === 2 ? 'Chapter' : r.code.length === 4 ? 'Heading' : r.code.length === 6 ? 'Sub-heading' : 'Tariff item';
}

export default function HsnFinder() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const [scope, setScope] = useState<Scope>('all');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/data/hsn-sac.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { hsn: [string, string][]; sac: [string, string][] }) => {
        if (!alive) return;
        const toRow = (sac: boolean) => ([code, desc]: [string, string]): Row => ({ code, desc, sac, hay: ` ${desc.toLowerCase().replace(/[^a-z0-9]+/g, ' ')} ` });
        setRows([...d.hsn.map(toRow(false)), ...d.sac.map(toRow(true))]);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  const byCode = useMemo(() => new Map((rows ?? []).map((r) => [`${r.sac ? 's' : 'h'}${r.code}`, r])), [rows]);
  const parents = useCallback(
    (r: Row): Row[] => {
      const lens = r.sac ? [4] : [2, 4, 6];
      return lens.filter((l) => l < r.code.length).map((l) => byCode.get(`${r.sac ? 's' : 'h'}${r.code.slice(0, l)}`)).filter((x): x is Row => Boolean(x));
    },
    [byCode],
  );

  const query = q.trim();
  const { results, total } = useMemo(() => {
    if (!rows || !query) return { results: [] as Row[], total: 0 };
    const pool = rows.filter((r) => scope === 'all' || (scope === 'sac') === r.sac);
    if (/^\d{2,8}$/.test(query.replace(/\s/g, ''))) {
      const digits = query.replace(/\s/g, '');
      const hits = pool.filter((r) => r.code.startsWith(digits) || digits.startsWith(r.code)).sort((a, b) => Number(a.sac) - Number(b.sac) || a.code.localeCompare(b.code));
      return { results: hits.slice(0, 80), total: hits.length };
    }
    const groups = tokens(query);
    if (!groups.length) return { results: [], total: 0 };
    const phrase = query.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const scored: { r: Row; s: number }[] = [];
    for (const r of pool) {
      let s = 0;
      let ok = true;
      let parentHay: string | null = null;
      for (const g of groups) {
        if (matches(r.hay, g)) s += 3;
        else {
          parentHay ??= parents(r)
            .map((p) => p.hay)
            .join(' ');
          if (matches(parentHay, g)) s += 1;
          else {
            ok = false;
            break;
          }
        }
      }
      if (ok && s > groups.length) {
        // Prefer the exact phrase, descriptions that start with the search, and headings over whole chapters.
        if (phrase && r.hay.includes(` ${phrase}`)) s += 2;
        if (r.hay.startsWith(` ${groups[0]![0]}`)) s += 1;
        if (r.code.length === 2) s -= 1;
        scored.push({ r, s });
      }
    }
    // Ties: the more specific (shorter) description first, then by code.
    scored.sort((a, b) => b.s - a.s || a.r.desc.length - b.r.desc.length || a.r.code.localeCompare(b.r.code));
    return { results: scored.slice(0, 60).map((x) => x.r), total: scored.length };
  }, [rows, query, scope, parents]);

  const sel = selected ? (byCode.get(selected) ?? null) : null;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel>
          <div className="grid gap-3">
            <label className="relative flex items-center">
              <Search size={16} className="pointer-events-none absolute left-3 text-fg-3" aria-hidden="true" />
              <input
                className="ui-input !min-h-[2.9rem] !pl-10 text-[1rem]"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search a product, service or code — e.g. ghee, laptop, 8517, consulting"
                aria-label="Search HSN and SAC codes"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Segmented
                label="Search in"
                value={scope}
                onChange={setScope}
                options={[
                  { value: 'all', label: 'Goods & services' },
                  { value: 'hsn', label: 'Goods (HSN)' },
                  { value: 'sac', label: 'Services (SAC)' },
                ]}
              />
              <span className="text-[0.7rem] text-fg-3">
                {rows ? `${plain(HSN_TOTAL, 0)} HSN + ${plain(SAC_TOTAL, 0)} SAC codes` : failed ? 'Could not load the list — refresh to try again.' : 'Loading the official list…'}
              </span>
            </div>
            {!query && (
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Popular searches">
                {POPULAR.map((p) => (
                  <button key={p} type="button" className="ui-chip" onClick={() => setQ(p)}>
                    {p}
                  </button>
                ))}
              </div>
            )}
            {query && rows && (
              <p className="text-[0.75rem] text-fg-3" aria-live="polite">
                {total === 0 ? 'No codes match — try a simpler word, a synonym or the chapter list below.' : `${plain(total, 0)} match${total === 1 ? '' : 'es'}${total > results.length ? ` — showing the best ${results.length}` : ''}`}
              </p>
            )}
            <ul className="divide-y divide-[var(--line)]">
              {results.map((r) => {
                const key = `${r.sac ? 's' : 'h'}${r.code}`;
                const path = parents(r);
                return (
                  <li key={key}>
                    <button type="button" onClick={() => setSelected(key)} className={cx('grid w-full grid-cols-[6.2rem_1fr] gap-3 px-1 py-2.5 text-left hover:bg-bg', selected === key && 'bg-[color-mix(in_oklab,var(--brand)_9%,#fff)]')}>
                      <span>
                        <span className="block font-mono text-[0.95rem] font-[750] tabular-nums">{r.code}</span>
                        <span className="block text-[0.62rem] uppercase tracking-[0.08em] text-fg-3">
                          {r.sac ? 'SAC' : 'HSN'} · {level(r)}
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="line-clamp-3 block text-[0.82rem]">{r.desc}</span>
                        {path.length > 0 && <span className="mt-0.5 block truncate text-[0.68rem] text-fg-3">{path.map((p) => `${p.code} ${p.desc}`).join(' › ')}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title={sel ? `${sel.sac ? 'SAC' : 'HSN'} ${sel.code}` : 'Which digits go on the invoice?'} actions={sel ? <CopyButton text={sel.code} label="Copy code" ghost /> : undefined}>
            {sel ? (
              <div className="grid gap-3 text-[0.82rem]">
                <p>{sel.desc}</p>
                {parents(sel).length > 0 && (
                  <ol className="space-y-1 border-l-2 border-line pl-3 text-[0.75rem] text-fg-2">
                    {parents(sel).map((p) => (
                      <li key={p.code}>
                        <span className="font-mono font-[700]">{p.code}</span> {p.desc}
                      </li>
                    ))}
                  </ol>
                )}
                {!sel.sac && sel.code.length >= 4 && (
                  <dl className="grid grid-cols-3 gap-2 text-center">
                    {[4, 6, 8].map((n) => (
                      <div key={n} className={cx('rounded-[0.6rem] px-2 py-2', sel.code.length >= n ? 'bg-bg' : 'opacity-40')}>
                        <dt className="text-[0.62rem] uppercase tracking-[0.08em] text-fg-3">{n} digits</dt>
                        <dd className="font-mono text-[0.95rem] font-[750]">{sel.code.length >= n ? sel.code.slice(0, n) : '—'}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            ) : (
              <ul className="space-y-2 text-[0.8rem] text-fg-2">
                <li>
                  <strong className="text-fg">Turnover up to ₹5 crore:</strong> 4-digit HSN on B2B invoices (optional on B2C).
                </li>
                <li>
                  <strong className="text-fg">Above ₹5 crore:</strong> 6-digit HSN on every tax invoice.
                </li>
                <li>
                  <strong className="text-fg">Services:</strong> the SAC code — 6 digits, starting with 99.
                </li>
                <li>
                  <strong className="text-fg">Exports and imports:</strong> the full 8-digit code.
                </li>
                <li className="text-[0.72rem] text-fg-3">Click any result to see its 4-, 6- and 8-digit forms and copy the code.</li>
              </ul>
            )}
          </Panel>
          <Panel title="GST rate for the code">
            <p className="text-[0.78rem] text-fg-2">Since 22 September 2025 most goods are taxed at 5% or 18%, with 40% for a few luxury and sin goods and 3% for gold and silver. Rates depend on the exact description, so check yours on the official rate list, then work out the tax.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a className="ui-btn ui-btn-ghost" href="https://cbic-gst.gov.in/gst-goods-services-rates.html" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} aria-hidden="true" /> CBIC rate finder
              </a>
              <Link className="ui-btn" href="/tools/gst-calculator" prefetch={false}>
                GST calculator
              </Link>
            </div>
          </Panel>
        </div>
      </div>
      <nav aria-label="Browse HSN chapters" className="mt-5">
        <p className="mb-2 text-[0.72rem] font-[750] uppercase tracking-[0.1em] text-fg-3">Browse by chapter</p>
        <ul className="grid grid-cols-1 gap-1.5 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {HSN_CHAPTERS.filter((c) => c.codes > 0).map((c) => (
            <li key={c.code}>
              <Link href={`/tools/hsn-code-finder/chapter-${c.code}`} prefetch={false} className="flex gap-2 rounded-[0.5rem] px-2 py-1 text-[0.76rem] hover:bg-surface">
                <span className="w-7 shrink-0 font-mono font-[750] text-fg-2">{c.code}</span>
                <span className="truncate">{c.name}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/tools/hsn-code-finder/sac-codes" prefetch={false} className="flex gap-2 rounded-[0.5rem] px-2 py-1 text-[0.76rem] font-[650] hover:bg-surface">
              <span className="w-7 shrink-0 font-mono font-[750] text-fg-2">99</span>
              <span className="truncate">All SAC codes for services</span>
            </Link>
          </li>
        </ul>
      </nav>
    </ToolFrame>
  );
}
