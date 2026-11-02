import { ViewTransition, type ReactNode } from 'react';

/**
 * Wraps each page's <main> in a React <ViewTransition> so navigations cross-fade
 * and rise (D-026). The header is anchored separately ("site-header").
 */
export function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
    </ViewTransition>
  );
}
