/**
 * Branded social-share images rendered with next/og (D-017) — no image files to maintain.
 * Fonts are static WOFF instances stored in src/assets/fonts (Satori can't read woff2/variable fonts).
 */
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const fontDir = join(process.cwd(), 'src', 'assets', 'fonts');

async function fonts() {
  const [display, body, serif] = await Promise.all([
    readFile(join(fontDir, 'Archivo-ExtraBold-Expanded.woff')),
    readFile(join(fontDir, 'Archivo-Medium.woff')),
    readFile(join(fontDir, 'InstrumentSerif-Italic.woff')),
  ]);
  return [
    { name: 'Archivo Display', data: display, weight: 800 as const, style: 'normal' as const },
    { name: 'Archivo', data: body, weight: 500 as const, style: 'normal' as const },
    { name: 'Instrument Serif', data: serif, weight: 400 as const, style: 'italic' as const },
  ];
}

function Mark({ size = 54 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 232) / 272} viewBox="120 140 272 232">
      <path d="M206 201 229 224h21v16L127 363v-51l18-18-2-34z" fill="#00AEEF" />
      <path d="m306 201-23 23h-21v16l123 123v-51l-18-18 2-34z" fill="#00AEEF" />
      <path d="m256 150 45 45-17 18h-56l-17-18z" fill="#0E0E12" />
      <path d="m256 249 44 45-16 18h-56l-16-18z" fill="#0E0E12" />
    </svg>
  );
}

export async function renderOg({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const size = title.length > 70 ? 60 : title.length > 45 ? 72 : 88;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px',
          background: '#FAF9F6',
          backgroundImage:
            'radial-gradient(circle at 90% 6%, rgba(0,174,239,0.28), transparent 46%), linear-gradient(rgba(14,14,18,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(14,14,18,0.05) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 72px 72px, 72px 72px',
          color: '#0E0E12',
          fontFamily: 'Archivo',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Mark />
          <span style={{ fontFamily: 'Archivo Display', fontSize: 30, letterSpacing: -1 }}>Arcade Alliance</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 24, color: '#006A94', letterSpacing: 5, textTransform: 'uppercase' }}>{eyebrow}</span>
          <span style={{ marginTop: 18, fontFamily: 'Archivo Display', fontSize: size, lineHeight: 1, letterSpacing: -2.5 }}>
            {title}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#4A4A52' }}>
          <span style={{ fontFamily: 'Instrument Serif', fontSize: 34, color: '#006A94' }}>{footer ?? 'Build. Grow. Amplify.'}</span>
          <span>arcadealliancenetwork.com</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
