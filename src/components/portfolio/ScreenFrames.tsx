import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/content/portfolio';
import { cx } from '@/lib/utils';

function hostname(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return undefined;
  }
}

function Caption({ item }: { item: PortfolioItem }) {
  const host = hostname(item.url);
  return (
    <div className={cx('flex flex-wrap items-start justify-between gap-x-6 gap-y-3', item.mobileImage ? 'mt-10' : 'mt-5')}>
      <div className="max-w-xl">
        <h3 className="t-h3">{item.title}</h3>
        {(item.client || item.year) && (
          <p className="mt-1 text-sm text-fg-3">{[item.client, item.year].filter(Boolean).join(' · ')}</p>
        )}
        {item.description && <p className="mt-3 text-fg-2">{item.description}</p>}
        {item.tags && item.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
      {item.url && (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
          {host ? `Visit ${host}` : 'Open'} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

/**
 * A website (browser window) or a piece of software (app window). A tall, full-page
 * screenshot scrolls inside the frame while it is hovered.
 */
export function ScreenFrame({ item, variant, sizes }: { item: PortfolioItem; variant: 'browser' | 'app'; sizes: string }) {
  const host = hostname(item.url);
  return (
    <article className="group">
      <div className="relative">
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-[var(--shadow-md)] transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1.5 group-hover:shadow-[var(--shadow-lg)]">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          {variant === 'browser' ? (
            <span className="ml-3 flex-1 truncate rounded-full bg-surface-2 px-4 py-1 text-xs text-fg-3">{host ?? item.title}</span>
          ) : (
            <span className="ml-3 text-xs font-semibold text-fg-3">{item.title}</span>
          )}
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
          {item.image && (
            <Image
              src={item.image}
              alt={`${item.title} — screenshot`}
              fill
              sizes={sizes}
              className="object-cover object-top transition-[object-position] duration-[5s] ease-in-out group-hover:object-bottom"
            />
          )}
        </div>
      </div>
      {item.mobileImage && (
        // The same site on a phone, overlapping the browser's corner
        <div className="absolute -bottom-5 right-3 w-[21%] min-w-[4.75rem] rotate-[4deg] rounded-[1.4rem] bg-[#0e0e12] p-[0.3rem] shadow-[var(--shadow-lg)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-3 group-hover:rotate-0 md:right-6">
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.1rem] bg-surface-2">
            <Image src={item.mobileImage} alt={`${item.title} on a phone`} fill sizes="(min-width: 1024px) 10vw, 22vw" className="object-cover object-top" />
          </div>
        </div>
      )}
      </div>
      <Caption item={item} />
    </article>
  );
}

/** A mobile app screen in a phone frame. */
export function PhoneFrame({ item, className }: { item: PortfolioItem; className?: string }) {
  return (
    <article className={cx('group', className)}>
      <div className="relative mx-auto aspect-[9/19.5] w-full max-w-[18rem] rounded-[2.6rem] bg-[#0e0e12] p-2.5 shadow-[var(--shadow-lg)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2 group-hover:-rotate-1">
        <div className="relative size-full overflow-hidden rounded-[2.1rem] bg-surface-2">
          {item.image && (
            <Image
              src={item.image}
              alt={`${item.title} — app screen`}
              fill
              sizes="(min-width: 1024px) 288px, 70vw"
              className="object-cover object-top transition-[object-position] duration-[4s] ease-in-out group-hover:object-bottom"
            />
          )}
          <span aria-hidden="true" className="absolute left-1/2 top-2.5 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0e0e12]" />
        </div>
      </div>
      <div className="mx-auto max-w-[18rem] text-center">
        <h3 className="mt-5 text-lg font-[700] tracking-[-0.02em]">{item.title}</h3>
        {(item.client || item.year) && <p className="mt-1 text-sm text-fg-3">{[item.client, item.year].filter(Boolean).join(' · ')}</p>}
        {item.url && (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-sm font-semibold">
            Get the app ↗
          </a>
        )}
      </div>
    </article>
  );
}
