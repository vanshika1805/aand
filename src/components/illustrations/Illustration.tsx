/**
 * Animated line illustrations — one per service and category (D-011 / design system §7).
 * Pure SVG + CSS keyframes (classes in globals.css), so they ship zero JavaScript.
 * Animations run only while on screen (RevealObserver toggles data-playing on `.ill`).
 *
 * Rule: never put a `transform` attribute on an animated element (CSS transforms
 * override it) — wrap it in a <g transform="…"> instead.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { IllustrationKey } from '@/content/services';
import { cx } from '@/lib/utils';

const A = 'var(--color-accent)';
const BG = 'var(--bg)';
const v = (o: Record<string, string | number>) => o as CSSProperties;
const d = (s: number) => ({ animationDelay: `${s}s` });
const HEART = 'M6 10.5S0 6.8 0 3.2A3.1 3.1 0 0 1 6 2a3.1 3.1 0 0 1 6 1.2c0 3.6-6 7.3-6 7.3z';
const STAR = 'm6 0 1.8 3.8 4.2.5-3.1 2.8.8 4.1L6 9.2l-3.7 2 .8-4.1L0 4.3l4.2-.5z';
const SPARK = 'M10 0c.9 5.4 3.6 8.1 9 9-5.4.9-8.1 3.6-9 9-.9-5.4-3.6-8.1-9-9 5.4-.9 8.1-3.6 9-9z';

function Svg({ children, className, title }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx('ill', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}

// ─── Development ──────────────────────────────────────────────────────────
function Web() {
  return (
    <>
      <rect x="20" y="22" width="200" height="136" rx="12" />
      <path d="M20 44h200" />
      <circle cx="34" cy="33" r="3" />
      <circle cx="45" cy="33" r="3" />
      <circle cx="56" cy="33" r="3" />
      <rect x="78" y="28" width="96" height="10" rx="5" opacity=".35" />
      <path d="M38 64h84" strokeWidth={3} className="a-draw" style={v({ '--len': 84 })} />
      <path d="M38 77h58" opacity=".5" />
      <rect x="38" y="90" width="46" height="16" rx="8" fill={A} stroke="none" className="a-pulse" />
      <rect x="140" y="58" width="64" height="50" rx="8" />
      <path d="m146 100 16-18 12 12 8-8 16 14" />
      <circle cx="186" cy="72" r="5" />
      <g className="a-float-sm">
        <rect x="38" y="120" width="50" height="26" rx="6" />
      </g>
      <g className="a-float-sm" style={d(0.4)}>
        <rect x="96" y="120" width="50" height="26" rx="6" />
      </g>
      <g className="a-float-sm" style={d(0.8)}>
        <rect x="154" y="120" width="50" height="26" rx="6" stroke={A} />
      </g>
      <g transform="translate(96 96)">
        <path d="m0 0 6 16 2.6-6.4L15 7z" fill="currentColor" className="a-slide-x" style={v({ '--slide': '-22px' })} />
      </g>
    </>
  );
}

function App() {
  const icons = [
    [92, 34],
    [112, 34],
    [132, 34],
    [92, 54],
    [112, 54],
    [132, 54],
  ];
  return (
    <>
      <rect x="82" y="12" width="76" height="156" rx="16" />
      <path d="M108 20h24" />
      <path d="M106 160h28" opacity=".6" />
      {icons.map(([x, y], i) => (
        <g key={i} className="a-float-sm" style={d(i * 0.25)}>
          <rect x={x} y={y} width="16" height="16" rx="5" fill={i === 4 ? A : 'none'} stroke={i === 4 ? 'none' : 'currentColor'} />
        </g>
      ))}
      <rect x="92" y="82" width="56" height="12" rx="4" opacity=".55" />
      <rect x="92" y="100" width="56" height="12" rx="4" opacity=".55" />
      <rect x="92" y="118" width="56" height="12" rx="4" opacity=".55" />
      <rect x="90" y="80" width="60" height="16" rx="5" stroke={A} className="a-scan" style={v({ '--scan': '36px' })} />
      <g className="a-pop" style={d(0.8)}>
        <rect x="150" y="36" width="76" height="28" rx="14" fill={BG} />
        <circle cx="164" cy="50" r="5" fill={A} stroke="none" />
        <path d="M176 46h38M176 54h24" />
      </g>
      <g className="a-float">
        <rect x="14" y="96" width="58" height="42" rx="10" fill={BG} />
        <path d="M24 108h32M24 118h22" />
        <rect x="24" y="125" width="18" height="6" rx="3" fill={A} stroke="none" />
      </g>
    </>
  );
}

function Software() {
  const bars = [40, 62, 30, 72, 50];
  return (
    <>
      <rect x="16" y="22" width="208" height="136" rx="12" />
      <path d="M60 22v136" />
      <rect x="26" y="38" width="24" height="10" rx="4" fill={A} stroke="none" />
      <path d="M28 62h20M28 76h20M28 90h20M28 104h20" opacity=".5" />
      <rect x="72" y="34" width="62" height="30" rx="7" />
      <path d="M80 44h22" opacity=".5" />
      <path d="M80 54h36" strokeWidth={3} />
      <rect x="142" y="34" width="70" height="30" rx="7" />
      <path d="m150 56 12-10 10 5 12-12 12 7" stroke={A} className="a-draw" style={v({ '--len': 70 })} />
      <path d="M72 144h70" opacity=".4" />
      {bars.map((h, i) => (
        <rect
          key={i}
          className="a-bar o-bottom"
          x={76 + i * 13}
          y={142 - h}
          width="8"
          height={h}
          rx="3"
          fill={i === 3 ? A : 'currentColor'}
          stroke="none"
          opacity={i === 3 ? 1 : 0.85}
          style={d(i * 0.3)}
        />
      ))}
      <ellipse cx="184" cy="88" rx="22" ry="7" />
      <path d="M162 88v40c0 4 10 7 22 7s22-3 22-7V88" />
      <path d="M162 108c0 4 10 7 22 7s22-3 22-7" opacity=".5" />
      <path d="M150 116h12" className="a-dash" stroke={A} />
    </>
  );
}

// ─── AI ───────────────────────────────────────────────────────────────────
function Agents() {
  return (
    <>
      <rect x="40" y="14" width="160" height="152" rx="16" />
      <path d="M40 40h160" />
      <circle cx="58" cy="27" r="6" fill={A} stroke="none" className="a-pulse" />
      <path d="M70 27h44" opacity=".6" />
      <g className="a-pop">
        <rect x="112" y="52" width="76" height="22" rx="11" />
        <path d="M122 63h52" opacity=".6" />
      </g>
      <g className="a-pop" style={d(0.7)}>
        <rect x="52" y="82" width="104" height="34" rx="12" stroke={A} />
        <path d="M62 94h78M62 105h54" />
      </g>
      <g className="a-pop" style={d(1.4)}>
        <rect x="52" y="124" width="46" height="20" rx="10" />
        <circle cx="64" cy="134" r="2.4" fill="currentColor" stroke="none" className="a-blink" />
        <circle cx="75" cy="134" r="2.4" fill="currentColor" stroke="none" className="a-blink" style={d(0.2)} />
        <circle cx="86" cy="134" r="2.4" fill="currentColor" stroke="none" className="a-blink" style={d(0.4)} />
      </g>
      <path d="M52 154h104" opacity=".35" />
      <circle cx="180" cy="154" r="6" fill={A} stroke="none" />
      <g transform="translate(206 20)">
        <path d={SPARK} fill={A} stroke="none" className="a-spin" />
      </g>
    </>
  );
}

function Automation() {
  return (
    <>
      <rect x="14" y="70" width="44" height="40" rx="10" />
      <path d="m40 78-9 13h8l-4 11 11-15h-8z" fill={A} stroke="none" />
      <rect x="96" y="64" width="52" height="52" rx="13" stroke={A} />
      <g className="a-spin">
        <circle cx="122" cy="90" r="9" />
        <path d="M122 76v5M122 99v5M108 90h5M131 90h5M112 80l3.5 3.5M128.5 96.5 132 100M112 100l3.5-3.5M128.5 83.5 132 80" />
      </g>
      <rect x="182" y="28" width="44" height="38" rx="10" />
      <path d="m194 47 6 6 12-12" stroke={A} strokeWidth={2} />
      <rect x="182" y="114" width="44" height="38" rx="10" />
      <path d="M194 128h20M194 138h14" opacity=".6" />
      <path d="M58 90h38" className="a-dash" />
      <path d="M148 90c20 0 14-43 34-43" className="a-dash" />
      <path d="M148 90c20 0 14 43 34 43" className="a-dash" />
      <circle cx="77" cy="90" r="3.5" fill={A} stroke="none" className="a-pulse" />
    </>
  );
}

function CustomAi() {
  const l1 = [50, 90, 130];
  const l2 = [38, 72, 108, 142];
  const l3 = [70, 110];
  return (
    <>
      <g opacity=".3">
        {l1.flatMap((y1, i) => l2.map((y2, j) => <path key={`a${i}${j}`} d={`M44 ${y1}L112 ${y2}`} />))}
        {l2.flatMap((y2, i) => l3.map((y3, j) => <path key={`b${i}${j}`} d={`M112 ${y2}L180 ${y3}`} />))}
      </g>
      {l1.map((y, i) => (
        <circle key={`n1${i}`} cx="44" cy={y} r="8" fill={BG} />
      ))}
      {l2.map((y, i) => (
        <circle
          key={`n2${i}`}
          cx="112"
          cy={y}
          r="8"
          fill={i === 1 ? A : BG}
          stroke={i === 1 ? 'none' : 'currentColor'}
          className="a-pulse"
          style={d(i * 0.35)}
        />
      ))}
      {l3.map((y, i) => (
        <circle key={`n3${i}`} cx="180" cy={y} r="8" fill={BG} stroke={A} />
      ))}
      <path d="M200 48h-8m8 0v8M200 132h-8m8 0v-8" opacity=".5" />
      <path d="M212 48h8v8M212 132h8v-8" opacity=".5" />
      <path d="M196 70h28" stroke={A} className="a-scan" style={v({ '--scan': '40px' })} />
      <g transform="translate(14 140)">
        <rect width="16" height="6" rx="2" opacity=".6" />
        <rect y="10" width="16" height="6" rx="2" opacity=".6" />
        <rect y="20" width="16" height="6" rx="2" fill={A} stroke="none" />
      </g>
    </>
  );
}

function AiApps() {
  return (
    <>
      <rect x="16" y="20" width="208" height="140" rx="14" />
      <path d="M16 42h208" />
      <circle cx="30" cy="31" r="3" />
      <circle cx="41" cy="31" r="3" />
      <path d="M60 42v118" opacity=".5" />
      <path d="M26 58h24M26 70h18M26 82h22" opacity=".45" />
      <rect x="72" y="54" width="140" height="62" rx="10" opacity=".9" />
      <path d="M84 70h96" className="a-draw" style={v({ '--len': 96 })} />
      <path d="M84 82h112" className="a-draw" style={{ ...v({ '--len': 112 }), ...d(0.6) }} />
      <path d="M84 94h70" className="a-draw" style={{ ...v({ '--len': 70 }), ...d(1.2) }} />
      <rect x="84" y="102" width="40" height="6" rx="3" fill={A} stroke="none" className="a-grow-x o-left" />
      <rect x="72" y="128" width="140" height="22" rx="11" stroke={A} />
      <path d="M100 134v10" stroke={A} strokeWidth={2} className="a-blink" />
      <g transform="translate(78 131)">
        <path d={SPARK} transform="scale(.8)" fill={A} stroke="none" />
      </g>
      <circle cx="198" cy="139" r="7" fill={A} stroke="none" />
    </>
  );
}

// ─── Marketing ────────────────────────────────────────────────────────────
function Influencer() {
  return (
    <>
      <circle cx="120" cy="90" r="64" opacity=".28" strokeDasharray="3 7" />
      <g className="a-orbit" style={v({ transformBox: 'view-box', transformOrigin: '120px 90px', '--orbit-duration': '16s' })}>
        <circle cx="184" cy="90" r="9" fill={BG} />
        <circle cx="56" cy="90" r="7" fill={BG} />
        <circle cx="120" cy="26" r="6" fill={A} stroke="none" />
        <circle cx="120" cy="154" r="8" fill={BG} />
      </g>
      <circle cx="120" cy="90" r="32" fill={BG} />
      <circle cx="120" cy="82" r="10" />
      <path d="M103 107c5-10 29-10 34 0" />
      <circle cx="144" cy="66" r="11" fill={A} stroke="none" />
      <path d="M141 61v10l8-5z" fill={BG} stroke="none" />
      <g transform="translate(190 30)">
        <path d={HEART} fill={A} stroke="none" className="a-pop" />
      </g>
      <g transform="translate(36 132)">
        <path d={HEART} fill={A} stroke="none" className="a-pop" style={d(1.3)} />
      </g>
      <g transform="translate(206 128)">
        <path d={HEART} className="a-pop" style={d(2.2)} />
      </g>
    </>
  );
}

function Social() {
  return (
    <>
      <circle cx="34" cy="36" r="15" stroke={A} strokeDasharray="5 3" className="a-spin" />
      <circle cx="34" cy="36" r="9" />
      {[20, 82].map((y, i) => (
        <g key={y} className="a-float-sm" style={d(i * 0.6)}>
          <rect x="64" y={y} width="122" height="54" rx="10" fill={BG} />
          <circle cx="80" cy={y + 15} r="6" />
          <path d={`M92 ${y + 12}h40M92 ${y + 20}h26`} opacity=".6" />
          <path d={`M76 ${y + 38}h56`} strokeWidth={3} opacity=".85" />
        </g>
      ))}
      <rect x="64" y="144" width="122" height="40" rx="10" opacity=".5" />
      <g transform="translate(192 36) scale(1.4)">
        <path d={HEART} fill={A} stroke="none" className="a-pop" />
      </g>
      <g className="a-float">
        <rect x="190" y="98" width="42" height="22" rx="11" fill={A} stroke="none" />
        <path d="M201 109h20" stroke={BG} strokeWidth={2} />
      </g>
    </>
  );
}

function Growth() {
  const bars = [16, 28, 24, 40, 52];
  return (
    <>
      <path d="M28 150h188M28 150V22" opacity=".4" />
      <path d="M28 114h188M28 78h188M28 42h188" opacity=".12" strokeDasharray="3 6" />
      {bars.map((h, i) => (
        <rect
          key={i}
          className="a-bar o-bottom"
          x={44 + i * 30}
          y={148 - h}
          width="14"
          height={h}
          rx="4"
          fill="currentColor"
          stroke="none"
          opacity=".25"
          style={d(i * 0.25)}
        />
      ))}
      <path
        d="M32 138c34-6 52-20 74-34s44-46 100-64"
        stroke={A}
        strokeWidth={2.6}
        className="a-draw"
        style={v({ '--len': 230 })}
      />
      <path d="m194 32 14 7-9 11" stroke={A} strokeWidth={2.6} />
      <g className="a-float">
        <circle cx="62" cy="52" r="17" stroke={A} />
        <path d="M62 44v16M54 52h16" stroke={A} strokeWidth={2} />
      </g>
    </>
  );
}

function Pr() {
  return (
    <>
      <path d="m42 82 62-28v70l-62-28z" />
      <rect x="26" y="80" width="16" height="22" rx="3" />
      <path d="m52 104 7 22h13l-5-18" />
      <path d="M116 74c9 9 9 25 0 34" stroke={A} className="a-pulse" />
      <path d="M128 64c15 15 15 39 0 54" stroke={A} className="a-pulse" style={d(0.3)} />
      <path d="M140 54c21 21 21 53 0 74" stroke={A} className="a-pulse" style={d(0.6)} />
      <g className="a-float">
        <rect x="160" y="34" width="64" height="88" rx="6" fill={BG} />
        <rect x="168" y="44" width="48" height="16" rx="2" fill="currentColor" stroke="none" opacity=".85" />
        <path d="M168 70h48M168 80h48M168 90h30M168 100h40M168 110h22" opacity=".5" />
      </g>
    </>
  );
}

function Ads() {
  return (
    <>
      <rect x="18" y="22" width="144" height="86" rx="10" />
      <path d="M82 48v32l26-16z" fill={A} stroke="none" className="a-pulse" />
      <g className="a-pop">
        <rect x="28" y="32" width="32" height="18" rx="9" fill={A} stroke="none" />
        <text x="44" y="45" fontSize="10" fontWeight="700" textAnchor="middle" fill={BG} stroke="none">
          3s
        </text>
      </g>
      <rect x="172" y="18" width="50" height="90" rx="10" />
      <path d="M182 84h30M182 94h20" opacity=".6" />
      <rect x="182" y="30" width="30" height="40" rx="5" opacity=".5" />
      <rect x="18" y="124" width="204" height="34" rx="8" />
      <rect x="26" y="132" width="52" height="18" rx="4" opacity=".5" />
      <rect x="82" y="132" width="70" height="18" rx="4" fill={A} stroke="none" opacity=".75" />
      <rect x="156" y="132" width="58" height="18" rx="4" opacity=".5" />
      <g className="a-play" style={v({ '--slide': '180px' })}>
        <path d="M28 118v44" stroke={A} strokeWidth={2} />
        <circle cx="28" cy="118" r="4" fill={A} stroke="none" />
      </g>
    </>
  );
}

function Branding() {
  return (
    <>
      <circle cx="96" cy="92" r="52" opacity=".3" strokeDasharray="4 6" />
      <rect x="44" y="40" width="104" height="104" opacity=".2" strokeDasharray="4 6" />
      <path d="M44 92h104M96 40v104" opacity=".15" />
      <path d="M52 128C58 64 118 52 132 92s48 26 58-24" stroke={A} strokeWidth={2.6} className="a-draw" style={v({ '--len': 230 })} />
      <path d="M52 128 40 92M132 92l22-24M132 92l-20 22" opacity=".6" />
      <rect x="49" y="125" width="6" height="6" fill={BG} />
      <rect x="129" y="89" width="6" height="6" fill={BG} />
      <circle cx="40" cy="92" r="3" fill="currentColor" stroke="none" />
      <circle cx="154" cy="68" r="3" fill="currentColor" stroke="none" />
      <circle cx="112" cy="114" r="3" fill="currentColor" stroke="none" />
      <g className="a-float-sm">
        <circle cx="206" cy="112" r="11" fill={A} stroke="none" />
      </g>
      <g className="a-float-sm" style={d(0.4)}>
        <circle cx="206" cy="138" r="11" fill="currentColor" stroke="none" />
      </g>
      <g className="a-float-sm" style={d(0.8)}>
        <circle cx="206" cy="164" r="11" fill={BG} />
      </g>
      <g className="a-float">
        <path d="m176 26 16 16-26 26-12 3 3-12z" fill={BG} />
        <path d="m168 34 16 16" />
      </g>
    </>
  );
}

// ─── Content ──────────────────────────────────────────────────────────────
function Video() {
  const wave = [8, 16, 26, 14, 30, 20, 12, 24];
  return (
    <>
      <rect x="18" y="16" width="124" height="72" rx="8" />
      <circle cx="80" cy="52" r="14" stroke={A} />
      <path d="M76 45v14l11-7z" fill={A} stroke="none" />
      {wave.map((h, i) => (
        <rect key={i} className="a-bar" x={154 + i * 9} y={52 - h / 2} width="4" height={h} rx="2" fill="currentColor" stroke="none" opacity=".7" style={d(i * 0.18)} />
      ))}
      <rect x="18" y="100" width="204" height="62" rx="8" opacity=".5" />
      <rect x="26" y="108" width="70" height="12" rx="3" fill={A} stroke="none" opacity=".85" />
      <rect x="100" y="108" width="54" height="12" rx="3" />
      <rect x="158" y="108" width="56" height="12" rx="3" />
      <rect x="26" y="125" width="44" height="12" rx="3" />
      <rect x="74" y="125" width="96" height="12" rx="3" opacity=".6" />
      <rect x="26" y="142" width="120" height="12" rx="3" opacity=".35" />
      <g className="a-play" style={v({ '--slide': '180px' })}>
        <path d="M30 96v70" stroke={A} strokeWidth={2} />
        <path d="M25 94h10l-5 6z" fill={A} stroke="none" />
      </g>
    </>
  );
}

function Thumbnail() {
  return (
    <>
      <rect x="14" y="26" width="176" height="106" rx="12" />
      <rect x="26" y="40" width="84" height="17" rx="3" fill="currentColor" stroke="none" />
      <rect x="26" y="63" width="58" height="17" rx="3" fill={A} stroke="none" />
      <circle cx="148" cy="80" r="30" fill={BG} />
      <circle cx="138" cy="74" r="3.2" fill="currentColor" stroke="none" />
      <circle cx="158" cy="74" r="3.2" fill="currentColor" stroke="none" />
      <ellipse cx="148" cy="93" rx="6" ry="8" />
      <g className="a-wiggle">
        <path d="M70 118c16 6 32 0 42-12" stroke={A} strokeWidth={3} />
        <path d="m104 102 10 4-8 8" stroke={A} strokeWidth={3} />
      </g>
      <rect x="160" y="116" width="24" height="11" rx="3" fill="currentColor" stroke="none" opacity=".8" />
      <g className="a-float">
        <rect x="198" y="42" width="32" height="72" rx="8" />
        <rect className="a-bar o-bottom" x="205" y="56" width="18" height="50" rx="4" fill={A} stroke="none" />
      </g>
    </>
  );
}

function Script() {
  const lines: [number, number][] = [
    [60, 88],
    [72, 76],
    [84, 88],
    [96, 60],
  ];
  return (
    <>
      <path d="M50 14h96l24 24v118a10 10 0 0 1-10 10H60a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z" />
      <path d="M146 14v24h24" />
      <path d="M66 40h60" strokeWidth={3} />
      {lines.map(([y, len], i) => (
        <path key={y} d={`M66 ${y}h${len}`} className="a-draw" style={{ ...v({ '--len': len }), ...d(i * 0.4) }} />
      ))}
      <path d="M66 120c0-8 5-12 9-12M82 120c0-8 5-12 9-12" stroke={A} strokeWidth={2.6} />
      <rect x="64" y="132" width="78" height="14" rx="3" fill={A} stroke="none" opacity=".3" className="a-grow-x o-left" />
      <g className="a-float">
        <path d="m192 56 18 18-50 50-22 5 5-22z" fill={BG} />
        <path d="m182 66 18 18" />
        <path d="m144 118 6 6" stroke={A} />
      </g>
    </>
  );
}

function Ugc() {
  return (
    <>
      <rect x="78" y="10" width="84" height="160" rx="16" />
      <circle cx="120" cy="72" r="16" />
      <path d="M92 128c4-24 52-24 56 0" />
      <g className="a-float-sm">
        <rect x="128" y="100" width="26" height="30" rx="4" stroke={A} fill={BG} />
        <path d="M128 110h26" stroke={A} />
      </g>
      <circle cx="94" cy="28" r="4" fill="#ff4d4d" stroke="none" className="a-blink" />
      <text x="102" y="31" fontSize="9" fontWeight="700" fill="currentColor" stroke="none">
        REC
      </text>
      <path d="M92 150h56" opacity=".4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${178 + (i % 2) * 22} ${44 + i * 22})`}>
          <path d={STAR} fill={A} stroke="none" className="a-pop" style={d(i * 0.35)} />
        </g>
      ))}
      <g transform="translate(36 60)">
        <path d={HEART} fill={A} stroke="none" className="a-float" />
      </g>
      <g transform="translate(46 108)">
        <path d={HEART} className="a-float" style={d(0.8)} />
      </g>
    </>
  );
}

// ─── Categories ───────────────────────────────────────────────────────────
function DevelopmentCat() {
  return (
    <>
      <g className="a-slide-x" style={v({ '--slide': '-8px' })}>
        <path d="M82 46 40 90l42 44" strokeWidth={6} />
      </g>
      <path d="M138 34 104 146" stroke={A} strokeWidth={6} />
      <g className="a-slide-x" style={v({ '--slide': '8px' })}>
        <path d="m160 46 42 44-42 44" strokeWidth={6} />
      </g>
      <rect x="196" y="146" width="18" height="6" rx="2" fill={A} stroke="none" className="a-blink" />
      <path d="M26 158h56" opacity=".3" />
      <path d="M26 166h34" opacity=".3" />
    </>
  );
}

function AiCat() {
  return (
    <>
      <ellipse cx="120" cy="90" rx="96" ry="34" opacity=".3" />
      <ellipse cx="120" cy="90" rx="34" ry="80" opacity=".18" />
      <g className="a-orbit" style={v({ transformBox: 'view-box', transformOrigin: '120px 90px', '--orbit-duration': '10s' })}>
        <circle cx="216" cy="90" r="5" fill={A} stroke="none" />
        <circle cx="24" cy="90" r="4" fill="currentColor" stroke="none" />
      </g>
      <g transform="translate(92 62)">
        <path d={SPARK} transform="scale(2.8)" fill={A} stroke="none" className="a-pulse" />
      </g>
      <g transform="translate(176 26)">
        <path d={SPARK} fill="currentColor" stroke="none" className="a-spin" />
      </g>
      <g transform="translate(40 136)">
        <path d={SPARK} transform="scale(.7)" fill="currentColor" stroke="none" className="a-pulse" style={d(0.8)} />
      </g>
    </>
  );
}

function MarketingCat() {
  return (
    <>
      <circle cx="104" cy="98" r="58" opacity=".35" />
      <circle cx="104" cy="98" r="38" opacity=".6" />
      <circle cx="104" cy="98" r="19" />
      <circle cx="104" cy="98" r="7" fill={A} stroke="none" className="a-pulse" />
      <g className="a-wiggle">
        <path d="M206 22 110 92" stroke={A} strokeWidth={2.6} />
        <path d="m194 18 14 2 2 14M184 26l14 2 2 14" stroke={A} strokeWidth={2} />
      </g>
      <path d="m20 64 18-16 14 8 24-26" className="a-draw" style={v({ '--len': 80 })} />
      <path d="m66 28 10 2-2 10" />
    </>
  );
}

function ContentCat() {
  const holes = [52, 76, 100, 124, 148, 172];
  return (
    <>
      <rect x="34" y="30" width="172" height="118" rx="14" />
      {holes.map((x) => (
        <rect key={`t${x}`} x={x} y="38" width="12" height="8" rx="2" opacity=".5" />
      ))}
      {holes.map((x) => (
        <rect key={`b${x}`} x={x} y="132" width="12" height="8" rx="2" opacity=".5" />
      ))}
      <circle cx="120" cy="89" r="26" stroke={A} />
      <path d="M112 76v26l22-13z" fill={A} stroke="none" className="a-pulse" />
      <g className="a-spin">
        <circle cx="210" cy="34" r="20" fill={BG} />
        <path d="m210 14 8 15M230 34l-16 3M216 52l-8-14M190 34l16-3M204 16l2 16" opacity=".8" />
      </g>
    </>
  );
}

const map: Record<IllustrationKey, () => ReactNode> = {
  development: DevelopmentCat,
  ai: AiCat,
  marketing: MarketingCat,
  content: ContentCat,
  web: Web,
  app: App,
  software: Software,
  agents: Agents,
  automation: Automation,
  'custom-ai': CustomAi,
  'ai-apps': AiApps,
  influencer: Influencer,
  social: Social,
  growth: Growth,
  pr: Pr,
  ads: Ads,
  branding: Branding,
  video: Video,
  thumbnail: Thumbnail,
  script: Script,
  ugc: Ugc,
};

export function Illustration({ name, className, title }: { name: IllustrationKey; className?: string; title?: string }) {
  // Plain function call: these are hook-free SVG fragments, not stateful components.
  return (
    <Svg className={className} title={title}>
      {map[name]()}
    </Svg>
  );
}
