'use client';

import { useState, type DragEvent } from 'react';
import { m } from 'motion/react';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { ChevronLeft, ChevronRight, MessageCircle, Phone, Plus, Trophy, X } from 'lucide-react';
import { WindowFrame } from '../Frames';
import { useToast } from '../hooks';
import { DemoToast, Kpi, Segmented } from '../ui';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/** Lead Pipeline CRM (D-050). Sample real-estate leads; values in lakh rupees. */

const STAGES = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'visit', label: 'Site visit' },
  { id: 'negotiation', label: 'Negotiation' },
  { id: 'won', label: 'Won' },
] as const;
type Stage = (typeof STAGES)[number]['id'];

const SOURCES = ['Meta ads', 'Instagram', 'WhatsApp', 'Website', 'Walk-in'] as const;
type Source = (typeof SOURCES)[number];
const SOURCE_TONE: Record<Source, string> = {
  'Meta ads': 'ui-blue',
  Instagram: 'ui-pink',
  WhatsApp: 'ui-green',
  Website: 'ui-grey',
  'Walk-in': 'ui-amber',
};

const OWNERS = ['AS', 'RK', 'MT'];

interface Lead {
  id: string;
  name: string;
  interest: string;
  value: number;
  source: Source;
  owner: string;
  stage: Stage;
  /** Days until the next follow-up (negative = overdue) */
  due: number;
  score: number;
  log: string[];
}

const START: Lead[] = [
  { id: 'l1', name: 'Priya S.', interest: '2 BHK · Gomti Nagar', value: 62, source: 'Meta ads', owner: 'AS', stage: 'new', due: 0, score: 71, log: ['Lead from Meta ad “Ready-to-move 2 BHK”'] },
  { id: 'l2', name: 'Rahul K.', interest: '3 BHK · Sushant Golf City', value: 96, source: 'Website', owner: 'RK', stage: 'new', due: -1, score: 64, log: ['Website enquiry form'] },
  { id: 'l3', name: 'Ayesha M.', interest: 'Plot · 1,500 sq ft', value: 48, source: 'WhatsApp', owner: 'MT', stage: 'contacted', due: -2, score: 58, log: ['WhatsApp click-to-chat', 'Call: wants corner plot'] },
  { id: 'l4', name: 'Vikram T.', interest: '3 BHK · Gomti Nagar Ext.', value: 88, source: 'Instagram', owner: 'AS', stage: 'contacted', due: 1, score: 77, log: ['Instagram DM', 'Brochure sent'] },
  { id: 'l5', name: 'Neha G.', interest: '2 BHK · Aliganj', value: 55, source: 'Walk-in', owner: 'RK', stage: 'visit', due: 0, score: 83, log: ['Walk-in at site office', 'Site visit booked for today, 4 pm'] },
  { id: 'l6', name: 'Arjun P.', interest: 'Villa · Shaheed Path', value: 145, source: 'Meta ads', owner: 'MT', stage: 'visit', due: 2, score: 69, log: ['Meta lead', 'Call done', 'Visit on Saturday'] },
  { id: 'l7', name: 'Sana R.', interest: '3 BHK · Sushant Golf City', value: 102, source: 'Website', owner: 'AS', stage: 'negotiation', due: -1, score: 88, log: ['Website enquiry', 'Visited twice', 'Asked for payment plan'] },
  { id: 'l8', name: 'Karan B.', interest: '2 BHK · Gomti Nagar', value: 64, source: 'Instagram', owner: 'RK', stage: 'won', due: 0, score: 92, log: ['Instagram DM', 'Booking amount received'] },
];

const INCOMING: Omit<Lead, 'owner' | 'stage' | 'due' | 'log'>[] = [
  { id: 'n1', name: 'Zoya A.', interest: '3 BHK · Gomti Nagar Ext.', value: 91, source: 'Instagram', score: 66 },
  { id: 'n2', name: 'Manish V.', interest: 'Plot · 2,000 sq ft', value: 70, source: 'Meta ads', score: 61 },
  { id: 'n3', name: 'Ishita D.', interest: '2 BHK · Aliganj', value: 57, source: 'WhatsApp', score: 74 },
];

const lakh = (v: number) => (v >= 100 ? `₹${(v / 100).toFixed(2)} Cr` : `₹${v} L`);

function dueLabel(lead: Lead): { text: string; tone: string } {
  if (lead.stage === 'won') return { text: 'Closed', tone: 'ui-green' };
  if (lead.due < 0) return { text: `Overdue ${-lead.due}d`, tone: 'ui-red' };
  if (lead.due === 0) return { text: 'Today', tone: 'ui-amber' };
  return { text: `In ${lead.due}d`, tone: 'ui-grey' };
}

export default function CrmDemo({ compact = false }: DemoProps) {
  const [leads, setLeads] = useState(START);
  const [source, setSource] = useState<'all' | Source>('all');
  const [open, setOpen] = useState<string | null>(null);
  const [incoming, setIncoming] = useState(0);
  const [dragOver, setDragOver] = useState<Stage | null>(null);
  const [toast, showToast] = useToast();

  const shown = source === 'all' ? leads : leads.filter((l) => l.source === source);
  const pipeline = shown.filter((l) => l.stage !== 'won').reduce((s, l) => s + l.value, 0);
  const overdue = shown.filter((l) => l.stage !== 'won' && l.due < 0).length;
  const won = shown.filter((l) => l.stage === 'won').reduce((s, l) => s + l.value, 0);
  const current = leads.find((l) => l.id === open) ?? null;

  const update = (id: string, patch: (l: Lead) => Partial<Lead>) => setLeads((all) => all.map((l) => (l.id === id ? { ...l, ...patch(l) } : l)));

  const move = (id: string, to: Stage) => {
    const lead = leads.find((l) => l.id === id);
    if (!lead || lead.stage === to) return;
    const label = STAGES.find((s) => s.id === to)!.label;
    update(id, (l) => ({ stage: to, due: to === 'won' ? 0 : Math.max(l.due, 1), log: [...l.log, `Moved to ${label}`] }));
    showToast(to === 'won' ? `${lead.name} won — ${lakh(lead.value)} added to this month.` : `${lead.name} moved to ${label}. Next follow-up scheduled.`);
  };

  const step = (lead: Lead, dir: -1 | 1) => {
    const i = STAGES.findIndex((s) => s.id === lead.stage) + dir;
    if (i >= 0 && i < STAGES.length) move(lead.id, STAGES[i]!.id);
  };

  const addLead = () => {
    const next = INCOMING[incoming % INCOMING.length]!;
    const owner = OWNERS[(leads.length + incoming) % OWNERS.length]!;
    const lead: Lead = { ...next, id: `${next.id}-${incoming}`, owner, stage: 'new', due: 0, log: [`New lead from ${next.source}`, `Auto-assigned to ${owner}`] };
    setLeads((all) => [lead, ...all]);
    setIncoming((n) => n + 1);
    setSource('all');
    showToast(`New ${next.source} lead: ${next.name} — auto-assigned to ${owner}, follow-up due today.`);
  };

  const followUp = (lead: Lead) => {
    update(lead.id, (l) => ({ due: 2, log: [...l.log, 'WhatsApp template sent: “Visit reminder + brochure”'] }));
    showToast(`WhatsApp follow-up sent to ${lead.name}. Next reminder in 2 days.`);
  };

  const logCall = (lead: Lead) => {
    update(lead.id, (l) => ({ due: 3, score: Math.min(99, l.score + 6), log: [...l.log, 'Call logged: interested, wants a visit'] }));
    showToast(`Call logged for ${lead.name}. Lead score up.`);
  };

  const onDrop = (e: DragEvent, stage: Stage) => {
    e.preventDefault();
    setDragOver(null);
    const id = e.dataTransfer.getData('text/plain');
    if (id) move(id, stage);
  };

  return (
    <MotionProvider>
      <WindowFrame address="crm.example.com/pipeline" bodyClassName={cx('proto bg-bg', compact ? 'h-[36rem]' : 'h-[40rem]')}>
        <div className="flex h-full flex-col p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[0.95rem] font-[800]">Sales pipeline</h3>
              <p className="text-[0.72rem] text-fg-3">Drag cards between stages, or use the arrows</p>
            </div>
            <button type="button" className="ui-btn" onClick={addLead}>
              <Plus size={14} aria-hidden="true" /> Simulate a new lead
            </button>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Kpi label="Open pipeline" value={lakh(pipeline)} />
            <Kpi label="Overdue follow-ups" value={overdue} tone={overdue ? 'red' : 'green'} />
            <Kpi label="Won this month" value={lakh(won)} tone="green" />
          </div>
          <Segmented
            className="mt-3 max-w-full overflow-x-auto"
            label="Lead source"
            value={source}
            onChange={setSource}
            options={[{ value: 'all', label: 'All sources' }, ...SOURCES.map((s) => ({ value: s, label: s }))]}
          />

          <div className="relative mt-3 min-h-0 flex-1">
            <div data-lenis-prevent className="ui-scroll grid h-full auto-cols-[minmax(10.25rem,1fr)] grid-flow-col gap-2 pb-1">
              {STAGES.map((stage) => {
                const cards = shown.filter((l) => l.stage === stage.id).sort((a, b) => a.due - b.due);
                return (
                  <section
                    key={stage.id}
                    aria-label={`${stage.label}: ${cards.length} leads`}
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
                        {cards.length} {cards.length === 1 ? 'lead' : 'leads'} · {lakh(cards.reduce((s, l) => s + l.value, 0))}
                      </span>
                    </h4>
                    <ul data-lenis-prevent className="ui-scroll -mx-0.5 flex-1 space-y-2 px-0.5">
                      {cards.map((lead) => {
                        const due = dueLabel(lead);
                        return (
                          <m.li key={lead.id} layoutId={lead.id} transition={{ type: 'spring', stiffness: 420, damping: 38 }}>
                            <div
                              draggable
                              onDragStart={(e) => {
                                e.dataTransfer.setData('text/plain', lead.id);
                                e.dataTransfer.effectAllowed = 'move';
                              }}
                              className={cx('ui-panel cursor-grab p-2.5 active:cursor-grabbing', open === lead.id && 'ring-2 ring-[var(--brand)]')}
                            >
                            <div className="flex items-start justify-between gap-2">
                              <button type="button" className="min-w-0 text-left" onClick={() => setOpen(lead.id)}>
                                <span className="block truncate font-semibold hover:underline">{lead.name}</span>
                                <span className="block truncate text-[0.7rem] text-fg-3">{lead.interest}</span>
                              </button>
                              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-fg text-[0.6rem] font-bold text-white" title={`Owner ${lead.owner}`}>
                                {lead.owner}
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap items-center gap-1">
                              <span className={cx('ui-chip', SOURCE_TONE[lead.source])}>{lead.source}</span>
                              <span className={cx('ui-chip', due.tone)}>{due.text}</span>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <span className="font-[750] tabular-nums">{lakh(lead.value)}</span>
                              <span className="flex gap-0.5">
                                <button type="button" className="ui-icon-btn !size-6" aria-label={`Move ${lead.name} back`} disabled={lead.stage === 'new'} onClick={() => step(lead, -1)}>
                                  <ChevronLeft size={14} aria-hidden="true" />
                                </button>
                                <button type="button" className="ui-icon-btn !size-6" aria-label={`Move ${lead.name} forward`} disabled={lead.stage === 'won'} onClick={() => step(lead, 1)}>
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
              <aside className="ui-pop ui-panel absolute inset-y-0 right-0 z-10 flex w-[min(19rem,100%)] flex-col p-3.5 shadow-[var(--shadow-lg)]" aria-label={`Lead: ${current.name}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[0.95rem] font-[800]">{current.name}</p>
                    <p className="text-[0.72rem] text-fg-3">{current.interest}</p>
                  </div>
                  <button type="button" className="ui-icon-btn" aria-label="Close lead" onClick={() => setOpen(null)}>
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-[0.72rem]">
                  {[
                    ['Value', lakh(current.value)],
                    ['Score', `${current.score} / 100`],
                    ['Source', current.source],
                    ['Owner', current.owner],
                    ['Stage', STAGES.find((s) => s.id === current.stage)!.label],
                    ['Follow-up', dueLabel(current).text],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-bg px-2 py-1.5">
                      <dt className="text-fg-3">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <button type="button" className="ui-btn" onClick={() => followUp(current)}>
                    <MessageCircle size={13} aria-hidden="true" /> WhatsApp follow-up
                  </button>
                  <button type="button" className="ui-btn ui-btn-ghost" onClick={() => logCall(current)}>
                    <Phone size={13} aria-hidden="true" /> Log call
                  </button>
                  {current.stage !== 'won' && (
                    <button type="button" className="ui-btn ui-btn-ghost" onClick={() => move(current.id, 'won')}>
                      <Trophy size={13} aria-hidden="true" /> Mark won
                    </button>
                  )}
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
