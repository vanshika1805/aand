/**
 * HSN / SAC data (D-084) for server code: the chapter pages and the static JSON the finder downloads. The list is
 * read from disk at build time (not imported), so the 1.5 MB file never reaches a client bundle or the type checker.
 * Source: the GST portal's HSN/SAC master, cleaned by a script outside the repo (see docs/DECISIONS.md, D-084).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HSN_CHAPTERS } from './data/hsn-chapters';

export interface HsnData {
  source: string;
  hsn: [string, string][];
  sac: [string, string][];
}

let cache: HsnData | null = null;

export function hsnData(): HsnData {
  if (!cache) cache = JSON.parse(readFileSync(join(process.cwd(), 'src/content/tools/data/hsn-sac.json'), 'utf8')) as HsnData;
  return cache;
}

export const HSN_TOOL_SLUG = 'hsn-code-finder';
export const SAC_SUB = 'sac-codes';
export const chapterSub = (code: string) => `chapter-${code}`;
export const hsnSubHref = (sub: string) => `/tools/${HSN_TOOL_SLUG}/${sub}`;

/** Chapters that have codes (chapter 77 is reserved and empty). */
export const liveChapters = () => HSN_CHAPTERS.filter((c) => c.codes > 0);

export function chapterRows(code: string): [string, string][] {
  return hsnData().hsn.filter(([c]) => c.length > 2 && c.startsWith(code));
}
