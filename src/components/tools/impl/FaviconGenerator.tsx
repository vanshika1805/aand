'use client';

import { useMemo, useRef, useState } from 'react';
import { Download, ImagePlus } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { CopyButton, Field, Panel, ToolFrame, downloadBlob } from '../kit';
import { canvasPng, loadImage, makeZip } from '../zip';

/**
 * Favicon generator (D-082): draws an icon from letters, an emoji or an uploaded image and exports the full modern
 * set — favicon.ico (16/32/48), PNGs, apple-touch-icon, Android/PWA icons (incl. maskable), icon.svg and
 * site.webmanifest — as one ZIP, plus the HTML to paste. Everything is drawn on a canvas in the browser.
 */

type Mode = 'text' | 'emoji' | 'image';
type Shape = 'square' | 'rounded' | 'circle';

const FONTS: Record<string, string> = {
  Sans: "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
  Serif: "Georgia, 'Times New Roman', serif",
  Mono: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
  Rounded: "ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', system-ui, sans-serif",
};
const EMOJI = ['🚀', '⚡', '🍕', '☕', '🎮', '📦', '💡', '🌿', '🔥', '🎨', '📈', '🛒', '🏠', '🐾', '🎧', '✨'];
const SWATCHES = ['#006A94', '#0e0e12', '#1d4ed8', '#7c3aed', '#be123c', '#15803d', '#ea580c', '#facc15', '#ffffff'];

interface Settings {
  mode: Mode;
  text: string;
  emoji: string;
  font: string;
  weight: number;
  bg: string;
  fg: string;
  transparent: boolean;
  shape: Shape;
  scale: number;
  padding: number;
}

function roundRect(ctx: CanvasRenderingContext2D, size: number, shape: Shape) {
  const r = shape === 'circle' ? size / 2 : shape === 'rounded' ? size * 0.22 : 0;
  ctx.beginPath();
  if (r > 0) ctx.roundRect(0, 0, size, size, r);
  else ctx.rect(0, 0, size, size);
  ctx.closePath();
}

/** Draws the icon at `size`. `solid` fills the background edge-to-edge (Apple and maskable icons). */
function draw(s: Settings, size: number, img: HTMLImageElement | null, opts: { solid?: boolean; inset?: number } = {}): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const shape: Shape = opts.solid ? 'square' : s.shape;
  const bg = s.transparent && !opts.solid ? null : s.transparent ? '#ffffff' : s.bg;
  roundRect(ctx, size, shape);
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fill();
  }
  ctx.save();
  roundRect(ctx, size, shape);
  ctx.clip();
  const inset = opts.inset ?? 1; // share of the canvas the artwork may use
  const box = size * inset;
  const off = (size - box) / 2;
  if (s.mode === 'image' && img) {
    const pad = box * (s.padding / 100);
    const area = box - pad * 2;
    const ratio = Math.min(area / img.naturalWidth, area / img.naturalHeight);
    const w = img.naturalWidth * ratio;
    const h = img.naturalHeight * ratio;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, off + (box - w) / 2, off + (box - h) / 2, w, h);
  } else {
    const label = s.mode === 'emoji' ? s.emoji || '🙂' : (s.text || 'A').slice(0, 3);
    const chars = Array.from(label).length;
    const fontPx = box * (s.scale / 100) * (s.mode === 'emoji' ? 0.82 : chars >= 3 ? 0.5 : chars === 2 ? 0.62 : 0.78);
    ctx.font = `${s.mode === 'emoji' ? 400 : s.weight} ${fontPx}px ${s.mode === 'emoji' ? "'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif" : FONTS[s.font]}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = s.fg;
    const m = ctx.measureText(label);
    const asc = m.actualBoundingBoxAscent || fontPx * 0.72;
    const desc = m.actualBoundingBoxDescent || 0;
    ctx.fillText(label, size / 2, size / 2 + (asc - desc) / 2);
  }
  ctx.restore();
  return canvas;
}

/** ICO file with PNG-encoded images (supported by every current browser). */
function makeIco(images: { size: number; png: Uint8Array }[]): Uint8Array {
  const header = 6 + 16 * images.length;
  const total = images.reduce((s, i) => s + i.png.length, header);
  const out = new Uint8Array(total);
  const v = new DataView(out.buffer);
  v.setUint16(2, 1, true);
  v.setUint16(4, images.length, true);
  let offset = header;
  images.forEach((img, i) => {
    const p = 6 + 16 * i;
    out[p] = img.size >= 256 ? 0 : img.size;
    out[p + 1] = img.size >= 256 ? 0 : img.size;
    v.setUint16(p + 4, 1, true);
    v.setUint16(p + 6, 32, true);
    v.setUint32(p + 8, img.png.length, true);
    v.setUint32(p + 12, offset, true);
    out.set(img.png, offset);
    offset += img.png.length;
  });
  return out;
}

function svgIcon(s: Settings): string {
  const label = s.mode === 'emoji' ? s.emoji || '🙂' : (s.text || 'A').slice(0, 3);
  const chars = Array.from(label).length;
  const size = (s.scale / 100) * (s.mode === 'emoji' ? 82 : chars >= 3 ? 50 : chars === 2 ? 62 : 78);
  const rx = s.shape === 'circle' ? 50 : s.shape === 'rounded' ? 22 : 0;
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const font = s.mode === 'emoji' ? 'sans-serif' : FONTS[s.font]!.replace(/'/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${s.transparent ? '' : `<rect width="100" height="100" rx="${rx}" fill="${s.bg}"/>`}<text x="50" y="50" dy=".35em" text-anchor="middle" font-family="${font}" font-size="${size.toFixed(1)}" font-weight="${s.mode === 'emoji' ? 400 : s.weight}" fill="${s.fg}">${esc(label)}</text></svg>`;
}

export default function FaviconGenerator() {
  const [s, setS] = useState<Settings>({ mode: 'text', text: 'A', emoji: '🚀', font: 'Sans', weight: 800, bg: '#006A94', fg: '#ffffff', transparent: false, shape: 'rounded', scale: 100, padding: 8 });
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [imgName, setImgName] = useState('');
  const [siteName, setSiteName] = useState('My Website');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const set = (p: Partial<Settings>) => setS((x) => ({ ...x, ...p }));

  // Preview images, redrawn on every change (cheap: four small canvases).
  const previews = useMemo(() => {
    if (s.mode === 'image' && !img) return null;
    return { 16: draw(s, 16, img).toDataURL(), 32: draw(s, 32, img).toDataURL(), 180: draw(s, 180, img, { solid: true }).toDataURL(), 256: draw(s, 256, img).toDataURL() };
  }, [s, img]);

  const themeColor = s.transparent ? '#ffffff' : s.bg;
  const hasSvg = s.mode !== 'image';
  const html = [
    '<link rel="icon" href="/favicon.ico" sizes="32x32">',
    hasSvg ? '<link rel="icon" href="/icon.svg" type="image/svg+xml">' : '<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
    `<meta name="theme-color" content="${themeColor}">`,
  ].join('\n');
  const manifest = JSON.stringify(
    {
      name: siteName || 'My Website',
      short_name: (siteName || 'Site').slice(0, 12),
      icons: [
        { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
        { src: '/maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      theme_color: themeColor,
      background_color: themeColor,
      display: 'standalone',
    },
    null,
    2,
  );

  const download = async () => {
    if (s.mode === 'image' && !img) return;
    setBusy(true);
    try {
      const png = (size: number, o?: { solid?: boolean; inset?: number }) => canvasPng(draw(s, size, img, o));
      const [p16, p32, p48, apple, a192, a512, mask] = await Promise.all([png(16), png(32), png(48), png(180, { solid: true }), png(192), png(512), png(512, { solid: true, inset: 0.72 })]);
      const files = [
        { name: 'favicon.ico', data: makeIco([{ size: 16, png: p16 }, { size: 32, png: p32 }, { size: 48, png: p48 }]) },
        { name: 'favicon-16x16.png', data: p16 },
        { name: 'favicon-32x32.png', data: p32 },
        { name: 'favicon-48x48.png', data: p48 },
        { name: 'apple-touch-icon.png', data: apple },
        { name: 'android-chrome-192x192.png', data: a192 },
        { name: 'android-chrome-512x512.png', data: a512 },
        { name: 'maskable-icon-512x512.png', data: mask },
        { name: 'site.webmanifest', data: manifest },
        { name: 'favicon-html.txt', data: `Paste inside <head> on every page:\n\n${html}\n` },
        ...(hasSvg ? [{ name: 'icon.svg', data: svgIcon(s) }] : []),
      ];
      downloadBlob('favicon-set.zip', makeZip(files));
    } finally {
      setBusy(false);
    }
  };

  const swatches = (value: string, onChange: (c: string) => void, label: string) => (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      {SWATCHES.map((c) => (
        <button key={c} type="button" aria-label={c} aria-pressed={value.toLowerCase() === c} onClick={() => onChange(c)} className="size-7 rounded-full border border-line ring-offset-2 aria-pressed:ring-2 aria-pressed:ring-[var(--fg)]" style={{ background: c }} />
      ))}
      <label className="relative flex size-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-line text-[0.6rem] font-bold text-fg-3">
        +
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label={`${label}: any colour`} />
      </label>
    </div>
  );

  return (
    <ToolFrame>
      <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Panel title="Design your icon">
          <div className="grid gap-4">
            <Segmented
              label="Make it from"
              value={s.mode}
              onChange={(v) => set({ mode: v })}
              options={[
                { value: 'text', label: 'Letters' },
                { value: 'emoji', label: 'Emoji' },
                { value: 'image', label: 'Image / logo' },
              ]}
            />
            {s.mode === 'text' && (
              <div className="grid gap-3 @md:grid-cols-2">
                <Field label="Letters (1–3)">
                  <input className="ui-input text-[1rem] font-[700]" maxLength={3} value={s.text} onChange={(e) => set({ text: e.target.value })} />
                </Field>
                <Field label="Font">
                  <select className="ui-input" value={s.font} onChange={(e) => set({ font: e.target.value })}>
                    {Object.keys(FONTS).map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </Field>
                <Field label={`Weight: ${s.weight}`}>
                  <input type="range" min={400} max={900} step={100} value={s.weight} onChange={(e) => set({ weight: Number(e.target.value) })} className="accent-[var(--brand-ink)]" />
                </Field>
                <Field label={`Size: ${s.scale}%`}>
                  <input type="range" min={50} max={130} value={s.scale} onChange={(e) => set({ scale: Number(e.target.value) })} className="accent-[var(--brand-ink)]" />
                </Field>
              </div>
            )}
            {s.mode === 'emoji' && (
              <div className="grid gap-3">
                <Field label="Emoji">
                  <input className="ui-input w-24 text-center text-[1.4rem]" value={s.emoji} onChange={(e) => set({ emoji: Array.from(e.target.value).slice(-2).join('') })} />
                </Field>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pick an emoji">
                  {EMOJI.map((e) => (
                    <button key={e} type="button" className="grid size-9 place-items-center rounded-[0.5rem] border border-line bg-surface text-[1.2rem] aria-pressed:border-[var(--brand-ink)]" aria-pressed={s.emoji === e} onClick={() => set({ emoji: e })}>
                      {e}
                    </button>
                  ))}
                </div>
                <Field label={`Size: ${s.scale}%`}>
                  <input type="range" min={50} max={120} value={s.scale} onChange={(e) => set({ scale: Number(e.target.value) })} className="accent-[var(--brand-ink)]" />
                </Field>
                <p className="text-[0.68rem] text-fg-3">Emoji look slightly different on Windows, Apple and Android; the PNG files keep the look you see here.</p>
              </div>
            )}
            {s.mode === 'image' && (
              <div className="grid gap-3">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  aria-label="Upload an image"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file || !file.type.startsWith('image/')) return;
                    const url = URL.createObjectURL(file);
                    try {
                      setImg(await loadImage(url));
                      setImgName(file.name);
                    } catch {
                      window.alert?.('That image could not be read. Try a PNG, JPG or SVG.');
                    }
                  }}
                />
                <button type="button" className="ui-btn justify-self-start" onClick={() => fileRef.current?.click()}>
                  <ImagePlus size={14} aria-hidden="true" /> {img ? 'Change image' : 'Upload your logo'}
                </button>
                {imgName && <p className="text-[0.72rem] text-fg-3">{imgName}</p>}
                <Field label={`Padding: ${s.padding}%`}>
                  <input type="range" min={0} max={30} value={s.padding} onChange={(e) => set({ padding: Number(e.target.value) })} className="accent-[var(--brand-ink)]" />
                </Field>
                <p className="text-[0.68rem] text-fg-3">Square images work best, at least 512 × 512 px. A simple mark reads better at 16 px than a full logo with words.</p>
              </div>
            )}
            <div className="grid gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Shape</span>
              <Segmented
                label="Shape"
                value={s.shape}
                onChange={(v) => set({ shape: v })}
                options={[
                  { value: 'square', label: 'Square' },
                  { value: 'rounded', label: 'Rounded' },
                  { value: 'circle', label: 'Circle' },
                ]}
              />
            </div>
            <div className="grid gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Background</span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                {swatches(s.bg, (c) => set({ bg: c, transparent: false }), 'Background colour')}
                <label className="flex items-center gap-2 text-[0.75rem] text-fg-2">
                  <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={s.transparent} onChange={(e) => set({ transparent: e.target.checked })} />
                  Transparent
                </label>
              </div>
            </div>
            {s.mode === 'text' && (
              <div className="grid gap-1">
                <span className="text-[0.7rem] font-semibold text-fg-3">Letter colour</span>
                {swatches(s.fg, (c) => set({ fg: c }), 'Letter colour')}
              </div>
            )}
            <Field label="Website name (for the web app manifest)">
              <input className="ui-input" value={siteName} onChange={(e) => setSiteName(e.target.value)} />
            </Field>
          </div>
        </Panel>
        <div className="grid content-start gap-4">
          <Panel title="Preview">
            {previews ? (
              <div className="grid gap-4">
                <div className="flex items-end justify-center gap-6 rounded-[0.8rem] bg-[repeating-conic-gradient(#f1efe9_0_25%,#fff_0_50%)] bg-[length:16px_16px] p-5">
                  {/* eslint-disable-next-line @next/next/no-img-element -- generated preview */}
                  <img src={previews[256]} alt="Your favicon, large" className="size-28" />
                  {/* eslint-disable-next-line @next/next/no-img-element -- generated preview */}
                  <img src={previews[32]} alt="32 px" className="size-8 [image-rendering:pixelated]" />
                  {/* eslint-disable-next-line @next/next/no-img-element -- generated preview */}
                  <img src={previews[16]} alt="16 px" className="size-4 [image-rendering:pixelated]" />
                </div>
                <div className="grid gap-2 @md:grid-cols-2">
                  {(['light', 'dark'] as const).map((tone) => (
                    <div key={tone} className={cx('rounded-t-[0.6rem] px-2 pt-2', tone === 'light' ? 'bg-[#dee1e6]' : 'bg-[#202124]')}>
                      <div className={cx('flex w-48 max-w-full items-center gap-2 rounded-t-[0.5rem] px-3 py-2 text-[0.72rem]', tone === 'light' ? 'bg-white text-[#202124]' : 'bg-[#35363a] text-[#e8eaed]')}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- generated preview */}
                        <img src={previews[32]} alt="" className="size-4" />
                        <span className="truncate">{siteName || 'My Website'}</span>
                        <span className="ml-auto opacity-60">×</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-[0.6rem] border border-line bg-white p-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-7 place-items-center rounded-full bg-[#f1f3f4]">
                      {/* eslint-disable-next-line @next/next/no-img-element -- generated preview */}
                      <img src={previews[32]} alt="" className="size-[18px]" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[0.78rem] text-[#202124]">{siteName || 'My Website'}</span>
                      <span className="block text-[0.68rem] text-[#4d5156]">https://www.example.com</span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.95rem] text-[#1a0dab]">Your page title in Google search results</p>
                </div>
                <div className="flex items-center gap-3 rounded-[0.6rem] bg-gradient-to-br from-[#4f46e5] to-[#0ea5e9] p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element -- generated preview */}
                  <img src={previews[180]} alt="" className="size-14 rounded-[0.9rem] shadow-md" />
                  <span className="text-[0.75rem] font-semibold text-white">{(siteName || 'My Website').slice(0, 14)} · phone home screen</span>
                </div>
              </div>
            ) : (
              <p className="py-10 text-center text-[0.8rem] text-fg-3">Upload an image to see the preview.</p>
            )}
            <button type="button" className="ui-btn mt-4 w-full justify-center" disabled={!previews || busy} onClick={download}>
              <Download size={14} aria-hidden="true" /> {busy ? 'Packing…' : 'Download favicon set (.zip)'}
            </button>
            <p className="mt-2 text-[0.68rem] text-fg-3">favicon.ico (16, 32, 48) · PNGs · apple-touch-icon · Android and maskable icons{hasSvg ? ' · icon.svg' : ''} · site.webmanifest</p>
          </Panel>
          <Panel title="Paste this inside <head>" actions={<CopyButton text={html} label="Copy HTML" ghost />}>
            <pre className="overflow-x-auto whitespace-pre rounded-[0.6rem] bg-[#0e0e12] p-3 text-[0.7rem] leading-relaxed text-[#e4e4e7]">{html}</pre>
            <p className="mt-2 text-[0.68rem] text-fg-3">Put the files in your site’s root folder. WordPress: Appearance → Customize → Site Identity → Site Icon takes the 512 px PNG.</p>
          </Panel>
        </div>
      </div>
    </ToolFrame>
  );
}
