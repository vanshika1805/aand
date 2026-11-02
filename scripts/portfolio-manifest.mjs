#!/usr/bin/env node
/**
 * Lists the portfolio images in public/portfolio/ (decision D-035).
 *
 * Usage:  node scripts/portfolio-manifest.mjs   (runs automatically before `pnpm dev` and `pnpm build`)
 *
 * Writes src/content/generated/portfolio-files.json, e.g.
 *   { "thumbnails": ["01-gaming-setup.webp"], "websites": [], …, "youtube": ["WG2sA6-lWBw"] }
 * The site reads this file instead of the disk, so pages that re-render on the server
 * (daily revalidation) see exactly the files that were deployed.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve('public/portfolio');
const folders = ['thumbnails', 'websites', 'apps', 'software', 'branding', 'youtube'];
const IMAGE = /\.(avif|webp|png|jpe?g|gif)$/i;

const manifest = {};
for (const folder of folders) {
  const dir = join(root, folder);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => IMAGE.test(f) && !f.startsWith('.')).sort() : [];
  // YouTube covers are stored as <videoId>.webp — the id is all the site needs.
  manifest[folder] = folder === 'youtube' ? files.map((f) => f.replace(IMAGE, '')) : files;
}

const outDir = resolve('src/content/generated');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'portfolio-files.json'), JSON.stringify(manifest, null, 2) + '\n');
const summary = folders.map((f) => `${f}: ${manifest[f].length}`).join(', ');
console.log(`portfolio manifest → ${summary}`);
