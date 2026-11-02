'use client';

import { useState, type DragEvent } from 'react';
import { m } from 'motion/react';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { CheckCircle2, ChevronLeft, ChevronRight, FileText, MessageCircle, Phone, Plus, UserRound, X } from 'lucide-react';
import type { PipelineCard, PipelineSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { inr, useToast } from '@/components/prototypes/hooks';
import { DemoToast, Kpi, Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, Initials, toneClass, useBrandName, type EngineProps } from './shared';

/**
 * Pipeline engine (D-053): a kanban of leads, tickets, jobs or samples. Drag cards (or use the arrows),
 * open one for its timeline and actions, and simulate a new arrival that is assigned automatically.
 */

const ACTION_ICON = { message: MessageCircle, phone: Phone, check: CheckCircle2, file: FileText, user: UserRound } as const;

export default function PipelineEngine({ skin, slug }: EngineProps<PipelineSkin>) {
  const org = useBrandName('');
  const [cards, setCards] = useState(skin.cards);
  const [tag, setTag] = useState('all');
  const [open, setOpen] = useState<string | null>(null);
  const [arrivals, setArrivals] = useState(0);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [toast, showToast] = useToast();

  const [one, many] = skin.noun;
  const money = (v: number) => (skin.value?.format === 'lakh' ? (v >= 100 ? `₹${(v / 100).toFixed(2)} Cr` : `₹${v} L`) : inr(v));
  const shown = tag === 'all' ? cards : cards.filter((c) => c.tag === tag);
  const openCards = shown.filter((c) => c.stage !== skin.doneStage);
  const overdue = openCards.filter((c) => c.due < 0).length;
  const done = shown.filter((c) => c.stage === skin.doneStage);
  const current = cards.find((c) => c.id === open) ?? null;
  const stageLabel = (id: string) => skin.stages.find((s) => s.id === id)!.label;
  const tagTone = (t: string) => skin.tags.find((x) => x.label === t)?.tone ?? 'grey';

  const dueText = (c: PipelineCard) => {
    if (c.stage === skin.doneStage) return { text: 'Closed', tone: 'ui-green' };
    if (c.due < 0) return { text: `${skin.overdueLabel} ${-c.due}${skin.dueUnit}`, tone: 'ui-red' };
    if (c.due === 0) return { text: 'Due now', tone: 'ui-amber' };
    return { text: `In ${c.due}${skin.dueUnit}`, tone: 'ui-grey' };
  };

  const update = (id: string, patch: (c: PipelineCard) => Partial<PipelineCard>) => setCards((all) => all.map((c) => (c.id === id ? { ...c, ...patch(c) } : c)));

  const move = (id: string, to: string, message?: string) => {
    const card = cards.find((c) => c.id === id);
    if (!card || card.stage === to) return;
    update(id, (c) => ({ stage: to, due: to === skin.doneStage ? 0 : Math.max(c.due, 1), log: [...c.log, `Moved to ${stageLabel(to)}`] }));
    showToast(message ?? (to === skin.doneStage ? `${card.title} closed.` : `${card.title} moved to ${stageLabel(to)}.`));
  };

  const step = (card: PipelineCard, dir: -1 | 1) => {
    const i = skin.stages.findIndex((s) => s.id === card.stage) + dir;
    if (i >= 0 && i < skin.stages.length) move(card.id, skin.stages[i]!.id);
  };

  const arrive = () => {
    const next = skin.incoming[arrivals % skin.incoming.length]!;
    const owner = skin.owners[(cards.length + arrivals) % skin.owners.length]!;
    const card: PipelineCard = {
      ...next,
      id: `${next.id}-${arrivals}`,
      owner,
      stage: skin.stages[0]!.id,
      due: 1,
      log: [`New ${one} · ${next.tag}`, `Auto-assigned to ${owner}`],
    };
    setCards((all) => [card, ...all]);
    setArrivals((n) => n + 1);
    setTag('all');
    showToast(`New ${one}: ${next.title} — auto-assigned to ${owner}.`);
  };

  const onDrop = (e: DragEvent, stage: string) => {
    e.preventDefault();
    setDragOver(null);
    const id = e.dataTransfer.getData('text/plain');
    if (id) move(id, stage);
  };

  return (
    <MotionProvider>
      <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[40rem]">
        <div className="flex h-full flex-col p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[0.95rem] font-[800]">
                {skin.title}
                {org && <span className="font-semibold text-fg-3"> · {org}</span>}
              </h3>
              <p className="text-[0.72rem] text-fg-3">{skin.hint}</p>
            </div>
            <button type="button" className="ui-btn" onClick={arrive}>
              <Plus size={14} aria-hidden="true" /> {skin.newLabel}
            </button>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Kpi
              label={skin.value ? skin.value.label : `Open ${many}`}
              value={skin.value ? money(openCards.reduce((s, c) => s + (c.value ?? 0), 0)) : openCards.length}
            />
            <Kpi label={`${skin.overdueLabel} ${many}`} value={overdue} tone={overdue ? 'red' : 'green'} />
            <Kpi label={`Closed ${many}`} value={skin.value ? money(done.reduce((s, c) => s + (c.value ?? 0), 0)) : done.length} tone="green" />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <Segmented
              className="max-w-full overflow-x-auto"
              label="Filter"
              value={tag}
              onChange={setTag}
              options={[{ value: 'all', label: 'All' }, ...skin.tags.map((t) => ({ value: t.label, label: t.label }))]}
            />
            <AddOnStrip slug={slug} />
          </div>

          <div className="relative mt-3 min-h-0 flex-1">
            <div data-lenis-prevent className="ui-scroll grid h-full auto-cols-[minmax(10.5rem,1fr)] grid-flow-col gap-2 pb-1">
              {skin.stages.map((stage) => {
                const list = shown.filter((c) => c.stage === stage.id).sort((a, b) => a.due - b.due);
                return (
                  <section
                    key={stage.id}
                    aria-label={`${stage.label}: ${list.length} ${list.length === 1 ? one : many}`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(stage.id);
                    }}
                    onDragLeave={() => setDragOver((s) => (s === stage.id ? null : s))}
                    onDrop={(e) => onDrop(e, stage.id)}
                    className={cx('flex min-h-0 flex-col rounded-xl bg-surface-2/70 p-2 transition-colors', dragOver === stage.id && 'ui-drop')}
                  >
                    <h4 className="px-1 pb-2">
                      <span className="block text-[0.72rem] font-[750] uppercase tracking-[0.06em] text-fg-2">{stage.label}</span>
                      <span className="block text-[0.68rem] font-medium tabular-nums text-fg-3">
                        {list.length} {list.length === 1 ? one : many}
                        {skin.value && ` · ${money(list.reduce((s, c) => s + (c.value ?? 0), 0))}`}
                      </span>
                    </h4>
                    <ul data-lenis-prevent className="ui-scroll -mx-0.5 flex-1 space-y-2 px-0.5">
                      {list.map((card) => {
                        const due = dueText(card);
                        return (
                          <m.li key={card.id} layoutId={card.id} transition={{ type: 'spring', stiffness: 420, damping: 38 }}>
                            <div
                              draggable
                              onDragStart={(e) => {
                                e.dataTransfer.setData('text/plain', card.id);
                                e.dataTransfer.effectAllowed = 'move';
                              }}
                              className={cx('ui-panel cursor-grab p-2.5 active:cursor-grabbing', open === card.id && 'ring-2 ring-[var(--brand)]')}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <button type="button" className="min-w-0 text-left" onClick={() => setOpen(card.id)}>
                                  <span className="block truncate font-semibold hover:underline">{card.title}</span>
                                  <span className="block truncate text-[0.7rem] text-fg-3">{card.subtitle}</span>
                                </button>
                                <Initials text={card.owner} />
                              </div>
                              <div className="mt-2 flex flex-wrap items-center gap-1">
                                <span className={cx('ui-chip', toneClass(tagTone(card.tag)))}>{card.tag}</span>
                                {card.priority && <span className={cx('ui-chip', card.priority === 'High' ? 'ui-red' : card.priority === 'Medium' ? 'ui-amber' : 'ui-grey')}>{card.priority}</span>}
                                <span className={cx('ui-chip', due.tone)}>{due.text}</span>
                              </div>
                              <div className="mt-2 flex items-center justify-between">
                                <span className="font-[750] tabular-nums">{card.value !== undefined ? money(card.value) : ''}</span>
                                <span className="flex gap-0.5">
                                  <button type="button" className="ui-icon-btn !size-6" aria-label={`Move ${card.title} back`} disabled={card.stage === skin.stages[0]!.id} onClick={() => step(card, -1)}>
                                    <ChevronLeft size={14} aria-hidden="true" />
                                  </button>
                                  <button type="button" className="ui-icon-btn !size-6" aria-label={`Move ${card.title} forward`} disabled={card.stage === skin.doneStage} onClick={() => step(card, 1)}>
                                    <ChevronRight size={14} aria-hidden="true" />
                                  </button>
                                </span>
                              </div>
                            </div>
                          </m.li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>

            {current && (
              <aside className="ui-pop ui-panel absolute inset-y-0 right-0 z-10 flex w-[min(19rem,100%)] flex-col p-3.5 shadow-[var(--shadow-lg)]" aria-label={`${one}: ${current.title}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[0.95rem] font-[800]">{current.title}</p>
                    <p className="text-[0.72rem] text-fg-3">{current.subtitle}</p>
                  </div>
                  <button type="button" className="ui-icon-btn" aria-label="Close" onClick={() => setOpen(null)}>
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-[0.72rem]">
                  {[
                    ...(current.value !== undefined ? [['Value', money(current.value)]] : []),
                    ['Channel', current.tag],
                    ['Owner', current.owner],
                    ['Stage', stageLabel(current.stage)],
                    ['Due', dueText(current).text],
                    ...(current.priority ? [['Priority', current.priority]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-bg px-2 py-1.5">
                      <dt className="text-fg-3">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {skin.actions.map((a, i) => {
                    const Icon = ACTION_ICON[a.icon];
                    if (a.toStage && current.stage === a.toStage) return null;
                    return (
                      <button
                        key={a.label}
                        type="button"
                        className={cx('ui-btn', i > 0 && 'ui-btn-ghost')}
                        onClick={() => {
                          update(current.id, (c) => ({ due: a.due ?? c.due, log: [...c.log, a.log] }));
                          if (a.toStage) move(current.id, a.toStage, a.toast.replace('{name}', current.title));
                          else showToast(a.toast.replace('{name}', current.title));
                        }}
                      >
                        <Icon size={13} aria-hidden="true" /> {a.label}
                      </button>
                    );
                  })}
                </div>
                <h5 className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-fg-3">Timeline</h5>
                <ol data-lenis-prevent className="ui-scroll mt-2 flex-1 space-y-2 border-l border-line pl-3 text-[0.74rem]">
                  {[...current.log].reverse().map((entry, i) => (
                    <li key={`${entry}-${i}`} className={cx('relative', i === 0 && 'ui-pop')}>
                      <span aria-hidden="true" className="absolute -left-[1.06rem] top-1.5 size-2 rounded-full bg-[var(--brand)]" />
                      {entry}
                    </li>
                  ))}
                </ol>
              </aside>
            )}
          </div>
        </div>
        <DemoToast message={toast} />
      </WindowFrame>
    </MotionProvider>
  );
}
