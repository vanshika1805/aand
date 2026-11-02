import { Fragment, type CSSProperties, type ElementType } from 'react';
import { cx } from '@/lib/utils';
import { Doodle, type DoodleKind } from './Doodle';

/** Where each doodle sits around the word it decorates. */
const doodlePlacement: Record<DoodleKind, string> = {
  underline: 'absolute -bottom-[0.14em] left-0 h-[0.3em] w-full',
  circle: 'absolute -left-[0.16em] -top-[0.06em] h-[calc(100%+0.22em)] w-[calc(100%+0.34em)]',
  star: 'absolute -right-[0.5em] -top-[0.18em] size-[0.42em]',
  arrow: 'absolute -right-[1.25em] top-[0.1em] h-[0.6em] w-[1.1em]',
  spark: 'absolute -right-[0.42em] -top-[0.3em] size-[0.4em]',
};

interface Token {
  word: string;
  accent: boolean;
  br: boolean;
}

/** "We build *loud* brands" → words; *wrapped* words render as the serif accent; "\n" = line break. */
function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let accent = false;
  for (const line of text.split('\n').map((l, i, arr) => ({ l, last: i === arr.length - 1 }))) {
    const words = line.l.split(/\s+/).filter(Boolean);
    words.forEach((raw, i) => {
      let word = raw;
      const opens = word.startsWith('*');
      if (opens) word = word.slice(1);
      const closes = word.endsWith('*');
      if (closes) word = word.slice(0, -1);
      if (opens) accent = true;
      tokens.push({ word, accent, br: !line.last && i === words.length - 1 });
      if (closes) accent = false;
    });
  }
  return tokens;
}

interface SplitWordsProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Extra delay before the first word (ms) */
  delay?: number;
  /** Animate on first paint instead of on scroll (above-the-fold headings) */
  now?: boolean;
  accentClassName?: string;
  /** Hand-drawn mark on the last *accent* word (D-046) */
  doodle?: DoodleKind;
}

/**
 * Masked word-by-word reveal. Pure server component — the animation is CSS,
 * triggered by RevealObserver (`data-in`) or on load when `now` is set.
 */
export function SplitWords({ text, as: Tag = 'span', className, delay = 0, now = false, accentClassName, doodle }: SplitWordsProps) {
  const tokens = tokenize(text);
  const marked = doodle ? tokens.map((t) => t.accent).lastIndexOf(true) : -1;
  return (
    <Tag className={cx(now ? 'split-now' : 'split', className)} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {tokens.map((t, i) => {
        const word = (
          <span className="split-word">
            <span
              className={t.accent ? cx('t-serif text-accent-text pr-[0.06em]', accentClassName) : undefined}
              style={{ '--i': i } as CSSProperties}
            >
              {t.word}
            </span>
          </span>
        );
        return (
          <Fragment key={i}>
            {i === marked && doodle ? (
              // The mark sits outside the word's mask so it is not clipped
              <span className="relative inline-block">
                {word}
                <Doodle kind={doodle} now={now} delay={delay + 500} className={doodlePlacement[doodle]} />
              </span>
            ) : (
              word
            )}
            {t.br ? <br /> : i < tokens.length - 1 ? ' ' : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
