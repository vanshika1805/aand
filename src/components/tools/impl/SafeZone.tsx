'use client';

import { useEffect, useRef, useState } from 'react';
import { CircleCheck, Download, ImagePlus, TriangleAlert } from 'lucide-react';
import { cx } from '@/lib/utils';
import { Panel, ToolFrame, downloadDataUrl, svgToPng } from '../kit';

/**
 * Safe-zone checker (D-082). Banner: YouTube channel art (2560 × 1440) with the TV, desktop, tablet and
 * all-device safe areas, device crops and upload checks. Vertical: 1080 × 1920 Reels / TikTok / Shorts with
 * approximate app overlays. Both export a template or a transparent overlay PNG for editing apps.
 */

interface Media {
  url: string;
  kind: 'image' | 'video';
  w: number;
  h: number;
  bytes: number;
  name: string;
}

function useMedia() {
  const [media, setMedia] = useState<Media | null>(null);
  useEffect(() => () => (media ? URL.revokeObjectURL(media.url) : undefined), [media]);
  const pick = (file: File | undefined) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (file.type.startsWith('video/')) {
      const v = document.createElement('video');
      v.onloadedmetadata = () => setMedia({ url, kind: 'video', w: v.videoWidth, h: v.videoHeight, bytes: file.size, name: file.name });
      v.onerror = () => window.alert?.('That video could not be read in this browser. Try an MP4.');
      v.src = url;
    } else if (file.type.startsWith('image/')) {
      const img = new Image();
      img.onload = () => setMedia({ url, kind: 'image', w: img.naturalWidth, h: img.naturalHeight, bytes: file.size, name: file.name });
      img.onerror = () => window.alert?.('That image could not be read. Try a JPG or PNG.');
      img.src = url;
    }
  };
  return { media, pick };
}

function UploadButton({ onPick, accept, label }: { onPick: (f: File | undefined) => void; accept: string; label: string }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="sr-only"
        aria-label={label}
        onChange={(e) => {
          onPick(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <button type="button" className="ui-btn" onClick={() => ref.current?.click()}>
        <ImagePlus size={14} aria-hidden="true" /> {label}
      </button>
    </>
  );
}

const Check = ({ ok, children }: { ok: boolean; children: React.ReactNode }) => (
  <li className={cx('flex gap-2', ok ? 'ui-ok' : 'text-[#92400e]')}>
    {ok ? <CircleCheck size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> : <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />}
    <span>{children}</span>
  </li>
);

// ─── YouTube banner ────────────────────────────────────────────────────────
const BW = 2560;
const BH = 1440;
const BANNER_ZONES = [
  { id: 'tv', label: 'TV — the whole image', x: 0, y: 0, w: 2560, h: 1440, color: '#a855f7' },
  { id: 'desktop', label: 'Desktop — 2560 × 423', x: 0, y: 508.5, w: 2560, h: 423, color: '#0ea5e9' },
  { id: 'tablet', label: 'Tablet — 1855 × 423', x: 352.5, y: 508.5, w: 1855, h: 423, color: '#f59e0b' },
  { id: 'safe', label: 'Safe area — 1546 × 423 (text and logo)', x: 507, y: 508.5, w: 1546, h: 423, color: '#22c55e' },
];

function BannerGuides({ shade }: { shade: boolean }) {
  const safe = BANNER_ZONES[3]!;
  return (
    <>
      {shade && <path d={`M0 0H${BW}V${BH}H0Z M${safe.x} ${safe.y}h${safe.w}v${safe.h}h-${safe.w}Z`} fill="rgb(0 0 0 / 0.45)" fillRule="evenodd" />}
      {BANNER_ZONES.slice(1).map((z) => (
        <g key={z.id}>
          <rect x={z.x} y={z.y} width={z.w} height={z.h} fill="none" stroke={z.color} strokeWidth={z.id === 'safe' ? 8 : 5} strokeDasharray={z.id === 'safe' ? undefined : '28 18'} />
          <text x={z.x + 18} y={z.y + (z.id === 'desktop' ? -18 : z.id === 'tablet' ? z.h + 52 : 52)} fontSize="38" fontWeight="700" fill={z.color} style={{ paintOrder: 'stroke', stroke: 'rgb(0 0 0 / 0.55)', strokeWidth: 6 }}>
            {z.label}
          </text>
        </g>
      ))}
    </>
  );
}

function Banner() {
  const { media, pick } = useMedia();
  const [shade, setShade] = useState(true);
  const tplRef = useRef<SVGSVGElement>(null);
  const img = media?.kind === 'image' ? media : null;
  const ratioOk = img ? Math.abs(img.w / img.h - 16 / 9) < 0.02 : false;
  const sizeOk = img ? img.w >= 2048 && img.h >= 1152 : false;
  const bytesOk = img ? img.bytes <= 6 * 1024 * 1024 : false;
  const bg = img ? { backgroundImage: `url(${img.url})` } : undefined;

  const crop = (label: string, widthPct: number, aspect: string) => (
    <figure>
      <div className="overflow-hidden rounded-[0.4rem] bg-[#27272a] bg-cover bg-center" style={{ ...bg, aspectRatio: aspect, backgroundSize: `${widthPct}% auto` }} />
      <figcaption className="mt-1 text-[0.68rem] text-fg-3">{label}</figcaption>
    </figure>
  );

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <Panel
        title="Your banner on every screen"
        actions={
          <>
            <UploadButton onPick={pick} accept="image/*" label={img ? 'Change banner' : 'Upload banner'} />
          </>
        }
      >
        <div className="relative overflow-hidden rounded-[0.6rem] bg-[repeating-conic-gradient(#e7e5e0_0_25%,#f5f4f0_0_50%)] bg-[length:24px_24px]" style={{ aspectRatio: '16 / 9' }}>
          {img && (
            // eslint-disable-next-line @next/next/no-img-element -- the visitor's own image, a local object URL
            <img src={img.url} alt="Your banner" className="absolute inset-0 size-full object-cover" />
          )}
          <svg viewBox={`0 0 ${BW} ${BH}`} className="absolute inset-0 size-full" aria-hidden="true">
            <BannerGuides shade={shade && Boolean(img)} />
          </svg>
          {!img && <p className="absolute inset-x-0 bottom-[12%] text-center text-[0.8rem] font-semibold text-fg-3">Upload your banner to check it — or download the template</p>}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <label className="flex items-center gap-2 text-[0.75rem] text-fg-2">
            <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={shade} onChange={(e) => setShade(e.target.checked)} />
            Darken everything outside the safe area
          </label>
          <button
            type="button"
            className="ui-btn ui-btn-ghost"
            onClick={async () => {
              if (tplRef.current) downloadDataUrl('youtube-banner-template-2560x1440.png', await svgToPng(tplRef.current, 1));
            }}
          >
            <Download size={14} aria-hidden="true" /> Template PNG (2560 × 1440)
          </button>
        </div>
        {img && (
          <div className="mt-4 grid gap-3">
            {crop('Desktop', 100, '2560 / 423')}
            <div className="grid grid-cols-2 gap-3">
              {crop('Tablet', (2560 / 1855) * 100, '1855 / 423')}
              {crop('Phone', (2560 / 1546) * 100, '1546 / 423')}
            </div>
          </div>
        )}
      </Panel>
      <div className="grid content-start gap-4">
        <Panel title="Upload check">
          {img ? (
            <ul className="space-y-1.5 text-[0.8rem]">
              <Check ok={ratioOk}>
                Size {img.w} × {img.h} px {ratioOk ? '— 16:9' : `— not 16:9; YouTube will crop it`}
              </Check>
              <Check ok={sizeOk}>{sizeOk ? 'At least the 2048 × 1152 minimum' : 'Below the 2048 × 1152 minimum — YouTube will reject it'}</Check>
              <Check ok={bytesOk}>{(img.bytes / 1024 / 1024).toFixed(1)} MB {bytesOk ? '— under the 6 MB limit' : '— over the 6 MB limit'}</Check>
            </ul>
          ) : (
            <p className="text-[0.8rem] text-fg-3">Upload your banner to check size, ratio and file size.</p>
          )}
        </Panel>
        <Panel title="The numbers">
          <dl className="space-y-1.5 text-[0.8rem]">
            {[
              ['Recommended size', '2560 × 1440 px (16:9)'],
              ['Minimum upload', '2048 × 1152 px'],
              ['Safe area for text and logo', '1546 × 423 px, centred'],
              ['Desktop shows', '2560 × 423 px strip'],
              ['Tablet shows', '1855 × 423 px'],
              ['File size', 'Up to 6 MB'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-b border-line pb-1.5">
                <dt className="text-fg-2">{k}</dt>
                <dd className="text-right font-[650]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-[0.7rem] text-fg-3">Only TVs show the full image. Put your name, logo and upload schedule inside the green safe area.</p>
        </Panel>
      </div>
      <div className="hidden">
        <svg ref={tplRef} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${BW} ${BH}`} width={BW} height={BH}>
          <rect width={BW} height={BH} fill="#ede9fe" />
          <rect x="0" y="508.5" width={BW} height="423" fill="#e0f2fe" />
          <rect x="352.5" y="508.5" width="1855" height="423" fill="#fef3c7" />
          <rect x="507" y="508.5" width="1546" height="423" fill="#dcfce7" />
          <BannerGuides shade={false} />
          <text x={BW / 2} y="725" textAnchor="middle" fontSize="64" fontWeight="800" fill="#166534" fontFamily="Arial, sans-serif">
            Text and logo safe area
          </text>
          <text x={BW / 2} y="250" textAnchor="middle" fontSize="44" fill="#6b21a8" fontFamily="Arial, sans-serif">
            Visible on TV only
          </text>
        </svg>
      </div>
    </div>
  );
}

// ─── Vertical video (Reels / TikTok / Shorts) ─────────────────────────────
const VW = 1080;
const VH = 1920;
type Platform = 'reels' | 'tiktok' | 'shorts' | 'all' | 'meta-ads';
/** Approximate margins in px on a 1080 × 1920 frame, measured from the apps (they change with updates). */
const MARGINS: Record<Platform, { top: number; bottom: number; left: number; right: number; label: string }> = {
  reels: { top: 220, bottom: 420, left: 60, right: 140, label: 'Instagram & Facebook Reels' },
  tiktok: { top: 150, bottom: 480, left: 60, right: 140, label: 'TikTok' },
  shorts: { top: 160, bottom: 400, left: 60, right: 160, label: 'YouTube Shorts' },
  all: { top: 220, bottom: 480, left: 60, right: 160, label: 'Safe on all three' },
  'meta-ads': { top: 269, bottom: 672, left: 65, right: 65, label: 'Meta Reels ads (14% / 35% / 6%)' },
};

function VerticalGuides({ p, ui }: { p: Platform; ui: boolean }) {
  const m = MARGINS[p];
  const safe = { x: m.left, y: m.top, w: VW - m.left - m.right, h: VH - m.top - m.bottom };
  const icons = p === 'shorts' ? 6 : p === 'tiktok' ? 5 : 4;
  return (
    <>
      <path d={`M0 0H${VW}V${VH}H0Z M${safe.x} ${safe.y}h${safe.w}v${safe.h}h-${safe.w}Z`} fill="rgb(239 68 68 / 0.28)" fillRule="evenodd" />
      <rect x={safe.x} y={safe.y} width={safe.w} height={safe.h} fill="none" stroke="#22c55e" strokeWidth="6" />
      <text x={safe.x + 20} y={safe.y + 54} fontSize="40" fontWeight="700" fill="#22c55e" style={{ paintOrder: 'stroke', stroke: 'rgb(0 0 0 / 0.6)', strokeWidth: 6 }}>
        Safe area {safe.w} × {safe.h}
      </text>
      {ui && p !== 'meta-ads' && (
        <g fill="#ffffff" opacity="0.92" style={{ filter: 'drop-shadow(0 2px 4px rgb(0 0 0 / 0.5))' }}>
          {/* top bar */}
          {p === 'tiktok' ? (
            <text x={VW / 2} y="110" textAnchor="middle" fontSize="44" fontWeight="700">
              Following | For You
            </text>
          ) : (
            <text x="60" y="120" fontSize="52" fontWeight="800">
              {p === 'shorts' ? 'Shorts' : 'Reels'}
            </text>
          )}
          {/* right action column */}
          {Array.from({ length: icons }, (_, i) => (
            <g key={i}>
              <circle cx={VW - 70} cy={VH - (p === 'shorts' ? 430 : 520) - (icons - 1 - i) * 150} r="38" />
              <rect x={VW - 100} y={VH - (p === 'shorts' ? 430 : 520) - (icons - 1 - i) * 150 + 50} width="60" height="14" rx="7" opacity="0.8" />
            </g>
          ))}
          {/* bottom: account, caption, audio */}
          <circle cx="110" cy={VH - 330} r="44" />
          <rect x="175" y={VH - 352} width="300" height="40" rx="20" />
          {p !== 'tiktok' && <rect x="495" y={VH - 352} width="150" height="40" rx="20" opacity="0.7" />}
          <rect x="60" y={VH - 255} width="720" height="30" rx="15" opacity="0.85" />
          <rect x="60" y={VH - 205} width="520" height="30" rx="15" opacity="0.85" />
          <rect x="60" y={VH - 140} width="420" height="30" rx="15" opacity="0.7" />
          {p === 'shorts' && <rect x="60" y={VH - 70} width={VW - 120} height="10" rx="5" opacity="0.6" />}
        </g>
      )}
    </>
  );
}

function Vertical() {
  const { media, pick } = useMedia();
  const [p, setP] = useState<Platform>('all');
  const [ui, setUi] = useState(true);
  const overlayRef = useRef<SVGSVGElement>(null);
  const ratioOk = media ? Math.abs(media.w / media.h - 9 / 16) < 0.02 : false;

  return (
    <div className="grid gap-4 @3xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <div>
        <div className="relative mx-auto w-full max-w-[22rem] overflow-hidden rounded-[1.4rem] bg-[#18181b] ring-4 ring-[#27272a]" style={{ aspectRatio: '9 / 16' }}>
          {media?.kind === 'image' && (
            // eslint-disable-next-line @next/next/no-img-element -- the visitor's own image, a local object URL
            <img src={media.url} alt="Your frame" className="absolute inset-0 size-full object-cover" />
          )}
          {media?.kind === 'video' && <video src={media.url} className="absolute inset-0 size-full object-cover" autoPlay muted loop playsInline />}
          {!media && <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#334155] via-[#0f172a] to-[#4c1d95] text-center text-[0.8rem] font-semibold text-white/70">Upload a frame or video</div>}
          <svg viewBox={`0 0 ${VW} ${VH}`} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
            <VerticalGuides p={p} ui={ui} />
          </svg>
        </div>
      </div>
      <div className="grid content-start gap-4">
        <Panel title="Platform">
          <div className="grid gap-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Platform">
              {(Object.keys(MARGINS) as Platform[]).map((k) => (
                <button key={k} type="button" className="ui-chip" aria-pressed={p === k} onClick={() => setP(k)}>
                  {MARGINS[k].label}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-[0.75rem] text-fg-2">
              <input type="checkbox" className="size-4 accent-[var(--brand-ink)]" checked={ui} onChange={(e) => setUi(e.target.checked)} />
              Show the app’s buttons and caption
            </label>
            <div className="flex flex-wrap gap-2">
              <UploadButton onPick={pick} accept="image/*,video/*" label={media ? 'Change frame or video' : 'Upload frame or video'} />
              <button
                type="button"
                className="ui-btn ui-btn-ghost"
                onClick={async () => {
                  if (overlayRef.current) downloadDataUrl(`safe-zone-overlay-${p}-1080x1920.png`, await svgToPng(overlayRef.current, 1, null));
                }}
              >
                <Download size={14} aria-hidden="true" /> Overlay PNG for your editor
              </button>
            </div>
            <p className="text-[0.7rem] text-fg-3">The overlay is a transparent 1080 × 1920 PNG: put it on the top track in CapCut, Premiere or Canva while you edit, then hide it before you export.</p>
          </div>
        </Panel>
        <Panel title="Margins to keep clear">
          <dl className="grid grid-cols-2 gap-2 text-[0.8rem] @md:grid-cols-4">
            {(['top', 'bottom', 'left', 'right'] as const).map((k) => (
              <div key={k} className="rounded-[0.6rem] bg-bg px-3 py-2">
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-fg-3">{k}</dt>
                <dd className="text-[1rem] font-[800] tabular-nums">{MARGINS[p][k]} px</dd>
              </div>
            ))}
          </dl>
          {media && (
            <ul className="mt-3 space-y-1.5 text-[0.8rem]">
              <Check ok={ratioOk}>
                {media.w} × {media.h} px {ratioOk ? '— 9:16, fills the screen' : '— not 9:16; the app will crop or add bars'}
              </Check>
              <Check ok={media.w >= 1080}>{media.w >= 1080 ? 'At least 1080 px wide' : 'Under 1080 px wide — it may look soft'}</Check>
            </ul>
          )}
          <p className="mt-3 text-[0.7rem] text-fg-3">App overlays change with updates and screen sizes, so these are approximate guides measured on 1080 × 1920. The Meta ads figures are Meta’s own published guidance. Always check the in-app preview before posting.</p>
        </Panel>
      </div>
      <div className="hidden">
        <svg ref={overlayRef} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${VW} ${VH}`} width={VW} height={VH}>
          <VerticalGuides p={p} ui={ui} />
        </svg>
      </div>
    </div>
  );
}

export default function SafeZone({ preset }: { preset: string }) {
  return <ToolFrame>{preset === 'banner' ? <Banner /> : <Vertical />}</ToolFrame>;
}

