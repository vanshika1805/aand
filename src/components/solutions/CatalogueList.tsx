import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { entryColors, getCategoryInfo, isLive, orderHref, type CatalogueEntry } from '@/content/solutions';
import { cx } from '@/lib/utils';
import { SolutionPreview } from './SolutionPreview';

/**
 * The catalogue as cards (D-054, D-065): each one shows a small preview of its live demo, drawn from the
 * demo's own sample data, then the problem and the result. Cards link to the solution page; anything not
 * built yet links to the order form. Cards carry data-* attributes that the hub's filter
 * (CatalogueFilter) reads — no JavaScript needed to see them, nothing hidden from crawlers.
 * `label` is the small line above the name: the kind under group headings, else the group.
 */
export function CatalogueCard({ entry, label = 'group' }: { entry: CatalogueEntry; label?: 'group' | 'kind' }) {
  const { accent, accentInk } = entryColors(entry);
  const live = isLive(entry);
  const style = { '--brand': accent, '--brand-ink': accentInk } as CSSProperties;
  const text = [entry.name, entry.system, entry.group, entry.audience, entry.pain, entry.summary, ...entry.modules].join(' ').toLowerCase();

  return (
    <li id={entry.slug} data-entry="" data-cat={entry.category} data-ind={entry.industries.join(' ')} data-text={text} className="cat-card scroll-mt-40" style={style}>
      {/* No prefetch: a grid of up to 98 cards would download every solution page as it scrolls into view */}
      <Link prefetch={false} href={live ? `/solutions/${entry.slug}` : orderHref(entry)}>
        <SolutionPreview entry={entry} />
        <span className="cat-body">
          <span className="cat-top">
            <span>{label === 'kind' ? entry.kind : entry.group}</span>
            <span className={cx('cat-badge', live && 'cat-badge-live')}>{live ? (entry.usable ? 'Free tool' : 'Live demo') : 'Demo on request'}</span>
          </span>
          <span className="cat-name">
            {entry.name}
            <ArrowUpRight size={16} aria-hidden="true" className="cat-icon" />
          </span>
          <span className="cat-pain">“{entry.pain}”</span>
          {live && (
            <span className="cat-result">
              <span className="proto-strike">{entry.result.before}</span> → <b>{entry.result.after}</b>
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}

/** Cards grouped under small headings (by group, or by category on industry and service pages). */
export function CatalogueList({
  entries,
  groupBy = 'group',
  heading: Heading = 'h3',
  className,
}: {
  entries: CatalogueEntry[];
  groupBy?: 'group' | 'category' | 'none';
  /** Level of the group headings, to fit the page outline */
  heading?: 'h3' | 'h4';
  className?: string;
}) {
  if (groupBy === 'none') {
    return (
      <ul className={cx('cat-list', className)}>
        {entries.map((e) => (
          <CatalogueCard key={e.slug} entry={e} />
        ))}
      </ul>
    );
  }
  const groups = new Map<string, CatalogueEntry[]>();
  for (const e of entries) {
    const key = groupBy === 'group' ? e.group : getCategoryInfo(e.category).name;
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return (
    <div className={cx('space-y-10', className)}>
      {[...groups].map(([name, list]) => (
        <section key={name} data-group="" aria-label={name}>
          <Heading className="t-label flex items-center gap-3 text-fg-3">
            {name} <span className="tabular-nums">{list.length}</span>
          </Heading>
          <ul className="cat-list mt-3">
            {list.map((e) => (
              <CatalogueCard key={e.slug} entry={e} label={groupBy === 'group' ? 'kind' : 'group'} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
