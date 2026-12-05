'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, Grid3x3, ImagePlus, Trash, UserRound } from 'lucide-react';
import { Segmented } from '@/components/prototypes/ui';
import { cx } from '@/lib/utils';
import { Field, Panel, ToolFrame, downloadBlob } from '../kit';
import { canvasPng, loadImage, makeZip } from '../zip';

/**
 * Instagram grid planner & splitter (D-082). Plan: drop in upcoming posts, drag them into order and see the profile
 * grid at its current 3:4 crop (or 4:5 / 1:1). Split: cut one image into 3, 6, 9 or 12 tiles for a seamless grid,
 * numbered in posting order and zipped. Images never leave the browser.
 */

type Ratio = '3:4' | '4:5' | '1:1';
const RATIO: Record<Ratio, { css: string; h: number }> = { '3:4': { css: '3 / 4', h: 1440 }, '4:5': { css: '4 / 5', h: 1350 }, '1:1': { css: '1 / 1', h: 1080 } };

interface Pic {
  id: number;
  url: string;
  name: string;
}

function Planner() {
  const [pics, setPics] = useState<Pic[]>([]);
  const [ratio, setRatio] = useState<Ratio>('3:4');
  const [handle, setHandle] = useState('yourbrand');
  const [bio, setBio] = useState('Handmade candles · Lucknow 🇮🇳\nShipping across India');
  const [drag, setDrag] = useState<number | null>(null);
  const nextId = useRef(1);
  const input = useRef<HTMLInputElement>(null);
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const add = (files: FileList | null) => {
    if (!files) return;
    const fresh = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 30)
      .map((f) => {
        const url = URL.createObjectURL(f);
        urls.current.push(url);
        return { id: nextId.current++, url, name: f.name };
      });
    // New uploads go first: the newest post shows top-left on a profile.
    setPics((p) => [...fresh, ...p].slice(0, 30));
  };
  const move = (from: number, to: number) =>
    setPics((p) => {
      if (to < 0 || to >= p.length || from === to) return p;
      const next = [...p];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item!);
      return next;
    });
  const placeholders = Math.max(0, (pics.length ? Math.ceil(pics.length / 3) * 3 : 9) - pics.length);

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
      <Panel
        title="Your profile grid"
        actions={
          <>
            <input ref={input} type="file" accept="image/*" multiple className="sr-only" aria-label="Add images" onChange={(e) => (add(e.target.files), (e.target.value = ''))} />
            <button type="button" className="ui-btn" onClick={() => input.current?.click()}>
              <ImagePlus size={14} aria-hidden="true" /> Add posts
            </button>
          </>
        }
      >
        <div className="mx-auto max-w-[26rem] rounded-[1rem] border border-line bg-white p-3 text-[#0e0e12]">
          <div className="flex items-center gap-4 px-1">
            <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-tr from-[#f59e0b] via-[#ec4899] to-[#8b5cf6] p-[3px]">
              <div className="grid size-full place-items-center overflow-hidden rounded-full border-2 border-white bg-[#e7e5e0]">
                {pics[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element -- the visitor's own image, a local object URL
                  <img src={pics[0].url} alt="" className="size-full object-cover" />
                ) : (
                  <UserRound size={26} className="text-[#a8a29e]" aria-hidden="true" />
                )}
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 text-center text-[0.72rem]">
              {[
                [pics.length, 'posts'],
                ['12.4K', 'followers'],
                ['318', 'following'],
              ].map(([n, l]) => (
                <p key={l}>
                  <span className="block text-[0.95rem] font-[800]">{n}</span>
                  {l}
                </p>
              ))}
            </div>
          </div>
          <p className="mt-2 px-1 text-[0.78rem] font-[700]">@{handle || 'yourhandle'}</p>
          <p className="whitespace-pre-line px-1 text-[0.74rem] text-[#3f3f46]">{bio}</p>
          <div className="mt-3 flex justify-around border-t border-[#e4e4e7] pt-2 text-[#0e0e12]" aria-hidden="true">
            <Grid3x3 size={18} />
          </div>
          <ul className="mt-2 grid grid-cols-3 gap-[2px]">
            {pics.map((p, i) => (
              <li
                key={p.id}
                draggable
                onDragStart={() => setDrag(i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (drag !== null) move(drag, i);
                  setDrag(null);
                }}
                onDragEnd={() => setDrag(null)}
                className={cx('group relative cursor-grab overflow-hidden bg-[#f4f4f5] active:cursor-grabbing', drag === i && 'opacity-40')}
                style={{ aspectRatio: RATIO[ratio].css }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- the visitor's own image, a local object URL */}
                <img src={p.url} alt={p.name} className="pointer-events-none size-full object-cover" />
                <span className="absolute left-1 top-1 rounded bg-black/60 px-1 text-[0.6rem] font-bold text-white">{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/70 to-transparent p-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                  <button type="button" className="grid size-6 place-items-center rounded bg-white/90 text-[#0e0e12]" onClick={() => move(i, i - 1)} aria-label={`Move post ${i + 1} earlier`} disabled={i === 0}>
                    <ArrowLeft size={13} aria-hidden="true" />
                  </button>
                  <button type="button" className="grid size-6 place-items-center rounded bg-white/90 text-[#b91c1c]" onClick={() => setPics((x) => x.filter((y) => y.id !== p.id))} aria-label={`Remove post ${i + 1}`}>
                    <Trash size={13} aria-hidden="true" />
                  </button>
                  <button type="button" className="grid size-6 place-items-center rounded bg-white/90 text-[#0e0e12]" onClick={() => move(i, i + 1)} aria-label={`Move post ${i + 1} later`} disabled={i === pics.length - 1}>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
            {Array.from({ length: placeholders }, (_, i) => (
              <li key={`ph${i}`} className="grid place-items-center bg-[#f4f4f5] text-[0.6rem] text-[#a1a1aa]" style={{ aspectRatio: RATIO[ratio].css }}>
                {pics.length === 0 && i === 4 ? 'Add posts' : ''}
              </li>
            ))}
          </ul>
        </div>
      </Panel>
      <div className="grid content-start gap-4">
        <Panel title="Settings">
          <div className="grid gap-3">
            <div className="grid gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Grid crop</span>
              <Segmented
                label="Grid crop"
                value={ratio}
                onChange={setRatio}
                options={[
                  { value: '3:4', label: '3:4 (current)' },
                  { value: '4:5', label: '4:5' },
                  { value: '1:1', label: '1:1 (old)' },
                ]}
              />
            </div>
            <Field label="Username">
              <input className="ui-input" value={handle} onChange={(e) => setHandle(e.target.value.replace(/\s/g, ''))} />
            </Field>
            <Field label="Bio">
              <textarea className="ui-input !min-h-[4rem] resize-y" value={bio} onChange={(e) => setBio(e.target.value)} />
            </Field>
          </div>
        </Panel>
        <Panel title="How to use it">
          <ol className="list-decimal space-y-1.5 pl-4 text-[0.78rem] text-fg-2">
            <li>Add the photos you plan to post. The first tile is the newest post.</li>
            <li>Drag tiles (or use the arrows) until the grid looks balanced — mix close-ups, people and text posts.</li>
            <li>Post from the last tile to the first, so the order matches.</li>
          </ol>
          <p className="mt-3 text-[0.7rem] text-fg-3">Instagram’s profile grid has shown posts as 3:4 tiles since early 2025. Upload 1080 × 1440 px images to fill a tile exactly; 4:5 posts are trimmed at the sides in the grid.</p>
        </Panel>
      </div>
    </div>
  );
}

function Splitter() {
  const [img, setImg] = useState<{ el: HTMLImageElement; url: string; name: string } | null>(null);
  const [rows, setRows] = useState(3);
  const [ratio, setRatio] = useState<Ratio>('3:4');
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => () => (img ? URL.revokeObjectURL(img.url) : undefined), [img]);

  const tileW = 1080;
  const tileH = RATIO[ratio].h;
  const gridAspect = (3 * tileW) / (rows * tileH);

  const download = async () => {
    if (!img) return;
    setBusy(true);
    try {
      const { el } = img;
      const srcAspect = el.naturalWidth / el.naturalHeight;
      // Centre-crop the photo to the grid's shape.
      const cw = srcAspect > gridAspect ? el.naturalHeight * gridAspect : el.naturalWidth;
      const ch = srcAspect > gridAspect ? el.naturalHeight : el.naturalWidth / gridAspect;
      const cx0 = (el.naturalWidth - cw) / 2;
      const cy0 = (el.naturalHeight - ch) / 2;
      const files: { name: string; data: Uint8Array }[] = [];
      const total = rows * 3;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < 3; c++) {
          const canvas = document.createElement('canvas');
          canvas.width = tileW;
          canvas.height = tileH;
          const ctx = canvas.getContext('2d');
          if (!ctx) continue;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(el, cx0 + (c * cw) / 3, cy0 + (r * ch) / rows, cw / 3, ch / rows, 0, 0, tileW, tileH);
          // Posting order: bottom-right first, top-left last (it ends up newest, top-left).
          const order = total - (r * 3 + c);
          files.push({ name: `post-${String(order).padStart(2, '0')}-row${r + 1}-col${c + 1}.jpg`, data: await canvasPng(canvas, 'image/jpeg', 0.92) });
        }
      }
      files.sort((a, b) => a.name.localeCompare(b.name));
      downloadBlob(`instagram-grid-${rows * 3}-tiles.zip`, makeZip(files));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
      <Panel
        title="Split one image into a grid"
        actions={
          <>
            <input
              ref={input}
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label="Choose an image"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f || !f.type.startsWith('image/')) return;
                const url = URL.createObjectURL(f);
                try {
                  setImg({ el: await loadImage(url), url, name: f.name });
                } catch {
                  window.alert?.('That image could not be read.');
                }
              }}
            />
            <button type="button" className="ui-btn" onClick={() => input.current?.click()}>
              <ImagePlus size={14} aria-hidden="true" /> {img ? 'Change image' : 'Choose image'}
            </button>
          </>
        }
      >
        <div className="mx-auto max-w-[26rem]">
          <div className="relative overflow-hidden rounded-[0.5rem] bg-[#f4f4f5]" style={{ aspectRatio: String(gridAspect) }}>
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element -- the visitor's own image, a local object URL
              <img src={img.url} alt={img.name} className="absolute inset-0 size-full object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-[0.8rem] text-fg-3">Choose a wide photo or design</div>
            )}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3" style={{ gridTemplateRows: `repeat(${rows}, 1fr)` }}>
              {Array.from({ length: rows * 3 }, (_, i) => (
                <span key={i} className="relative border border-white/90">
                  <span className="absolute left-1 top-1 rounded bg-black/55 px-1 text-[0.6rem] font-bold text-white">{rows * 3 - i}</span>
                </span>
              ))}
            </div>
          </div>
          <p className="mt-2 text-center text-[0.7rem] text-fg-3">Numbers show the posting order — post tile 1 first.</p>
        </div>
      </Panel>
      <div className="grid content-start gap-4">
        <Panel title="Grid">
          <div className="grid gap-3">
            <div className="grid gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Rows (3 tiles each)</span>
              <Segmented
                label="Rows"
                value={String(rows) as '1' | '2' | '3' | '4'}
                onChange={(v) => setRows(Number(v))}
                options={[
                  { value: '1', label: '1 × 3' },
                  { value: '2', label: '2 × 3' },
                  { value: '3', label: '3 × 3' },
                  { value: '4', label: '4 × 3' },
                ]}
              />
            </div>
            <div className="grid gap-1">
              <span className="text-[0.7rem] font-semibold text-fg-3">Tile shape</span>
              <Segmented
                label="Tile shape"
                value={ratio}
                onChange={setRatio}
                options={[
                  { value: '3:4', label: '3:4 (current grid)' },
                  { value: '4:5', label: '4:5' },
                  { value: '1:1', label: '1:1' },
                ]}
              />
            </div>
            <p className="text-[0.72rem] text-fg-3">
              Each tile is {tileW} × {tileH} px. Best source size: {3 * tileW} × {rows * tileH} px or larger.
            </p>
            <button type="button" className="ui-btn justify-center" disabled={!img || busy} onClick={download}>
              <Download size={14} aria-hidden="true" /> {busy ? 'Cutting…' : `Download ${rows * 3} tiles (.zip)`}
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}

export default function GridPlanner() {
  const [mode, setMode] = useState<'plan' | 'split'>('plan');
  return (
    <ToolFrame>
      <Segmented
        label="Tool"
        value={mode}
        onChange={setMode}
        className="mb-4"
        options={[
          { value: 'plan', label: 'Plan my grid' },
          { value: 'split', label: 'Split an image into tiles' },
        ]}
      />
      {mode === 'plan' ? <Planner /> : <Splitter />}
      <p className="mt-3 text-center text-[0.7rem] text-fg-3">Your photos stay in this browser tab — nothing is uploaded.</p>
    </ToolFrame>
  );
}
