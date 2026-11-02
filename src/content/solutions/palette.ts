import type { Tone } from './types';

/**
 * Solution colours: [fill, ink]. Fill glows and tints; ink is for text and buttons on white
 * (every ink is ≥ 4.5:1 on #fff). Set on a demo as --brand / --brand-ink (D-050).
 */
export const palette: Record<Tone, readonly [fill: string, ink: string]> = {
  sky: ['#00AEEF', '#006A94'],
  cyan: ['#06B6D4', '#0E7490'],
  teal: ['#14B8A6', '#0F766E'],
  emerald: ['#10B981', '#047857'],
  green: ['#22C55E', '#15803D'],
  lime: ['#84CC16', '#4D7C0F'],
  yellow: ['#EAB308', '#A16207'],
  amber: ['#F59E0B', '#B45309'],
  orange: ['#F97316', '#C2410C'],
  red: ['#EF4444', '#B91C1C'],
  rose: ['#F43F5E', '#BE123C'],
  pink: ['#EC4899', '#BE185D'],
  fuchsia: ['#D946EF', '#A21CAF'],
  purple: ['#A855F7', '#7E22CE'],
  violet: ['#8B5CF6', '#6D28D9'],
  indigo: ['#6366F1', '#4338CA'],
  blue: ['#3B82F6', '#1D4ED8'],
};

export function toneColors(tone: Tone): { accent: string; accentInk: string } {
  const [accent, accentInk] = palette[tone];
  return { accent, accentInk };
}
