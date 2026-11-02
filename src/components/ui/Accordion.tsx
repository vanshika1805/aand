import { Plus } from 'lucide-react';
import type { Faq } from '@/content/faqs';
import { cx } from '@/lib/utils';

/** FAQ list built on native <details>: accessible, works without JavaScript. */
export function Accordion({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <div className={cx('divide-y divide-line border-y border-line', className)}>
      {items.map((item, i) => (
        <details key={item.q} className="acc group" open={i === 0}>
          <summary className="flex items-start justify-between gap-6 py-6 text-left md:py-7">
            <span className="text-lg font-semibold leading-snug tracking-[-0.01em] md:text-xl">{item.q}</span>
            <span
              className="acc-icon mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-fg-2 group-hover:border-fg group-hover:text-fg"
              aria-hidden="true"
            >
              <Plus size={16} />
            </span>
          </summary>
          <div className="max-w-3xl pb-7 pr-12 text-fg-2">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
