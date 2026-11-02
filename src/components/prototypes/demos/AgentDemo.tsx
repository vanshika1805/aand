'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, BookOpen, Bot, CheckCheck, Headset, Send, ShieldCheck, Wrench } from 'lucide-react';
import { PhoneShell } from '../Frames';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/**
 * WhatsApp AI Sales & Support Agent (D-050). A scripted demo: messages are matched to intents
 * locally, so it is instant and free to run. The trace shows what a real agent does — intent,
 * tool calls, grounding sources, guardrails — for every reply.
 */

interface Step {
  icon: 'intent' | 'tool' | 'source' | 'guard' | 'handoff';
  text: string;
}

interface Intent {
  id: string;
  match: RegExp;
  confidence: number;
  steps: Step[];
  reply: string;
  quick?: string[];
  handoff?: boolean;
}

const INTENTS: Intent[] = [
  {
    id: 'start_return',
    match: /(yes|start|open).*(return|replace)|start a return/i,
    confidence: 0.95,
    steps: [
      { icon: 'tool', text: 'tickets.create({ type: "return", order: "#1043" }) → RT-2291' },
      { icon: 'source', text: 'Returns policy §3 — pickup within 48 h' },
    ],
    reply: 'Done — return request **RT-2291** is open for order #1043. A pickup slot will be shared here on WhatsApp within 24 hours.',
    quick: ['Where is my order #1043?', 'Talk to a person'],
  },
  {
    id: 'order_status',
    match: /order|track|deliver|parcel|where.*(is|my)|#?\b1043\b/i,
    confidence: 0.97,
    steps: [
      { icon: 'tool', text: 'orders.lookup("#1043") → out for delivery' },
      { icon: 'source', text: 'Order system · courier API' },
    ],
    reply: 'Order **#1043** (Boom X2 earbuds) is **out for delivery today** — expected by 7 pm. I’ll message you here when it’s delivered.',
    quick: ['Return policy?', 'Gym earbuds under ₹3,000?'],
  },
  {
    id: 'returns',
    match: /return|refund|replace|exchange|warranty/i,
    confidence: 0.93,
    steps: [
      { icon: 'source', text: 'Returns policy §2 — 7 days, unused' },
      { icon: 'source', text: 'Warranty §1 — 1 year, replacement' },
    ],
    reply: 'You can return any **unused** product within **7 days** of delivery for a full refund. If earbuds develop a fault, they’re **replaced** under the 1-year warranty. Shall I start a return for order #1043?',
    quick: ['Yes, start a return', 'No thanks'],
  },
  {
    id: 'compare',
    match: /compare|difference|vs|versus|better/i,
    confidence: 0.9,
    steps: [
      { icon: 'tool', text: 'catalogue.get(["boom-sport", "boom-x2"])' },
      { icon: 'source', text: 'Catalogue · spec sheets' },
    ],
    reply: '**Boom Sport** (₹2,499): sweat-proof IPX5, ear hooks, 30 h battery — made for workouts.\n**Boom X2** (₹3,299): noise cancellation, better calls, 24 h battery — made for commutes.\nFor the gym, Sport wins.',
    quick: ['Talk to a person', 'Where is my order #1043?'],
  },
  {
    id: 'recommend',
    match: /earbud|headphone|gym|workout|run|recommend|suggest|which|best|buy/i,
    confidence: 0.92,
    steps: [
      { icon: 'tool', text: 'catalogue.search({ use: "gym", budget: 3000 })' },
      { icon: 'source', text: 'Catalogue · Boom Sport, Boom X2' },
    ],
    reply: 'For the gym I’d pick **Boom Sport** (₹2,499): sweat-proof, ear hooks so they stay put, 30-hour battery. If you want noise cancellation, **Boom X2** (₹3,299) is the step up.',
    quick: ['Compare the two', 'Talk to a person'],
  },
  {
    id: 'payments',
    match: /cod|cash|upi|pay|emi|discount|coupon|offer/i,
    confidence: 0.91,
    steps: [{ icon: 'source', text: 'Payments FAQ — UPI, cards, COD up to ₹5,000' }],
    reply: 'You can pay by **UPI, card or cash on delivery** (COD on orders up to ₹5,000). Cash orders are confirmed with a quick OTP here on WhatsApp.',
    quick: ['Gym earbuds under ₹3,000?', 'Talk to a person'],
  },
  {
    id: 'human',
    match: /human|person|someone|agent|call me|talk|executive|support team/i,
    confidence: 0.99,
    handoff: true,
    steps: [
      { icon: 'handoff', text: 'Handoff → support inbox (Riya, online)' },
      { icon: 'tool', text: 'crm.note(summary of this chat)' },
    ],
    reply: 'Sure — connecting you with **Riya** from our team. I’ve shared a summary of this chat, so you won’t have to repeat yourself.',
  },
  {
    id: 'greeting',
    match: /^(hi|hello|hey|namaste|hii+|good (morning|evening))\b/i,
    confidence: 0.98,
    steps: [{ icon: 'source', text: 'Greeting · business hours not needed, agent is 24×7' }],
    reply: 'Hi! I’m the **yourstore** assistant. I can track an order, help with returns or find the right product. What do you need?',
    quick: ['Where is my order #1043?', 'Gym earbuds under ₹3,000?'],
  },
  {
    id: 'no_thanks',
    match: /^(no|nope|no thanks|thanks|thank you|ok|okay)\b/i,
    confidence: 0.9,
    steps: [{ icon: 'intent', text: 'Conversation closing' }],
    reply: 'Happy to help! Message here any time — day or night.',
    quick: ['Gym earbuds under ₹3,000?'],
  },
];

const FALLBACK: Intent = {
  id: 'unknown',
  match: /.^/,
  confidence: 0.41,
  steps: [
    { icon: 'guard', text: 'No source above the 0.7 threshold — don’t guess' },
    { icon: 'handoff', text: 'Offer a person instead' },
  ],
  reply: 'I’m not sure about that one, and I don’t want to guess. Shall I connect you with someone from the team?',
  quick: ['Talk to a person', 'Where is my order #1043?'],
};

const START_QUICK = ['Where is my order #1043?', 'Gym earbuds under ₹3,000?', 'Return policy?', 'Talk to a person'];

interface Msg {
  id: number;
  from: 'user' | 'bot' | 'human';
  text: string;
}

interface Trace {
  question: string;
  intent: string;
  confidence: number;
  steps: Step[];
}

const STEP_ICON = { intent: Bot, tool: Wrench, source: BookOpen, guard: ShieldCheck, handoff: Headset };

function rich(text: string) {
  return text.split('\n').map((line, li) => (
    <span key={li} className="block">
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part))}
    </span>
  ));
}

export default function AgentDemo({ compact = false }: DemoProps) {
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: 'bot', text: 'Hi! I’m the **yourstore** assistant — ask me about orders, returns or products.' }]);
  const [quick, setQuick] = useState(START_QUICK);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [trace, setTrace] = useState<Trace | null>(null);
  const [handedOff, setHandedOff] = useState(false);
  const timers = useRef<number[]>([]);
  const listRef = useRef<HTMLOListElement>(null);
  const nextId = useRef(1);
  const inputId = useId();

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    const intent = handedOff ? null : (INTENTS.find((i) => i.match.test(q)) ?? FALLBACK);
    setMsgs((m) => [...m, { id: nextId.current++, from: 'user', text: q }]);
    setInput('');
    setQuick([]);
    setTyping(true);

    if (!intent) {
      later(() => {
        setTyping(false);
        setMsgs((m) => [...m, { id: nextId.current++, from: 'human', text: 'Got it — I’m on it and will reply in a minute. (In the full product your team answers from a shared inbox.)' }]);
      }, 900);
      return;
    }

    setTrace({ question: q, intent: intent.id, confidence: intent.confidence, steps: [] });
    intent.steps.forEach((step, i) => later(() => setTrace((t) => (t ? { ...t, steps: [...t.steps, step] } : t)), 300 + i * 320));
    const answerAt = 400 + intent.steps.length * 320;
    later(() => {
      setTrace((t) => (t ? { ...t, steps: [...t.steps, { icon: 'guard', text: 'Guardrails: grounded ✓ · no invented prices ✓ · phone masked ✓' }] } : t));
      setTyping(false);
      setMsgs((m) => [...m, { id: nextId.current++, from: 'bot', text: intent.reply }]);
      setQuick(intent.quick ?? []);
      if (intent.handoff) {
        setHandedOff(true);
        later(() => setTyping(true), 900);
        later(() => {
          setTyping(false);
          setMsgs((m) => [
            ...m,
            { id: nextId.current++, from: 'human', text: 'Hi, I’m Riya 👋 I can see you’re choosing gym earbuds — happy to help. Want me to hold a Boom Sport for you?' },
          ]);
        }, 2600);
      }
    }, answerAt);
  };

  const restart = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setMsgs((m) => m.slice(0, 1));
    setQuick(START_QUICK);
    setTyping(false);
    setTrace(null);
    setHandedOff(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className="proto @container">
      <div className={cx('flex flex-col items-center gap-6 @2xl:flex-row @2xl:items-start @2xl:justify-center', compact ? '@2xl:gap-8' : '@2xl:gap-12')}>
        <PhoneShell className={cx('@2xl:mx-0', compact && 'max-w-[18.5rem]')}>
          <div className="flex shrink-0 items-center gap-2 bg-[#075e54] px-3 py-2 text-white">
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="grid size-8 place-items-center rounded-full bg-white/15 text-[0.62rem] font-bold" aria-hidden="true">
              ys
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.78rem] font-semibold">yourstore</span>
              <span className="block text-[0.62rem] text-white/80">{handedOff ? 'Riya · support team' : typing ? 'typing…' : 'AI assistant · replies instantly'}</span>
            </span>
          </div>
          <ol
            ref={listRef}
            data-lenis-prevent
            aria-live="polite"
            aria-label="Chat"
            className="ui-scroll flex-1 space-y-1.5 bg-[#efeae2] px-2.5 py-3 text-[0.74rem] leading-snug"
          >
            {msgs.map((msg) => (
              <li key={msg.id} className={cx('ui-pop flex', msg.from === 'user' ? 'justify-end' : 'justify-start')}>
                <span
                  className={cx(
                    'max-w-[85%] rounded-xl px-2.5 py-1.5 shadow-[0_1px_0_rgb(0_0_0/0.08)]',
                    msg.from === 'user' ? 'rounded-tr-sm bg-[#d9fdd3]' : 'rounded-tl-sm bg-white',
                  )}
                >
                  {msg.from === 'human' && <span className="mb-0.5 block text-[0.62rem] font-bold text-[#0f766e]">Riya · team</span>}
                  {rich(msg.text)}
                  {msg.from === 'user' && <CheckCheck size={12} className="ml-auto mt-0.5 text-[#0284c7]" aria-hidden="true" />}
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
            <div data-lenis-prevent className="ui-scroll flex shrink-0 gap-1.5 bg-[#efeae2] px-2.5 pb-2" role="group" aria-label="Suggested questions">
              {quick.map((q) => (
                <button key={q} type="button" className="shrink-0 rounded-full border border-[#075e54]/30 bg-white px-2.5 py-1 text-[0.66rem] font-semibold text-[#075e54]" onClick={() => ask(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={submit} className="flex shrink-0 items-center gap-1.5 bg-[#efeae2] px-2 pb-3">
            <label className="sr-only" htmlFor={inputId}>
              Message
            </label>
            <input
              id={inputId}
              className="min-w-0 flex-1 rounded-full bg-white px-3 py-2 text-[0.74rem] outline-none focus-visible:ring-2 focus-visible:ring-[#075e54]"
              placeholder="Type a message"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
            />
            <button type="submit" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#075e54] text-white" aria-label="Send">
              <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </PhoneShell>

        <div className="w-full max-w-[21rem] @2xl:pt-6">
          <p className="t-label text-fg-3">Behind the scenes · simulated</p>
          {trace ? (
            <div key={trace.question} className="ui-pop mt-4 space-y-2.5">
              <p className="rounded-xl bg-surface-2 px-3 py-2 text-[0.78rem]">
                <span className="text-fg-3">Customer asked </span>“{trace.question}”
              </p>
              <p className="flex items-center justify-between rounded-xl border border-line bg-surface px-3 py-2 text-[0.78rem]">
                <span>
                  Intent <strong className="font-mono">{trace.intent}</strong>
                </span>
                <span className={cx('ui-chip', trace.confidence >= 0.7 ? 'ui-green' : 'ui-amber')}>{Math.round(trace.confidence * 100)}% sure</span>
              </p>
              <ol className="space-y-2">
                {trace.steps.map((s, i) => {
                  const Icon = STEP_ICON[s.icon];
                  return (
                    <li key={i} className="ui-pop flex items-start gap-2.5 rounded-xl border border-line bg-surface px-3 py-2 text-[0.76rem]">
                      <Icon size={14} className="mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
                      <span className={s.icon === 'tool' ? 'font-mono text-[0.7rem]' : undefined}>{s.text}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : (
            <p className="mt-4 text-[0.85rem] text-fg-2">Ask something on the phone. Each step the agent takes — the intent it detects, the tools it calls and the sources it answers from — appears here.</p>
          )}
          <p className="mt-5 text-[0.72rem] text-fg-3">Scripted for the demo. A live agent answers from your own policies, catalogue and order system.</p>
          {msgs.length > 1 && (
            <button type="button" className="ui-link mt-3 text-[0.78rem]" onClick={restart}>
              Start the chat again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
