'use client';

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { BookOpen, Bot, FileText, Headset, MessageSquare, Send, ShieldCheck, UserRoundCheck, Wrench, X } from 'lucide-react';
import type { ChatIntent, ChatSkin, ChatStep } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { cx } from '@/lib/utils';
import { AddOnStrip, useBrandName, type EngineProps } from './shared';

/**
 * Chat engine (D-053): a scripted AI assistant — a chat bubble on a website (lead capture, booking) or an
 * internal assistant that answers from a list of documents. Typed messages are matched to intents locally
 * (instant, free, the same for everyone); the side panel shows what a real agent does for each reply.
 */

interface Msg {
  id: number;
  from: 'user' | 'bot' | 'human';
  text: string;
}

const STEP_ICON = { intent: Bot, tool: Wrench, source: BookOpen, guard: ShieldCheck, handoff: Headset };

function rich(text: string) {
  return text.split('\n').map((line, li) => (
    <span key={li} className="block">
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part))}
    </span>
  ));
}

export default function ChatEngine({ skin, slug }: EngineProps<ChatSkin>) {
  const brand = useBrandName(skin.site?.brand ?? skin.assistant);
  const intents = useMemo(() => skin.intents.map((i) => ({ ...i, re: new RegExp(i.match, 'i') })), [skin.intents]);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: 'bot', text: skin.greeting }]);
  const [quick, setQuick] = useState(skin.start);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [trace, setTrace] = useState<{ q: string; intent: ChatIntent; steps: ChatStep[] } | null>(null);
  const [captured, setCaptured] = useState<{ label: string; value: string }[]>([]);
  const [handedOff, setHandedOff] = useState(false);
  const [widgetOpen, setWidgetOpen] = useState(true);
  const timers = useRef<number[]>([]);
  const listRef = useRef<HTMLOListElement>(null);
  const nextId = useRef(1);
  const inputId = useId();

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { id: nextId.current++, from: 'user', text: q }]);
    setInput('');
    setQuick([]);
    setTyping(true);
    if (handedOff) {
      later(() => {
        setTyping(false);
        setMsgs((m) => [...m, { id: nextId.current++, from: 'human', text: 'Noted — I’ll come back to you on this shortly.' }]);
      }, 900);
      return;
    }
    const intent = intents.find((i) => i.re.test(q)) ?? skin.fallback;
    setTrace({ q, intent, steps: [] });
    intent.steps.forEach((step, i) => later(() => setTrace((t) => (t ? { ...t, steps: [...t.steps, step] } : t)), 300 + i * 320));
    later(
      () => {
        setTrace((t) => (t ? { ...t, steps: [...t.steps, { icon: 'guard', text: 'Guardrails: grounded in your content ✓ · nothing invented ✓' }] } : t));
        setTyping(false);
        setMsgs((m) => [...m, { id: nextId.current++, from: 'bot', text: intent.reply }]);
        setQuick(intent.quick ?? []);
        if (intent.capture) setCaptured((c) => [...c.filter((x) => !intent.capture!.some((n) => n.label === x.label)), ...intent.capture!]);
        if (intent.handoff) {
          setHandedOff(true);
          later(() => setTyping(true), 900);
          later(() => {
            setTyping(false);
            setMsgs((m) => [...m, { id: nextId.current++, from: 'human', text: skin.human.reply }]);
          }, 2600);
        }
      },
      400 + intent.steps.length * 320,
    );
  };

  const restart = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setMsgs((m) => m.slice(0, 1));
    setQuick(skin.start);
    setTyping(false);
    setTrace(null);
    setCaptured([]);
    setHandedOff(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const chat = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center gap-2 bg-[var(--brand-ink)] px-3 py-2.5 text-white">
        <span className="grid size-8 place-items-center rounded-full bg-white/15" aria-hidden="true">
          <Bot size={16} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.8rem] font-semibold">{skin.mode === 'widget' ? `${brand} assistant` : skin.assistant}</span>
          <span className="block text-[0.62rem] text-white/80">{handedOff ? `${skin.human.name} · team` : typing ? 'typing…' : 'AI · replies instantly'}</span>
        </span>
        {skin.mode === 'widget' && (
          <button type="button" className="grid size-7 place-items-center rounded-full hover:bg-white/15" aria-label="Minimise chat" onClick={() => setWidgetOpen(false)}>
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>
      <ol ref={listRef} data-lenis-prevent aria-live="polite" aria-label="Chat" className="ui-scroll min-h-0 flex-1 space-y-1.5 bg-surface-2/60 px-2.5 py-3 text-[0.75rem] leading-snug">
        {msgs.map((msg) => (
          <li key={msg.id} className={cx('ui-pop flex', msg.from === 'user' ? 'justify-end' : 'justify-start')}>
            <span
              className={cx(
                'max-w-[86%] rounded-xl px-2.5 py-1.5 shadow-[0_1px_0_rgb(0_0_0/0.06)]',
                msg.from === 'user' ? 'rounded-tr-sm bg-[var(--brand-ink)] text-white' : 'rounded-tl-sm bg-white',
              )}
            >
              {msg.from === 'human' && <span className="mb-0.5 block text-[0.62rem] font-bold text-[var(--brand-ink)]">{skin.human.name} · team</span>}
              {rich(msg.text)}
            </span>
          </li>
        ))}
        {typing && (
          <li className="flex">
            <span className="ui-typing rounded-xl rounded-tl-sm bg-white px-3 py-2.5">
              <span className="sr-only">Typing…</span>
              <span />
              <span />
              <span />
            </span>
          </li>
        )}
      </ol>
      {quick.length > 0 && (
        <div data-lenis-prevent className="ui-scroll flex shrink-0 gap-1.5 bg-surface-2/60 px-2.5 pb-2" role="group" aria-label="Suggested questions">
          {quick.map((q) => (
            <button key={q} type="button" className="shrink-0 rounded-full border border-[var(--brand-ink)]/30 bg-white px-2.5 py-1 text-[0.66rem] font-semibold text-[var(--brand-ink)]" onClick={() => ask(q)}>
              {q}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={submit} className="flex shrink-0 items-center gap-1.5 border-t border-line bg-white px-2 py-2">
        <label className="sr-only" htmlFor={inputId}>
          Message
        </label>
        <input
          id={inputId}
          className="ui-input min-w-0 flex-1 !rounded-full"
          placeholder={skin.mode === 'widget' ? 'Ask us anything' : 'Ask a question'}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
        />
        <button type="submit" className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--brand-ink)] text-white" aria-label="Send">
          <Send size={15} aria-hidden="true" />
        </button>
      </form>
    </div>
  );

  const panel = (
    <div className="flex min-h-0 flex-col">
      <p className="t-label text-fg-3">Behind the scenes · simulated</p>
      {trace ? (
        <div key={trace.q} className="ui-pop mt-3 space-y-2">
          <p className="rounded-xl bg-surface-2 px-3 py-2 text-[0.76rem]">
            <span className="text-fg-3">Asked </span>“{trace.q}”
          </p>
          <p className="flex items-center justify-between rounded-xl border border-line bg-surface px-3 py-2 text-[0.76rem]">
            <span>
              Intent <strong className="font-mono">{trace.intent.id}</strong>
            </span>
            <span className={cx('ui-chip', trace.intent.confidence >= 0.7 ? 'ui-green' : 'ui-amber')}>{Math.round(trace.intent.confidence * 100)}% sure</span>
          </p>
          <ol className="space-y-1.5">
            {trace.steps.map((s, i) => {
              const Icon = STEP_ICON[s.icon];
              return (
                <li key={i} className="ui-pop flex items-start gap-2.5 rounded-xl border border-line bg-surface px-3 py-2 text-[0.74rem]">
                  <Icon size={14} className="mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
                  <span className={s.icon === 'tool' ? 'font-mono text-[0.68rem]' : undefined}>{s.text}</span>
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <p className="mt-3 text-[0.8rem] text-fg-2">Ask something. Each step the assistant takes — the intent, the tools it calls and the sources it answers from — appears here.</p>
      )}
      {captured.length > 0 && (
        <div className="ui-pop mt-3 rounded-xl border border-line bg-surface p-3 text-[0.74rem]">
          <p className="flex items-center gap-1.5 font-semibold">
            <UserRoundCheck size={14} className="text-[var(--brand-ink)]" aria-hidden="true" /> {skin.captureLabel ?? 'Saved to your CRM'}
          </p>
          <dl className="mt-1.5 grid grid-cols-2 gap-1">
            {captured.map((c) => (
              <div key={c.label}>
                <dt className="text-fg-3">{c.label}</dt>
                <dd className="font-semibold">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <AddOnStrip slug={slug} className="mt-3" />
      {msgs.length > 1 && (
        <button type="button" className="ui-link mt-3 self-start text-[0.76rem]" onClick={restart}>
          Start again
        </button>
      )}
    </div>
  );

  if (skin.mode === 'assistant') {
    return (
      <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[38rem]">
        <div className="grid h-full grid-cols-1 gap-3 p-3 @3xl:grid-cols-[13rem_minmax(0,1fr)_15rem]">
          <aside className="hidden flex-col @3xl:flex" aria-label="Documents">
            <p className="t-label text-fg-3">Answers come from</p>
            <ul className="mt-2 space-y-1.5">
              {(skin.docs ?? []).map((d) => (
                <li key={d.title} className="ui-panel flex items-start gap-2 p-2 text-[0.72rem]">
                  <FileText size={14} className="mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{d.title}</span>
                    <span className="block text-[0.62rem] text-fg-3">
                      {d.pages} pages · updated {d.updated}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.64rem] text-fg-3">{skin.docsNote ?? 'Only staff with access to a document get answers from it.'}</p>
          </aside>
          <div className="ui-panel min-h-0 overflow-hidden">{chat}</div>
          <div className="hidden min-h-0 @3xl:flex">{panel}</div>
        </div>
      </WindowFrame>
    );
  }

  // Website widget
  return (
    <WindowFrame address={skin.address} bodyClassName="proto h-[38rem] bg-white">
      <div className="grid h-full grid-cols-1 @3xl:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="relative min-h-0 overflow-hidden">
          <div aria-hidden="true" className="chat-site h-full p-6">
            <p className="text-[0.85rem] font-[800]">{brand}</p>
            <p className="mt-8 max-w-[18rem] text-[1.35rem] font-[850] leading-tight tracking-[-0.03em]">{skin.site?.title}</p>
            <p className="mt-3 max-w-[20rem] text-[0.78rem] text-fg-2">{skin.site?.text}</p>
            <span className="mt-4 inline-block rounded-full bg-[var(--brand-ink)] px-3 py-1.5 text-[0.7rem] font-semibold text-white">{skin.site?.cta ?? 'Enquire now'}</span>
            <div className="mt-8 grid max-w-[22rem] grid-cols-3 gap-2">
              <span className="ui-skel h-16 rounded-lg" />
              <span className="ui-skel h-16 rounded-lg" />
              <span className="ui-skel h-16 rounded-lg" />
            </div>
          </div>
          {widgetOpen ? (
            <div className="ui-pop absolute bottom-3 right-3 top-3 flex w-[min(20rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-lg)]">{chat}</div>
          ) : (
            <button
              type="button"
              onClick={() => setWidgetOpen(true)}
              className="ui-pop absolute bottom-4 right-4 grid size-12 place-items-center rounded-full bg-[var(--brand-ink)] text-white shadow-[var(--shadow-lg)]"
              aria-label="Open chat"
            >
              <MessageSquare size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="hidden min-h-0 border-l border-line bg-bg p-3 @3xl:flex">{panel}</div>
      </div>
    </WindowFrame>
  );
}
