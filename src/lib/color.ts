/**
 * Colour helpers for the "Make it yours" customiser: a visitor picks any brand colour and the live demo
 * re-skins itself. Text and buttons need ≥ 4.5:1 on white (WCAG AA), so the ink colour is the picked
 * colour darkened until it gets there.
 */

const HEX = /^#?([0-9a-f]{6})$/i;

export function isHex(value: string): boolean {
  return HEX.test(value.trim());
}

function toRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex([r, g, b]: [number, number, number]): string {
  return `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

/** WCAG relative luminance */
function luminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio of a colour against white. */
export function contrastOnWhite(hex: string): number {
  return 1.05 / (luminance(toRgb(hex)) + 0.05);
}

/** The picked colour, darkened in small steps until it reads as text on white (≥ 4.5:1). */
export function inkFor(hex: string): string {
  let rgb = toRgb(hex);
  for (let i = 0; i < 40 && contrastOnWhite(toHex(rgb)) < 4.5; i++) rgb = rgb.map((v) => v * 0.93) as [number, number, number];
  return toHex(rgb);
}
