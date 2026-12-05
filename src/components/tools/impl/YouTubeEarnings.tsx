'use client';

import { useEffect, useState } from 'react';
import { Segmented } from '@/components/prototypes/ui';
import { BigResult, Field, NumberInput, Panel, ResultRow, ToolFrame, compact, guessLocale, money, num } from '../kit';

/**
 * YouTube earnings calculator (D-086): ad revenue from long-form and Shorts views. Either the creator's own RPM from
 * YouTube Studio, or a range from audience mix × commonly reported RPM ranges (creator-shared and industry estimates
 * — they vary widely, so every range is editable). RPM is already after YouTube's share: creators keep 55% of
 * long-form ad revenue and 45% of their allocated Shorts revenue.
 */

interface Region {
  key: string;
  label: string;
  share: string;
  long: [string, string];
  shorts: [string, string];
}

/** Audience mix: an English-speaking audience on the server (what search engines see); India-heavy for Indian visitors. */
const regionsFor = (india: boolean): Region[] => [
  { key: 'high', label: 'US, UK, Canada, Australia', share: india ? '10' : '60', long: ['3', '12'], shorts: ['0.05', '0.3'] },
  { key: 'india', label: 'India', share: india ? '80' : '10', long: ['0.2', '1.5'], shorts: ['0.005', '0.02'] },
  { key: 'rest', label: 'Rest of the world', share: india ? '10' : '30', long: ['0.5', '3'], shorts: ['0.01', '0.08'] },
];

export default function YouTubeEarnings() {
  const [mode, setMode] = useState<'mix' | 'own'>('mix');
  const [longViews, setLongViews] = useState('300000');
  const [shortViews, setShortViews] = useState('1500000');
  const [regions, setRegions] = useState<Region[]>(() => regionsFor(false));
  const [ownLong, setOwnLong] = useState('1.2');
  const [ownShorts, setOwnShorts] = useState('0.03');
  const [fx, setFx] = useState('88');
  const [goal, setGoal] = useState('1000');
  const [india, setIndia] = useState(false);
  // After loading: rupees and an India-heavy audience for visitors in India.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (guessLocale().currency !== 'INR') return;
      setIndia(true);
      setRegions(regionsFor(true));
      setGoal('50000');
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const setRegion = (key: string, patch: Partial<Region>) => setRegions((r) => r.map((x) => (x.key === key ? { ...x, ...patch } : x)));
  const shareSum = regions.reduce((s, r) => s + num(r.share), 0) || 1;
  const blended = (field: 'long' | 'shorts', i: 0 | 1) => regions.reduce((s, r) => s + (num(r.share) / shareSum) * num(r[field][i]), 0);
  const rpmLong: [number, number] = mode === 'own' ? [num(ownLong), num(ownLong)] : [blended('long', 0), blended('long', 1)];
  const rpmShorts: [number, number] = mode === 'own' ? [num(ownShorts), num(ownShorts)] : [blended('shorts', 0), blended('shorts', 1)];
  const lv = num(longViews) / 1000;
  const sv = num(shortViews) / 1000;
  const low = lv * rpmLong[0] + sv * rpmShorts[0];
  const high = lv * rpmLong[1] + sv * rpmShorts[1];
  const rate = num(fx) || 1;
  const usd = (n: number) => money(n, 'USD', n < 100 ? 2 : 0);
  const inr = (n: number) => money(n * rate, 'INR', 0);
  /** Main figures: rupees for visitors in India, dollars for everyone else. */
  const main = india ? inr : usd;
  const range = (a: number, b: number, f: (n: number) => string) => (Math.abs(a - b) < 0.005 ? f(a) : `${f(a)} – ${f(b)}`);
  const midRpm = (rpmLong[0] + rpmLong[1]) / 2;
  const viewsForGoal = midRpm > 0 ? ((india ? num(goal) / rate : num(goal)) / midRpm) * 1000 : 0;

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-2">
        <div className="grid content-start gap-4">
          <Panel title="Your monthly views">
            <div className="grid gap-3 @md:grid-cols-2">
              <Field label="Long-form video views">
                <NumberInput value={longViews} onChange={setLongViews} />
              </Field>
              <Field label="Shorts views">
                <NumberInput value={shortViews} onChange={setShortViews} />
              </Field>
            </div>
          </Panel>
          <Panel title="RPM — what you earn per 1,000 views">
            <Segmented
              label="RPM source"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'mix', label: 'Estimate from my audience' },
                { value: 'own', label: 'I know my RPM' },
              ]}
            />
            {mode === 'own' ? (
              <div className="mt-3 grid gap-3 @md:grid-cols-2">
                <Field label="Long-form RPM (US$)" hint="YouTube Studio → Analytics → Revenue.">
                  <NumberInput value={ownLong} onChange={setOwnLong} prefix="$" />
                </Field>
                <Field label="Shorts RPM (US$)">
                  <NumberInput value={ownShorts} onChange={setOwnShorts} prefix="$" />
                </Field>
              </div>
            ) : (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[30rem] text-[0.75rem]">
                  <thead>
                    <tr className="text-left text-[0.62rem] uppercase tracking-[0.08em] text-fg-3">
                      <th className="pb-1.5 font-semibold">Viewers from</th>
                      <th className="pb-1.5 font-semibold">Share</th>
                      <th className="pb-1.5 font-semibold">Long-form RPM ($)</th>
                      <th className="pb-1.5 font-semibold">Shorts RPM ($)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {regions.map((r) => (
                      <tr key={r.key} className="border-t border-line align-middle">
                        <td className="py-1.5 pr-2 font-[650]">{r.label}</td>
                        <td className="w-20 py-1.5 pr-2">
                          <NumberInput value={r.share} onChange={(v) => setRegion(r.key, { share: v })} suffix="%" aria-label={`${r.label} share`} />
                        </td>
                        <td className="py-1.5 pr-2">
                          <span className="flex items-center gap-1">
                            <NumberInput value={r.long[0]} onChange={(v) => setRegion(r.key, { long: [v, r.long[1]] })} aria-label={`${r.label} long-form RPM low`} />–
                            <NumberInput value={r.long[1]} onChange={(v) => setRegion(r.key, { long: [r.long[0], v] })} aria-label={`${r.label} long-form RPM high`} />
                          </span>
                        </td>
                        <td className="py-1.5">
                          <span className="flex items-center gap-1">
                            <NumberInput value={r.shorts[0]} onChange={(v) => setRegion(r.key, { shorts: [v, r.shorts[1]] })} aria-label={`${r.label} Shorts RPM low`} />–
                            <NumberInput value={r.shorts[1]} onChange={(v) => setRegion(r.key, { shorts: [r.shorts[0], v] })} aria-label={`${r.label} Shorts RPM high`} />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {Math.round(shareSum) !== 100 && <p className="mt-1 text-[0.7rem] text-[#92400e]">Shares add up to {Math.round(shareSum)}% — they are scaled to 100%.</p>}
                <p className="mt-2 text-[0.68rem] text-fg-3">Ranges are commonly reported estimates and vary by niche (finance and tech pay far more than gaming or vlogs). Find your audience split in YouTube Studio → Analytics → Audience → Top geographies.</p>
              </div>
            )}
            {india && (
              <Field label="Exchange rate (₹ per US$)" className="mt-3 w-44">
                <NumberInput value={fx} onChange={setFx} />
              </Field>
            )}
          </Panel>
        </div>
        <div className="grid content-start gap-4">
          <Panel title="Estimated ad earnings">
            <BigResult label="Per month" value={range(low, high, main)} sub={india ? range(low, high, usd) : 'Before tax · paid in US dollars by AdSense'} />
            <dl className="mt-3 text-[0.85rem]">
              <ResultRow label="Per year" value={range(low * 12, high * 12, main)} />
              <ResultRow label="Long-form" value={range(lv * rpmLong[0], lv * rpmLong[1], main)} hint={`${compact(num(longViews))} views at ${range(rpmLong[0], rpmLong[1], usd)} RPM`} />
              <ResultRow label="Shorts" value={range(sv * rpmShorts[0], sv * rpmShorts[1], main)} hint={`${compact(num(shortViews))} views at ${range(rpmShorts[0], rpmShorts[1], (n) => money(n, 'USD', 3))} RPM`} />
              <ResultRow label="Per 1,000 long-form views" value={range(rpmLong[0], rpmLong[1], main)} />
            </dl>
          </Panel>
          <Panel title="Work backwards">
            <Field label="Monthly income goal from long-form ads">
              <NumberInput value={goal} onChange={setGoal} prefix={india ? '₹' : '$'} />
            </Field>
            <p className="mt-3 text-[0.85rem]">
              You need about <strong className="text-[1.05rem]">{compact(viewsForGoal)}</strong> long-form views a month at a mid-range RPM of {usd(midRpm)}.
            </p>
            <p className="mt-3 text-[0.7rem] text-fg-3">
              RPM is after YouTube’s share — creators keep 55% of long-form ad revenue and 45% of their allocated Shorts revenue. You must be in the YouTube Partner Program to earn. Brand deals and memberships usually pay more than ads, especially in India.
            </p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
