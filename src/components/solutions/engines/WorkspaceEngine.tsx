'use client';

import { useEffect, useRef, useState } from 'react';
import { ChartColumn, Check, CircleDot, FileText, LayoutGrid, Loader2, Play, RotateCcw, Table2 } from 'lucide-react';
import type { WorkspaceSkin, WsChartView, WsColumn, WsDocView, WsRunView, WsTableView, WsTilesView } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { inr, num, useToast } from '@/components/prototypes/hooks';
import { DemoToast, Kpi, Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { AddOnStrip, toneClass, useBrandName, type EngineProps } from './shared';

/**
 * Workspace engine (D-053): a small business app with a sidebar of views — tables with row and bulk
 * actions, tiles that change state, a scripted "run" (payroll, BOM explosion, discharge bill) and a
 * document. Pharmacy, warehouse, school, hospital, HR and manufacturing skins all use it.
 */

const VIEW_ICON = { table: Table2, tiles: LayoutGrid, run: Play, doc: FileText, chart: ChartColumn } as const;

type Row = WsTableView['rows'][number];

function cell(value: string | number | undefined, col: WsColumn) {
  if (value === undefined) return '—';
  if (typeof value === 'number') return col.format === 'inr' ? inr(value) : num(value);
  return value;
}

export default function WorkspaceEngine({ skin, slug }: EngineProps<WorkspaceSkin>) {
  const org = useBrandName(skin.org);
  const [viewId, setViewId] = useState(skin.views[0]!.id);
  const [rows, setRows] = useState<Record<string, Row[]>>(() =>
    Object.fromEntries(skin.views.filter((v): v is WsTableView => v.kind === 'table').map((v) => [v.id, v.rows])),
  );
  const [tiles, setTiles] = useState<Record<string, string>>(() =>
    Object.fromEntries(skin.views.flatMap((v) => (v.kind === 'tiles' ? v.groups.flatMap((g) => g.tiles.map((t) => [t.id, t.state])) : []))),
  );
  const [toast, showToast] = useToast();
  const view = skin.views.find((v) => v.id === viewId)!;

  const count = (spec: { view: string; status: string[] }) => (rows[spec.view] ?? []).filter((r) => spec.status.includes(r.status)).length;

  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[40rem]">
      <div className="flex h-full">
        {/* Sidebar (wide frames) */}
        <nav aria-label={`${org} menu`} className="hidden w-48 shrink-0 flex-col border-r border-line bg-surface p-3 @3xl:flex">
          <p className="flex items-center gap-2 px-1.5 pb-3">
            <span className="grid size-7 place-items-center rounded-lg bg-[var(--brand-ink)] text-[0.65rem] font-bold text-white" aria-hidden="true">
              {org.slice(0, 2).toUpperCase()}
            </span>
            <span className="min-w-0 truncate text-[0.8rem] font-[800]">{org}</span>
          </p>
          <ul className="space-y-0.5">
            {skin.views.map((v) => {
              const Icon = VIEW_ICON[v.kind];
              return (
                <li key={v.id}>
                  <button
                    type="button"
                    aria-current={v.id === viewId ? 'page' : undefined}
                    onClick={() => setViewId(v.id)}
                    className={cx(
                      'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[0.78rem] font-semibold transition-colors',
                      v.id === viewId ? 'bg-[color-mix(in_oklab,var(--brand)_14%,#fff)] text-[color-mix(in_oklab,var(--brand-ink)_88%,#000)]' : 'text-fg-2 hover:bg-surface-2',
                    )}
                  >
                    <Icon size={14} aria-hidden="true" /> {v.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <AddOnStrip slug={slug} className="mt-auto flex-col items-start" />
        </nav>

        <div className="flex min-w-0 flex-1 flex-col p-4">
          {/* Narrow frames: views as a segmented control */}
          {/* Wrapped: .ui-seg sets its own display, which would beat a hidden utility on the control itself */}
          <div className="mb-3 @3xl:hidden">
            <Segmented label="Views" value={viewId} onChange={setViewId} options={skin.views.map((v) => ({ value: v.id, label: v.label }))} />
          </div>
          <div className="grid grid-cols-2 gap-2 @xl:grid-cols-4">
            {skin.kpis.map((k) => (
              <Kpi key={k.label} label={k.label} value={k.count ? count(k.count) : k.value} tone={k.tone} hint={k.hint} />
            ))}
          </div>
          <div className="mt-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-[0.95rem] font-[800]">{view.title}</h3>
              {view.hint && <p className="text-[0.72rem] text-fg-3">{view.hint}</p>}
            </div>
          </div>
          <div key={view.id} className="ui-pop mt-3 min-h-0 flex-1">
            {view.kind === 'table' && (
              <TableView
                view={view}
                rows={rows[view.id] ?? []}
                setRows={(fn) => setRows((all) => ({ ...all, [view.id]: fn(all[view.id] ?? []) }))}
                showToast={showToast}
              />
            )}
            {view.kind === 'tiles' && <TilesView view={view} states={tiles} setState={(id, s) => setTiles((t) => ({ ...t, [id]: s }))} showToast={showToast} />}
            {view.kind === 'run' && <RunView view={view} showToast={showToast} />}
            {view.kind === 'doc' && <DocView view={view} org={org} />}
            {view.kind === 'chart' && <ChartView view={view} />}
          </div>
          <AddOnStrip slug={slug} className="mt-2 @3xl:hidden" />
        </div>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}

function TableView({
  view,
  rows,
  setRows,
  showToast,
}: {
  view: WsTableView;
  rows: Row[];
  setRows: (fn: (rows: Row[]) => Row[]) => void;
  showToast: (m: string) => void;
}) {
  const [filter, setFilter] = useState('all');
  const present = Object.keys(view.statuses).filter((s) => rows.some((r) => r.status === s));
  const shown = filter === 'all' ? rows : rows.filter((r) => r.status === filter);
  const bulkCount = view.bulk ? rows.filter((r) => view.bulk!.when.includes(r.status)).length : 0;

  const act = (row: Row) => {
    const a = view.rowAction!;
    setRows((all) => all.map((r) => (r.id === row.id ? { ...r, status: a.to } : r)));
    showToast(a.toast.replace('{name}', String(row.cells[view.nameKey] ?? '')));
  };
  const bulk = () => {
    const b = view.bulk!;
    setRows((all) => all.map((r) => (b.when.includes(r.status) ? { ...r, status: b.to } : r)));
    showToast(b.toast.replace('{count}', String(bulkCount)));
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented
          label="Filter by status"
          value={filter}
          onChange={setFilter}
          options={[{ value: 'all', label: `All ${rows.length}` }, ...present.map((s) => ({ value: s, label: `${view.statuses[s]!.label} ${rows.filter((r) => r.status === s).length}` }))]}
        />
        {view.bulk && (
          <button type="button" className="ui-btn" disabled={bulkCount === 0} onClick={bulk}>
            {view.bulk.label} {bulkCount > 0 && `(${bulkCount})`}
          </button>
        )}
      </div>
      <div data-lenis-prevent className="ui-scroll ui-panel mt-2 min-h-0 flex-1" tabIndex={0} aria-label={view.title}>
        <table className="w-full min-w-[34rem] text-left text-[0.74rem]">
          <thead className="sticky top-0 bg-surface">
            <tr className="border-b border-line text-[0.66rem] uppercase tracking-[0.06em] text-fg-3">
              {view.columns.map((c) => (
                <th key={c.key} scope="col" className={cx('px-3 py-2 font-semibold', c.align === 'right' && 'text-right')}>
                  {c.label}
                </th>
              ))}
              <th scope="col" className="px-3 py-2 font-semibold">
                Status
              </th>
              {view.rowAction && (
                <th scope="col" className="px-3 py-2">
                  <span className="sr-only">Action</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => {
              const st = view.statuses[row.status]!;
              const can = view.rowAction?.when.includes(row.status);
              return (
                <tr key={row.id} className="border-b border-line last:border-0">
                  {view.columns.map((c, i) => (
                    <td key={c.key} className={cx('px-3 py-2', c.align === 'right' && 'text-right tabular-nums', i === 0 && 'font-semibold')}>
                      {cell(row.cells[c.key], c)}
                    </td>
                  ))}
                  <td className="px-3 py-2">
                    <span key={row.status} className={cx('ui-chip ui-pop', toneClass(st.tone))}>
                      {st.label}
                    </span>
                  </td>
                  {view.rowAction && (
                    <td className="px-3 py-2 text-right">
                      {can && (
                        <button type="button" className="ui-btn ui-btn-ghost !min-h-0 !py-1" onClick={() => act(row)}>
                          {view.rowAction.label}
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TilesView({
  view,
  states,
  setState,
  showToast,
}: {
  view: WsTilesView;
  states: Record<string, string>;
  setState: (id: string, state: string) => void;
  showToast: (m: string) => void;
}) {
  const order = view.states.map((s) => s.id);
  const all = view.groups.flatMap((g) => g.tiles);
  const cycle = (id: string, label: string) => {
    const next = order[(order.indexOf(states[id] ?? order[0]!) + 1) % order.length]!;
    setState(id, next);
    showToast(`${label} → ${view.states.find((s) => s.id === next)!.label}`);
  };
  return (
    <div className="flex h-full flex-col">
      <ul className="flex flex-wrap gap-2 text-[0.7rem]" aria-label="Legend">
        {view.states.map((s) => (
          <li key={s.id} className={cx('ui-chip', toneClass(s.tone))}>
            {s.label} · {all.filter((t) => states[t.id] === s.id).length}
          </li>
        ))}
      </ul>
      <div data-lenis-prevent className="ui-scroll mt-2 min-h-0 flex-1 space-y-3 pr-1">
        {view.groups.map((g) => (
          <section key={g.label} aria-label={g.label}>
            <h4 className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">{g.label}</h4>
            <ul className="mt-1.5 grid grid-cols-3 gap-1.5 @md:grid-cols-5 @2xl:grid-cols-7">
              {g.tiles.map((t) => {
                const st = view.states.find((s) => s.id === states[t.id])!;
                return (
                  <li key={t.id}>
                    <button type="button" onClick={() => cycle(t.id, t.label)} className="ui-floor w-full bg-surface" aria-label={`${t.label}: ${st.label}. Change`}>
                      <span className="block truncate text-[0.72rem] font-[750]">{t.label}</span>
                      {t.sub && <span className="block truncate text-[0.62rem] text-fg-3">{t.sub}</span>}
                      <span key={st.id} className={cx('ui-chip ui-pop mt-1', toneClass(st.tone))}>
                        {st.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function RunView({ view, showToast }: { view: WsRunView; showToast: (m: string) => void }) {
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [step, setStep] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const run = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    setPhase('running');
    setStep(0);
    view.steps.forEach((_, i) => timers.current.push(window.setTimeout(() => setStep(i + 1), 450 + i * 520)));
    timers.current.push(
      window.setTimeout(
        () => {
          setPhase('done');
          showToast(view.toast);
        },
        500 + view.steps.length * 520,
      ),
    );
  };

  return (
    <div className="flex h-full flex-col gap-3 @2xl:flex-row">
      <div className="ui-panel shrink-0 p-3 @2xl:w-64">
        <button type="button" className="ui-btn w-full" onClick={run} disabled={phase === 'running'}>
          {phase === 'done' ? <RotateCcw size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />} {phase === 'done' ? 'Run again' : view.button}
        </button>
        <ol className="mt-3 space-y-1.5 text-[0.74rem]" aria-live="polite">
          {view.steps.map((s, i) => {
            const done = step > i;
            const now = phase === 'running' && step === i;
            return (
              <li key={s} className={cx('flex items-start gap-2', !done && !now && 'text-fg-3')}>
                {done ? (
                  <Check size={14} className="mt-0.5 shrink-0 ui-text-green" aria-hidden="true" />
                ) : now ? (
                  <Loader2 size={14} className="ui-spin mt-0.5 shrink-0 text-[var(--brand-ink)]" aria-hidden="true" />
                ) : (
                  <CircleDot size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                )}
                {s}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="ui-panel min-h-0 flex-1 overflow-hidden">
        {phase === 'done' ? (
          <div className="ui-pop flex h-full flex-col">
            <p className="border-b border-line px-3 py-2 text-[0.78rem] font-[750]">{view.result.title}</p>
            <div data-lenis-prevent className="ui-scroll min-h-0 flex-1" tabIndex={0} aria-label={view.result.title}>
              <table className="w-full min-w-[26rem] text-left text-[0.74rem]">
                <thead className="sticky top-0 bg-surface">
                  <tr className="border-b border-line text-[0.66rem] uppercase tracking-[0.06em] text-fg-3">
                    {view.result.columns.map((c) => (
                      <th key={c.key} scope="col" className={cx('px-3 py-2 font-semibold', c.align === 'right' && 'text-right')}>
                        {c.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {view.result.rows.map((r, i) => (
                    <tr key={i} className="border-b border-line last:border-0">
                      {view.result.columns.map((c, j) => (
                        <td key={c.key} className={cx('px-3 py-2', c.align === 'right' && 'text-right tabular-nums', j === 0 && 'font-semibold')}>
                          {cell(r[c.key], c)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {view.result.total && (
              <p className="flex justify-between border-t border-line px-3 py-2 text-[0.8rem] font-[800]">
                <span>{view.result.total.label}</span>
                <span className="tabular-nums">{view.result.total.value}</span>
              </p>
            )}
          </div>
        ) : (
          <div className="grid h-full place-items-center p-6 text-center text-[0.8rem] text-fg-3">
            {phase === 'running' ? (
              <span className="flex flex-col items-center gap-3">
                <span className="ui-skel h-2.5 w-48 rounded-full" />
                <span className="ui-skel h-2.5 w-36 rounded-full" />
                <span className="ui-skel h-2.5 w-52 rounded-full" />
              </span>
            ) : (
              <span>Press “{view.button}” to watch the system do the work.</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ChartView({ view }: { view: WsChartView }) {
  // Headroom above the tallest bar for its value label
  const max = (Math.max(...view.series.flatMap((s) => s.values)) || 1) * 1.12;
  const fmt = (v: number) => (view.format === 'inr' ? inr(v) : num(v));
  return (
    <figure className="ui-panel flex h-full flex-col p-3" aria-label={view.title}>
      <ul className="flex flex-wrap gap-3 text-[0.68rem] text-fg-2" aria-label="Legend">
        {view.series.map((s, i) => (
          <li key={s.label} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={cx('size-2.5 rounded-sm', i === 0 ? 'bg-[var(--brand)]' : 'bg-[var(--line-strong)]')} />
            {s.label}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex min-h-0 flex-1 items-end gap-2">
        {view.categories.map((c, ci) => (
          <div key={c} className="flex h-full min-w-0 flex-1 flex-col justify-end">
            <div className="flex min-h-0 flex-1 items-end justify-center gap-1">
              {view.series.map((s, si) => (
                <span key={s.label} className="flex h-full w-full max-w-7 flex-col items-center justify-end">
                  {si === 0 && (
                    <span aria-hidden="true" className="mb-0.5 whitespace-nowrap text-[0.6rem] font-semibold tabular-nums text-fg-2">
                      {fmt(s.values[ci]!)}
                    </span>
                  )}
                  <span
                    className={cx('ws-bar block w-full rounded-t', si === 0 ? 'bg-[var(--brand)]' : 'bg-[var(--line-strong)]')}
                    style={{ height: `${(s.values[ci]! / max) * 100}%`, animationDelay: `${ci * 50}ms` }}
                    title={`${s.label}: ${fmt(s.values[ci]!)}`}
                  />
                </span>
              ))}
            </div>
            <span className="mt-1.5 truncate text-center text-[0.64rem] text-fg-3">{c}</span>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>{view.title}</caption>
        <tbody>
          {view.categories.map((c, ci) => (
            <tr key={c}>
              <th scope="row">{c}</th>
              {view.series.map((s) => (
                <td key={s.label}>{fmt(s.values[ci]!)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {view.note && <figcaption className="mt-2 text-[0.7rem] text-fg-2">{view.note}</figcaption>}
    </figure>
  );
}

function DocView({ view, org }: { view: WsDocView; org: string }) {
  const d = view.doc;
  return (
    <div data-lenis-prevent className="ui-scroll h-full">
      <article className="mx-auto max-w-lg rounded-lg border border-line bg-white p-5 shadow-[var(--shadow-sm)]">
        <header className="flex items-start justify-between gap-3 border-b-2 border-[var(--brand)] pb-3">
          <div>
            <p className="text-[0.95rem] font-[800]">{org}</p>
            <p className="text-[0.68rem] text-fg-3">{d.sub}</p>
          </div>
          <p className="text-[0.78rem] font-[800] uppercase tracking-[0.08em] text-[var(--brand-ink)]">{d.heading}</p>
        </header>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[0.72rem]">
          {d.meta.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2">
              <dt className="text-fg-3">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <table className="mt-4 w-full text-[0.76rem]">
          <tbody>
            {d.lines.map((l) => (
              <tr key={l.label} className={cx('border-b border-line', l.strong && 'font-[800]')}>
                <th scope="row" className="py-1.5 text-left font-[inherit]">
                  {l.label}
                </th>
                <td className="py-1.5 text-right tabular-nums">{l.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {d.footer && <p className="mt-4 text-[0.66rem] text-fg-3">{d.footer}</p>}
      </article>
    </div>
  );
}

