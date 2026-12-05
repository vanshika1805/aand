'use client';

import { useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, num, plain } from '../kit';

const PACES = [
  { value: 'slow', label: 'Slow · 120', wpm: 120 },
  { value: 'normal', label: 'Conversational · 150', wpm: 150 },
  { value: 'fast', label: 'Fast YouTube · 175', wpm: 175 },
  { value: 'custom', label: 'My pace', wpm: 0 },
] as const;
type Pace = (typeof PACES)[number]['value'];

const SAMPLE =
  'Most videos lose half their viewers in the first thirty seconds. So start with the payoff: tell people exactly what they will get, show a glimpse of it, and only then explain how you got there. Keep every sentence short enough to say in one breath.';

function countWords(text: string): number {
  const m = text.trim().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu);
  return m ? m.length : 0;
}

function duration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return '0 sec';
  const total = Math.round(minutes * 60);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m ? `${m} min ${s ? `${s} sec` : ''}`.trim() : `${s} sec`;
}

export default function WordsToMinutes() {
  const [text, setText] = useState(SAMPLE);
  const [manual, setManual] = useState('');
  const [pace, setPace] = useState<Pace>('normal');
  const [custom, setCustom] = useState('140');
  const [target, setTarget] = useState('8');

  const words = manual ? Math.round(num(manual)) : countWords(text);
  const wpm = pace === 'custom' ? Math.max(1, num(custom)) : PACES.find((p) => p.value === pace)!.wpm;
  const speak = words / wpm;

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Panel title="Your script">
          <div className="grid gap-3">
            <Field label={`Paste your script (${plain(countWords(text), 0)} words)`}>
              <textarea className="ui-input !min-h-[10rem] resize-y" value={text} onChange={(e) => setText(e.target.value)} />
            </Field>
            <Field label="…or type a word count" hint="Overrides the script when filled in.">
              <NumberInput value={manual} onChange={setManual} placeholder="e.g. 1500" />
            </Field>
            <div className="grid gap-2">
              <p className="text-[0.7rem] font-semibold text-fg-3">Speaking pace (words per minute)</p>
              <Segmented label="Speaking pace" value={pace} onChange={setPace} options={PACES.map((p) => ({ value: p.value, label: p.label }))} />
              {pace === 'custom' && (
                <span className="w-40">
                  <NumberInput value={custom} onChange={setCustom} suffix="wpm" aria-label="Your words per minute" />
                </span>
              )}
            </div>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Time">
            <BigResult label="Speaking time" value={duration(speak)} sub={`${plain(words, 0)} words at ${plain(wpm, 0)} words a minute`} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Reading aloud (about 183 wpm)" value={duration(words / 183)} />
              <ResultRow label="Silent reading (about 238 wpm)" value={duration(words / 238)} />
              <ResultRow label="As a 60-second Short" value={speak <= 1 ? 'Fits' : `${plain(Math.round(words - wpm), 0)} words too long`} />
            </dl>
          </Panel>
          <Panel title="Plan backwards">
            <Field label="Target video length (minutes)">
              <NumberInput value={target} onChange={setTarget} suffix="min" />
            </Field>
            <p className="mt-3 text-[0.85rem]">
              Write about <strong className="text-[1.05rem]">{plain(Math.round(num(target) * wpm), 0)} words</strong> for {plain(num(target), 1)} minutes at {plain(wpm, 0)} wpm.
            </p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
