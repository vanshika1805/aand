import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Home-screen icon generated from the SVG mark (no PNG file to maintain). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050507' }}>
        <svg width="128" height="109" viewBox="120 140 272 232">
          <path d="M206 201 229 224h21v16L127 363v-51l18-18-2-34z" fill="#00AEEF" />
          <path d="m306 201-23 23h-21v16l123 123v-51l-18-18 2-34z" fill="#00AEEF" />
          <path d="m256 150 45 45-17 18h-56l-17-18z" fill="#F5F5F2" />
          <path d="m256 249 44 45-16 18h-56l-16-18z" fill="#F5F5F2" />
        </svg>
      </div>
    ),
    size,
  );
}
