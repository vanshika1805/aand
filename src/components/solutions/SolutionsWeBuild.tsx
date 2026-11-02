import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { entriesForService, isLive } from '@/content/solutions';
import { SectionHeading, type SectionTheme } from '@/components/ui/Section';
import { CatalogueList } from './CatalogueList';

/** "Solutions we build" on service and category pages: the catalogue entries that service delivers. */
export function SolutionsWeBuild({ service, theme = 'white', limit = 8 }: { service: string; theme?: SectionTheme; limit?: number }) {
  const entries = entriesForService(service);
  if (entries.length === 0) return null;
  const live = entries.filter(isLive).length;
  return (
    <section className={`theme-${theme} section-y`}>
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Solutions we build"
            title="Start from a *working demo.*"
            intro={`${entries.length} solutions${live ? `, ${live} with a live demo you can try` : ''} — each one built around your business.`}
          />
          <Link href="/solutions" className="btn btn-secondary reveal shrink-0">
            All solutions <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <CatalogueList entries={entries.slice(0, limit)} groupBy="none" className="reveal mt-12" />
        {entries.length > limit && (
          <Link href={`/solutions?type=${entries[0]!.category}`} className="link-underline reveal mt-8 inline-flex items-center gap-1.5 font-semibold">
            See all {entries.length} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
