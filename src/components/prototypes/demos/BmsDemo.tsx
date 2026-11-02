'use client';

import { useRef, useState } from 'react';
import { Bell, Check, Fan, Leaf, Lightbulb, Minus, Plus, Thermometer, Users, Zap } from 'lucide-react';
import { WindowFrame } from '../Frames';
import { useInView, useInterval, useToast } from '../hooks';
import { DemoToast, Kpi } from '../ui';
import { cx } from '@/lib/utils';
import type { DemoProps } from '../LiveDemo';

/**
 * Smart Building BMS (D-050). A simulated five-floor office: occupancy changes every ~30 s,
 * temperatures move towards their set-points, the load is recomputed every 2 s while in view.
 * Everything is deterministic from the tick count, so server and client render the same first frame.
 */

interface ZoneDef {
  name: string;
  busy: number;
  capacity: number;
  /** Always-on load (server room) */
  critical?: boolean;
}

const FLOORS: { name: string; zones: ZoneDef[] }[] = [
  { name: 'Ground', zones: [{ name: 'Lobby', busy: 0.9, capacity: 30 }, { name: 'Café', busy: 0.6, capacity: 40 }, { name: 'Reception', busy: 0.95, capacity: 6 }, { name: 'Security', busy: 1, capacity: 3 }] },
  { name: 'Floor 1', zones: [{ name: 'Open office A', busy: 0.9, capacity: 60 }, { name: 'Open office B', busy: 0.7, capacity: 60 }, { name: 'Meeting 1', busy: 0.45, capacity: 10 }, { name: 'Meeting 2', busy: 0.15, capacity: 8 }] },
  { name: 'Floor 2', zones: [{ name: 'Open office C', busy: 0.75, capacity: 70 }, { name: 'Training room', busy: 0.2, capacity: 30 }, { name: 'Meeting 3', busy: 0.5, capacity: 12 }, { name: 'Pantry', busy: 0.55, capacity: 15 }] },
  { name: 'Floor 3', zones: [{ name: 'Open office D', busy: 0.55, capacity: 50 }, { name: 'Board room', busy: 0.1, capacity: 16 }, { name: 'Meeting 4', busy: 0.35, capacity: 8 }, { name: 'Phone booths', busy: 0.6, capacity: 6 }] },
  { name: 'Floor 4', zones: [{ name: 'Server room', busy: 0, capacity: 2, critical: true }, { name: 'Storage', busy: 0.05, capacity: 4 }, { name: 'Plant room', busy: 0.05, capacity: 2 }, { name: 'Terrace lounge', busy: 0.25, capacity: 25 }] },
];
const ZONES = FLOORS.flatMap((f, fi) => f.zones.map((z, zi) => ({ ...z, floor: fi, index: fi * 4 + zi })));

/** Deterministic pseudo-random number in [0, 1). */
function noise(a: number, b: number): number {
  const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const COMFORT = 24;
const ECO_SETBACK = 26;
const BASE_KW = 14; // lifts, pumps, common lighting

interface ZoneState {
  setpoint: number;
  temp: number;
}

function occupancy(zone: (typeof ZONES)[number], tick: number): number {
  if (zone.critical) return 0;
  const period = Math.floor(tick / 15);
  if (noise(period, zone.index) > zone.busy) return 0;
  return 1 + Math.floor(noise(period + 0.5, zone.index + 0.5) * zone.capacity * 0.8);
}

/** kW for one zone. Empty zones in eco mode set back to 26 °C with lights off. */
function zoneLoad(zone: (typeof ZONES)[number], people: number, state: ZoneState, eco: boolean) {
  if (zone.critical) return { hvac: 6.5, lights: 0.2, ecoActive: false };
  const ecoActive = eco && people === 0;
  const setpoint = ecoActive ? ECO_SETBACK : state.setpoint;
  const size = zone.capacity / 20 + 0.6;
  const hvac = Math.max(0.3, size * (1.6 + (30 - setpoint) * 0.42 + people * 0.01));
  return { hvac, lights: ecoActive ? 0 : size * 0.45, ecoActive };
}

/** A minute of simulated history (ticks -29 … -1), so the chart has a line from the first frame. */
function initialHistory(): number[] {
  const zones = initialZones();
  return Array.from({ length: 29 }, (_, k) => {
    const t = k - 29;
    const kw = ZONES.reduce((s, z, i) => {
      const l = zoneLoad(z, occupancy(z, t), zones[i]!, false);
      return s + l.hvac + l.lights;
    }, BASE_KW);
    return kw + (noise(t, 99) - 0.5) * 2.4;
  });
}

function initialZones(): ZoneState[] {
  return ZONES.map((z) => ({ setpoint: z.critical ? 20 : COMFORT, temp: (z.critical ? 20 : COMFORT) + 0.4 + noise(1, z.index) * 1.2 }));
}

export default function BmsDemo({ compact = false }: DemoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref);
  const [tick, setTick] = useState(0);
  const [eco, setEco] = useState(false);
  const [floor, setFloor] = useState(1);
  const [zones, setZones] = useState<ZoneState[]>(initialZones);
  const [history, setHistory] = useState<number[]>(initialHistory);
  const [alerts, setAlerts] = useState([
    { id: 'A-118', where: 'Floor 4 · Plant room · Chiller 2', text: 'Condenser temperature rising for 40 min — check fan and fins.', level: 'high' as const, ack: false },
    { id: 'A-119', where: 'Floor 1 · Meeting 2', text: 'Cooling at full power with nobody in the room.', level: 'low' as const, ack: false },
  ]);
  const [toast, showToast] = useToast();

  const people = ZONES.map((z) => occupancy(z, tick));
  const loads = ZONES.map((z, i) => zoneLoad(z, people[i]!, zones[i]!, eco));
  const normal = ZONES.map((z, i) => zoneLoad(z, people[i]!, zones[i]!, false));
  const sum = (arr: { hvac: number; lights: number }[]) => BASE_KW + arr.reduce((s, l) => s + l.hvac + l.lights, 0);
  const jitter = (noise(tick, 99) - 0.5) * 2.4;
  const total = sum(loads) + jitter;
  const saving = sum(normal) - sum(loads);
  const floorKw = FLOORS.map((_, fi) => loads.slice(fi * 4, fi * 4 + 4).reduce((s, l) => s + l.hvac + l.lights, 0));
  const maxFloor = Math.max(...floorKw, 1);
  const series = [...history, total].slice(-30);

  useInterval(
    () => {
      setHistory((h) => [...h, total].slice(-29));
      setTick((t) => t + 1);
      setZones((zs) =>
        zs.map((z, i) => {
          const target = loads[i]!.ecoActive ? ECO_SETBACK : z.setpoint;
          return { ...z, temp: z.temp + (target - z.temp) * 0.18 + (noise(tick, i) - 0.5) * 0.08 };
        }),
      );
    },
    2000,
    live,
  );

  const nudge = (index: number, delta: number) =>
    setZones((zs) => zs.map((z, i) => (i === index ? { ...z, setpoint: Math.min(28, Math.max(18, z.setpoint + delta)) } : z)));

  const toggleEco = () => {
    setEco((e) => !e);
    showToast(eco ? 'Eco mode off — every zone back to its own set-point.' : 'Eco mode on — empty zones set back to 26 °C, lights off.');
  };

  const acknowledge = (id: string) => {
    setAlerts((all) => all.map((a) => (a.id === id ? { ...a, ack: true } : a)));
    showToast(`Alert ${id} acknowledged — maintenance ticket raised.`);
  };

  const max = Math.max(...series, 1) * 1.1;
  const min = Math.min(...series, max) * 0.85;
  const points = series.map((v, i) => `${(i / 29) * 100},${40 - ((v - min) / (max - min || 1)) * 38}`).join(' ');

  return (
    <WindowFrame title="Smart Building BMS — prototype" bodyClassName={cx('proto bg-bg', compact ? 'h-[36rem]' : 'min-h-[38rem]')}>
      <div ref={ref} data-lenis-prevent={compact || undefined} className={cx('h-full p-4', compact && 'ui-scroll')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-[0.95rem] font-[800]">
              Tower A · live
              <span className="ui-live" aria-hidden="true" />
            </h3>
            <p className="text-[0.72rem] text-fg-3">Simulated sensors · readings every 2 s</p>
          </div>
          <button type="button" role="switch" aria-checked={eco} onClick={toggleEco} className={cx('ui-switch', eco && 'is-on')}>
            <span className="ui-switch-track" aria-hidden="true">
              <span />
            </span>
            <Leaf size={14} aria-hidden="true" /> Eco mode
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 @2xl:grid-cols-4">
          <Kpi label="Building load" value={`${total.toFixed(1)} kW`} />
          <Kpi label="Eco saving now" value={`${saving.toFixed(1)} kW`} tone={saving > 0.05 ? 'green' : undefined} hint={eco ? `${((saving / (total + saving)) * 100).toFixed(0)}% less than normal` : 'Turn on Eco mode'} />
          <Kpi label="People in" value={people.reduce((a, b) => a + b, 0)} />
          <Kpi label="Open alerts" value={alerts.filter((a) => !a.ack).length} tone={alerts.some((a) => !a.ack) ? 'red' : 'green'} />
        </div>

        <div className="mt-3 grid gap-3 @3xl:grid-cols-[12rem_minmax(0,1fr)]">
          <div className="ui-panel p-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">Floors · load</p>
            <ol className="mt-2 flex flex-col-reverse gap-1.5" aria-label="Choose a floor">
              {FLOORS.map((f, fi) => (
                <li key={f.name}>
                  <button
                    type="button"
                    aria-pressed={floor === fi}
                    onClick={() => setFloor(fi)}
                    className={cx('ui-floor w-full', floor === fi && 'is-active')}
                  >
                    <span className="flex justify-between text-[0.72rem]">
                      <span className="font-semibold">{f.name}</span>
                      <span className="tabular-nums">{floorKw[fi]!.toFixed(1)} kW</span>
                    </span>
                    <span className="ui-bar mt-1 block" aria-hidden="true">
                      <span style={{ width: `${(floorKw[fi]! / maxFloor) * 100}%` }} />
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-3 border-t border-line pt-2">
              <p className="flex items-center justify-between text-[0.68rem] text-fg-3">
                <span>Last minute</span>
                <span className="tabular-nums">{total.toFixed(1)} kW</span>
              </p>
              <svg viewBox="0 0 100 42" className="mt-1 h-14 w-full" preserveAspectRatio="none" aria-hidden="true">
                <polyline points={points} fill="none" stroke="var(--brand-ink)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <ul className="grid gap-2 @md:grid-cols-2">
              {FLOORS[floor]!.zones.map((z, zi) => {
                const i = floor * 4 + zi;
                const p = people[i]!;
                const l = loads[i]!;
                const st = zones[i]!;
                return (
                  <li key={z.name} className={cx('ui-panel p-3 transition-colors', l.ecoActive && 'ui-eco')}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold">{z.name}</p>
                      {l.ecoActive ? (
                        <span className="ui-chip ui-green">
                          <Leaf size={11} aria-hidden="true" /> Eco
                        </span>
                      ) : z.critical ? (
                        <span className="ui-chip ui-blue">Always on</span>
                      ) : (
                        <span className={cx('ui-chip', p ? 'ui-brand' : 'ui-grey')}>{p ? 'Occupied' : 'Empty'}</span>
                      )}
                    </div>
                    <dl className="mt-2 grid grid-cols-4 gap-1 text-[0.7rem]">
                      <div>
                        <dt className="flex items-center gap-1 text-fg-3">
                          <Thermometer size={11} aria-hidden="true" /> Temp
                        </dt>
                        <dd className="font-semibold tabular-nums">{st.temp.toFixed(1)}°</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 text-fg-3">
                          <Users size={11} aria-hidden="true" /> People
                        </dt>
                        <dd className="font-semibold tabular-nums">{p}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 text-fg-3">
                          <Fan size={11} aria-hidden="true" /> AC
                        </dt>
                        <dd className="font-semibold tabular-nums">{l.hvac.toFixed(1)} kW</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 text-fg-3">
                          <Lightbulb size={11} aria-hidden="true" /> Lights
                        </dt>
                        <dd className="font-semibold">{l.lights > 0 ? 'On' : 'Off'}</dd>
                      </div>
                    </dl>
                    {!z.critical && (
                      <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-[0.72rem]">
                        <span className="text-fg-3">Set-point {l.ecoActive ? `${ECO_SETBACK}° (eco)` : `${st.setpoint}°`}</span>
                        <span className="flex gap-1">
                          <button type="button" className="ui-icon-btn !size-6" aria-label={`Lower ${z.name} set-point`} onClick={() => nudge(i, -1)}>
                            <Minus size={13} aria-hidden="true" />
                          </button>
                          <button type="button" className="ui-icon-btn !size-6" aria-label={`Raise ${z.name} set-point`} onClick={() => nudge(i, 1)}>
                            <Plus size={13} aria-hidden="true" />
                          </button>
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="ui-panel p-3">
              <p className="flex items-center gap-1.5 text-[0.75rem] font-[800]">
                <Bell size={13} aria-hidden="true" /> Alerts
              </p>
              <ul className="mt-2 space-y-2">
                {alerts.map((a) => (
                  <li key={a.id} className={cx('flex flex-wrap items-start justify-between gap-2 rounded-lg p-2', a.ack ? 'bg-bg' : a.level === 'high' ? 'ui-red' : 'ui-amber')}>
                    <div className="min-w-0">
                      <p className="text-[0.7rem] font-semibold">
                        {a.id} · {a.where}
                      </p>
                      <p className="text-[0.72rem]">{a.text}</p>
                    </div>
                    {a.ack ? (
                      <span className="ui-chip ui-green">
                        <Check size={11} aria-hidden="true" /> Ticket raised
                      </span>
                    ) : (
                      <button type="button" className="ui-btn" onClick={() => acknowledge(a.id)}>
                        <Zap size={13} aria-hidden="true" /> Acknowledge
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
