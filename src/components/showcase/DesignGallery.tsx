import type { CSSProperties } from 'react';
import { cx } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/Section';
import { BrowserMock } from './frames';
import { showcaseFonts } from './fonts';
import { designCategories, designStyles, type DesignArt, type DesignVariant } from './designs';

/**
 * "Every business, five ways" (D-066): eight kinds of business, each designed in five directions —
 * editorial, Swiss, warm, luxe and bold. Each direction is its own layout and type system; the
 * business supplies the copy, palette and drawing. Tabs are radio buttons (CSS only), so every
 * design is in the HTML and works without JavaScript. Hovering a design scrolls its page.
 */

/** One word in *asterisks* becomes the accent. */
function Head({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part,
      )}
    </>
  );
}

/* ─── Drawings: one per business, recoloured by each direction (fills, or gold line-art) ─── */

function gearPath(cx: number, cy: number, rOut: number, rIn: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const pt = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    pts.push(pt(rIn, a - step * 0.32), pt(rOut, a - step * 0.17), pt(rOut, a + step * 0.17), pt(rIn, a + step * 0.32));
  }
  return `M${pts.join('L')}Z`;
}

function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

function Art({ kind }: { kind: DesignArt }) {
  return (
    <svg viewBox="0 0 200 200" className="ds-art" aria-hidden="true">
      <circle className="ab" cx="100" cy="100" r="96" />
      {kind === 'thali' && (
        <g>
          <circle className="a4" cx="100" cy="106" r="78" />
          <circle className="a2" cx="100" cy="106" r="66" />
          <circle className="a1" cx="62" cy="82" r="18" />
          <circle className="a3" cx="62" cy="82" r="12" />
          <circle className="a1" cx="100" cy="64" r="18" />
          <circle className="a4" cx="100" cy="64" r="12" />
          <circle className="a1" cx="138" cy="82" r="18" />
          <circle className="a3" cx="138" cy="82" r="12" />
          <ellipse className="a4" cx="84" cy="128" rx="26" ry="17" />
          <path className="al" d="M74 124h4M86 120h4M92 130h4M78 134h4" />
          <circle className="a1" cx="136" cy="130" r="21" />
          <path className="al" d="M128 124h3M140 132h3M134 140h3" />
          <path className="a3" d="M54 154c10-14 26-16 34-10-8 12-22 16-34 10Z" />
        </g>
      )}
      {kind === 'tooth' && (
        <g>
          <circle className="a2" cx="100" cy="106" r="70" />
          <path
            className="a4"
            d="M64 66C64 46 82 40 100 50C118 40 136 46 136 66C137 96 128 114 124 140C121 162 113 172 106 168C99 164 103 142 100 136C97 142 101 164 94 168C87 172 79 162 76 140C72 114 63 96 64 66Z"
          />
          <path className="al" d="M76 72c0-10 8-14 16-10" />
          <path className="a1" d="M152 46c2 8 6 12 14 14-8 2-12 6-14 14-2-8-6-12-14-14 8-2 12-6 14-14Z" />
          <path className="a1" d="M44 128c1.5 6 4.5 9 10.5 10.5-6 1.5-9 4.5-10.5 10.5-1.5-6-4.5-9-10.5-10.5 6-1.5 9-4.5 10.5-10.5Z" />
          <circle className="a3" cx="152" cy="142" r="5" />
        </g>
      )}
      {kind === 'book' && (
        <g>
          <path className="a1" d="M24 130c32-14 56-12 76 0 20-12 44-14 76 0v46c-32-14-56-12-76 0-20-12-44-14-76 0Z" />
          <path className="a4" d="M30 128c28-12 50-10 70 2v42c-20-12-42-14-70-2Z" />
          <path className="a4" d="M170 128c-28-12-50-10-70 2v42c20-12 42-14 70-2Z" />
          <path className="al" d="M42 140c16-6 30-6 44 0M42 152c16-6 30-6 44 0M114 140c14-6 28-6 44 0M114 152c14-6 28-6 44 0" />
          <path className="a1" d="M70 72v18c10 9 50 9 60 0V72l-30 12Z" />
          <path className="a3" d="M100 38 156 60 100 82 44 60Z" />
          <path className="al" d="M150 63v24" />
          <circle className="a1" cx="150" cy="90" r="4" />
        </g>
      )}
      {kind === 'bottle' && (
        <g>
          <path className="a2" d="M42 164C28 120 46 80 82 66c-4 40-14 72-40 98Z" />
          <path className="a2" d="M162 160c12-38-4-70-34-82 2 34 12 60 34 82Z" />
          <rect className="a3" x="88" y="68" width="24" height="20" rx="3" />
          <ellipse className="a3" cx="100" cy="54" rx="10" ry="14" />
          <rect className="a1" x="72" y="86" width="56" height="88" rx="12" />
          <rect className="a4" x="82" y="114" width="36" height="34" rx="3" />
          <path className="al" d="M90 126h20M90 136h14" />
          <rect className="a4" x="130" y="140" width="36" height="34" rx="6" />
          <rect className="a3" x="128" y="130" width="40" height="12" rx="3" />
        </g>
      )}
      {kind === 'house' && (
        <g>
          <rect className="a2" x="118" y="40" width="44" height="132" />
          {Array.from({ length: 7 }, (_, r) =>
            [0, 1].map((c) => <rect key={`${r}-${c}`} className="a4" x={126 + c * 16} y={50 + r * 16} width="10" height="8" />),
          )}
          <rect className="a1" x="104" y="70" width="10" height="22" />
          <rect className="a4" x="38" y="104" width="92" height="68" />
          <path className="a1" d="M30 108 84 64l54 44Z" />
          <rect className="a3" x="74" y="134" width="20" height="38" />
          <rect className="a2" x="48" y="118" width="18" height="14" />
          <rect className="a2" x="102" y="118" width="18" height="14" />
          <rect className="a3" x="18" y="170" width="164" height="6" rx="3" />
        </g>
      )}
      {kind === 'bag' && (
        <g>
          <path className="al" d="M80 86c0-34 40-34 40 0" />
          <path className="a2" d="M66 90l16-20 18 8 18-8 16 20-10 8v6H76v-6Z" />
          <path className="a1" d="M50 88h100l8 86H42Z" />
          <path className="a3" d="M50 88h100l1 12H49Z" />
          <g transform="rotate(16 140 130)">
            <rect className="a4" x="128" y="112" width="30" height="42" rx="4" />
            <circle className="a1" cx="143" cy="122" r="3.5" />
            <path className="al" d="M134 136h18M134 144h12" />
          </g>
        </g>
      )}
      {kind === 'gear' && (
        <g>
          <path className="a1" d={gearPath(90, 110, 64, 52, 11)} />
          <circle className="a4" cx="90" cy="110" r="30" />
          <circle className="a2" cx="90" cy="110" r="14" />
          <polygon className="a3" points={hexPoints(152, 56, 20)} />
          <circle className="a4" cx="152" cy="56" r="8" />
          <g transform="rotate(-35 158 152)">
            <rect className="a2" x="148" y="128" width="20" height="12" rx="2" />
            <rect className="a3" x="154" y="140" width="8" height="36" />
          </g>
        </g>
      )}
      {kind === 'window' && (
        <g>
          <path className="a3" d="M54 176V88a46 46 0 0 1 92 0v88Z" />
          <path className="a2" d="M62 176V90a38 38 0 0 1 76 0v86Z" />
          <circle className="a4" cx="112" cy="104" r="12" />
          <path className="a1" d="M62 176v-30l18-14 16 10 20-20 22 18v36Z" />
          <path className="al" d="M100 52v124M62 134h76" />
          <rect className="a3" x="44" y="172" width="112" height="8" rx="2" />
          <path className="a1" d="M150 178l4-22h22l4 22Z" />
          <path className="a2" d="M165 156c-10-12-8-26 0-34 8 8 10 22 0 34Z" />
          <path className="a2" d="M165 156c-16-6-22-18-18-28 10 2 18 14 18 28Z" />
        </g>
      )}
    </svg>
  );
}

/* ─── Five directions ─────────────────────────────────────────────── */

interface SiteProps {
  v: DesignVariant;
  art: DesignArt;
  flip: boolean;
}

function Editorial({ v, art, flip }: SiteProps) {
  return (
    <div className="ds-page">
      <div className="ed-nav">
        <b className="ed-brand">{v.brand}</b>
        <span className="ed-links">
          {v.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="ed-cta">{v.cta2 ?? v.cta}</span>
      </div>
      <div className="ed-hero" data-flip={flip ? '' : undefined}>
        <div className="ed-copy">
          <p className="ed-kick">{v.kicker}</p>
          <p className="ed-h">
            <Head text={v.head} />
          </p>
          <p className="ed-sub">{v.sub}</p>
          <p className="ed-ctas">
            <span className="ed-btn">{v.cta} →</span>
            {v.cta2 && <span className="ed-link">{v.cta2}</span>}
          </p>
          <p className="ed-proof">{v.proof}</p>
        </div>
        <div className="ed-fig">
          <div className="ed-art">
            <Art kind={art} />
          </div>
          <p className="ed-cap">
            Fig. 1 — <i>{v.itemsTitle}</i>
          </p>
        </div>
      </div>
      <div className="ed-list">
        <p className="ed-lt">{v.itemsTitle}</p>
        {v.items.map(([n, m, p], i) => (
          <p key={n} className="ed-row">
            <em>{String(i + 1).padStart(2, '0')}</em>
            <b>{n}</b>
            <span>{m}</span>
            <i />
            <strong>{p}</strong>
          </p>
        ))}
      </div>
    </div>
  );
}

function Swiss({ v, art, flip }: SiteProps) {
  return (
    <div className="ds-page">
      <div className="sw-nav">
        <b>{v.brand}</b>
        <span className="sw-links">
          {v.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="sw-cta">→ {v.cta}</span>
      </div>
      <div className="sw-hero">
        <p className="sw-kick">
          <span>{v.kicker}</span>
          <span>(01)</span>
        </p>
        <p className="sw-h">
          <Head text={v.head} />
        </p>
        <div className="sw-side">
          <p className="sw-sub">{v.sub}</p>
          <p className="sw-meta">
            <small>Address</small>
            {v.proof}
          </p>
          <span className="sw-btn">{v.cta}</span>
        </div>
      </div>
      <div className="sw-band" data-flip={flip ? '' : undefined}>
        <div className="sw-block">
          <Art kind={art} />
        </div>
        <div className="sw-items">
          <p className="sw-it">
            <span>{v.itemsTitle}</span>
            <span>(02)</span>
          </p>
          {v.items.map(([n, m, p], i) => (
            <div key={n} className="sw-item">
              <em>{String(i + 1).padStart(2, '0')}</em>
              <b>{n}</b>
              <span>{m}</span>
              <strong>{p}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="sw-foot">
        <b>{v.brand}</b>
        <span>{v.proof}</span>
      </div>
    </div>
  );
}

function Warm({ v, art, flip }: SiteProps) {
  return (
    <div className="ds-page">
      <div className="wm-nav">
        <b className="wm-brand">
          <i />
          {v.brand}
        </b>
        <span className="wm-links">
          {v.nav.slice(0, 3).map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="wm-btn">{v.cta}</span>
      </div>
      <div className="wm-hero" data-flip={flip ? '' : undefined}>
        <div className="wm-copy">
          <p className="wm-kick">{v.kicker}</p>
          <p className="wm-h">
            <Head text={v.head} />
          </p>
          <p className="wm-sub">{v.sub}</p>
          <p className="wm-ctas">
            <span className="wm-btn wm-btn-lg">{v.cta}</span>
            {v.cta2 && <span className="wm-ghost">{v.cta2} →</span>}
          </p>
        </div>
        <div className="wm-arch">
          <Art kind={art} />
          <span className="wm-badge">
            <i />
            {v.proof}
          </span>
        </div>
      </div>
      <div className="wm-cards">
        <p className="wm-ct">{v.itemsTitle}</p>
        <div>
          {v.items.map(([n, m, p]) => (
            <div key={n} className="wm-card">
              <i>{n.charAt(0)}</i>
              <b>{n}</b>
              <span>{m}</span>
              <strong>{p}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const ROMAN = ['I', 'II', 'III'];

function Luxe({ v, art, flip }: SiteProps) {
  return (
    <div className="ds-page">
      <div className="lx-nav">
        <span>{v.nav[0]}</span>
        <span>{v.nav[1]}</span>
        <b className="lx-brand">{v.brand}</b>
        <span>{v.nav[2]}</span>
        <span>{v.nav[3]}</span>
      </div>
      <div className="lx-hero" data-flip={flip ? '' : undefined}>
        <div className="lx-frame">
          <Art kind={art} />
        </div>
        <div className="lx-copy">
          <p className="lx-kick">{v.kicker}</p>
          <p className="lx-h">
            <Head text={v.head} />
          </p>
          <p className="lx-orn">
            <i />
            <b />
            <i />
          </p>
          <p className="lx-sub">{v.sub}</p>
          <span className="lx-btn">{v.cta}</span>
        </div>
      </div>
      <div className="lx-cols">
        <p className="lx-ct">{v.itemsTitle}</p>
        <div>
          {v.items.map(([n, m, p], i) => (
            <div key={n}>
              <em>{ROMAN[i]}</em>
              <b>{n}</b>
              <span>{m}</span>
              {p && <strong>{p}</strong>}
            </div>
          ))}
        </div>
        <p className="lx-foot">{v.proof}</p>
      </div>
    </div>
  );
}

function Bold({ v, art, flip }: SiteProps) {
  return (
    <div className="ds-page">
      <div className="bd-nav">
        <b className="bd-brand">{v.brand}</b>
        <span className="bd-links">
          {v.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="bd-cta">{v.cta}</span>
      </div>
      <div className="bd-hero" data-flip={flip ? '' : undefined}>
        <p className="bd-h">
          <Head text={v.head} />
        </p>
        <div className="bd-art">
          <Art kind={art} />
        </div>
        <span className="bd-sticker">{v.kicker}</span>
        <p className="bd-sub">{v.sub}</p>
        <span className="bd-btn">{v.cta} →</span>
      </div>
      <p className="bd-marq">
        {[...v.items.map((it) => it[0]), v.proof, ...v.items.map((it) => it[0])].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </p>
      <div className="bd-cards">
        {v.items.map(([n, m, p]) => (
          <div key={n} className="bd-card">
            <b>{n}</b>
            <span>{m}</span>
            <strong>{p}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Text colour for a fill: near-black on light accents, white on dark ones (WCAG relative luminance). */
function onColor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! > 0.179 ? '#111111' : '#ffffff';
}

const LAYOUTS = { editorial: Editorial, swiss: Swiss, warm: Warm, luxe: Luxe, bold: Bold } as const;

function DesignSite({ v, art, flip }: SiteProps) {
  const Layout = LAYOUTS[v.style];
  const [bg, ink, acc, soft] = v.pal;
  return (
    <div className={cx('ds', `ds-${v.style}`)} style={{ '--bg': bg, '--ink': ink, '--acc': acc, '--soft': soft, '--on': onColor(acc!) } as CSSProperties}>
      <Layout v={v} art={art} flip={flip} />
    </div>
  );
}

/* ─── The section ─────────────────────────────────────────────────── */

export function DesignGallery() {
  return (
    <section className={cx('theme-white section-y', showcaseFonts)}>
      <div className="wrap">
        <SectionHeading
          label="Website designs"
          title="Every business, *five ways.*"
          intro="Eight kinds of business, each designed in five directions — editorial, Swiss, warm, luxe and bold. Brands are made up; pick a direction you like and we’ll design yours from scratch around your own brand. Hover a design to scroll it."
        />
        <div className="dg">
          {designCategories.map((c, i) => (
            <input
              key={c.id}
              type="radio"
              name="design-business"
              id={`dg-${c.id}`}
              className="dg-radio"
              defaultChecked={i === 0}
              aria-label={c.label}
            />
          ))}
          <div className="dg-tabs" aria-hidden="true">
            {designCategories.map((c) => (
              <label key={c.id} htmlFor={`dg-${c.id}`}>
                {c.label}
              </label>
            ))}
          </div>
          {designCategories.map((c, ci) => (
            <div key={c.id} className="dg-panel" data-cat={c.id}>
              <h3 className="sr-only">{c.label}: five website designs</h3>
              <div className="dg-grid">
                {c.variants.map((v, i) => {
                  const style = designStyles[v.style];
                  return (
                    <article key={v.brand} className="dg-card">
                      <BrowserMock
                        url={v.url}
                        label={`${style.name} website design for ${v.brand}, a sample brand (${c.label})`}
                        live={false}
                        dark={v.style === 'luxe'}
                      >
                        <DesignSite v={v} art={c.art} flip={(ci + i) % 2 === 1} />
                      </BrowserMock>
                      <div className="dg-cap">
                        <span className="dg-num">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <p className="dg-style">
                            {style.name} <span>· {style.type}</span>
                          </p>
                          <h4 className="dg-brand">{v.brand}</h4>
                          <p className="dg-note">{style.note}</p>
                        </div>
                        <span className="dg-sw" aria-hidden="true">
                          {v.pal.map((p) => (
                            <i key={p} style={{ background: p }} />
                          ))}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
