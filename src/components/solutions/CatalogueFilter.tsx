'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useMemo, useRef, useSyncExternalStore } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { cx } from '@/lib/utils';

const URL_EVENT = 'aan:filters';

function subscribeUrl(callback: () => void) {
  window.addEventListener('popstate', callback);
  window.addEventListener(URL_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(URL_EVENT, callback);
  };
}

/** Update ?type=&industry=&q= in place (empty values are removed) and tell subscribers. */
function setUrl(patch: Record<string, string | undefined>) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) continue;
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const qs = params.toString();
  window.history.replaceState(window.history.state, '', `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`);
  window.dispatchEvent(new Event(URL_EVENT));
}

interface Option {
  slug: string;
  name: string;
}

/**
 * The hub's finder (D-054): search, category and industry filters over the server-rendered catalogue
 * (CatalogueList). It only toggles `hidden` on rows, groups and panels, so the full catalogue is in the
 * HTML for crawlers and no-JS visitors. Filters are mirrored in the URL (?type=&industry=&q=) and a
 * #slug opens that entry.
 */
export function CatalogueFilter({
  target,
  categories,
  industries,
  initialCategory,
  total,
}: {
  target: string;
  categories: Option[];
  industries: Option[];
  initialCategory: string;
  total: number;
}) {
  // The URL is the filter state (?type=&industry=&q=), so a filtered view can be shared or bookmarked.
  const search = useSyncExternalStore(subscribeUrl, () => window.location.search, () => '');
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const typeParam = params.get('type') ?? '';
  const category = categories.some((c) => c.slug === typeParam) ? typeParam : initialCategory;
  const industryParam = params.get('industry') ?? '';
  const industry = industries.some((i) => i.slug === industryParam) ? industryParam : '';
  const query = params.get('q') ?? '';
  // Counts and the status line come from the DOM, so they are written straight into it.
  const countRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const statusRef = useRef<HTMLParagraphElement>(null);
  const searchId = useId();

  const setFilters = useCallback(
    (patch: { type?: string; industry?: string; q?: string }) =>
      setUrl({ ...patch, ...(patch.type === initialCategory ? { type: '' } : {}) }),
    [initialCategory],
  );
  const setCategory = (type: string) => setFilters({ type, q: '' });
  const setIndustry = (value: string) => setFilters({ industry: value });
  const setQuery = (q: string) => setFilters({ q });

  const apply = useCallback(
    (cat: string, ind: string, q: string): { perCat: Record<string, number>; visible: number } | null => {
      const root = document.getElementById(target);
      if (!root) return null;
      const needle = q.trim().toLowerCase();
      const perCat: Record<string, number> = {};
      let visible = 0;
      root.querySelectorAll<HTMLElement>('[data-entry]').forEach((row) => {
        const fitsIndustry = !ind || (row.dataset.ind ?? '').split(' ').includes(ind);
        const fitsQuery = !needle || (row.dataset.text ?? '').includes(needle);
        const rowCat = row.dataset.cat ?? '';
        if (fitsIndustry && fitsQuery) perCat[rowCat] = (perCat[rowCat] ?? 0) + 1;
        // A search looks across every category; otherwise the chosen tab decides.
        const show = fitsIndustry && fitsQuery && (needle ? true : rowCat === cat);
        row.hidden = !show;
        if (show) visible++;
      });
      root.querySelectorAll<HTMLElement>('[data-group]').forEach((g) => {
        g.hidden = !g.querySelector('[data-entry]:not([hidden])');
      });
      root.querySelectorAll<HTMLElement>('[data-cat-panel]').forEach((p) => {
        p.hidden = !p.querySelector('[data-entry]:not([hidden])');
      });
      // From now on cards fade in when a filter shows them (CSS @starting-style, see .cat-card)
      root.dataset.filtered = '';
      return { perCat, visible };
    },
    [target],
  );

  // A link to /solutions#slug opens that entry in its category.
  useEffect(() => {
    let hash = '';
    try {
      hash = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return; // a malformed link (#%E0%A4) must not crash the page (D-088)
    }
    const entry = hash ? document.getElementById(hash) : null;
    if (!entry?.dataset.cat) return;
    setFilters({ type: entry.dataset.cat, q: '' });
    entry.querySelector('details')?.setAttribute('open', '');
    requestAnimationFrame(() => entry.scrollIntoView({ block: 'center' }));
  }, [setFilters]);

  // Show and hide the server-rendered rows whenever the filters change.
  const searching = query.trim().length > 0;
  const industryName = industries.find((i) => i.slug === industry)?.name;

  useEffect(() => {
    const result = apply(category, industry, query);
    if (!result) return;
    for (const c of categories) {
      const el = countRefs.current[c.slug];
      if (el) el.textContent = String(result.perCat[c.slug] ?? 0);
    }
    const n = result.visible;
    const q = query.trim();
    if (statusRef.current)
      statusRef.current.textContent =
        n === 0
          ? 'Nothing here yet — tell us what you need and we’ll build it.'
          : `${n} ${n === 1 ? 'solution' : 'solutions'}${q ? ` for “${q}”` : ''}${industryName ? ` · ${industryName}` : ''}`;
  }, [apply, categories, category, industry, industryName, query]);

  return (
    <div className="cat-filter">
      <div className="relative">
        <label htmlFor={searchId} className="sr-only">
          Search solutions
        </label>
        <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-3" />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${total} solutions — try “billing”, “school” or “WhatsApp”`}
          className="field-input cat-search"
          autoComplete="off"
        />
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <div role="group" aria-label="What do you need?" className="cat-tabs">
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={!searching && category === c.slug}
              aria-controls={target}
              onClick={() => setCategory(c.slug)}
            >
              {c.name}
              <span
                ref={(el) => {
                  countRefs.current[c.slug] = el;
                }}
                className="tabular-nums"
              >
                ·
              </span>
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label="Your industry"
          className="-mx-[clamp(1rem,4vw,3rem)] flex gap-2 overflow-x-auto px-[clamp(1rem,4vw,3rem)] pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {industries.map((i) => (
            <button
              key={i.slug}
              type="button"
              aria-pressed={industry === i.slug}
              aria-controls={target}
              onClick={() => setIndustry(industry === i.slug ? '' : i.slug)}
              className="cat-chip shrink-0"
            >
              {i.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex min-h-8 flex-wrap items-center justify-between gap-3 text-sm">
        <p ref={statusRef} role="status" aria-live="polite" className="text-fg-2" />
        <div className="flex flex-wrap items-center gap-4">
          {industry && (
            <Link href={`/industries/${industry}`} className="link-underline inline-flex items-center gap-1 font-semibold">
              All about {industryName} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
          {(industry || searching) && (
            <button
              type="button"
              onClick={() => setFilters({ industry: '', q: '' })}
              className={cx('inline-flex items-center gap-1 text-fg-2 hover:text-fg')}
            >
              <X size={15} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
