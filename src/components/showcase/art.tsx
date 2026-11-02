/**
 * Drawn artwork for the showcase samples (D-064): hand-glazed ceramics for the store sample and
 * buildings for the property portal. Pure SVG, no photos, so every sample stays light and on brand.
 * `id` keeps gradient and clip ids unique when the same piece appears twice on a page.
 */

export type Glaze = 'neel' | 'haldi' | 'sage' | 'kohl' | 'chalk';
export type CeramicKind = 'mug' | 'bowl' | 'vase' | 'planter' | 'plates';

/** light, base, dark */
const GLAZES: Record<Glaze, [string, string, string]> = {
  neel: ['#6787b6', '#2f5384', '#1b3457'],
  haldi: ['#efc777', '#d69b2f', '#a46f17'],
  sage: ['#b3c09f', '#8d9e79', '#64755a'],
  kohl: ['#625c56', '#3b3733', '#232020'],
  chalk: ['#fdfaf4', '#ece4d6', '#cbbfac'],
};
const CLAY = '#c57b51';

const SHAPES: Record<Exclude<CeramicKind, 'plates'>, { body: string; drip: string; rim?: [number, number, number, number] }> = {
  mug: {
    body: 'M30 44Q30 38 36 38H80Q86 38 86 44L84 114Q83 124 73 124H43Q33 124 32 114Z',
    drip: 'M26 104C31 108 36 101 42 105S53 111 58 105 68 100 74 106 84 109 92 104V130H26Z',
    rim: [58, 39, 28, 5.2],
  },
  bowl: {
    body: 'M12 62H108C108 95 87 116 60 116C33 116 12 95 12 62Z',
    drip: 'M8 99C16 103 22 96 30 100S44 107 52 101 64 96 72 102 86 107 96 100 108 96 112 99V128H8Z',
    rim: [60, 62, 48, 10],
  },
  vase: {
    body: 'M50 4H70C70 14 66 20 66 30C66 42 92 52 92 84C92 108 80 124 70 124H50C40 124 28 108 28 84C28 52 54 42 54 30C54 20 50 14 50 4Z',
    drip: 'M24 99C30 103 35 96 42 100S54 107 60 100 70 95 77 102 88 105 96 99V130H24Z',
    rim: [60, 4.5, 10, 2.6],
  },
  planter: {
    body: 'M30 66H90L86 116Q85 122 79 122H41Q35 122 34 116Z',
    drip: 'M26 104C32 108 37 101 44 105S56 111 62 105 72 100 79 106 90 108 96 103V130H26Z',
  },
};

/** Speckles in fired clay: fixed positions so server and client render the same picture. */
const SPECKS = [
  [38, 52], [47, 61], [62, 49], [71, 66], [55, 78], [41, 88], [66, 92], [77, 81], [50, 99], [60, 70],
  [35, 72], [74, 52], [83, 96], [45, 110], [69, 108], [57, 58], [29, 84], [88, 74], [22, 70], [95, 68],
];

const LEAVES: [number, number, number, string][] = [
  [56, 40, -18, '#6f8e57'],
  [64, 44, 18, '#6f8e57'],
  [52, 56, -9, '#4b6a3b'],
  [68, 52, 11, '#3f5b33'],
  [60, 68, 2, '#557545'],
];

function leaf([x, h, lean]: [number, number, number, string]) {
  const top = 62 - h;
  return `M${x - 4} 62C${x - 5} ${62 - h * 0.55} ${x + lean - 3} ${62 - h * 0.85} ${x + lean} ${top}C${x + lean + 3} ${62 - h * 0.85} ${x + 5} ${62 - h * 0.55} ${x + 4} 62Z`;
}

/** One glazed piece in a 120 × 130 box (base near y = 124). Place it with x, y and scale. */
export function Ceramic({
  kind,
  glaze,
  id,
  x = 0,
  y = 0,
  scale = 1,
  shadow = true,
}: {
  kind: CeramicKind;
  glaze: Glaze;
  id: string;
  x?: number;
  y?: number;
  scale?: number;
  shadow?: boolean;
}) {
  const [light, base, dark] = GLAZES[glaze];
  const speck = glaze === 'kohl' ? '#f1e9dc' : '#3a2416';
  const defs = (
    <defs>
      <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={light} />
        <stop offset="0.42" stopColor={base} />
        <stop offset="1" stopColor={dark} />
      </linearGradient>
      <radialGradient id={`${id}-s`}>
        <stop offset="0" stopColor="#3b2416" stopOpacity="0.3" />
        <stop offset="1" stopColor="#3b2416" stopOpacity="0" />
      </radialGradient>
    </defs>
  );

  if (kind === 'plates') {
    const plates = [0, 1, 2, 3];
    return (
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        {defs}
        {shadow && <ellipse cx="60" cy="122" rx="56" ry="9" fill={`url(#${id}-s)`} />}
        {plates.map((i) => {
          const cy = 112 - i * 6.5;
          return (
            <g key={i}>
              <path d={`M14 ${cy}A46 9.5 0 0 0 106 ${cy}V${cy + 3.6}A46 9.5 0 0 1 14 ${cy + 3.6}Z`} fill={dark} />
              <ellipse cx="60" cy={cy} rx="46" ry="9.5" fill={`url(#${id}-g)`} />
            </g>
          );
        })}
        <ellipse cx="60" cy="93.1" rx="30" ry="5.6" fill={light} opacity="0.35" />
        <ellipse cx="60" cy="92.5" rx="46" ry="9.5" fill="none" stroke={light} strokeOpacity="0.5" strokeWidth="0.8" />
        {SPECKS.slice(0, 12).map(([sx, sy], i) => (
          <circle key={i} cx={sx + 4} cy={88 + (sy % 9)} r="0.7" fill={speck} opacity="0.55" />
        ))}
      </g>
    );
  }

  const shape = SHAPES[kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {defs}
      <clipPath id={`${id}-c`}>
        <path d={shape.body} />
      </clipPath>
      {shadow && <ellipse cx="60" cy={kind === 'planter' ? 127 : 124} rx="46" ry="7" fill={`url(#${id}-s)`} />}
      {kind === 'planter' && (
        <>
          {LEAVES.map((l, i) => (
            <path key={i} d={leaf(l)} fill={l[3]} stroke="#cfc77e" strokeWidth="0.9" strokeOpacity="0.8" />
          ))}
          <path d="M24 120H96L92 127H28Z" fill={dark} />
        </>
      )}
      {kind === 'mug' && (
        <>
          <path d="M85 56C107 56 108 100 83 101" fill="none" stroke={dark} strokeWidth="9" strokeLinecap="round" />
          <path d="M85 56C107 56 108 100 83 101" fill="none" stroke={base} strokeWidth="5.5" strokeLinecap="round" />
        </>
      )}
      {kind === 'bowl' && <path d="M45 114H75L73 123H47Z" fill={CLAY} />}
      <path d={shape.body} fill={`url(#${id}-g)`} />
      <g clipPath={`url(#${id}-c)`}>
        <path d={shape.drip} fill={CLAY} />
        <path d={shape.drip} fill="none" stroke={dark} strokeWidth="1.4" opacity="0.6" />
        {SPECKS.map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r={i % 3 ? 0.65 : 0.95} fill={speck} opacity="0.45" />
        ))}
        <rect x={kind === 'bowl' ? 22 : 37} y={kind === 'bowl' ? 70 : kind === 'vase' ? 54 : 46} width="5" height={kind === 'bowl' ? 22 : 50} rx="2.5" fill="#fff" opacity="0.2" />
      </g>
      {kind === 'planter' && (
        <>
          <rect x="27" y="60" width="66" height="9" rx="2" fill={`url(#${id}-g)`} />
          <ellipse cx="60" cy="61" rx="31" ry="3" fill="#4a3324" />
        </>
      )}
      {shape.rim && (
        <>
          <ellipse cx={shape.rim[0]} cy={shape.rim[1]} rx={shape.rim[2]} ry={shape.rim[3]} fill={kind === 'bowl' ? light : dark} />
          {kind === 'bowl' && <ellipse cx="60" cy="64.5" rx="40" ry="7" fill={base} opacity="0.55" />}
          {kind === 'mug' && <ellipse cx="58" cy="40.2" rx="24.5" ry="3.8" fill="#120c08" opacity="0.35" />}
          <ellipse cx={shape.rim[0]} cy={shape.rim[1]} rx={shape.rim[2]} ry={shape.rim[3]} fill="none" stroke={light} strokeWidth="1" opacity="0.7" />
        </>
      )}
    </g>
  );
}

/** Rising steam over a hot mug. */
export function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" className="mk-steam">
      <path d="M0 0c-6-8 6-14 0-22s6-14 0-22" />
      <path d="M12 4c-6-8 6-14 0-22s6-14 0-22" />
      <path d="M24 0c-6-8 6-14 0-22s6-14 0-22" />
    </g>
  );
}

export type BuildingKind = 'tower' | 'villa' | 'floors';

/** A listing photo, drawn: a 160 × 110 scene of the property. */
export function Building({ kind, id }: { kind: BuildingKind; id: string }) {
  const warm = kind === 'villa';
  return (
    <svg viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={warm ? '#e9d3b8' : '#c9dbe3'} />
          <stop offset="1" stopColor={warm ? '#f6efe5' : '#f2efe7'} />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#87a7b6" />
          <stop offset="1" stopColor="#c4d6dc" />
        </linearGradient>
      </defs>
      <rect width="160" height="110" fill={`url(#${id}-sky)`} />
      {kind === 'tower' && (
        <>
          <path d="M0 74h14V58h10v10h12V50h8v54H0Z" fill="#dbe3e3" />
          <path d="M120 104V40h28v64Z" fill="#e5dccd" />
          {[46, 54, 62, 70, 78, 86, 94].map((wy) => (
            <g key={wy} fill="#a4b8c0">
              <rect x="124" y={wy} width="6" height="3.6" />
              <rect x="136" y={wy} width="6" height="3.6" />
            </g>
          ))}
          <path d="M102 12l14 6v86h-14Z" fill="#d6ccbc" />
          <rect x="52" y="10" width="50" height="94" fill="#f2ece2" />
          <rect x="50" y="7" width="54" height="4" fill="#c4b49c" />
          {Array.from({ length: 11 }, (_, r) => {
            const ry = 15 + r * 8;
            return (
              <g key={r}>
                {[57, 72, 87].map((wx, c) => (
                  <rect key={wx} x={wx} y={ry} width="10" height="4.6" fill={(r * 3 + c) % 7 === 2 ? '#f3d9a2' : '#a7bbc4'} />
                ))}
                <rect x="54" y={ry + 5.6} width="46" height="0.9" fill="#b6a68e" />
                <rect x="105" y={ry + 0.4} width="7" height="4" fill="#9fb2ba" opacity="0.7" />
              </g>
            );
          })}
        </>
      )}
      {kind === 'villa' && (
        <>
          <path d="M0 92c20-6 40-8 64-6v20H0Z" fill="#c9cfae" opacity="0.6" />
          <rect x="44" y="30" width="72" height="26" fill="#ebe3d6" />
          <rect x="40" y="26.5" width="80" height="3.8" fill="#3e3a36" />
          <rect x="52" y="35" width="42" height="16" fill={`url(#${id}-glass)`} />
          <rect x="52" y="35" width="42" height="16" fill="none" stroke="#3e3a36" strokeWidth="0.8" />
          <path d="M66 35v16M80 35v16" stroke="#3e3a36" strokeWidth="0.7" />
          <rect x="26" y="58" width="108" height="36" fill="#f5f1e9" />
          <rect x="22" y="55" width="116" height="4" fill="#3e3a36" />
          <rect x="34" y="64" width="56" height="30" fill={`url(#${id}-glass)`} />
          <rect x="40" y="76" width="26" height="18" fill="#f4d29b" opacity="0.55" />
          <path d="M52 64v30M70 64v30" stroke="#3e3a36" strokeWidth="0.8" />
          <rect x="34" y="64" width="56" height="30" fill="none" stroke="#3e3a36" strokeWidth="0.8" />
          <rect x="96" y="62" width="32" height="32" fill="#b2855a" />
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={98 + i * 3} y="62" width="0.9" height="32" fill="#8b6442" />
          ))}
          <rect x="0" y="94" width="160" height="16" fill="#b8c7a0" />
          <rect x="8" y="91" width="64" height="6" fill="#d8cbb6" />
          <rect x="96" y="91" width="58" height="6" fill="#d8cbb6" />
          <circle cx="146" cy="66" r="13" fill="#7d9868" />
          <circle cx="138" cy="76" r="9" fill="#6a8657" />
          <rect x="144" y="76" width="2.4" height="18" fill="#6b4f37" />
        </>
      )}
      {kind === 'floors' && (
        <>
          <rect x="34" y="22" width="92" height="82" fill="#ebdfcf" />
          <rect x="32" y="17" width="96" height="5.5" fill="#d6c7b0" />
          {[22, 49, 76].map((fy) => (
            <g key={fy}>
              <rect x="40" y={fy + 5} width="22" height="12" fill="#a1b7c0" />
              <path d={`M51 ${fy + 5}v12`} stroke="#ebdfcf" strokeWidth="1" />
              <rect x="70" y={fy + 3} width="12" height="17" fill="#8d6c4c" />
              <rect x="98" y={fy + 6} width="20" height="10" fill="#a1b7c0" />
              <rect x="30" y={fy + 20} width="62" height="2.6" fill="#c9b89e" />
              <rect x="32" y={fy + 12.5} width="58" height="7.5" fill="none" stroke="#6d6358" strokeWidth="0.8" />
              {[40, 48, 56, 64, 72, 80].map((bx) => (
                <path key={bx} d={`M${bx} ${fy + 12.5}v7.5`} stroke="#6d6358" strokeWidth="0.5" />
              ))}
            </g>
          ))}
          <rect x="120" y="22" width="6" height="82" fill="#c59a4a" opacity="0.75" />
          <rect x="0" y="102" width="160" height="8" fill="#cfd5c4" />
          <circle cx="16" cy="76" r="14" fill="#6f8c5f" />
          <circle cx="24" cy="86" r="10" fill="#5c7a4e" />
          <rect x="16" y="86" width="2.4" height="18" fill="#6b4f37" />
        </>
      )}
      {kind === 'tower' && (
        <>
          <rect x="0" y="102" width="160" height="8" fill="#cfd6c3" />
          <circle cx="24" cy="88" r="12" fill="#6b8a5e" />
          <circle cx="38" cy="94" r="9" fill="#587749" />
          <rect x="23" y="94" width="2.2" height="10" fill="#6b4f37" />
        </>
      )}
    </svg>
  );
}
