'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, PhoneCall, PhoneIncoming, PhoneOff, PhoneOutgoing, Zap } from 'lucide-react';
import type { VoiceScenario, VoiceSkin } from '@/content/solutions/skins';
import { PhoneShell } from '@/components/prototypes/Frames';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, useBrandName, type EngineProps } from './shared';

/**
 * Voice engine (D-053): an AI phone agent. Pick a call (appointment, lead follow-up, payment reminder),
 * answer as the caller by choosing what to say, and watch the transcript, the actions the agent takes
 * and the summary that lands in the CRM. Scripted — no audio, no real call.
 */

interface Line {
  id: number;
  from: 'agent' | 'caller';
  text: string;
}

export default function VoiceEngine({ skin, slug }: EngineProps<VoiceSkin>) {
  const business = useBrandName(skin.business);
  const [scenarioId, setScenarioId] = useState(skin.scenarios[0]!.id);
  const [state, setState] = useState<'ready' | 'live' | 'ended'>('ready');
  const [turn, setTurn] = useState(0);
  const [lines, setLines] = useState<Line[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [actions, setActions] = useState<string[]>([]);
  const [seconds, setSeconds] = useState(0);
  const timers = useRef<number[]>([]);
  const listRef = useRef<HTMLOListElement>(null);
  const nextId = useRef(0);
  const scenario = skin.scenarios.find((s) => s.id === scenarioId)!;
  const fill = (text: string) => text.replaceAll('{business}', business);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [lines, speaking]);
  useEffect(() => {
    if (state !== 'live') return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [state]);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const say = (text: string, then?: () => void) => {
    setSpeaking(true);
    later(() => {
      setSpeaking(false);
      setLines((l) => [...l, { id: nextId.current++, from: 'agent', text: fill(text) }]);
      then?.();
    }, 900 + Math.min(1400, text.length * 12));
  };

  const reset = (s: VoiceScenario) => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setScenarioId(s.id);
    setState('ready');
    setTurn(0);
    setLines([]);
    setActions([]);
    setSeconds(0);
    setSpeaking(false);
  };

  const start = () => {
    setState('live');
    say(scenario.turns[0]!.agent);
  };

  const choose = (choice: NonNullable<VoiceScenario['turns'][number]['choices']>[number]) => {
    setLines((l) => [...l, { id: nextId.current++, from: 'caller', text: choice.label }]);
    const next = turn + 1;
    const after = () => {
      if (choice.action) setActions((a) => [...a, fill(choice.action!)]);
      if (next < scenario.turns.length) {
        setTurn(next);
        say(scenario.turns[next]!.agent, () => {
          if (!scenario.turns[next]!.choices?.length) later(() => setState('ended'), 900);
        });
      } else later(() => setState('ended'), 600);
    };
    if (choice.reply) say(choice.reply, after);
    else after();
  };

  const current = scenario.turns[turn];
  const waiting = state === 'live' && !speaking && current?.choices?.length && lines.at(-1)?.from === 'agent';
  const time = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <div className="proto @container">
      <div className="mb-5 flex justify-center">
        <Segmented
          label="Choose a call"
          value={scenarioId}
          onChange={(id) => reset(skin.scenarios.find((s) => s.id === id)!)}
          options={skin.scenarios.map((s) => ({ value: s.id, label: s.label }))}
        />
      </div>
      <div className="flex flex-col items-center gap-6 @2xl:flex-row @2xl:items-start @2xl:justify-center @2xl:gap-12">
        <PhoneShell dark className="@2xl:mx-0">
          <div className="flex shrink-0 flex-col items-center px-4 pb-3 pt-4 text-center">
            <span className="flex items-center gap-1.5 text-[0.66rem] text-white/70">
              {scenario.direction === 'inbound' ? <PhoneIncoming size={12} aria-hidden="true" /> : <PhoneOutgoing size={12} aria-hidden="true" />}
              {scenario.direction === 'inbound' ? 'Incoming call · answered by AI' : 'Outgoing call · placed by AI'}
            </span>
            <span className="mt-2 text-[0.95rem] font-semibold">{scenario.who}</span>
            <span className="text-[0.68rem] text-white/70">{state === 'live' ? time : state === 'ended' ? `Call ended · ${time}` : business}</span>
            <span className={cx('voice-wave mt-3', speaking && 'is-on')} aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => (
                <span key={i} style={{ animationDelay: `${(i % 6) * 90}ms` }} />
              ))}
            </span>
          </div>
          <ol ref={listRef} data-lenis-prevent aria-live="polite" aria-label="Transcript" className="ui-scroll min-h-0 flex-1 space-y-2 px-3 pb-2 text-[0.72rem] leading-snug">
            {lines.map((l) => (
              <li key={l.id} className={cx('ui-pop flex', l.from === 'caller' ? 'justify-end' : 'justify-start')}>
                <span className={cx('max-w-[88%] rounded-xl px-2.5 py-1.5', l.from === 'caller' ? 'bg-white/15' : 'bg-[var(--brand-ink)]')}>
                  <span className="mb-0.5 block text-[0.58rem] font-bold uppercase tracking-[0.08em] text-white/70">{l.from === 'agent' ? 'AI agent' : 'Caller'}</span>
                  {l.text}
                </span>
              </li>
            ))}
          </ol>
          <div className="shrink-0 px-3 pb-4">
            {state === 'ready' && (
              <button type="button" onClick={start} className="mx-auto flex items-center gap-2 rounded-full bg-[#16a34a] px-5 py-2.5 text-[0.78rem] font-semibold text-white">
                <PhoneCall size={15} aria-hidden="true" /> {scenario.direction === 'inbound' ? 'Answer the call' : 'Place the call'}
              </button>
            )}
            {waiting ? (
              <div className="ui-pop space-y-1.5" role="group" aria-label="What the caller says">
                <p className="text-center text-[0.6rem] uppercase tracking-[0.1em] text-white/60">You are the caller — choose a reply</p>
                {current!.choices!.map((c) => (
                  <button key={c.label} type="button" onClick={() => choose(c)} className="block w-full rounded-xl border border-white/25 px-3 py-2 text-left text-[0.72rem] hover:bg-white/10">
                    {c.label}
                  </button>
                ))}
              </div>
            ) : null}
            {state === 'ended' && (
              <button type="button" onClick={() => reset(scenario)} className="mx-auto flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-[0.78rem] font-semibold">
                <PhoneOff size={15} aria-hidden="true" /> Try the call again
              </button>
            )}
          </div>
        </PhoneShell>

        <div className="w-full max-w-[21rem] @2xl:pt-6">
          <p className="t-label text-fg-3">The call · {scenario.direction}</p>
          <p className="mt-2 text-[0.82rem] text-fg-2">{fill(scenario.context)}</p>
          <p className="t-label mt-5 text-fg-3">Actions taken</p>
          {actions.length ? (
            <ol className="mt-2 space-y-1.5">
              {actions.map((a) => (
                <li key={a} className="ui-pop flex items-start gap-2.5 rounded-xl border border-line bg-surface px-3 py-2 text-[0.76rem]">
                  <Zap size={14} className="mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-2 text-[0.8rem] text-fg-3">Bookings, CRM updates and messages the agent makes appear here.</p>
          )}
          {state === 'ended' && (
            <div className="ui-pop mt-4 rounded-xl border border-line bg-surface p-3 text-[0.76rem]">
              <p className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 size={14} className="ui-text-green" aria-hidden="true" /> Call summary saved to the CRM
              </p>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-fg-2">
                {scenario.summary.map((s) => (
                  <li key={s}>{fill(s)}</li>
                ))}
              </ul>
            </div>
          )}
          <AddOnStrip slug={slug} className="mt-4" />
          <p className="mt-4 text-[0.7rem] text-fg-3">Scripted for the demo, with no audio. A live agent speaks and listens in Hindi or English and follows your script and rules.</p>
        </div>
      </div>
    </div>
  );
}
