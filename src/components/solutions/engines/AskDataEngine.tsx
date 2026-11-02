'use client';

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { Database, Lock, Send, Sparkles } from 'lucide-react';
import type { AskDataSkin, AskQuestion } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { num } from '@/components/prototypes/hooks';
import { cx } from '@/lib/utils';
import { AddOnStrip, type EngineProps } from './shared';

/**
 * Ask-your-data engine (D-053): a question in plain words becomes a read-only SQL query (shown, so it can
 * be checked), then a table, a bar chart and a one-line answer. Scripted: questions are matched locally.
 */

export default function AskDataEngine({ skin, slug }: EngineProps<AskDataSkin>) {
  const questions = useMemo(() => skin.questions.map((q) => ({ ...q, re: new RegExp(q.match, 'i') })), [skin.questions]);
  const [asked, setAsked] = useState<string | null>(null);
  const [answer, setAnswer] = useState<AskQuestion | null>(null);
  const [phase, setPhase] = useState<'idle' | 'thinking' | 'sql' | 'done' | 'unknown'>('idle');
  const [typed, setTyped] = useState('');
  const [input, setInput] = useState('');
  const timers = useRef<number[]>([]);
  const inputId = useId();
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setAsked(q);
    setInput('');
    setTyped('');
    const match = questions.find((x) => x.re.test(q)) ?? null;
    setAnswer(match);
    setPhase('thinking');
    if (!match) {
      timers.current.push(window.setTimeout(() => setPhase('unknown'), 700));
      return;
    }
    timers.current.push(window.setTimeout(() => setPhase('sql'), 650));
    const chunks = Math.ceil(match.sql.length / 6);
    for (let i = 1; i <= chunks; i++) timers.current.push(window.setTimeout(() => setTyped(match.sql.slice(0, i * 6)), 650 + i * 22));
    timers.current.push(window.setTimeout(() => setPhase('done'), 750 + chunks * 22));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const max = answer?.chart ? Math.max(...answer.rows.map((r) => Number(r[answer.chart!.value]) || 0)) : 0;

  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[40rem]">
      <div className="grid h-full grid-cols-1 gap-3 p-4 @3xl:grid-cols-[13rem_minmax(0,1fr)]">
        <aside className="hidden flex-col @3xl:flex" aria-label="Data the AI can read">
          <p className="t-label flex items-center gap-1.5 text-fg-3">
            <Database size={12} aria-hidden="true" /> {skin.source}
          </p>
          <ul className="mt-2 space-y-1.5">
            {skin.tables.map((t) => (
              <li key={t.name} className="ui-panel p-2 text-[0.7rem]">
                <p className="font-mono font-semibold">{t.name}</p>
                <p className="mt-0.5 text-[0.64rem] text-fg-3">{t.columns.join(', ')}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-start gap-1.5 text-[0.66rem] text-fg-3">
            <Lock size={12} className="mt-0.5 shrink-0" aria-hidden="true" /> Read-only access. Each person sees only the data their role allows.
          </p>
          <AddOnStrip slug={slug} className="mt-auto" />
        </aside>

        <div className="flex min-h-0 flex-col">
          <form onSubmit={submit} className="flex items-center gap-2">
            <label htmlFor={inputId} className="sr-only">
              Ask a question about your data
            </label>
            <input id={inputId} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your sales, stock or customers…" className="ui-input flex-1" autoComplete="off" />
            <button type="submit" className="ui-btn">
              <Send size={13} aria-hidden="true" /> Ask
            </button>
          </form>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Try a question">
            {skin.questions.map((q) => (
              <button key={q.q} type="button" onClick={() => ask(q.q)} className={cx('ui-chip', asked === q.q ? 'ui-brand' : 'ui-grey')}>
                {q.q}
              </button>
            ))}
          </div>

          <div data-lenis-prevent className="ui-scroll mt-3 min-h-0 flex-1 space-y-2.5" aria-live="polite">
            {!asked && (
              <p className="ui-panel p-4 text-[0.8rem] text-fg-2">
                <Sparkles size={15} className="mb-1 text-[var(--brand-ink)]" aria-hidden="true" />
                Pick a question above or type your own. The AI writes the query, shows it to you, runs it read-only and answers in one line.
              </p>
            )}
            {asked && (
              <p className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[var(--brand-ink)] px-3 py-2 text-[0.78rem] text-white">{asked}</p>
            )}
            {phase === 'thinking' && (
              <p className="ui-typing rounded-xl bg-white px-3 py-2.5">
                <span className="sr-only">Working…</span>
                <span />
                <span />
                <span />
              </p>
            )}
            {phase === 'unknown' && (
              <p className="ui-pop ui-panel p-3 text-[0.78rem] text-fg-2">{skin.fallback}</p>
            )}
            {answer && (phase === 'sql' || phase === 'done') && (
              <div className="ui-panel ui-pop overflow-hidden">
                <p className="border-b border-line px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.08em] text-fg-3">Query (read-only)</p>
                <pre className="overflow-x-auto whitespace-pre-wrap bg-[#0e0e12] px-3 py-2.5 font-mono text-[0.68rem] leading-relaxed text-[#e5e7eb]">{phase === 'done' ? answer.sql : typed}</pre>
              </div>
            )}
            {answer && phase === 'done' && (
              <>
                <p className="ui-pop rounded-xl border-l-4 border-[var(--brand)] bg-white px-3 py-2.5 text-[0.82rem] font-semibold">{answer.answer}</p>
                <div className="ui-pop grid gap-2.5 @2xl:grid-cols-2">
                  <div className="ui-panel overflow-x-auto">
                    <table className="w-full text-left text-[0.72rem]">
                      <thead>
                        <tr className="border-b border-line text-[0.64rem] uppercase tracking-[0.06em] text-fg-3">
                          {answer.columns.map((c, i) => (
                            <th key={c} scope="col" className={cx('px-3 py-1.5 font-semibold', i > 0 && 'text-right')}>
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {answer.rows.map((r, i) => (
                          <tr key={i} className="border-b border-line last:border-0">
                            {r.map((v, j) => (
                              <td key={j} className={cx('px-3 py-1.5', j > 0 ? 'text-right tabular-nums' : 'font-semibold')}>
                                {typeof v === 'number' ? num(v) : v}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {answer.chart && (
                    <figure className="ui-panel p-3" aria-label={`Chart of ${answer.columns[answer.chart.value]}`}>
                      <ul className="space-y-1.5">
                        {answer.rows.map((r, i) => {
                          const v = Number(r[answer.chart!.value]) || 0;
                          return (
                            <li key={i} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-2 text-[0.68rem]">
                              <span className="truncate">{r[answer.chart!.label]}</span>
                              <span className="ui-bar !h-3">
                                <span style={{ width: `${max ? (v / max) * 100 : 0}%` }} />
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                      <figcaption className="mt-2 text-[0.64rem] text-fg-3">{answer.columns[answer.chart.value]}</figcaption>
                    </figure>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}
