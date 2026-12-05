'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CircleCheck, Gauge, Loader2, TriangleAlert } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { Panel, ToolFrame } from '../kit';

/**
 * Website speed & SEO checker (D-085): runs Google PageSpeed Insights (Lighthouse) for any public URL through
 * /api/tools/pagespeed and shows the four category scores, real-user Core Web Vitals where Google has them, lab
 * metrics, the biggest fixes, failed SEO checks and a screenshot.
 */

type Strategy = 'mobile' | 'desktop';

interface Audit {
  id: string;
  title: string;
  description?: string;
  score: number | null;
  scoreDisplayMode?: string;
  displayValue?: string;
  details?: { type?: string; overallSavingsMs?: number; data?: string };
  metricSavings?: Record<string, number>;
}

interface Category {
  id: string;
  title: string;
  score: number | null;
  auditRefs: { id: string; weight: number; group?: string }[];
}

interface PsiResult {
  id: string;
  loadingExperience?: { overall_category?: string; metrics?: Record<string, { percentile: number; category: string }> };
  lighthouseResult?: { finalDisplayedUrl?: string; fetchTime?: string; categories: Record<string, Category>; audits: Record<string, Audit> };
}

const CATS = [
  { key: 'performance', label: 'Performance' },
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'best-practices', label: 'Best practices' },
  { key: 'seo', label: 'SEO' },
];

const LAB = [
  { id: 'first-contentful-paint', label: 'First Contentful Paint' },
  { id: 'largest-contentful-paint', label: 'Largest Contentful Paint' },
  { id: 'total-blocking-time', label: 'Total Blocking Time' },
  { id: 'cumulative-layout-shift', label: 'Cumulative Layout Shift' },
  { id: 'speed-index', label: 'Speed Index' },
];

const FIELD = [
  { id: 'LARGEST_CONTENTFUL_PAINT_MS', label: 'Largest Contentful Paint', fmt: (v: number) => `${(v / 1000).toFixed(1)} s` },
  { id: 'INTERACTION_TO_NEXT_PAINT', label: 'Interaction to Next Paint', fmt: (v: number) => `${v} ms` },
  { id: 'CUMULATIVE_LAYOUT_SHIFT_SCORE', label: 'Cumulative Layout Shift', fmt: (v: number) => (v / 100).toFixed(2) },
  { id: 'FIRST_CONTENTFUL_PAINT_MS', label: 'First Contentful Paint', fmt: (v: number) => `${(v / 1000).toFixed(1)} s` },
  { id: 'EXPERIMENTAL_TIME_TO_FIRST_BYTE', label: 'Time to First Byte', fmt: (v: number) => `${(v / 1000).toFixed(2)} s` },
];

/** Lighthouse bands: 90–100 good, 50–89 needs work, 0–49 poor. */
function band(score: number) {
  if (score >= 90) return { color: '#0c8a4a', label: 'Good' };
  if (score >= 50) return { color: '#c2410c', label: 'Needs work' };
  return { color: '#c1121f', label: 'Poor' };
}

function fieldBand(category: string) {
  if (category === 'FAST') return { color: '#0c8a4a', label: 'Good' };
  if (category === 'AVERAGE') return { color: '#c2410c', label: 'Needs work' };
  return { color: '#c1121f', label: 'Poor' };
}

function Ring({ score, label }: { score: number; label: string }) {
  const b = band(score);
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <figure className="flex flex-col items-center gap-1.5 text-center">
      <svg viewBox="0 0 80 80" className="size-[5.5rem]" role="img" aria-label={`${label}: ${score} out of 100, ${b.label.toLowerCase()}`}>
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgb(14 14 18 / 0.08)" strokeWidth="6" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={b.color} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${(score / 100) * c} ${c}`} transform="rotate(-90 40 40)" />
        <text x="40" y="47" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0e0e12">
          {score}
        </text>
      </svg>
      <figcaption className="text-[0.78rem] font-[700]">{label}</figcaption>
      <span className="text-[0.66rem] font-semibold" style={{ color: b.color }}>
        {b.label}
      </span>
    </figure>
  );
}

const md = (t?: string) => (t ?? '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`/g, '');

export default function PageSpeedChecker() {
  const [url, setUrl] = useState('');
  const [strategy, setStrategy] = useState<Strategy>('mobile');
  const [result, setResult] = useState<PsiResult | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const run = async (e: FormEvent) => {
    e.preventDefault();
    let target = url.trim();
    if (!target) return;
    if (!/^https?:\/\//i.test(target)) target = `https://${target}`;
    try {
      const u = new URL(target);
      if (!u.hostname.includes('.')) throw new Error('bad');
    } catch {
      setError('Enter a full web address, for example https://www.example.com');
      return;
    }
    setBusy(true);
    setError('');
    setResult(null);
    setElapsed(0);
    const start = Date.now();
    timer.current = window.setInterval(() => setElapsed(Math.round((Date.now() - start) / 1000)), 500);
    try {
      const res = await fetch(`/api/tools/pagespeed?${new URLSearchParams({ url: target, strategy })}`);
      const data = (await res.json().catch(() => ({}))) as PsiResult & { error?: string };
      if (!res.ok || data.error) throw new Error(data.error ?? 'The test could not finish. Check the address and try again.');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'Could not connect. Check your internet and try again.');
    } finally {
      window.clearInterval(timer.current);
      setBusy(false);
    }
  };

  const lh = result?.lighthouseResult;
  const audits = lh?.audits ?? {};
  const scores = CATS.map((c) => ({ ...c, score: lh?.categories[c.key]?.score })).filter((c): c is typeof c & { score: number } => typeof c.score === 'number');
  const perfRefs = lh?.categories.performance?.auditRefs ?? [];
  const fixes = perfRefs
    .map((r) => audits[r.id])
    .filter((a): a is Audit => Boolean(a && a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable' && !LAB.some((l) => l.id === a.id)))
    .map((a) => ({ a, saving: a.details?.overallSavingsMs ?? Math.max(0, ...Object.values(a.metricSavings ?? {})) }))
    .sort((x, y) => y.saving - x.saving)
    .slice(0, 8);
  const failed = (key: string) =>
    (lh?.categories[key]?.auditRefs ?? [])
      .map((r) => audits[r.id])
      .filter((a): a is Audit => Boolean(a && a.score === 0 && a.scoreDisplayMode === 'binary'));
  const seoFails = failed('seo');
  const a11yFails = failed('accessibility').slice(0, 6);
  const field = result?.loadingExperience?.metrics;
  const shot = audits['final-screenshot']?.details?.data;

  return (
    <ToolFrame>
      <form onSubmit={run} className="flex flex-col gap-2 @2xl:flex-row">
        <input className="ui-input !min-h-[2.75rem] flex-1" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.your-website.com" aria-label="Website address" inputMode="url" spellCheck={false} />
        <Segmented
          label="Device"
          value={strategy}
          onChange={setStrategy}
          options={[
            { value: 'mobile', label: 'Mobile' },
            { value: 'desktop', label: 'Desktop' },
          ]}
        />
        <button type="submit" className="ui-btn !min-h-[2.75rem] justify-center px-5" disabled={busy}>
          {busy ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : <Gauge size={15} aria-hidden="true" />} {busy ? `Testing… ${elapsed}s` : 'Test my site'}
        </button>
      </form>
      {error && (
        <p className="mt-3 flex items-center gap-2 text-[0.82rem] text-[#b91c1c]" role="alert">
          <TriangleAlert size={15} aria-hidden="true" /> {error}
        </p>
      )}
      {busy && <p className="mt-3 text-[0.78rem] text-fg-3">Google is loading your page on a {strategy === 'mobile' ? 'simulated mid-range phone on a 4G connection' : 'desktop'} — this takes 15–40 seconds.</p>}
      {!result && !busy && !error && <p className="mt-3 text-[0.78rem] text-fg-3">Runs Google PageSpeed Insights (Lighthouse) on any public page and explains what to fix first.</p>}
      {result && lh && (
        <div className="mt-4 grid gap-4">
          <Panel>
            <div className="grid grid-cols-2 gap-4 @2xl:grid-cols-4">
              {scores.map((s) => (
                <Ring key={s.key} score={Math.round(s.score * 100)} label={s.label} />
              ))}
            </div>
            <p className="mt-3 text-center text-[0.7rem] text-fg-3">
              {lh.finalDisplayedUrl} · {strategy} · 90–100 good, 50–89 needs work, 0–49 poor
            </p>
          </Panel>
          <div className="grid gap-4 @4xl:grid-cols-2">
            <Panel title="Real visitors (Core Web Vitals, last 28 days)">
              {field && Object.keys(field).length ? (
                <ul className="divide-y divide-[var(--line)] text-[0.82rem]">
                  {FIELD.filter((f) => field[f.id]).map((f) => {
                    const m = field[f.id]!;
                    const b = fieldBand(m.category);
                    return (
                      <li key={f.id} className="flex items-center justify-between gap-3 py-2">
                        <span>{f.label}</span>
                        <span className="flex items-center gap-2 tabular-nums">
                          <strong>{f.fmt(m.percentile)}</strong>
                          <span className="rounded-full px-2 py-0.5 text-[0.65rem] font-[750] text-white" style={{ background: b.color }}>
                            {b.label}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-[0.8rem] text-fg-2">Google doesn’t have enough real-visitor data for this page yet — common for newer or smaller sites. The lab test below still applies.</p>
              )}
            </Panel>
            <Panel title="Lab test">
              <ul className="divide-y divide-[var(--line)] text-[0.82rem]">
                {LAB.map((l) => {
                  const a = audits[l.id];
                  if (!a) return null;
                  const b = band(Math.round((a.score ?? 0) * 100));
                  return (
                    <li key={l.id} className="flex items-center justify-between gap-3 py-2">
                      <span className="flex items-center gap-2">
                        <span className="size-2.5 rounded-full" style={{ background: b.color }} aria-hidden="true" />
                        {l.label}
                      </span>
                      <strong className="tabular-nums">{a.displayValue}</strong>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          </div>
          <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Panel title="What to fix first (speed)">
              {fixes.length ? (
                <ol className="space-y-2.5">
                  {fixes.map(({ a, saving }, i) => (
                    <li key={a.id} className="flex gap-3 text-[0.82rem]">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-bg text-[0.7rem] font-[800]">{i + 1}</span>
                      <span className="min-w-0">
                        <span className="font-[700]">{md(a.title)}</span>
                        {(a.displayValue || saving > 0) && <span className="ml-1.5 text-fg-3">{a.displayValue || `saves about ${(saving / 1000).toFixed(1)} s`}</span>}
                        <span className="mt-0.5 line-clamp-2 block text-[0.72rem] text-fg-3">{md(a.description)}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="flex items-center gap-2 text-[0.82rem] text-[#0c8a4a]">
                  <CircleCheck size={15} aria-hidden="true" /> No major speed problems found.
                </p>
              )}
            </Panel>
            <div className="grid content-start gap-4">
              <Panel title={`SEO checks failed (${seoFails.length})`}>
                {seoFails.length ? (
                  <ul className="space-y-1.5 text-[0.8rem]">
                    {seoFails.map((a) => (
                      <li key={a.id} className="flex gap-2">
                        <TriangleAlert size={14} className="mt-0.5 shrink-0 text-[#c1121f]" aria-hidden="true" /> {md(a.title)}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="flex items-center gap-2 text-[0.82rem] text-[#0c8a4a]">
                    <CircleCheck size={15} aria-hidden="true" /> All basic SEO checks passed.
                  </p>
                )}
              </Panel>
              {a11yFails.length > 0 && (
                <Panel title="Accessibility issues">
                  <ul className="space-y-1.5 text-[0.8rem]">
                    {a11yFails.map((a) => (
                      <li key={a.id} className="flex gap-2">
                        <TriangleAlert size={14} className="mt-0.5 shrink-0 text-[#c2410c]" aria-hidden="true" /> {md(a.title)}
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}
              {shot && (
                <Panel title="How Google saw the page">
                  {/* eslint-disable-next-line @next/next/no-img-element -- screenshot returned by PageSpeed Insights */}
                  <img src={shot} alt={`Screenshot of ${lh.finalDisplayedUrl}`} className={cx('mx-auto rounded-[0.5rem] border border-line', strategy === 'mobile' ? 'max-h-80' : 'w-full')} />
                </Panel>
              )}
            </div>
          </div>
        </div>
      )}
    </ToolFrame>
  );
}
