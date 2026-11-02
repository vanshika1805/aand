'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, CircleSlash, Play } from 'lucide-react';
import type { VisionBox, VisionSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { DemoToast, Kpi, Segmented } from '@/components/prototypes/ui';
import { useToast } from '@/components/prototypes/hooks';
import { cx } from '@/lib/utils';
import { AddOnStrip, type EngineProps } from './shared';

/**
 * Vision engine (D-053): a camera checks each item, draws boxes around what it found and acts on anything
 * flagged above the chosen sensitivity — a part rejected on the line, or a vehicle held at the gate (scene
 * "gate", for number-plate reading). The scene is drawn, not filmed — a built system runs a trained model
 * on a real camera feed.
 */

const SENSITIVITY = { Low: 0.85, Normal: 0.7, High: 0.55 } as const;
type Sensitivity = keyof typeof SENSITIVITY;
type Frame = VisionSkin['frames'][number];

const WORDS = {
  part: {
    checked: 'Checked',
    passed: 'Passed',
    flagged: 'Rejected',
    pass: 'PASS',
    flag: 'REJECT',
    log: 'Inspection log',
    empty: 'Every part checked appears here, with the photo saved for rejects.',
    idle: 'to send a part past the camera.',
    clear: 'No defects',
    toast: 'rejected',
    after: 'Photo saved to the defect log.',
    foot: 'Sensitivity sets the confidence a defect needs to reject a part: High catches more, Low rejects less.',
  },
  gate: {
    checked: 'Vehicles',
    passed: 'Let in',
    flagged: 'Held for the guard',
    pass: 'OPEN',
    flag: 'HOLD',
    log: 'Gate log',
    empty: 'Every vehicle appears here with its plate, the time and a photo.',
    idle: 'to bring a vehicle to the gate.',
    clear: 'Plate read',
    toast: 'held at the gate',
    after: 'The guard has been alerted.',
    foot: 'Sensitivity sets how sure the camera must be before it holds a vehicle: High holds more for the guard, Low lets more through.',
  },
} as const;

function DefectMark({ b }: { b: VisionBox }) {
  const cx0 = b.x + b.w / 2;
  const cy0 = b.y + b.h / 2;
  const label = b.label.toLowerCase();
  if (label.includes('scratch')) return <path d={`M${b.x + 4} ${b.y + b.h - 4} L${b.x + b.w - 4} ${b.y + 5}`} stroke="#6b7280" strokeWidth="1.6" strokeLinecap="round" />;
  if (label.includes('dent')) return <ellipse cx={cx0} cy={cy0} rx={b.w / 3} ry={b.h / 3} fill="rgb(55 65 81 / 0.35)" />;
  if (label.includes('print') || label.includes('label')) return <rect x={b.x + 3} y={b.y + 3} width={b.w - 6} height={b.h - 6} rx="2" fill="rgb(17 24 39 / 0.25)" />;
  if (label.includes('burr') || label.includes('edge')) return <path d={`M${b.x + 3} ${cy0} l4 -4 l4 4 l4 -4 l4 4`} stroke="#4b5563" strokeWidth="1.4" fill="none" />;
  if (label.includes('hidden') || label.includes('mud')) return <ellipse cx={cx0 + 6} cy={cy0} rx={b.w / 3} ry={b.h / 2.4} fill="rgb(120 85 45 / 0.75)" />;
  return null;
}

/** A metal bracket on the conveyor */
function PartScene() {
  return (
    <>
      <rect x="70" y="30" width="180" height="130" rx="12" fill="url(#vision-metal)" />
      {[
        [92, 52],
        [228, 52],
        [92, 138],
        [228, 138],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#374151" />
      ))}
      <rect x="130" y="80" width="60" height="30" rx="4" fill="#e5e7eb" stroke="#9ca3af" />
    </>
  );
}

/** A vehicle at the gate, seen from the front, with its number plate */
function GateScene({ frame }: { frame: Frame }) {
  const body = frame.color ?? '#9ca3af';
  return (
    <>
      <path d="M104 72 L122 46 H198 L216 72 Z" fill={body} />
      <path d="M112 70 L126 50 H194 L208 70 Z" fill="#1e293b" opacity="0.85" />
      <rect x="84" y="70" width="152" height="74" rx="14" fill={body} />
      <rect x="84" y="70" width="152" height="74" rx="14" fill="url(#vision-shade)" />
      <rect x="96" y="86" width="30" height="12" rx="5" fill="#fef9c3" />
      <rect x="194" y="86" width="30" height="12" rx="5" fill="#fef9c3" />
      <rect x="138" y="88" width="44" height="22" rx="4" fill="#111827" opacity="0.55" />
      <rect x="128" y="124" width="64" height="16" rx="2" fill="#fafafa" stroke="#111827" strokeWidth="1" />
      <text x="160" y="135.5" fontSize="8.4" textAnchor="middle" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#111827">
        {frame.plate}
      </text>
      <rect x="92" y="144" width="22" height="14" rx="3" fill="#111827" />
      <rect x="206" y="144" width="22" height="14" rx="3" fill="#111827" />
    </>
  );
}

export default function VisionEngine({ skin, slug }: EngineProps<VisionSkin>) {
  const [index, setIndex] = useState(-1);
  const [scanning, setScanning] = useState(false);
  const [sensitivity, setSensitivity] = useState<Sensitivity>('Normal');
  const [log, setLog] = useState<{ id: string; label: string; reject: boolean; reason: string }[]>([]);
  const [auto, setAuto] = useState(false);
  const [toast, showToast] = useToast();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const gate = skin.scene === 'gate';
  const w = WORDS[gate ? 'gate' : 'part'];
  const frame = index >= 0 ? skin.frames[index % skin.frames.length]! : null;
  const threshold = SENSITIVITY[sensitivity];
  const found = frame ? frame.boxes.filter((b) => b.kind === 'ok' || b.confidence >= threshold) : [];
  const defects = found.filter((b) => b.kind === 'defect');
  const passed = log.filter((l) => !l.reject).length;
  const rejected = log.length - passed;
  const open = gate && !!frame && !scanning && defects.length === 0;

  const next = () => {
    if (scanning) return;
    const i = index + 1;
    const f = skin.frames[i % skin.frames.length]!;
    setIndex(i);
    setScanning(true);
    timer.current = window.setTimeout(() => {
      const d = f.boxes.filter((b) => b.kind === 'defect' && b.confidence >= SENSITIVITY[sensitivity]);
      const reject = d.length > 0;
      // At the gate, a vehicle let in is logged with who it matched; on the line, a pass needs no reason
      const ok = f.boxes.filter((b) => b.kind === 'ok').map((b) => b.label);
      const reason = reject ? d.map((x) => x.label).join(', ') : gate && ok.length ? ok.join(', ') : w.clear;
      setScanning(false);
      setLog((l) => [{ id: `${f.id}-${i}`, label: f.label, reject, reason }, ...l].slice(0, 8));
      if (reject) showToast(`${f.label} ${w.toast} — ${d.map((x) => x.label.toLowerCase()).join(', ')}. ${w.after}`);
    }, 900);
  };

  // Auto mode feeds a new item every couple of seconds while switched on
  useEffect(() => {
    if (!auto || scanning) return;
    const t = window.setTimeout(next, 1400);
    return () => window.clearTimeout(t);
  });

  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg h-[40rem]">
      <div className="flex h-full flex-col p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-[0.95rem] font-[800]">{skin.title}</h3>
            <p className="flex items-center gap-1.5 text-[0.72rem] text-fg-3">
              <Camera size={12} aria-hidden="true" /> {skin.camera}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Segmented label="Sensitivity" value={sensitivity} onChange={setSensitivity} options={(Object.keys(SENSITIVITY) as Sensitivity[]).map((s) => ({ value: s, label: s }))} />
            <button type="button" className={cx('ui-switch', auto && 'is-on')} aria-pressed={auto} onClick={() => setAuto((a) => !a)}>
              <span className="ui-switch-track" aria-hidden="true">
                <span />
              </span>
              Auto
            </button>
            <button type="button" className="ui-btn" onClick={next} disabled={scanning}>
              <Play size={13} aria-hidden="true" /> {skin.button}
            </button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Kpi label={w.checked} value={log.length} />
          <Kpi label={w.passed} value={passed} tone="green" />
          <Kpi label={w.flagged} value={rejected} tone={rejected ? 'red' : undefined} />
        </div>

        <div className="mt-3 grid min-h-0 flex-1 gap-3 @3xl:grid-cols-[minmax(0,1fr)_16rem]">
          <figure className="relative min-h-0 overflow-hidden rounded-xl bg-[#111117]" aria-label={frame ? `${frame.label}: ${scanning ? 'checking' : defects.length ? w.flag.toLowerCase() : w.pass.toLowerCase()}` : 'Camera idle'}>
            <svg viewBox="0 0 320 200" className="h-full w-full" role="img" aria-hidden="true">
              <defs>
                <linearGradient id="vision-metal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#d1d5db" />
                  <stop offset="0.5" stopColor="#f3f4f6" />
                  <stop offset="1" stopColor="#9ca3af" />
                </linearGradient>
                <linearGradient id="vision-shade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
                  <stop offset="1" stopColor="#000" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              {gate ? (
                <rect x="0" y="150" width="320" height="50" fill="#1f2937" />
              ) : (
                Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 40 - 10} y="168" width="20" height="32" fill="#1f2937" />)
              )}
              {frame && (
                <g key={`${frame.id}-${index}`} className="vision-part">
                  {gate ? <GateScene frame={frame} /> : <PartScene />}
                  {frame.boxes.filter((b) => b.kind === 'defect').map((b) => (
                    <DefectMark key={b.label + b.x} b={b} />
                  ))}
                </g>
              )}
              {gate && (
                <g aria-hidden="true">
                  <rect x="292" y="104" width="10" height="56" rx="2" fill="#374151" />
                  <g className="vision-boom" style={{ transform: open ? 'rotate(72deg)' : 'none' }}>
                    <rect x="36" y="112" width="262" height="7" rx="3.5" fill="#f9fafb" />
                    {Array.from({ length: 8 }, (_, i) => (
                      <rect key={i} x={44 + i * 32} y="112" width="14" height="7" fill="#dc2626" />
                    ))}
                  </g>
                </g>
              )}
              {frame && !scanning && (
                <g key={`${frame.id}-${index}-boxes`}>
                  {found.map((b) => (
                    <g key={b.label + b.x + 'box'} className="vision-box">
                      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={b.kind === 'defect' ? '#ef4444' : '#22c55e'} strokeWidth="1.6" rx="2" />
                      <rect x={b.x} y={b.y - 11} width={Math.max(b.w, b.label.length * 4.6 + 22)} height="10" fill={b.kind === 'defect' ? '#ef4444' : '#22c55e'} rx="1.5" />
                      <text x={b.x + 2} y={b.y - 3.2} fontSize="7" fill="#fff" fontFamily="ui-sans-serif, system-ui">
                        {b.label} {Math.round(b.confidence * 100)}%
                      </text>
                    </g>
                  ))}
                </g>
              )}
              {scanning && <rect className="vision-scan" x="60" y="20" width="200" height="6" fill="var(--brand)" opacity="0.8" />}
            </svg>
            {!frame && (
              <figcaption className="absolute inset-0 grid place-items-center p-6 text-center text-[0.8rem] text-white/70">
                Press “{skin.button}” {w.idle}
              </figcaption>
            )}
            {frame && !scanning && (
              <figcaption className={cx('ui-pop absolute left-3 top-3 rounded-full px-3 py-1 text-[0.72rem] font-bold text-white', defects.length ? 'bg-[#dc2626]' : 'bg-[#16a34a]')}>
                {defects.length ? w.flag : w.pass} · {frame.label}
              </figcaption>
            )}
          </figure>

          <aside className="ui-panel flex min-h-0 flex-col p-3" aria-label={w.log}>
            <p className="t-label text-fg-3">{w.log}</p>
            <ol data-lenis-prevent className="ui-scroll mt-2 min-h-0 flex-1 space-y-1.5 text-[0.72rem]" aria-live="polite">
              {log.length === 0 && <li className="text-fg-3">{w.empty}</li>}
              {log.map((l) => (
                <li key={l.id} className="ui-pop flex items-start gap-2 rounded-lg bg-bg px-2 py-1.5">
                  {l.reject ? <CircleSlash size={14} className="mt-0.5 shrink-0 ui-text-red" aria-hidden="true" /> : <CheckCircle2 size={14} className="mt-0.5 shrink-0 ui-text-green" aria-hidden="true" />}
                  <span>
                    <span className="block font-semibold">{l.label}</span>
                    <span className="text-fg-3">{l.reason}</span>
                  </span>
                </li>
              ))}
            </ol>
            {frame && !scanning && <p className="mt-2 text-[0.68rem] text-fg-2">{frame.note}</p>}
            <AddOnStrip slug={slug} className="mt-2" />
          </aside>
        </div>
        <p className="mt-2 text-[0.66rem] text-fg-3">{w.foot}</p>
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
