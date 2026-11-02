/**
 * Brands featured in our work (from the old site's "Trusted by" logos and portfolio).
 * Shown as typographic wordmarks (decision D-011). ⚠ VERIFY permission to list each brand.
 * Optional `logo`: path to an official SVG in /public if you want to show the real mark.
 */
export interface Brand {
  name: string;
  logo?: string;
}

export const brands: Brand[] = [
  { name: 'Samsung' },
  { name: 'Lenskart' },
  { name: 'Duolingo' },
  { name: 'Oppo' },
  { name: 'Croma' },
  { name: 'Mamaearth' },
  { name: 'Astrotalk' },
  { name: 'CoinSwitch' },
  { name: 'Kuku FM' },
  { name: 'Zebronics' },
  { name: 'Epomaker' },
  { name: 'Rooter' },
  { name: 'Maono' },
  { name: 'Bevzilla' },
  { name: 'Binomo' },
  { name: 'Olymp Trade' },
  { name: 'Pi Network' },
];

export const brandCount = brands.length;
