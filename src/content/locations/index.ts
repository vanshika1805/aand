import { getSolution, type Solution } from '../solutions';
import { countries } from './countries';
import { india, REGIONS, states } from './india';
import { places } from './places';
import type { Country, Place } from './types';

export type * from './types';
export { countries, india, places, REGIONS, states };

export function getPlace(slug: string): Place | undefined {
  return places.find((p) => p.slug === slug);
}

export function getCountry(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}

/** Live solutions for a list of slugs, in order, without repeats */
export function solutionsFor(slugs: string[]): Solution[] {
  return [...new Set(slugs)].flatMap((slug) => getSolution(slug) ?? []);
}

/** Every solution a place's trades point to, first-mentioned first */
export function placeSolutions(place: Place): Solution[] {
  return solutionsFor([...place.clusters.flatMap((c) => c.fits), ...(place.districts?.flatMap((d) => d.fits) ?? [])]);
}

/** Places whose state matches a row of the state table */
export function placesIn(state: string): Place[] {
  return places.filter((p) => p.state === state || (state === 'Delhi' && p.slug === 'delhi-ncr'));
}

export const placeHref = (p: Place) => `/locations/india/${p.slug}`;
export const countryHref = (c: Country) => `/locations/${c.slug}`;

// ─── Time zones ───────────────────────────────────────────────────────────
export const IST = 5.5;

/** "9:00", "19:30" — hour of day, wrapped into 0–24 */
export function clock(hours: number): string {
  const h = ((hours % 24) + 24) % 24;
  return `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
}

/** How far India is ahead of a zone, as words: "9.5 hours ahead", "2.5 hours behind" */
export function gap(offset: number): string {
  const d = IST - offset;
  return `${Math.abs(d)} hour${Math.abs(d) === 1 ? '' : 's'} ${d >= 0 ? 'ahead' : 'behind'}`;
}

/** The same, against a city: "10.5 hours ahead of New York", "4.5 hours behind Sydney" */
export function gapTo(offset: number, city: string): string {
  return `${gap(offset)}${IST - offset >= 0 ? ' of' : ''} ${city}`;
}

// ─── Build-time checks: a typo in a slug fails the build instead of shipping a broken link ──
const missing = [
  ...places.flatMap((p) => [
    ...[...p.clusters.flatMap((c) => c.fits), ...(p.districts?.flatMap((d) => d.fits) ?? [])]
      .filter((s) => !getSolution(s))
      .map((s) => `${p.slug} → ${s}`),
    ...p.nearby.filter((n) => !getPlace(n)).map((n) => `${p.slug} → nearby ${n}`),
  ]),
  ...countries.flatMap((c) => c.fits.filter((s) => !getSolution(s)).map((s) => `${c.slug} → ${s}`)),
  ...states.flatMap((s) => s.fits.filter((f) => !getSolution(f)).map((f) => `${s.name} → ${f}`)),
  ...places.filter((p) => !states.some((s) => placesIn(s.name).includes(p))).map((p) => `${p.slug} → state ${p.state} not in the table`),
];
if (missing.length) throw new Error(`Unknown slugs in src/content/locations: ${missing.join(', ')}`);
