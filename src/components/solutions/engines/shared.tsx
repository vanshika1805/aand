'use client';

import { Plus } from 'lucide-react';
import type { ChipTone } from '@/content/solutions/skins';
import { cx } from '@/lib/utils';
import { useBrief } from '../brief-store';

/** Props every engine accepts. */
export interface EngineProps<S> {
  skin: S;
  /** The solution's slug — used to show the visitor's "Make it yours" add-ons inside the demo */
  slug: string;
  compact?: boolean;
}

const TONE_CLASS: Record<ChipTone, string> = {
  blue: 'ui-blue',
  pink: 'ui-pink',
  green: 'ui-green',
  grey: 'ui-grey',
  amber: 'ui-amber',
  red: 'ui-red',
  brand: 'ui-brand',
};

export function toneClass(tone: ChipTone): string {
  return TONE_CLASS[tone];
}

/** The visitor's business name from "Make it yours", or the skin's placeholder. */
export function useBrandName(fallback: string): string {
  const { name } = useBrief();
  return name.trim() || fallback;
}

/** Add-ons the visitor switched on in "Make it yours", shown inside the demo as "added for you". */
export function AddOnStrip({ slug, className }: { slug: string; className?: string }) {
  const { picks } = useBrief();
  const addOns = picks[slug]?.addOns ?? [];
  if (addOns.length === 0) return null;
  return (
    <div className={cx('flex flex-wrap items-center gap-1', className)} aria-label="Add-ons you picked">
      <span className="text-[0.66rem] font-semibold text-fg-3">Your add-ons:</span>
      {addOns.map((a) => (
        <span key={a} className="ui-chip ui-brand ui-pop">
          <Plus size={10} aria-hidden="true" /> {a}
        </span>
      ))}
    </div>
  );
}

/** Two-letter avatar */
export function Initials({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cx('grid size-6 shrink-0 place-items-center rounded-full bg-fg text-[0.6rem] font-bold text-white', className)} aria-hidden="true">
      {text}
    </span>
  );
}
