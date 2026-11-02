'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Download, FileText, ScanSearch, Star, X } from 'lucide-react';
import type { ExtractSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { useToast } from '@/components/prototypes/hooks';
import { DemoToast, Kpi } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, type EngineProps } from './shared';

/**
 * Extract engine (D-053): documents in, structured data out. "rank" mode reads CVs against a job's
 * must-haves and ranks them with reasons; "fields" mode reads forms and IDs into fields with a
 * confidence score and checks. A person reviews and decides — the AI only prepares.
 */

export default function ExtractEngine({ skin, slug }: EngineProps<ExtractSkin>) {
  const [read, setRead] = useState<string[]>([]);
  const [scanning, setScanning] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [toast, showToast] = useToast();
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const rank = skin.mode === 'rank';
  // Wording for rank mode; CV screening is the default
  const w = {
    items: 'CVs',
    brief: 'The role',
    must: 'Must have',
    nice: 'Nice to have',
    score: 'match',
    met: 'All must-haves met',
    pick: 'Shortlist',
    picked: 'Shortlisted',
    send: 'Send shortlist',
    sent: 'Shortlist of {count} sent to the hiring manager with the AI’s notes.',
    ...skin.labels,
  };
  const done = read.length === skin.docs.length;
  const docs = rank && done ? [...skin.docs].sort((a, b) => (b.score ?? 0) - (a.score ?? 0)) : skin.docs;
  const current = skin.docs.find((d) => d.id === open) ?? null;
  const passed = skin.docs.filter((d) => read.includes(d.id) && d.checks.every((c) => c.ok)).length;

  const run = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    setRead([]);
    setOpen(null);
    skin.docs.forEach((d, i) => {
      timers.current.push(window.setTimeout(() => setScanning(d.id), i * 700));
      timers.current.push(
        window.setTimeout(
          () => {
            setRead((r) => [...r, d.id]);
            if (i === skin.docs.length - 1) {
              setScanning(null);
              showToast(rank ? `${skin.docs.length} ${w.items} read and ranked — top matches first.` : `${skin.docs.length} documents read — check the flagged fields.`);
            }
          },
          i * 700 + 620,
        ),
      );
    });
  };

  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[40rem]">
      <div className="flex h-full flex-col p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[0.95rem] font-[800]">{skin.title}</h3>
            <p className="text-[0.72rem] text-fg-3">{rank ? 'The AI reads, scores and explains — a person decides.' : 'Fields under 80% confidence go to a person.'}</p>
          </div>
          <button type="button" className="ui-btn" onClick={run} disabled={scanning !== null}>
            <ScanSearch size={14} aria-hidden="true" /> {read.length ? 'Read again' : skin.button}
          </button>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Kpi label="Documents" value={skin.docs.length} />
          <Kpi label="Read" value={`${read.length} / ${skin.docs.length}`} tone="blue" />
          <Kpi label={rank ? w.met : 'All checks passed'} value={passed} tone="green" />
        </div>

        <div className="mt-3 grid min-h-0 flex-1 gap-3 @3xl:grid-cols-[15rem_minmax(0,1fr)]">
          {skin.job && (
            <aside className="ui-panel hidden flex-col p-3 @3xl:flex" aria-label={w.brief}>
              <p className="t-label text-fg-3">{w.brief}</p>
              <p className="mt-1 text-[0.86rem] font-[800]">{skin.job.title}</p>
              <p className="mt-3 text-[0.7rem] font-semibold">{w.must}</p>
              <ul className="mt-1 space-y-1 text-[0.72rem]">
                {skin.job.mustHave.map((m) => (
                  <li key={m} className="flex gap-1.5">
                    <Check size={13} className="mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
                    {m}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.7rem] font-semibold">{w.nice}</p>
              <ul className="mt-1 space-y-1 text-[0.72rem] text-fg-2">
                {skin.job.niceToHave.map((m) => (
                  <li key={m} className="flex gap-1.5">
                    <Star size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
                    {m}
                  </li>
                ))}
              </ul>
              <AddOnStrip slug={slug} className="mt-auto" />
            </aside>
          )}

          <div className="relative min-h-0">
            <ul data-lenis-prevent className="ui-scroll grid h-full auto-rows-min gap-2 @xl:grid-cols-2">
              {docs.map((d, i) => {
                const isRead = read.includes(d.id);
                const isScanning = scanning === d.id && !isRead;
                const ok = d.checks.every((c) => c.ok);
                return (
                  <li key={d.id} className={cx('ui-panel relative overflow-hidden p-3', isRead && 'ui-pop')}>
                    {isScanning && <span aria-hidden="true" className="ui-scanline" />}
                    <div className="flex items-start justify-between gap-2">
                      <button type="button" className="flex min-w-0 items-start gap-2 text-left" onClick={() => setOpen(d.id)} disabled={!isRead}>
                        <FileText size={16} className="mt-0.5 shrink-0 text-fg-3" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="block truncate font-semibold">
                            {rank && isRead && done && <span className="mr-1 text-fg-3">#{i + 1}</span>}
                            {d.name}
                          </span>
                          <span className="block truncate text-[0.68rem] text-fg-3">{d.kind}</span>
                        </span>
                      </button>
                      {isRead && d.score !== undefined && (
                        <span className={cx('ui-chip ui-pop', d.score >= 75 ? 'ui-green' : d.score >= 55 ? 'ui-amber' : 'ui-red')}>{d.score}% {w.score}</span>
                      )}
                    </div>
                    {isRead ? (
                      <>
                        <ul className="mt-2 flex flex-wrap gap-1">
                          {d.checks.map((c) => (
                            <li key={c.label} className={cx('ui-chip', c.ok ? 'ui-green' : 'ui-red')}>
                              {c.ok ? <Check size={10} aria-hidden="true" /> : <X size={10} aria-hidden="true" />} {c.label}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-2 text-[0.7rem] text-fg-2">{d.verdict}</p>
                        {rank && (
                          <button
                            type="button"
                            className={cx('ui-chip mt-2', shortlist.includes(d.id) ? 'ui-brand' : 'ui-grey')}
                            aria-pressed={shortlist.includes(d.id)}
                            onClick={() => setShortlist((s) => (s.includes(d.id) ? s.filter((x) => x !== d.id) : [...s, d.id]))}
                          >
                            <Star size={10} aria-hidden="true" /> {shortlist.includes(d.id) ? w.picked : w.pick}
                          </button>
                        )}
                        {!ok && !rank && <p className="mt-1 text-[0.66rem] font-semibold ui-text-amber">Sent to review</p>}
                      </>
                    ) : (
                      <div className="mt-2 space-y-1" aria-hidden="true">
                        {d.preview.map((line) => (
                          <p key={line} className="truncate text-[0.64rem] text-fg-3">
                            {line}
                          </p>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {current && (
              <aside className="ui-pop ui-panel absolute inset-y-0 right-0 z-10 flex w-[min(19rem,100%)] flex-col p-3.5 shadow-[var(--shadow-lg)]" aria-label={current.name}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[0.95rem] font-[800]">{current.name}</p>
                    <p className="text-[0.72rem] text-fg-3">{current.kind}</p>
                  </div>
                  <button type="button" className="ui-icon-btn" aria-label="Close" onClick={() => setOpen(null)}>
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <div data-lenis-prevent className="ui-scroll mt-2 min-h-0 flex-1">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">Read from the document</p>
                  <dl className="mt-1.5 space-y-1.5 text-[0.72rem]">
                    {current.fields.map((f) => (
                      <div key={f.label} className="rounded-lg bg-bg px-2 py-1.5">
                        <dt className="flex justify-between text-fg-3">
                          {f.label}
                          <span className={cx('tabular-nums', f.confidence < 0.8 ? 'ui-text-amber font-semibold' : 'ui-text-green')}>{Math.round(f.confidence * 100)}%</span>
                        </dt>
                        <dd className="font-semibold">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {current.reasons && (
                    <>
                      <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">Why this score</p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[0.72rem] text-fg-2">
                        {current.reasons.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {current.checks.some((c) => c.note) && (
                    <ul className="mt-3 space-y-1 text-[0.7rem]">
                      {current.checks
                        .filter((c) => c.note)
                        .map((c) => (
                          <li key={c.label} className={c.ok ? 'text-fg-2' : 'ui-text-red'}>
                            <strong>{c.label}:</strong> {c.note}
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              </aside>
            )}
          </div>
        </div>
        {rank && (
          <div className="mt-2 flex items-center justify-between gap-2 text-[0.72rem]">
            <span className="text-fg-3">
              {shortlist.length} {w.picked.toLowerCase()}
            </span>
            <button type="button" className="ui-btn ui-btn-ghost" disabled={!shortlist.length} onClick={() => showToast(w.sent.replace('{count}', String(shortlist.length)))}>
              <Download size={13} aria-hidden="true" /> {w.send}
            </button>
          </div>
        )}
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
