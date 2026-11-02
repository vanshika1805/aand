#!/usr/bin/env node
/**
 * Self-hosts the thumbnails of the YouTube videos in our portfolio (decision D-035).
 *
 * Usage:  pnpm thumbs            (add --force to re-download)
 *
 * Finds every YouTube video link in src/content/work.ts and src/content/portfolio.ts,
 * downloads its thumbnail (the vertical one for Shorts when YouTube has it) and stores
 * it as WebP in public/portfolio/youtube/<videoId>.webp — so the portfolio shows real
 * covers without loading anything from YouTube until someone presses play.
 * Requires ffmpeg on PATH. Re-run after adding YouTube links, then commit the images.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const sources = ['src/content/work.ts', 'src/content/portfolio.ts'];
const outDir = resolve('public/portfolio/youtube');
const force = process.argv.includes('--force');
mkdirSync(outDir, { recursive: true });

const ids = new Set();
for (const file of sources) {
  if (!existsSync(file)) continue;
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/g)) {
    ids.add(match[1]);
  }
}

// oardefault = original aspect (vertical for Shorts); the others are 16:9 fallbacks.
const variants = ['oardefault', 'maxresdefault', 'sddefault', 'hqdefault'];

for (const id of ids) {
  const dest = join(outDir, `${id}.webp`);
  if (existsSync(dest) && !force) {
    console.log(`✓ ${id} (already downloaded)`);
    continue;
  }
  let image = null;
  let used = '';
  for (const variant of variants) {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/${variant}.jpg`);
    if (res.ok) {
      image = Buffer.from(await res.arrayBuffer());
      used = variant;
      break;
    }
  }
  if (!image) {
    console.warn(`✗ ${id}: no thumbnail found`);
    continue;
  }
  const tmp = join(tmpdir(), `aan-thumb-${id}.jpg`);
  writeFileSync(tmp, image);
  // Long side 960 px, WebP quality 78.
  const res = spawnSync(
    'ffmpeg',
    ['-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-vf', "scale='if(gt(iw,ih),960,-2)':'if(gt(iw,ih),-2,960)'", '-c:v', 'libwebp', '-quality', '78', dest],
    { stdio: 'inherit' },
  );
  rmSync(tmp, { force: true });
  if (res.status !== 0) throw new Error(`ffmpeg failed for ${id}`);
  console.log(`✓ ${id} ← ${used}`);
}

// Keep the manifest the site reads in sync.
spawnSync(process.execPath, ['scripts/portfolio-manifest.mjs'], { stdio: 'inherit' });
