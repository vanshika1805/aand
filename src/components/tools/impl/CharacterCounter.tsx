'use client';

import { useState } from 'react';
import { cx } from '@/lib/utils';
import { CopyButton, Panel, ToolFrame, plain } from '../kit';

/** Platform limits (characters, spaces included). Search-snippet figures are display guidelines, not hard limits. */
const LIMITS = [
  { name: 'YouTube title', max: 100 },
  { name: 'YouTube description', max: 5000 },
  { name: 'Instagram caption', max: 2200 },
  { name: 'X post (standard account)', max: 280 },
  { name: 'LinkedIn post', max: 3000 },
  { name: 'SMS (one message)', max: 160 },
  { name: 'Google title (guideline)', max: 60 },
  { name: 'Meta description (guideline)', max: 158 },
];

const SAMPLE = 'I tested 5 budget mics so you don’t have to 🎙️ Which one would you pick? #creator #youtube';

const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;

function graphemes(text: string): number {
  return segmenter ? Array.from(segmenter.segment(text)).length : [...text].length;
}

export default function CharacterCounter() {
  const [text, setText] = useState(SAMPLE);

  const chars = graphemes(text);
  const noSpaces = graphemes(text.replace(/\s/g, ''));
  const words = (text.trim().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;
  const sentences = (text.match(/[^.!?…]+[.!?…]+/g) ?? []).length || (text.trim() ? 1 : 0);
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const hashtags = (text.match(/(^|\s)#[\p{L}\p{N}_]+/gu) ?? []).length;
  const emoji = (text.match(/\p{Extended_Pictographic}/gu) ?? []).length;

  const stats: [string, number][] = [
    ['Characters', chars],
    ['Without spaces', noSpaces],
    ['Words', words],
    ['Sentences', sentences],
    ['Paragraphs', paragraphs],
    ['Hashtags', hashtags],
  ];

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Panel title="Your text" actions={<CopyButton text={text} label="Copy text" ghost />}>
          <textarea className="ui-input !min-h-[14rem] resize-y" value={text} onChange={(e) => setText(e.target.value)} aria-label="Text to count" />
          <dl className="mt-3 grid grid-cols-3 gap-2 @md:grid-cols-6">
            {stats.map(([k, v]) => (
              <div key={k} className="rounded-[0.6rem] bg-bg px-2.5 py-2 text-center">
                <dd className="text-[1.15rem] font-[800] tabular-nums">{plain(v, 0)}</dd>
                <dt className="text-[0.62rem] font-semibold text-fg-3">{k}</dt>
              </div>
            ))}
          </dl>
          {emoji > 0 && <p className="mt-2 text-[0.7rem] text-fg-3">Includes {emoji} emoji — some platforms, such as X, count each emoji as two characters.</p>}
        </Panel>
        <Panel title="Fits on…">
          <ul className="grid gap-2.5">
            {LIMITS.map((l) => {
              const over = chars > l.max;
              const share = Math.min(1, chars / l.max);
              return (
                <li key={l.name}>
                  <div className="flex items-baseline justify-between gap-2 text-[0.78rem]">
                    <span className="font-semibold">{l.name}</span>
                    <span className={cx('tabular-nums', over ? 'ui-bad font-semibold' : 'text-fg-3')}>
                      {plain(chars, 0)} / {plain(l.max, 0)}
                      {over ? ` · ${plain(chars - l.max, 0)} over` : ''}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                    <div className={cx('h-full rounded-full', over ? 'bg-[#dc2626]' : share > 0.9 ? 'bg-[#d97706]' : 'bg-[var(--brand)]')} style={{ width: `${share * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>
    </ToolFrame>
  );
}
