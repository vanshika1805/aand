import type { ReactNode } from 'react';
import { Page } from '@/components/layout/Page';
import { PageHero } from './PageHero';

/** Shared layout for privacy/terms: readable prose column on paper. */
export function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <Page>
      <PageHero crumbs={[{ name: title, path }]} title={title} size="h1" intro={`Last updated: ${updated}`} />
      <section className="theme-white section-y">
        <div className="wrap">
          <article className="prose-aan mx-auto max-w-3xl">{children}</article>
        </div>
      </section>
    </Page>
  );
}
