import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { cx } from '@/lib/utils';

/**
 * Words light up one by one as the paragraph scrolls through the viewport.
 * Pure CSS scroll-driven animation (`animation-timeline`, see globals.css) — no JavaScript,
 * runs off the main thread. Browsers without support simply show the text fully lit.
 * Wrap words in *asterisks* for the serif accent; start a word with # to set it in a
 * highlight pill (D-046), e.g. "#websites,". `glyphs` puts a small picture inside a pill, keyed by
 * its word (D-063); their loops play only while the paragraph is on screen (`data-loop`).
 */
export function ScrubText({
  text,
  className,
  glyphs,
}: {
  text: string;
  className?: string;
  glyphs?: Partial<Record<string, ReactNode>>;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  let pills = 0;
  return (
    <p
      className={cx('scrub flex flex-wrap items-baseline', className)}
      style={{ '--n': words.length } as CSSProperties}
      data-loop={glyphs ? '' : undefined}
    >
      {words.map((word, i) => {
        const accent = word.startsWith('*') && word.endsWith('*');
        const pill = word.startsWith('#') ? /^#(.+?)([.,;:!?]*)$/.exec(word) : null;
        return (
          <Fragment key={i}>
            {/* A real space between words for screen readers, copy-paste and search engines; flex layout ignores it */}
            {i > 0 && ' '}
            <span
              className={cx('scrub-word mr-[0.26em]', accent && 't-serif text-accent-text', pill && 'scrub-pill')}
              style={{ '--i': i } as CSSProperties}
            >
              {pill ? (
                <>
                  <span className="hl-pill" data-v={pills++ % 3}>
                    {glyphs?.[pill[1]!]}
                    {pill[1]}
                  </span>
                  {pill[2]}
                </>
              ) : accent ? (
                word.slice(1, -1)
              ) : (
                word
              )}
            </span>
          </Fragment>
        );
      })}
    </p>
  );
}
