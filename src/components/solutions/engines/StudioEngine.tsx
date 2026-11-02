'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check, Download, ImagePlus, Loader2, Sparkles, Wand2 } from 'lucide-react';
import type { StudioSkin } from '@/content/solutions/skins';
import { WindowFrame } from '@/components/prototypes/Frames';
import { DemoToast, Segmented } from '@/components/prototypes/ui';
import { useToast } from '@/components/prototypes/hooks';
import { cx } from '@/lib/utils';
import { AddOnStrip, type EngineProps } from './shared';

/**
 * Studio engine (D-053): a plain phone photo of a product becomes a catalogue shot — background removed,
 * placed in a scene with matching light and shadow, exported at each marketplace size. The pictures are
 * drawn for the demo; a built tool runs an image model on your real photos.
 */

type Product = StudioSkin['products'][number];

const shade = (color: string, pct: number) => `color-mix(in oklab, ${color} ${pct}%, #000)`;

function ProductArt({ p }: { p: Product }) {
  const c = p.color;
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      {p.shape === 'mug' && (
        <>
          <path d="M66 40 q16 0 16 15 q0 15 -16 15" fill="none" stroke={c} strokeWidth="6" />
          <rect x="26" y="30" width="42" height="50" rx="7" fill={c} />
          <ellipse cx="47" cy="30" rx="21" ry="4.5" style={{ fill: shade(c, 70) }} />
          <rect x="31" y="37" width="5" height="36" rx="2.5" fill="#fff" opacity="0.35" />
        </>
      )}
      {p.shape === 'bottle' && (
        <>
          <rect x="41" y="7" width="18" height="10" rx="2" style={{ fill: shade(c, 60) }} />
          <rect x="43" y="16" width="14" height="11" fill="#e5e7eb" />
          <rect x="31" y="26" width="38" height="64" rx="13" fill={c} />
          <rect x="33" y="46" width="34" height="22" rx="2" fill="#fff" opacity="0.88" />
          <rect x="38" y="53" width="24" height="3" rx="1.5" style={{ fill: shade(c, 80) }} />
          <rect x="42" y="59" width="16" height="2.5" rx="1.25" fill="#9ca3af" />
          <rect x="35" y="30" width="4.5" height="54" rx="2.25" fill="#fff" opacity="0.3" />
        </>
      )}
      {p.shape === 'perfume' && (
        <>
          <rect x="40" y="12" width="20" height="17" rx="3" fill="#111827" />
          <rect x="45" y="28" width="10" height="8" fill="#d1d5db" />
          <rect x="26" y="35" width="48" height="52" rx="7" fill={c} opacity="0.55" />
          <rect x="30" y="50" width="40" height="33" rx="5" fill={c} />
          <rect x="38" y="58" width="24" height="10" rx="1.5" fill="#fff" opacity="0.8" />
          <rect x="30" y="39" width="4" height="44" rx="2" fill="#fff" opacity="0.45" />
        </>
      )}
    </svg>
  );
}

export default function StudioEngine({ skin, slug }: EngineProps<StudioSkin>) {
  const [productId, setProductId] = useState(skin.products[0]!.id);
  const [sceneId, setSceneId] = useState(skin.scenes[0]!.id);
  const [sizeId, setSizeId] = useState(skin.sizes[0]!.id);
  const [step, setStep] = useState(-1);
  const [toast, showToast] = useToast();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const product = skin.products.find((p) => p.id === productId)!;
  const scene = skin.scenes.find((s) => s.id === sceneId)!;
  const size = skin.sizes.find((s) => s.id === sizeId)!;
  const working = step >= 0 && step < skin.steps.length;
  const done = step >= skin.steps.length;

  const run = () => {
    window.clearInterval(timer.current);
    setStep(0);
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s + 1 >= skin.steps.length) window.clearInterval(timer.current);
        return s + 1;
      });
    }, 650);
  };
  // A new product starts again from its plain photo
  const pickProduct = (id: string) => {
    window.clearInterval(timer.current);
    setProductId(id);
    setStep(-1);
  };

  const shot = (ratio: string, extra?: string) => (
    <div className={cx('studio-shot relative mx-auto overflow-hidden rounded-lg', extra)} style={{ aspectRatio: ratio, background: scene.background } as CSSProperties}>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[22%]" style={{ background: scene.floor }} />
      <div aria-hidden="true" className="absolute bottom-[14%] left-1/2 h-[6%] w-[42%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-[6px]" />
      <div className="absolute inset-x-0 bottom-[16%] mx-auto aspect-square h-[68%]">
        <ProductArt p={product} />
      </div>
    </div>
  );

  return (
    <WindowFrame address={skin.address} bodyClassName="proto bg-bg @3xl:h-[40rem]">
      <div className="flex h-full flex-col gap-3 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-[0.95rem] font-[800]">{skin.title}</h3>
            <p className="text-[0.72rem] text-fg-3">{skin.hint}</p>
          </div>
          <Segmented label="Product" value={productId} onChange={pickProduct} options={skin.products.map((p) => ({ value: p.id, label: p.name }))} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[0.7rem] font-semibold text-fg-2">Scene</span>
          {skin.scenes.map((s) => (
            <button key={s.id} type="button" aria-pressed={sceneId === s.id} onClick={() => setSceneId(s.id)} className={cx('ui-chip !py-1', sceneId === s.id ? 'ui-brand' : 'ui-grey')}>
              <span aria-hidden="true" className="size-3 rounded-full border border-black/10" style={{ background: s.background }} />
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented label="Size" value={sizeId} onChange={setSizeId} options={skin.sizes.map((s) => ({ value: s.id, label: s.label }))} />
          <button type="button" className="ui-btn" onClick={run} disabled={working}>
            {done ? <Wand2 size={13} aria-hidden="true" /> : <Sparkles size={13} aria-hidden="true" />} {done ? 'Make it again' : skin.button}
          </button>
        </div>

        <div className="grid min-h-0 flex-1 gap-3 @xl:grid-cols-2">
          <figure className="ui-panel flex min-h-0 flex-col p-3">
            <figcaption className="t-label mb-2 text-fg-3">Your phone photo</figcaption>
            <div className="studio-before relative mx-auto aspect-square w-full max-w-[15rem] overflow-hidden rounded-lg">
              <div aria-hidden="true" className="absolute left-[8%] top-[10%] h-[30%] w-[38%] rotate-[-8deg] rounded bg-[#f5f5f4]/70" />
              <div aria-hidden="true" className="absolute bottom-[8%] right-[6%] size-[22%] rounded-full bg-[#57534e]/60" />
              <div className="absolute left-[24%] top-[18%] aspect-square h-[62%] rotate-[-6deg]">
                <ProductArt p={product} />
              </div>
            </div>
            <p className="mt-2 text-center text-[0.68rem] text-fg-3">Uneven light, a cluttered desk, off-centre.</p>
          </figure>

          <figure className="ui-panel flex min-h-0 flex-col p-3" aria-live="polite">
            <figcaption className="t-label mb-2 text-fg-3">
              Catalogue shot · {scene.label} · {size.label}
            </figcaption>
            {done ? (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex min-h-0 flex-1 items-center justify-center">{shot(size.ratio, 'max-h-[15rem] w-auto h-full max-w-full')}</div>
                <ul className="mt-2 flex items-end justify-center gap-2" aria-label="Every size">
                  {skin.sizes.map((s) => (
                    <li key={s.id} className="text-center text-[0.6rem] text-fg-3">
                      <button type="button" onClick={() => setSizeId(s.id)} aria-label={`Show ${s.label}`} className={cx('block rounded-md p-0.5', s.id === sizeId && 'ring-2 ring-[var(--brand)]')}>
                        {shot(s.ratio, 'h-10')}
                      </button>
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ol className="grid flex-1 content-center gap-1.5 text-[0.74rem]">
                {step < 0 && (
                  <li className="flex items-center gap-2 text-fg-3">
                    <ImagePlus size={15} aria-hidden="true" /> Pick a scene and a size, then press “{skin.button}”.
                  </li>
                )}
                {step >= 0 &&
                  skin.steps.map((s, i) => (
                    <li key={s} className={cx('flex items-center gap-2', i > step && 'text-fg-3')}>
                      {i < step ? <Check size={14} className="ui-text-green" aria-hidden="true" /> : i === step ? <Loader2 size={14} className="ui-spin text-[var(--brand-ink)]" aria-hidden="true" /> : <span className="size-3.5" aria-hidden="true" />}
                      {s.replace('{size}', size.label)}
                    </li>
                  ))}
              </ol>
            )}
          </figure>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {done &&
            skin.actions.map((a, i) => (
              <button key={a.label} type="button" className={cx('ui-btn', i > 0 && 'ui-btn-ghost')} onClick={() => showToast(a.toast)}>
                {i === 0 && <Download size={13} aria-hidden="true" />} {a.label}
              </button>
            ))}
          <p className="text-[0.66rem] text-fg-3">Drawn for the demo. A built tool uses an image model on your real photos, with your brand’s scenes.</p>
        </div>
        <AddOnStrip slug={slug} />
      </div>
      <DemoToast message={toast} />
    </WindowFrame>
  );
}
