import type { CSSProperties, ReactNode } from 'react';
import { entryColors, isLive, toneColors, type CatalogueEntry, type DemoKey } from '@/content/solutions';
import type {
  AppSkin,
  AskDataSkin,
  BookingSkin,
  ChatSkin,
  EngineDemo,
  ExtractSkin,
  ForecastSkin,
  GenerateSkin,
  PipelineSkin,
  PosSkin,
  SiteArt,
  SiteSection,
  SiteSkin,
  StudioSkin,
  VisionSkin,
  VoiceSkin,
  WorkspaceSkin,
  WsView,
} from '@/content/solutions/skins';
import { cx } from '@/lib/utils';
import './preview.css';

/**
 * A small, static picture of a solution's live demo for catalogue cards (D-065), drawn from the
 * demo's own sample data — so 98 previews look like 98 different products, not one template.
 * Server-rendered HTML/SVG, no JavaScript, no images. Sized in em of the card (1em = 1/34 of its
 * width). Decorative: the card's text says what it is.
 */

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
/** Plain text: demo replies use **bold** and `code` marks that a thumbnail should not show */
const plain = (s: string) => s.replace(/\*\*|__|`/g, '');
const cut = (raw: string, n: number) => {
  const s = plain(raw);
  return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s;
};
const host = (a: string) => a.replace(/^https?:\/\//, '').replace(/\/$/, '');
const cell = (v: string | number | undefined, f?: 'inr' | 'num') =>
  v === undefined ? '' : typeof v === 'number' ? (f === 'inr' ? inr(v) : v.toLocaleString('en-IN')) : v;

/* ─── Frames ─────────────────────────────────────────────────────── */

function Win({ address, dark, children, className }: { address: string; dark?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cx('pv-win', className)} data-dark={dark ? '' : undefined}>
      <div className="pv-bar">
        <i />
        <i />
        <i />
        <span>{host(address)}</span>
      </div>
      <div className="pv-body">{children}</div>
    </div>
  );
}

function Phone({ dark, children, className }: { dark?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cx('pv-phone', className)}>
      <div className="pv-screen" data-dark={dark ? '' : undefined}>
        <i className="pv-island" />
        {children}
      </div>
    </div>
  );
}

/* ─── Engines ────────────────────────────────────────────────────── */

function WsViewPv({ view }: { view: WsView }) {
  if (view.kind === 'table') {
    const cols = view.columns.slice(0, 3);
    return (
      <div className="pv-table">
        <div className="pv-tr pv-th">
          {cols.map((c) => (
            <span key={c.key} data-r={c.align === 'right' ? '' : undefined}>
              {c.label}
            </span>
          ))}
          <span>Status</span>
        </div>
        {view.rows.slice(0, 4).map((r) => {
          const st = view.statuses[r.status];
          return (
            <div key={r.id} className="pv-tr">
              {cols.map((c) => (
                <span key={c.key} data-r={c.align === 'right' ? '' : undefined}>
                  {cell(r.cells[c.key], c.format)}
                </span>
              ))}
              <span>
                <i className="pv-chip" data-tone={st?.tone ?? 'grey'}>
                  {st?.label ?? r.status}
                </i>
              </span>
            </div>
          );
        })}
      </div>
    );
  }
  if (view.kind === 'tiles') {
    const tone = Object.fromEntries(view.states.map((s) => [s.id, s.tone]));
    return (
      <div className="pv-tiles">
        {view.groups
          .flatMap((g) => g.tiles)
          .slice(0, 8)
          .map((t) => (
            <span key={t.id} className="pv-tile" data-tone={tone[t.state] ?? 'grey'}>
              <b>{t.label}</b>
              {t.sub && <small>{t.sub}</small>}
            </span>
          ))}
      </div>
    );
  }
  if (view.kind === 'chart') {
    const [a, b] = view.series;
    const max = Math.max(...view.series.flatMap((s) => s.values), 1);
    return (
      <div className="pv-chart">
        {view.categories.slice(0, 8).map((c, i) => (
          <span key={c} className="pv-barcol">
            <span className="pv-bars">
              {b && <i className="pv-bar-b" style={{ height: `${((b.values[i] ?? 0) / max) * 100}%` }} />}
              <i style={{ height: `${((a?.values[i] ?? 0) / max) * 100}%` }} />
            </span>
            <small>{cut(c, 5)}</small>
          </span>
        ))}
      </div>
    );
  }
  if (view.kind === 'run') {
    return (
      <div className="pv-run">
        <span className="pv-btn">{view.button}</span>
        {view.steps.slice(0, 4).map((s, i) => (
          <span key={s} className="pv-step" data-on={i < 3 ? '' : undefined}>
            <i />
            {cut(s, 46)}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="pv-doc">
      <b>{view.doc.heading}</b>
      <small>{view.doc.sub}</small>
      {view.doc.lines.slice(0, 4).map((l) => (
        <span key={l.label} data-strong={l.strong ? '' : undefined}>
          <em>{l.label}</em>
          {l.value}
        </span>
      ))}
    </div>
  );
}

/** KPIs that the demo counts live ("Fees overdue") are counted here from the same rows. */
function kpiValue(s: WorkspaceSkin, k: WorkspaceSkin['kpis'][number]): string {
  if (!k.count) return k.value;
  const { view, status } = k.count;
  const v = s.views.find((x) => x.id === view);
  return v?.kind === 'table' ? String(v.rows.filter((r) => status.includes(r.status)).length) : k.value;
}

function WorkspacePv({ s }: { s: WorkspaceSkin }) {
  const idx = Math.max(
    0,
    s.views.findIndex((v) => v.kind === 'table' || v.kind === 'tiles' || v.kind === 'chart'),
  );
  const view = s.views[idx]!;
  return (
    <Win address={s.address}>
      <div className="pv-ws">
        <div className="pv-side">
          <span className="pv-org">
            <i>{s.org.charAt(0)}</i>
            {cut(s.org, 14)}
          </span>
          {s.views.slice(0, 6).map((v, i) => (
            <span key={v.id} className="pv-nav" data-on={i === idx ? '' : undefined}>
              {v.label}
            </span>
          ))}
        </div>
        <div className="pv-main">
          <span className="pv-h">{view.title}</span>
          <span className="pv-kpis">
            {s.kpis.slice(0, 3).map((k) => (
              <span key={k.label} className="pv-kpi">
                <small>{k.label}</small>
                <b data-tone={k.tone}>{kpiValue(s, k)}</b>
              </span>
            ))}
          </span>
          <WsViewPv view={view} />
        </div>
      </div>
    </Win>
  );
}

function PipelinePv({ s }: { s: PipelineSkin }) {
  const tagTone = Object.fromEntries(s.tags.map((t) => [t.label, t.tone]));
  return (
    <Win address={s.address}>
      <div className="pv-pad">
        <span className="pv-h">{s.title}</span>
        <div className="pv-cols">
          {s.stages.slice(0, 4).map((st) => {
            const cards = s.cards.filter((c) => c.stage === st.id);
            return (
              <div key={st.id} className="pv-col">
                <small>
                  {st.label} <em>{cards.length}</em>
                </small>
                {cards.slice(0, 2).map((c) => (
                  <span key={c.id} className="pv-card">
                    <b>{cut(c.title, 22)}</b>
                    <small>{cut(c.subtitle, 26)}</small>
                    <i className="pv-chip" data-tone={tagTone[c.tag] ?? 'grey'}>
                      {c.tag}
                    </i>
                  </span>
                ))}
                {cards.length === 0 && <span className="pv-card pv-card-empty" />}
              </div>
            );
          })}
        </div>
      </div>
    </Win>
  );
}

function BookingPv({ s }: { s: BookingSkin }) {
  const n = 6;
  return (
    <Win address={s.address}>
      <div className="pv-pad">
        <span className="pv-h">
          {s.title} <small>{s.day}</small>
        </span>
        <div className="pv-bk">
          <div className="pv-bk-row pv-bk-head">
            <span />
            <span className="pv-bk-times">
              {s.slots.slice(0, n).map((t) => (
                <small key={t}>{t}</small>
              ))}
            </span>
          </div>
          {s.resources.slice(0, 4).map((r) => (
            <div key={r.id} className="pv-bk-row">
              <span className="pv-bk-name">
                <b>{cut(r.name, 12)}</b>
                <small>{cut(r.role, 14)}</small>
              </span>
              <span className="pv-bk-track">
                {s.bookings
                  .filter((b) => b.resource === r.id && b.start < n)
                  .map((b) => {
                    const len = Math.min(s.services.find((x) => x.id === b.service)?.slots ?? 1, n - b.start);
                    return (
                      <i key={b.id} className="pv-bk-b" data-st={b.status} style={{ left: `${(b.start / n) * 100}%`, width: `${(len / n) * 100}%` }}>
                        {b.client}
                      </i>
                    );
                  })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Win>
  );
}

function PosPv({ s }: { s: PosSkin }) {
  const scanned = s.scans
    .slice(0, 3)
    .map((code) => s.products.find((p) => p.barcode === code))
    .filter((p): p is PosSkin['products'][number] => Boolean(p));
  const total = scanned.reduce((n, p) => n + p.price, 0);
  return (
    <Win address={`billing · ${s.store}`}>
      <div className="pv-pos">
        <div>
          <span className="pv-cats">
            {s.categories.slice(0, 3).map((c, i) => (
              <i key={c} data-on={i === 0 ? '' : undefined}>
                {c}
              </i>
            ))}
          </span>
          <span className="pv-prods">
            {s.products.slice(0, 6).map((p) => (
              <span key={p.id}>
                <b>{cut(p.name, 18)}</b>
                <small>{inr(p.price)}</small>
              </span>
            ))}
          </span>
        </div>
        <div className="pv-receipt">
          <b>{s.store}</b>
          {scanned.map((p) => (
            <span key={p.id}>
              <em>{cut(p.name, 16)}</em>
              {inr(p.price)}
            </span>
          ))}
          <span className="pv-total">
            <em>Total</em>
            {inr(total)}
          </span>
          <span className="pv-btn">Pay · UPI</span>
        </div>
      </div>
    </Win>
  );
}

/** A starter question and the answer it gets — skipping guardrail and hand-off replies. */
function firstExchange(s: ChatSkin): { ask: string; intent: ChatSkin['fallback'] } {
  const answers = (i: ChatSkin['fallback']) => !i.handoff && !i.steps.some((st) => st.icon === 'guard');
  for (const ask of s.start) {
    const intent = s.intents.find((i) => answers(i) && new RegExp(i.match, 'i').test(ask));
    if (intent) return { ask, intent };
  }
  return { ask: s.start[0] ?? 'Hi', intent: s.intents.find(answers) ?? s.intents[0] ?? s.fallback };
}

function ChatPv({ s }: { s: ChatSkin }) {
  const { ask, intent: first } = firstExchange(s);
  const source = first.steps.find((st) => st.icon === 'source' || st.icon === 'tool');
  const bubbles = (
    <>
      <span className="pv-msg pv-msg-me">{cut(ask, 60)}</span>
      <span className="pv-msg">{cut(first.reply, s.mode === 'widget' ? 92 : 120)}</span>
      {source && <span className="pv-src">{cut(source.text, 40)}</span>}
    </>
  );
  if (s.mode === 'assistant')
    return (
      <Win address={s.address}>
        <div className="pv-asst">
          <div className="pv-docs">
            <small>Sources</small>
            {(s.docs ?? []).slice(0, 4).map((d) => (
              <span key={d.title}>
                <i />
                <b>{cut(d.title, 22)}</b>
                <small>{d.pages} pages</small>
              </span>
            ))}
          </div>
          <div className="pv-thread">
            <span className="pv-h">{s.assistant}</span>
            {bubbles}
          </div>
        </div>
      </Win>
    );
  return (
    <Win address={s.address}>
      <div className="pv-widget">
        <div className="pv-wsite">
          <b>{s.site?.brand}</b>
          <span className="pv-wtitle">{cut(s.site?.title ?? '', 40)}</span>
          <small>{cut(s.site?.text ?? '', 70)}</small>
          {s.site?.cta && <span className="pv-btn">{s.site.cta}</span>}
        </div>
        <div className="pv-wchat">
          <span className="pv-whead">
            <i />
            {s.assistant}
          </span>
          <span className="pv-msg">{cut(s.greeting, 60)}</span>
          {bubbles}
        </div>
      </div>
    </Win>
  );
}

function VoicePv({ s }: { s: VoiceSkin }) {
  const sc = s.scenarios[0]!;
  const choice = sc.turns[0]?.choices?.[0];
  return (
    <div className="pv-voice">
      <Phone dark className="pv-phone-l">
        <div className="pv-call">
          <small>{sc.direction === 'inbound' ? 'Incoming call' : 'Calling'} · 00:42</small>
          <b>{cut(sc.who, 18)}</b>
          <span className="pv-ring">
            <i />
          </span>
          <span className="pv-wave">
            {[3, 6, 9, 5, 8, 4, 7, 10, 6, 3, 5, 8, 4].map((h, i) => (
              <i key={i} style={{ height: `${h * 0.18}em` }} />
            ))}
          </span>
          <small>{s.business} AI agent</small>
        </div>
      </Phone>
      <div className="pv-transcript">
        <small>Live transcript</small>
        <span className="pv-msg">{cut(sc.turns[0]?.agent ?? '', 80)}</span>
        {choice && <span className="pv-msg pv-msg-me">{cut(choice.label, 50)}</span>}
        {sc.summary[0] && <span className="pv-src">{cut(sc.summary[0], 44)}</span>}
      </div>
    </div>
  );
}

function ExtractPv({ s }: { s: ExtractSkin }) {
  const doc = s.docs[0]!;
  if (s.mode === 'rank') {
    const ranked = [...s.docs].sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, 4);
    return (
      <Win address={s.address}>
        <div className="pv-pad">
          <span className="pv-h">{s.job?.title ?? s.title}</span>
          <span className="pv-tags">
            {(s.job?.mustHave ?? []).slice(0, 3).map((m) => (
              <i key={m} className="pv-chip" data-tone="brand">
                {cut(m, 18)}
              </i>
            ))}
          </span>
          <div className="pv-rank">
            {ranked.map((d, i) => (
              <span key={d.id}>
                <em>{i + 1}</em>
                <b>{cut(d.name, 20)}</b>
                <span className="pv-meter">
                  <i style={{ width: `${d.score ?? 0}%` }} />
                </span>
                <small>{d.score}</small>
              </span>
            ))}
          </div>
        </div>
      </Win>
    );
  }
  return (
    <Win address={s.address}>
      <div className="pv-extract">
        <div className="pv-paper">
          <b>{cut(doc.kind, 22)}</b>
          {doc.preview.slice(0, 6).map((l, i) => (
            <small key={i}>{cut(l, 30)}</small>
          ))}
        </div>
        <div className="pv-fields">
          {doc.fields.slice(0, 4).map((f) => (
            <span key={f.label}>
              <small>{f.label}</small>
              <b>{cut(f.value, 22)}</b>
              <span className="pv-meter">
                <i style={{ width: `${Math.round(f.confidence * 100)}%` }} />
              </span>
            </span>
          ))}
          {doc.checks.slice(0, 2).map((c) => (
            <i key={c.label} className="pv-chip" data-tone={c.ok ? 'green' : 'red'}>
              {c.ok ? '✓' : '✕'} {cut(c.label, 24)}
            </i>
          ))}
        </div>
      </div>
    </Win>
  );
}

function AskDataPv({ s }: { s: AskDataSkin }) {
  const q = s.questions[0]!;
  const sql = q.sql.split('\n').slice(0, 3);
  const chart = q.chart;
  const max = chart ? Math.max(...q.rows.map((r) => Number(r[chart.value]) || 0), 1) : 1;
  return (
    <Win address={s.address}>
      <div className="pv-pad">
        <span className="pv-msg pv-msg-me">{cut(q.q, 60)}</span>
        <code className="pv-sql">
          {sql.map((l, i) => (
            <span key={i}>{cut(l, 48)}</span>
          ))}
        </code>
        {chart ? (
          <div className="pv-hbars">
            {q.rows.slice(0, 4).map((r, i) => (
              <span key={i}>
                <small>{cut(String(r[chart.label]), 14)}</small>
                <i style={{ width: `${((Number(r[chart.value]) || 0) / max) * 100}%` }} />
              </span>
            ))}
          </div>
        ) : (
          <span className="pv-msg">{cut(q.answer, 90)}</span>
        )}
      </div>
    </Win>
  );
}

/** Hero picture of a sample website, by what the business is. */
function SiteArtPv({ art }: { art: SiteArt }) {
  const place = ['factory', 'store', 'building', 'school', 'hospital', 'hotel'].includes(art);
  const person = ['doctor', 'person', 'salon'].includes(art);
  return (
    <svg viewBox="0 0 120 90" className="pv-art" aria-hidden="true">
      <rect width="120" height="90" className="pv-art-sky" />
      {place && (
        <g>
          <rect x="0" y="72" width="120" height="18" className="pv-art-ground" />
          {art === 'factory' && <path d="M18 72V44l16 10V44l16 10V44l16 10V30h8v-8h6v50Z" className="pv-art-ink" />}
          {art === 'store' && (
            <g>
              <rect x="24" y="40" width="72" height="32" className="pv-art-ink" />
              <path d="M20 40h80l-6-12H26Z" className="pv-art-acc" />
              <rect x="34" y="50" width="20" height="22" className="pv-art-win" />
              <rect x="62" y="50" width="24" height="12" className="pv-art-win" />
            </g>
          )}
          {(art === 'building' || art === 'hotel') && (
            <g>
              <rect x="40" y={art === 'hotel' ? 14 : 20} width="40" height={art === 'hotel' ? 58 : 52} className="pv-art-ink" />
              {Array.from({ length: 5 }, (_, r) =>
                [46, 58, 70].map((x) => <rect key={`${r}-${x}`} x={x} y={(art === 'hotel' ? 20 : 26) + r * 9} width="5" height="4" className="pv-art-win" />),
              )}
              {art === 'hotel' && <rect x="46" y="8" width="28" height="6" rx="1" className="pv-art-acc" />}
              <rect x="82" y="44" width="22" height="28" className="pv-art-ink" opacity="0.6" />
            </g>
          )}
          {(art === 'school' || art === 'hospital') && (
            <g>
              <rect x="22" y="40" width="76" height="32" className="pv-art-ink" />
              <path d="M18 40 60 22l42 18Z" className="pv-art-ink" />
              {[30, 44, 70, 84].map((x) => (
                <rect key={x} x={x} y="48" width="7" height="9" className="pv-art-win" />
              ))}
              <rect x="54" y="54" width="12" height="18" className="pv-art-win" />
              {art === 'hospital' ? (
                <path d="M57 26h6v5h5v6h-5v5h-6v-5h-5v-6h5Z" className="pv-art-acc" />
              ) : (
                <path d="M60 22V8h12l-3 3 3 3H62" className="pv-art-acc" />
              )}
            </g>
          )}
        </g>
      )}
      {person && (
        <g>
          <circle cx="60" cy="38" r="15" className="pv-art-ink" />
          <path d="M28 90c2-20 15-30 32-30s30 10 32 30Z" className="pv-art-ink" />
          {art === 'doctor' && <path d="M50 64v14a6 6 0 0 0 12 0v-6" fill="none" className="pv-art-line" />}
          <rect x="78" y="14" width="30" height="14" rx="7" className="pv-art-card" />
          <circle cx="86" cy="21" r="3" className="pv-art-acc" />
        </g>
      )}
      {art === 'chart' && (
        <g>
          {[22, 34, 28, 46, 40, 58].map((h, i) => (
            <rect key={i} x={18 + i * 15} y={80 - h} width="9" height={h} rx="1.5" className={i === 5 ? 'pv-art-acc' : 'pv-art-ink'} />
          ))}
          <path d="M22 50 37 40l15 6 15-16 15 6 15-14" fill="none" className="pv-art-line" />
        </g>
      )}
      {['notice', 'news', 'job', 'cause', 'ticket'].includes(art) && (
        <g>
          {art === 'ticket' ? (
            <path d="M18 26h84v12a7 7 0 0 0 0 14v12H18V52a7 7 0 0 0 0-14Z" className="pv-art-card" />
          ) : (
            <rect x="26" y="12" width="68" height="70" rx="4" className="pv-art-card" />
          )}
          <rect x={art === 'ticket' ? 28 : 34} y={art === 'ticket' ? 34 : 22} width="36" height="6" rx="2" className="pv-art-acc" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={art === 'ticket' ? 28 : 34} y={(art === 'ticket' ? 46 : 36) + i * 8} width={i === 2 ? 28 : 50} height="3" rx="1.5" className="pv-art-ink" opacity="0.35" />
          ))}
          {art === 'cause' && (
            <g>
              <rect x="34" y="66" width="52" height="5" rx="2.5" className="pv-art-ink" opacity="0.2" />
              <rect x="34" y="66" width="36" height="5" rx="2.5" className="pv-art-acc" />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

function SiteBelow({ sec }: { sec: SiteSection }) {
  if (sec.kind === 'products')
    return (
      <div className="pv-sgrid">
        {sec.items.slice(0, 3).map((p) => (
          <span key={p.id} className="pv-scard" style={toneVars(p.tone)}>
            <i />
            <b>{cut(p.name, 20)}</b>
            <small>{inr(p.price)}</small>
          </span>
        ))}
      </div>
    );
  if (sec.kind === 'listings')
    return (
      <div className="pv-sgrid">
        {sec.items.slice(0, 3).map((l) => (
          <span key={l.id} className="pv-scard" style={toneVars(l.tone)}>
            <i />
            <b>{cut(l.title, 20)}</b>
            <small>
              {cut(l.place, 12)} · {l.price}
            </small>
          </span>
        ))}
      </div>
    );
  if (sec.kind === 'features' || sec.kind === 'steps') {
    const items = sec.kind === 'features' ? sec.items.map((f) => f.title) : sec.items;
    return (
      <div className="pv-sgrid">
        {items.slice(0, 3).map((t, i) => (
          <span key={t} className="pv-scard pv-scard-text">
            <em>{String(i + 1).padStart(2, '0')}</em>
            <b>{cut(t, 24)}</b>
          </span>
        ))}
      </div>
    );
  }
  return null;
}

function SitePv({ s }: { s: SiteSkin }) {
  const all = s.pages.flatMap((p) => p.sections);
  const hero = all.find((k): k is Extract<SiteSection, { kind: 'hero' }> => k.kind === 'hero');
  const strip = all.find((k): k is Extract<SiteSection, { kind: 'strip' }> => k.kind === 'strip');
  const below = all.find((k) => k.kind === 'products' || k.kind === 'listings') ?? all.find((k) => k.kind === 'features' || k.kind === 'steps');
  return (
    <Win address={s.address}>
      <div className="pv-site">
        <div className="pv-snav">
          <b>
            <i />
            {cut(s.brand, 16)}
          </b>
          <span>
            {s.pages.slice(0, 4).map((p) => (
              <small key={p.id}>{p.label}</small>
            ))}
          </span>
        </div>
        {hero && (
          <div className="pv-shero">
            <div>
              <small className="pv-eyebrow">{cut(hero.eyebrow, 34)}</small>
              <b className="pv-stitle">{cut(hero.title, 56)}</b>
              <span className="pv-stext">{cut(hero.text, 80)}</span>
              <span className="pv-sbtns">
                <em>{hero.cta}</em>
                {hero.cta2 && <u>{cut(hero.cta2, 18)}</u>}
              </span>
            </div>
            <SiteArtPv art={hero.art} />
          </div>
        )}
        {strip && (
          <span className="pv-strip">
            {strip.items.slice(0, 3).map((t) => (
              <small key={t}>{cut(t, 26)}</small>
            ))}
          </span>
        )}
        {below && <SiteBelow sec={below} />}
      </div>
    </Win>
  );
}

function toneVars(tone: CatalogueEntry['tone']): CSSProperties {
  const { accent, accentInk } = toneColors(tone);
  return { '--t': accent, '--ti': accentInk } as CSSProperties;
}

interface ShotItem {
  id: string;
  name: string;
  sub: string;
  price: number | string;
  tag?: string;
  tone: CatalogueEntry['tone'];
}

interface Shot {
  app: string;
  hint: string;
  promo?: { title: string; text: string };
  section: string;
  items: ShotItem[];
  /** Products in a two-column grid; otherwise a list to pick one from (rides, doctors, plans) */
  grid: boolean;
  note: { title: string; text: string };
}

/** Neighbouring cards mirror each other (by slug), so a row of app cards does not repeat itself. */
const flips = (slug: string) => [...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % 2 === 1;
const headSize = (t: string) => (t.length <= 4 ? 'xl' : t.length <= 12 ? 'l' : t.length <= 24 ? 'm' : 's');
const price = (p: number | string) => (typeof p === 'number' ? (p > 0 ? inr(p) : 'Free') : p);
const initial = (name: string) => (name.startsWith('Dr.') ? (name.split(' ').pop() ?? name) : name).charAt(0);

/** Mobile apps, drawn like an app-store screenshot: the result as a headline on the app's colour, one phone, a live notification. */
function AppShot({ entry, shot }: { entry: CatalogueEntry; shot: Shot }) {
  const live = isLive(entry);
  const kicker = live ? entry.result.label : entry.group;
  const head = live ? entry.result.after : entry.name;
  return (
    <div className="pa" data-flip={flips(entry.slug) ? '' : undefined}>
      <span className="pa-rings" />
      <div className="pa-copy">
        <span className="pa-appname">
          <i>{shot.app.replace(/^Your\s+/, '').charAt(0)}</i>
          {cut(shot.app, 22)}
        </span>
        <span className="pa-kicker">{cut(kicker, 34)}</span>
        <span className="pa-head" data-size={headSize(head)}>
          {head}
        </span>
        <span className="pa-stores">
          <span>
            <i className="pa-st-a" />
            App Store
          </span>
          <span>
            <i className="pa-st-g" />
            Google Play
          </span>
        </span>
      </div>
      <div className="pa-phone">
        <div className="pa-screen">
          <i className="pv-island" />
          <div className="pa-hdr">
            <span className="pa-row">
              <b>{cut(shot.app, 18)}</b>
              <i className="pa-avatar" />
            </span>
            <small>{cut(shot.hint, 32)}</small>
            <span className="pa-search">
              <i />
              Search {cut(shot.section.toLowerCase(), 18)}
            </span>
          </div>
          {shot.promo && (
            <span className="pa-promo">
              <b>{cut(shot.promo.title, 38)}</b>
              <small>{cut(shot.promo.text, 34)}</small>
            </span>
          )}
          <span className="pa-sec">
            <b>{cut(shot.section, 22)}</b>
            <small>See all</small>
          </span>
          {shot.grid ? (
            <span className="pa-grid">
              {shot.items.slice(0, 4).map((it) => (
                <span key={it.id} className="pa-tile" style={toneVars(it.tone)}>
                  <span className="pa-img">
                    {it.tag && <em>{cut(it.tag, 12)}</em>}
                    <i className="pa-add">+</i>
                  </span>
                  <b>{cut(it.name, 18)}</b>
                  <small>{price(it.price)}</small>
                </span>
              ))}
            </span>
          ) : (
            <span className="pa-list">
              {shot.items.slice(0, 4).map((it, i) => (
                <span key={it.id} className="pa-opt" data-on={i === 0 ? '' : undefined} style={toneVars(it.tone)}>
                  <i>{initial(it.name)}</i>
                  <span>
                    <b>{cut(it.name, 18)}</b>
                    <small>{cut(it.sub, 22)}</small>
                  </span>
                  <em>{price(it.price)}</em>
                </span>
              ))}
            </span>
          )}
        </div>
      </div>
      <div className="pa-note">
        <i>
          <svg viewBox="0 0 20 20">
            <path d="m5 10.5 3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </i>
        <span>
          <b>{cut(shot.note.title, 28)}</b>
          <small>{cut(shot.note.text, 34)}</small>
        </span>
        <small className="pa-now">now</small>
      </div>
    </div>
  );
}

function AppPv({ entry, s }: { entry: CatalogueEntry; s: AppSkin }) {
  const step = s.track.steps[Math.min(2, s.track.steps.length - 1)];
  const who = s.partner.name.replace(/^[^:]+:\s*/, '');
  return (
    <AppShot
      entry={entry}
      shot={{
        app: s.app,
        hint: s.list.hint,
        promo: s.promo,
        section: s.list.title,
        items: s.list.items,
        grid: s.list.multi,
        note: { title: step?.label ?? s.track.title, text: `${who} · ${s.partner.detail}` },
      }}
    />
  );
}

function GeneratePv({ s }: { s: GenerateSkin }) {
  const lines = s.output.lines[s.output.linesBy ? Object.keys(s.output.lines)[0]! : 'default'] ?? Object.values(s.output.lines)[0] ?? [];
  return (
    <Win address={s.address}>
      <div className="pv-gen">
        <div className="pv-source">
          <small>{s.source.label}</small>
          {s.source.lines.slice(0, 4).map((l, i) => (
            <span key={i}>{cut(l, 34)}</span>
          ))}
          <span className="pv-tags">
            {s.inputs.slice(0, 2).map((inp) => (
              <i key={inp.id} className="pv-chip" data-tone="grey">
                {cut(inp.options[0] ?? inp.label, 14)}
              </i>
            ))}
          </span>
        </div>
        <span className="pv-arrow">→</span>
        <div className="pv-out" data-doc={s.format === 'document' ? '' : undefined}>
          <i className="pv-chip" data-tone="brand">
            AI draft
          </i>
          <b>{cut(s.output.title.replace(/\{[^}]+\}/g, '…'), 30)}</b>
          {s.output.items
            ? s.output.items.slice(0, 3).map((it) => (
                <span key={it.name} className="pv-line">
                  <em>{cut(it.name, 20)}</em>
                  {inr(it.qty * it.rate)}
                </span>
              ))
            : lines.slice(0, 4).map((l, i) => <span key={i}>{cut(l.replace(/^- /, '• ').replace(/\{[^}]+\}/g, '…'), 40)}</span>)}
          <span className="pv-btn">{s.actions[0]?.label ?? 'Send'}</span>
        </div>
      </div>
    </Win>
  );
}

function VisionPv({ s }: { s: VisionSkin }) {
  const frame = s.frames.find((f) => f.boxes.some((b) => b.kind === 'defect')) ?? s.frames[0]!;
  const gate = s.scene === 'gate';
  return (
    <Win address={s.address} dark>
      <div className="pv-vision">
        <div className="pv-cam">
          <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
            <rect width="320" height="200" fill="#16181d" />
            {gate ? (
              <g>
                <rect x="0" y="150" width="320" height="50" fill="#22252b" />
                <rect x="70" y="70" width="180" height="90" rx="16" fill={frame.color ?? '#9ca3af'} />
                <rect x="96" y="80" width="128" height="34" rx="6" fill="#0f1115" opacity="0.7" />
                <rect x="124" y="128" width="72" height="18" rx="3" fill="#f5f5f2" />
                <text x="160" y="141" textAnchor="middle" className="pv-plate">
                  {frame.plate}
                </text>
              </g>
            ) : (
              <g>
                {Array.from({ length: 9 }, (_, i) => (
                  <rect key={i} x={i * 40} y="0" width="20" height="200" fill="#1b1e24" />
                ))}
                <rect x="60" y="40" width="200" height="120" rx="10" fill="#8f98a3" />
                <circle cx="88" cy="68" r="9" fill="#16181d" />
                <circle cx="232" cy="68" r="9" fill="#16181d" />
                <circle cx="88" cy="132" r="9" fill="#16181d" />
                <circle cx="232" cy="132" r="9" fill="#16181d" />
              </g>
            )}
            {frame.boxes.map((b, i) => (
              <g key={i} className={b.kind === 'defect' ? 'pv-box-bad' : 'pv-box-ok'}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" strokeWidth="2.5" />
                <rect x={b.x} y={b.y - 15} width={Math.max(b.label.length * 6.4 + 10, 40)} height="14" />
                <text x={b.x + 5} y={b.y - 4.5}>
                  {b.label}
                </text>
              </g>
            ))}
          </svg>
          <small>{s.camera}</small>
        </div>
        <div className="pv-vlog">
          {s.frames.slice(0, 5).map((f) => {
            const bad = f.boxes.some((b) => b.kind === 'defect');
            return (
              <span key={f.id}>
                <b>{cut(f.label, 14)}</b>
                <i className="pv-chip" data-tone={bad ? 'red' : 'green'}>
                  {gate ? (bad ? 'Hold' : 'Open') : bad ? 'Reject' : 'OK'}
                </i>
              </span>
            );
          })}
        </div>
      </div>
    </Win>
  );
}

function ForecastPv({ s }: { s: ForecastSkin }) {
  const it = s.items[0]!;
  const all = [...it.history, ...it.forecast];
  const max = Math.max(...all) * 1.15;
  const n = all.length - 1;
  const x = (i: number) => (i / n) * 300 + 10;
  const y = (v: number) => 110 - (v / max) * 100;
  const hist = it.history.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const h = it.history.length - 1;
  const fc = [it.history[h]!, ...it.forecast].map((v, i) => `${x(h + i)},${y(v)}`).join(' ');
  const band = [
    ...[it.history[h]!, ...it.forecast].map((v, i) => `${x(h + i)},${y(v * (1 + 0.04 * i))}`),
    ...[it.history[h]!, ...it.forecast].map((v, i) => `${x(h + i)},${y(v * (1 - 0.04 * i))}`).reverse(),
  ].join(' ');
  const ev = s.events[0];
  return (
    <Win address={s.address}>
      <div className="pv-pad">
        <span className="pv-h">
          {cut(it.name, 26)} <small>{it.unit}</small>
        </span>
        <svg viewBox="0 0 320 120" className="pv-fc" preserveAspectRatio="none">
          <line x1={x(h)} x2={x(h)} y1="4" y2="114" className="pv-fc-now" />
          <polygon points={band} className="pv-fc-band" />
          <polyline points={hist} className="pv-fc-hist" />
          <polyline points={fc} className="pv-fc-line" />
        </svg>
        <span className="pv-tags">
          {ev && (
            <i className="pv-chip" data-tone="amber">
              {cut(ev.label, 18)} +{Math.round(ev.lift * 100)}%
            </i>
          )}
          <i className="pv-chip" data-tone="brand">
            In stock {it.stock.toLocaleString('en-IN')}
          </i>
        </span>
      </div>
    </Win>
  );
}

function StudioPv({ s }: { s: StudioSkin }) {
  const p = s.products[0]!;
  const scene = s.scenes[1] ?? s.scenes[0]!;
  return (
    <Win address={s.address}>
      <div className="pv-studio">
        <div className="pv-shot" style={{ background: scene.background }}>
          <span className="pv-floor" style={{ background: scene.floor }} />
          <svg viewBox="0 0 60 80" className="pv-product">
            {p.shape === 'mug' && (
              <g fill={p.color}>
                <rect x="12" y="24" width="30" height="40" rx="4" />
                <path d="M42 32c10 0 10 20 0 20" fill="none" stroke={p.color} strokeWidth="5" />
              </g>
            )}
            {p.shape === 'bottle' && (
              <g fill={p.color}>
                <rect x="24" y="6" width="12" height="12" rx="2" />
                <rect x="16" y="18" width="28" height="56" rx="8" />
              </g>
            )}
            {p.shape === 'perfume' && (
              <g fill={p.color}>
                <rect x="26" y="10" width="8" height="10" rx="2" />
                <rect x="12" y="20" width="36" height="44" rx="10" />
              </g>
            )}
          </svg>
        </div>
        <div className="pv-sizes">
          <b>{cut(p.name, 18)}</b>
          {s.sizes.slice(0, 3).map((z) => (
            <i key={z.id} className="pv-chip" data-tone="grey">
              {z.label}
            </i>
          ))}
          <span className="pv-btn">{s.button}</span>
        </div>
      </div>
    </Win>
  );
}

function EnginePv({ entry, demo }: { entry: CatalogueEntry; demo: EngineDemo }) {
  switch (demo.engine) {
    case 'workspace':
      return <WorkspacePv s={demo} />;
    case 'pipeline':
      return <PipelinePv s={demo} />;
    case 'booking':
      return <BookingPv s={demo} />;
    case 'pos':
      return <PosPv s={demo} />;
    case 'chat':
      return <ChatPv s={demo} />;
    case 'voice':
      return <VoicePv s={demo} />;
    case 'extract':
      return <ExtractPv s={demo} />;
    case 'askdata':
      return <AskDataPv s={demo} />;
    case 'site':
      return <SitePv s={demo} />;
    case 'app':
      return <AppPv entry={entry} s={demo} />;
    case 'generate':
      return <GeneratePv s={demo} />;
    case 'vision':
      return <VisionPv s={demo} />;
    case 'forecast':
      return <ForecastPv s={demo} />;
    case 'studio':
      return <StudioPv s={demo} />;
  }
}

/* ─── The nine hand-built demos ──────────────────────────────────── */

function BespokePv({ entry, demo }: { entry: CatalogueEntry; demo: DemoKey }) {
  switch (demo) {
    case 'billing':
      return (
        <Win address="billing.yourbusiness.in">
          <div className="pv-pad">
            <span className="pv-h">
              Tax invoice <small>INV-0142 · 12 Nov</small>
            </span>
            <small className="pv-sub">Bill to: Sample Buyer Pvt. Ltd. · GSTIN 09AAACS…</small>
            <div className="pv-table">
              <div className="pv-tr pv-th">
                <span>Item</span>
                <span data-r="">Amount</span>
              </div>
              {[
                ['Website design & development', 45000],
                ['Hosting & domain — 1 year', 6000],
                ['Monthly maintenance', 4000],
              ].map(([n, a]) => (
                <div key={n as string} className="pv-tr">
                  <span>{n}</span>
                  <span data-r="">{inr(a as number)}</span>
                </div>
              ))}
              <div className="pv-tr">
                <span>CGST 9% + SGST 9%</span>
                <span data-r="">{inr(9900)}</span>
              </div>
              <div className="pv-tr pv-tr-total">
                <span>Total</span>
                <span data-r="">{inr(64900)}</span>
              </div>
            </div>
            <span className="pv-btn pv-btn-wa">Share on WhatsApp</span>
          </div>
        </Win>
      );
    case 'erp':
      return (
        <Win address="erp.yourbusiness.in/stock">
          <div className="pv-pad">
            <span className="pv-h">
              Stock · Main store <small>Reorder suggestions</small>
            </span>
            <div className="pv-table">
              {[
                ['Mustard oil 1 L', '12', 'Stockout risk', 'red'],
                ['Basmati rice 5 kg', '40', 'Reorder', 'amber'],
                ['Wheat atta 10 kg', '85', 'Healthy', 'green'],
                ['Detergent powder 1 kg', '210', 'Overstock', 'blue'],
                ['Tea 250 g', '64', 'Healthy', 'green'],
              ].map(([n, q, l, t]) => (
                <div key={n} className="pv-tr">
                  <span>{n}</span>
                  <span data-r="">{q}</span>
                  <span>
                    <i className="pv-chip" data-tone={t}>
                      {l}
                    </i>
                  </span>
                </div>
              ))}
            </div>
            <span className="pv-btn">Raise purchase order</span>
          </div>
        </Win>
      );
    case 'crm':
      return (
        <Win address="crm.yourbusiness.in">
          <div className="pv-pad">
            <span className="pv-h">Leads · this week</span>
            <div className="pv-cols">
              {[
                ['New', [['Priya S.', 'WhatsApp', 'green'], ['Rahul K.', 'IndiaMART', 'amber']]],
                ['Contacted', [['Ayesha M.', 'Website', 'blue']]],
                ['Site visit', [['Vikram T.', 'Instagram', 'pink'], ['Neha G.', 'WhatsApp', 'green']]],
                ['Negotiation', [['Arjun P.', 'Referral', 'grey']]],
              ].map(([st, cards]) => (
                <div key={st as string} className="pv-col">
                  <small>
                    {st as string} <em>{(cards as string[][]).length}</em>
                  </small>
                  {(cards as string[][]).map(([n, src, t]) => (
                    <span key={n} className="pv-card">
                      <b>{n}</b>
                      <small>2 BHK · Gomti Nagar</small>
                      <i className="pv-chip" data-tone={t}>
                        {src}
                      </i>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Win>
      );
    case 'bms':
      return (
        <Win address="building.yourcampus.in" dark>
          <div className="pv-pad">
            <span className="pv-h">
              Live building · 3 floors <small>142 kWh today</small>
            </span>
            {[
              ['Floor 1', ['Open office A', 'Open office B', 'Meeting 1', 'Meeting 2'], [1, 1, 0, 1]],
              ['Ground', ['Lobby', 'Café', 'Reception', 'Security'], [1, 0, 1, 1]],
            ].map(([f, rooms, on]) => (
              <div key={f as string} className="pv-floor-row">
                <small>{f as string}</small>
                <span className="pv-tiles pv-tiles-4">
                  {(rooms as string[]).map((r, i) => (
                    <span key={r} className="pv-tile" data-tone={(on as number[])[i] ? 'amber' : 'grey'}>
                      <b>{r}</b>
                      <small>{(on as number[])[i] ? 'Lights · AC 24°' : 'Off · empty'}</small>
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </Win>
      );
    case 'shop':
      return (
        <AppShot
          entry={entry}
          shot={{
            app: 'Your snack brand',
            hint: 'Healthy snacks · ships in 24 hours',
            promo: { title: 'Add ₹120 more for free delivery', text: 'UPI or cash on delivery' },
            section: 'Bestsellers',
            grid: true,
            items: [
              { id: 'm', name: 'Roasted makhana · Peri peri', sub: '90 g', price: 149, tag: 'Bestseller', tone: 'orange' },
              { id: 'r', name: 'Ragi chips · Masala', sub: '100 g', price: 99, tone: 'amber' },
              { id: 'c', name: 'Jaggery peanut chikki', sub: '200 g', price: 120, tone: 'yellow' },
              { id: 'a', name: 'Dark chocolate almonds', sub: '150 g', price: 299, tag: 'New', tone: 'rose' },
            ],
            note: { title: 'Order placed', text: 'Paid ₹468 by UPI · arrives Thursday' },
          }}
        />
      );
    case 'agent':
      return (
        <div className="pv-apps">
          <Phone className="pv-phone-c">
            <div className="pv-app pv-wa">
              <span className="pv-apphead pv-wa-head">
                <i>B</i>
                <b>Boom Audio · AI</b>
              </span>
              <span className="pv-msg pv-msg-me">Where is my order #1043?</span>
              <span className="pv-src">orders.lookup(&quot;#1043&quot;)</span>
              <span className="pv-msg">It’s out for delivery and should reach you today by 7 PM. Want the tracking link?</span>
              <span className="pv-msg pv-msg-me">Yes please</span>
            </div>
          </Phone>
        </div>
      );
    case 'reader':
      return (
        <Win address="ap.yourbusiness.in/inbox">
          <div className="pv-extract">
            <div className="pv-paper">
              <b>Tax invoice</b>
              <small>Corrugated boxes 12×10×8 · 400</small>
              <small>Packing tape 48 mm · 60</small>
              <small>M8 hex bolts, zinc · 2,000</small>
              <small>CGST 9% · SGST 9%</small>
              <small>Total ₹48,380</small>
            </div>
            <div className="pv-fields">
              {[
                ['Vendor', 'Shree Packaging Co.', 0.98],
                ['Invoice no.', 'SPC/24-25/1187', 0.96],
                ['Total', '₹48,380', 0.99],
              ].map(([l, val, c]) => (
                <span key={l as string}>
                  <small>{l as string}</small>
                  <b>{val as string}</b>
                  <span className="pv-meter">
                    <i style={{ width: `${(c as number) * 100}%` }} />
                  </span>
                </span>
              ))}
              <i className="pv-chip" data-tone="green">
                ✓ GSTIN valid
              </i>
              <i className="pv-chip" data-tone="red">
                ✕ Rates match the PO
              </i>
            </div>
          </div>
        </Win>
      );
    case 'clinic':
      return (
        <AppShot
          entry={entry}
          shot={{
            app: 'Your Clinic',
            hint: 'Your token 18 · about 20 minutes',
            promo: { title: 'Now serving token 14', text: 'We’ll message you two turns before yours' },
            section: 'Doctors today',
            grid: false,
            items: [
              { id: 'v', name: 'Dr. A. Verma', sub: 'General physician', price: '6 waiting', tone: 'sky' },
              { id: 'k', name: 'Dr. S. Khan', sub: 'Paediatrics', price: '3 waiting', tone: 'teal' },
              { id: 'm', name: 'Dr. R. Mishra', sub: 'Orthopaedics', price: 'Free now', tone: 'violet' },
            ],
            note: { title: 'You’re next', text: 'Dr. A. Verma · Room 3' },
          }}
        />
      );
    case 'restaurant':
      return (
        <Win address="kitchen.yourcafe.in">
          <div className="pv-pad">
            <span className="pv-h">
              Kitchen display <small>QR orders from tables</small>
            </span>
            <div className="pv-cols pv-cols-3">
              {[
                ['New', 'Table 4', ['Masala chai × 2', 'Paneer tikka bowl']],
                ['Preparing', 'Table 7', ['Thai curry bowl', 'Cold coffee']],
                ['Ready', 'Table 2', ['Brownie & ice cream']],
              ].map(([st, t, items]) => (
                <div key={st as string} className="pv-col">
                  <small>{st as string}</small>
                  <span className="pv-card">
                    <b>{t as string}</b>
                    {(items as string[]).map((it) => (
                      <small key={it}>{it}</small>
                    ))}
                    <i className="pv-chip" data-tone={st === 'Ready' ? 'green' : st === 'New' ? 'brand' : 'amber'}>
                      {st === 'Ready' ? 'Serve' : st === 'New' ? 'Accept' : '6 min'}
                    </i>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Win>
      );
  }
}

/* ─── Entry point ────────────────────────────────────────────────── */

export function SolutionPreview({ entry, className }: { entry: CatalogueEntry; className?: string }) {
  const { accent, accentInk } = entryColors(entry);
  const style = { '--b': accent, '--bi': accentInk } as CSSProperties;
  let body: ReactNode;
  if (isLive(entry)) body = typeof entry.demo === 'string' ? <BespokePv entry={entry} demo={entry.demo} /> : <EnginePv entry={entry} demo={entry.demo} />;
  else
    body = (
      <Win address={`${entry.slug}.demo`}>
        <div className="pv-pad">
          <span className="pv-h">{entry.name}</span>
          <span className="pv-tags">
            {entry.modules.slice(0, 4).map((m) => (
              <i key={m} className="pv-chip" data-tone="brand">
                {m}
              </i>
            ))}
          </span>
        </div>
      </Win>
    );
  return (
    <div className={cx('pv', className)} style={style} aria-hidden="true">
      <div className="pv-in">{body}</div>
    </div>
  );
}
