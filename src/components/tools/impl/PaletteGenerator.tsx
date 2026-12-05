'use client';

import { useMemo, useState } from 'react';
import { Lock, Shuffle, Unlock } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { CopyButton, Field, Panel, ToolFrame } from '../kit';

/**
 * Colour palette generator (D-086): a 50–950 shade scale built in OKLCH (even steps of perceived lightness, kept
 * inside sRGB), colour harmonies, and a random palette with locks — each colour with HEX, RGB, HSL, OKLCH and its
 * WCAG contrast on white and black, exported as CSS variables, Tailwind v4 @theme, SCSS or JSON.
 */

type Mode = 'shades' | 'harmony' | 'random';
type Harmony = 'complementary' | 'analogous' | 'triadic' | 'split' | 'tetradic' | 'mono';

// ─── colour maths (sRGB ↔ OKLab/OKLCH, WCAG luminance) ─────────────────────────────
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLin = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function hexToRgb(hex: string): [number, number, number] | null {
  const m = hex.trim().replace(/^#/, '');
  const full = m.length === 3 ? m.replace(/./g, (c) => c + c) : m;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255) as [number, number, number];
}
const rgbToHex = (rgb: number[]) => `#${rgb.map((c) => Math.round(clamp01(c) * 255).toString(16).padStart(2, '0')).join('')}`;

function rgbToOklch([r, g, b]: number[]): [number, number, number] {
  const [lr, lg, lb] = [r!, g!, b!].map(toLin) as [number, number, number];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  const H = ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  return [L, C, H];
}

function oklchToRgbRaw(L: number, C: number, H: number): [number, number, number] {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(fromLin) as [number, number, number];
}

/** OKLCH → sRGB, lowering chroma until the colour fits the sRGB gamut. */
function oklchToRgb(L: number, C: number, H: number): [number, number, number] {
  let c = C;
  for (let i = 0; i < 30; i++) {
    const rgb = oklchToRgbRaw(L, c, H);
    if (rgb.every((x) => x >= -0.0005 && x <= 1.0005)) return rgb.map(clamp01) as [number, number, number];
    c *= 0.92;
  }
  return oklchToRgbRaw(L, 0, H).map(clamp01) as [number, number, number];
}

function rgbToHsl([r, g, b]: number[]): [number, number, number] {
  const max = Math.max(r!, g!, b!);
  const min = Math.min(r!, g!, b!);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g! - b!) / d + (g! < b! ? 6 : 0) : max === g ? (b! - r!) / d + 2 : (r! - g!) / d + 4;
  return [h * 60, s * 100, l * 100];
}

const luminance = (rgb: number[]) => 0.2126 * toLin(rgb[0]!) + 0.7152 * toLin(rgb[1]!) + 0.0722 * toLin(rgb[2]!);
const contrast = (a: number[], b: number[]) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
};

interface Swatch {
  name: string;
  hex: string;
}

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const LIGHT = [0.975, 0.94, 0.885, 0.81, 0.72, 0.63, 0.54, 0.46, 0.38, 0.3, 0.22];

function shadeScale(base: string): Swatch[] {
  const rgb = hexToRgb(base) ?? [0, 0.68, 0.94];
  const [, C, H] = rgbToOklch(rgb);
  return STEPS.map((step, i) => {
    const L = LIGHT[i]!;
    // Chroma peaks in the middle of the scale and tapers towards white and black.
    const t = 1 - Math.abs(i - 5) / 6;
    return { name: String(step), hex: rgbToHex(oklchToRgb(L, C * (0.35 + 0.75 * t), H)) };
  });
}

function harmony(base: string, kind: Harmony): Swatch[] {
  const rgb = hexToRgb(base) ?? [0, 0.68, 0.94];
  const [L, C, H] = rgbToOklch(rgb);
  const at = (dh: number, dl = 0, cMul = 1) => rgbToHex(oklchToRgb(clamp01(L + dl), C * cMul, (H + dh + 360) % 360));
  const sets: Record<Harmony, [string, number, number?, number?][]> = {
    complementary: [['Base', 0], ['Light', 0, 0.18, 0.5], ['Complement', 180], ['Complement dark', 180, -0.18], ['Neutral', 0, 0.25, 0.08]],
    analogous: [['−30°', -30], ['−15°', -15], ['Base', 0], ['+15°', 15], ['+30°', 30]],
    triadic: [['Base', 0], ['Base light', 0, 0.2, 0.5], ['+120°', 120], ['+240°', 240], ['Neutral dark', 0, -0.35, 0.15]],
    split: [['Base', 0], ['+150°', 150], ['+210°', 210], ['Base light', 0, 0.2, 0.45], ['Neutral', 0, 0.3, 0.06]],
    tetradic: [['Base', 0], ['+90°', 90], ['+180°', 180], ['+270°', 270], ['Neutral', 0, 0.3, 0.06]],
    mono: [['Lightest', 0, 0.3, 0.3], ['Light', 0, 0.15, 0.6], ['Base', 0], ['Dark', 0, -0.15], ['Darkest', 0, -0.3, 0.7]],
  };
  return sets[kind].map(([name, dh, dl, cm]) => ({ name, hex: at(dh, dl ?? 0, cm ?? 1) }));
}

function randomHex() {
  const L = 0.45 + Math.random() * 0.45;
  const C = 0.04 + Math.random() * 0.16;
  return rgbToHex(oklchToRgb(L, C, Math.random() * 360));
}

function formats(hex: string) {
  const rgb = hexToRgb(hex)!;
  const [h, s, l] = rgbToHsl(rgb);
  const [L, C, H] = rgbToOklch(rgb);
  return {
    hex: hex.toUpperCase(),
    rgb: `rgb(${rgb.map((c) => Math.round(c * 255)).join(' ')})`,
    hsl: `hsl(${Math.round(h)} ${Math.round(s)}% ${Math.round(l)}%)`,
    oklch: `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${H.toFixed(1)})`,
    onWhite: contrast(rgb, [1, 1, 1]),
    onBlack: contrast(rgb, [0, 0, 0]),
  };
}

export default function PaletteGenerator() {
  const [base, setBase] = useState('#00AEEF');
  const [mode, setMode] = useState<Mode>('shades');
  const [kind, setKind] = useState<Harmony>('complementary');
  const [name, setName] = useState('brand');
  const [random, setRandom] = useState<string[]>(() => ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51']);
  const [locked, setLocked] = useState<boolean[]>([false, false, false, false, false]);
  const [fmt, setFmt] = useState<'css' | 'tailwind' | 'scss' | 'json'>('css');

  const valid = Boolean(hexToRgb(base));
  const swatches: Swatch[] = useMemo(() => {
    if (mode === 'random') return random.map((hex, i) => ({ name: String(i + 1), hex }));
    if (!valid) return [];
    return mode === 'shades' ? shadeScale(base) : harmony(base, kind);
  }, [mode, random, valid, base, kind]);

  const slug = (name.trim() || 'brand').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const key = (s: Swatch) => (mode === 'shades' ? `${slug}-${s.name}` : `${slug}-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'color'}`);
  const exported =
    fmt === 'css'
      ? `:root {\n${swatches.map((s) => `  --${key(s)}: ${s.hex};`).join('\n')}\n}`
      : fmt === 'tailwind'
        ? `@theme {\n${swatches.map((s) => `  --color-${key(s)}: ${s.hex};`).join('\n')}\n}`
        : fmt === 'scss'
          ? swatches.map((s) => `$${key(s)}: ${s.hex};`).join('\n')
          : JSON.stringify(Object.fromEntries(swatches.map((s) => [key(s), s.hex])), null, 2);

  const shuffle = () => setRandom((r) => r.map((c, i) => (locked[i] ? c : randomHex())));

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <Panel title="Start from">
          <div className="grid gap-3">
            <Segmented
              label="Palette type"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'shades', label: 'Shades' },
                { value: 'harmony', label: 'Harmony' },
                { value: 'random', label: 'Random' },
              ]}
            />
            {mode !== 'random' ? (
              <>
                <Field label="Base colour" hint={valid ? undefined : 'Enter a hex colour like #00AEEF.'}>
                  <span className="flex gap-2">
                    <input type="color" value={valid ? (base.length === 4 ? rgbToHex(hexToRgb(base)!) : base) : '#000000'} onChange={(e) => setBase(e.target.value)} className="h-[2.6rem] w-12 shrink-0 cursor-pointer rounded-[0.5rem] border border-line bg-surface" aria-label="Pick a colour" />
                    <input className="ui-input font-mono uppercase" value={base} onChange={(e) => setBase(e.target.value)} maxLength={7} aria-invalid={!valid || undefined} spellCheck={false} />
                  </span>
                </Field>
                {mode === 'harmony' && (
                  <Field label="Harmony">
                    <select className="ui-input" value={kind} onChange={(e) => setKind(e.target.value as Harmony)}>
                      <option value="complementary">Complementary</option>
                      <option value="analogous">Analogous</option>
                      <option value="triadic">Triadic</option>
                      <option value="split">Split complementary</option>
                      <option value="tetradic">Tetradic (square)</option>
                      <option value="mono">Monochrome</option>
                    </select>
                  </Field>
                )}
              </>
            ) : (
              <button type="button" className="ui-btn justify-center" onClick={shuffle}>
                <Shuffle size={15} aria-hidden="true" /> New palette
              </button>
            )}
            <Field label="Name for the export">
              <input className="ui-input" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <p className="text-[0.7rem] text-fg-3">{mode === 'shades' ? 'A 50–950 scale with even steps of perceived lightness (OKLCH), like Tailwind’s colours.' : mode === 'harmony' ? 'Colours chosen around the colour wheel from your base, at matching lightness.' : 'Lock the colours you like, then press New palette for the rest.'}</p>
          </div>
        </Panel>
        <div className="grid min-w-0 content-start gap-4">
          <div className={cx('grid overflow-hidden rounded-[0.85rem] border border-line', mode === 'shades' ? 'grid-cols-4 @md:grid-cols-6 @3xl:grid-cols-11' : 'grid-cols-5')}>
            {swatches.map((s, i) => {
              const f = formats(s.hex);
              const text = f.onWhite >= f.onBlack ? '#ffffff' : '#0e0e12';
              return (
                <div key={`${s.name}-${i}`} className={cx('flex flex-col justify-end', mode === 'shades' ? 'min-h-[7rem]' : 'min-h-[9rem]')} style={{ background: s.hex, color: text }}>
                  {mode === 'random' && (
                    <button type="button" className="m-1.5 grid size-7 place-items-center self-end rounded-full bg-black/15" onClick={() => setLocked((l) => l.map((x, j) => (j === i ? !x : x)))} aria-label={locked[i] ? `Unlock colour ${i + 1}` : `Lock colour ${i + 1}`} aria-pressed={locked[i]}>
                      {locked[i] ? <Lock size={13} aria-hidden="true" /> : <Unlock size={13} aria-hidden="true" />}
                    </button>
                  )}
                  <p className="truncate px-1.5 pb-1.5 text-[0.62rem] font-[700] @3xl:text-[0.7rem]">
                    {s.name}
                    <span className="block font-mono font-[500] opacity-85">{s.hex.toUpperCase()}</span>
                  </p>
                </div>
              );
            })}
          </div>
          <Panel title="Colour codes and contrast">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] text-[0.75rem]">
                <thead>
                  <tr className="text-left text-[0.64rem] uppercase tracking-[0.08em] text-fg-3">
                    <th className="pb-1.5 font-semibold" />
                    <th className="pb-1.5 font-semibold">HEX</th>
                    <th className="pb-1.5 font-semibold">RGB</th>
                    <th className="pb-1.5 font-semibold">HSL</th>
                    <th className="pb-1.5 font-semibold">OKLCH</th>
                    <th className="pb-1.5 text-right font-semibold">On white</th>
                    <th className="pb-1.5 text-right font-semibold">On black</th>
                  </tr>
                </thead>
                <tbody>
                  {swatches.map((s, i) => {
                    const f = formats(s.hex);
                    const badge = (r: number) => <span className={cx('rounded px-1 py-0.5 text-[0.62rem] font-[750]', r >= 4.5 ? 'bg-[#dcfce7] text-[#166534]' : r >= 3 ? 'bg-[#fef3c7] text-[#92400e]' : 'bg-[#fee2e2] text-[#991b1b]')}>{r >= 4.5 ? 'AA' : r >= 3 ? 'AA large' : 'Fail'}</span>;
                    return (
                      <tr key={`${s.name}-${i}`} className="border-t border-line">
                        <td className="py-1.5 pr-2">
                          <span className="flex items-center gap-2">
                            <span className="size-4 shrink-0 rounded" style={{ background: s.hex }} aria-hidden="true" />
                            <span className="font-[650]">{s.name}</span>
                          </span>
                        </td>
                        <td className="py-1.5 pr-2">
                          <button type="button" className="font-mono hover:underline" onClick={() => void navigator.clipboard?.writeText(f.hex)} title="Copy">
                            {f.hex}
                          </button>
                        </td>
                        <td className="py-1.5 pr-2 font-mono text-fg-2">{f.rgb}</td>
                        <td className="py-1.5 pr-2 font-mono text-fg-2">{f.hsl}</td>
                        <td className="py-1.5 pr-2 font-mono text-fg-2">{f.oklch}</td>
                        <td className="py-1.5 text-right tabular-nums">
                          {f.onWhite.toFixed(2)} {badge(f.onWhite)}
                        </td>
                        <td className="py-1.5 text-right tabular-nums">
                          {f.onBlack.toFixed(2)} {badge(f.onBlack)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[0.68rem] text-fg-3">Contrast as text on a white or black background (WCAG 2.2): 4.5 for body text (AA), 3 for large text. Click a HEX code to copy it.</p>
          </Panel>
          <Panel
            title="Export"
            actions={
              <>
                <div className="ui-seg" role="group" aria-label="Export format">
                  {(
                    [
                      ['css', 'CSS'],
                      ['tailwind', 'Tailwind'],
                      ['scss', 'SCSS'],
                      ['json', 'JSON'],
                    ] as const
                  ).map(([v, l]) => (
                    <button key={v} type="button" aria-pressed={fmt === v} onClick={() => setFmt(v)}>
                      {l}
                    </button>
                  ))}
                </div>
                <CopyButton text={exported} label="Copy" />
              </>
            }
          >
            <pre className="max-h-64 overflow-auto whitespace-pre rounded-[0.6rem] bg-[#0e0e12] p-3 text-[0.72rem] leading-relaxed text-[#e4e4e7]">{exported}</pre>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
