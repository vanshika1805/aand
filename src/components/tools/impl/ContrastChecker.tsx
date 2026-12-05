'use client';

import { useState } from 'react';
import { ArrowLeftRight, Check, X } from 'lucide-react';
import { cx } from '@/lib/utils';
import { BigResult, CopyButton, Field, Panel, ToolFrame } from '../kit';

/** WCAG 2.2 contrast (D-081): relative luminance and contrast ratio, AA/AAA checks, nearest passing colour. */

type Rgb = [number, number, number];

function parseHex(input: string): Rgb | null {
  const h = input.trim().replace(/^#/, '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16)) as Rgb;
}

const toHex = (rgb: Rgb) => `#${rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

function luminance([r, g, b]: Rgb): number {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrast(a: Rgb, b: Rgb): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

function rgbToHsl([r, g, b]: Rgb): [number, number, number] {
  const [rn, gn, bn] = [r / 255, g / 255, b / 255];
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === rn ? ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6 : max === gn ? ((bn - rn) / d + 2) / 6 : ((rn - gn) / d + 4) / 6;
  return [h, s, l];
}

function hslToRgb([h, s, l]: [number, number, number]): Rgb {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t: number) => {
    let x = t;
    if (x < 0) x += 1;
    if (x > 1) x -= 1;
    if (x < 1 / 6) return p + (q - p) * 6 * x;
    if (x < 1 / 2) return q;
    if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
    return p;
  };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}

/** The text colour closest to `fg` (same hue, lightness moved away from the background) that reaches `target`. */
function nearestPassing(fg: Rgb, bg: Rgb, target: number): string | null {
  const [h, s, l] = rgbToHsl(fg);
  const darker = luminance(bg) > 0.18;
  for (let step = 1; step <= 100; step++) {
    const nl = darker ? l - step / 100 : l + step / 100;
    if (nl < 0 || nl > 1) break;
    const c = hslToRgb([h, s, nl]);
    if (contrast(c, bg) >= target) return toHex(c);
  }
  return null;
}

function Verdict({ pass, label, need }: { pass: boolean; label: string; need: string }) {
  return (
    <li className={cx('flex items-center justify-between gap-2 rounded-[0.6rem] border px-3 py-2 text-[0.78rem]', pass ? 'border-[#bbf7d0] bg-[#f0fdf4]' : 'border-[#fecaca] bg-[#fef2f2]')}>
      <span>
        <strong>{label}</strong> <span className="text-fg-3">needs {need}</span>
      </span>
      <span className={cx('flex items-center gap-1 font-semibold', pass ? 'ui-ok' : 'ui-bad')}>
        {pass ? <Check size={14} aria-hidden="true" /> : <X size={14} aria-hidden="true" />} {pass ? 'Pass' : 'Fail'}
      </span>
    </li>
  );
}

export default function ContrastChecker() {
  const [fg, setFg] = useState('#7A8B99');
  const [bg, setBg] = useState('#FFFFFF');

  const f = parseHex(fg);
  const b = parseHex(bg);
  const ratio = f && b ? contrast(f, b) : null;
  const fix = f && b && ratio !== null && ratio < 4.5 ? nearestPassing(f, b, 4.5) : null;
  const shown = ratio === null ? '—' : `${(Math.floor(ratio * 100) / 100).toFixed(2)} : 1`;

  const colourField = (label: string, value: string, set: (v: string) => void, ok: boolean) => (
    <Field label={label}>
      <span className="flex gap-2">
        <input type="color" className="h-[2.15rem] w-12 shrink-0 cursor-pointer rounded-[0.5rem] border border-line bg-surface p-0.5" value={ok ? toHex(parseHex(value)!).toLowerCase() : '#000000'} onChange={(e) => set(e.target.value.toUpperCase())} aria-label={`${label} picker`} />
        <input className="ui-input font-mono uppercase" value={value} onChange={(e) => set(e.target.value)} aria-invalid={!ok || undefined} spellCheck={false} />
      </span>
    </Field>
  );

  return (
    <ToolFrame>
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Panel title="Colours">
          <div className="grid gap-3">
            {colourField('Text colour', fg, setFg, Boolean(f))}
            {colourField('Background colour', bg, setBg, Boolean(b))}
            <button
              type="button"
              className="ui-btn ui-btn-ghost justify-self-start"
              onClick={() => {
                setFg(bg);
                setBg(fg);
              }}
            >
              <ArrowLeftRight size={14} aria-hidden="true" /> Swap
            </button>
            <div className="rounded-[0.85rem] p-5 ring-1 ring-line" style={{ color: f ? toHex(f) : undefined, background: b ? toHex(b) : undefined }}>
              <p className="text-[1.6rem] font-[700] leading-tight">Large text, 24 px</p>
              <p className="mt-2 text-[1rem]">Normal body text at 16 px. Is this comfortable to read on a phone in daylight?</p>
              <p className="mt-2 text-[0.8rem]">Small print at 12.8 px — the hardest case.</p>
            </div>
          </div>
        </Panel>
        <Panel title="Result">
          <BigResult label="Contrast ratio" value={shown} tone={ratio !== null && ratio >= 4.5 ? 'ok' : 'bad'} sub="Runs from 1:1 (no contrast) to 21:1 (black on white)" />
          {ratio !== null && (
            <ul className="mt-3 grid gap-2">
              <Verdict pass={ratio >= 4.5} label="AA · normal text" need="4.5:1" />
              <Verdict pass={ratio >= 3} label="AA · large text and UI parts" need="3:1" />
              <Verdict pass={ratio >= 7} label="AAA · normal text" need="7:1" />
              <Verdict pass={ratio >= 4.5} label="AAA · large text" need="4.5:1" />
            </ul>
          )}
          {fix && (
            <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[0.7rem] border border-line bg-bg p-3 text-[0.8rem]">
              <span className="size-8 shrink-0 rounded-[0.4rem] ring-1 ring-line" style={{ background: fix }} aria-hidden="true" />
              <span className="min-w-0 flex-1">
                Nearest text colour that passes AA: <strong className="font-mono">{fix}</strong>
              </span>
              <button type="button" className="ui-btn" onClick={() => setFg(fix)}>
                Use it
              </button>
              <CopyButton text={fix} ghost />
            </div>
          )}
          {(!f || !b) && <p className="mt-3 text-[0.78rem] ui-bad">Enter colours as hex, for example #1A1A1A.</p>}
        </Panel>
      </div>
    </ToolFrame>
  );
}
