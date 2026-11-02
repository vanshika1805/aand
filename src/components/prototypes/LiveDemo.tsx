'use client';

import dynamic from 'next/dynamic';
import type { CSSProperties, ReactNode } from 'react';
import type { DemoKey } from '@/content/solutions';
import { cx } from '@/lib/utils';

/** Props every demo accepts. `compact` = the smaller, fixed-height version used in the Problem desk. */
export interface DemoProps {
  compact?: boolean;
}

const loading = () => (
  <div className="demo-loading flex items-center justify-center rounded-[var(--radius-md)] border border-line bg-surface-2 text-sm text-fg-3">
    Loading the prototype…
  </div>
);

// One chunk per demo: a page only downloads the demo it shows (D-050).
// Billing is client-only because it restores the visitor's draft from localStorage.
const Billing = dynamic(() => import('./demos/BillingDemo'), { ssr: false, loading });
const Erp = dynamic(() => import('./demos/ErpDemo'), { loading });
const Crm = dynamic(() => import('./demos/CrmDemo'), { loading });
const Bms = dynamic(() => import('./demos/BmsDemo'), { loading });
const Shop = dynamic(() => import('./demos/ShopDemo'), { loading });
const Agent = dynamic(() => import('./demos/AgentDemo'), { loading });
const Reader = dynamic(() => import('./demos/ReaderDemo'), { loading });
const Clinic = dynamic(() => import('./demos/ClinicDemo'), { loading });
const Restaurant = dynamic(() => import('./demos/RestaurantDemo'), { loading });

function render(demo: DemoKey, props: DemoProps): ReactNode {
  switch (demo) {
    case 'billing':
      return <Billing {...props} />;
    case 'erp':
      return <Erp {...props} />;
    case 'crm':
      return <Crm {...props} />;
    case 'bms':
      return <Bms {...props} />;
    case 'shop':
      return <Shop {...props} />;
    case 'agent':
      return <Agent {...props} />;
    case 'reader':
      return <Reader {...props} />;
    case 'clinic':
      return <Clinic {...props} />;
    case 'restaurant':
      return <Restaurant {...props} />;
  }
}

/** Space reserved while a demo loads, so nothing jumps when it appears. */
const reserve: Record<DemoKey, string> = {
  billing: 'min-h-[38.6rem]',
  erp: 'min-h-[38.6rem]',
  crm: 'min-h-[38.6rem]',
  bms: 'min-h-[38.6rem]',
  reader: 'min-h-[38.6rem]',
  shop: 'min-h-[38rem]',
  agent: 'min-h-[38rem]',
  clinic: 'min-h-[38rem]',
  restaurant: 'min-h-[38rem]',
};

/** A live prototype in its device frame, coloured with the prototype's own brand colour. */
export function LiveDemo({
  demo,
  accent,
  accentInk,
  compact = false,
  className,
}: {
  demo: DemoKey;
  accent: string;
  accentInk: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cx('demo-root', reserve[demo], className)} style={{ '--brand': accent, '--brand-ink': accentInk } as CSSProperties}>
      {render(demo, { compact })}
    </div>
  );
}
