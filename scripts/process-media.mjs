#!/usr/bin/env node
/**
 * Compress creator review videos for the web (decision D-012).
 *
 * Usage:  pnpm media [sourceDir]
 *         (default sourceDir: ../AAN-Web/apps/web/public/portfolio/videos)
 *
 * For each review it writes to public/media/reviews/:
 *   <id>.mp4          720p H.264 + AAC, faststart — loads only when a visitor clicks play
 *   <id>-preview.mp4  ~5 s, 480p, muted loop — plays on hover / when in view
 *   <id>.webp         poster frame
 * Requires ffmpeg on PATH. Add new reviews to the map below and to src/content/reviews.ts.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const sourceDir = resolve(process.argv[2] ?? '../AAN-Web/apps/web/public/portfolio/videos');
const outDir = resolve('public/media/reviews');

/** review id → source file name */
const map = {
  'tsg-daksh': 'tsg_daksh.mp4',
  'tsg-daksh-abhi': 'tsg-daksh-abhi-review.mp4',
  'tsg-ronish': 'tsg-ronish-review.mp4',
  'dante-hindustani': 'dante-hindustani-review.mp4',
  'xr-plays': 'xr-plays-review.mp4',
  oeyoutubers: 'oeyoutubers-review.mp4',
  hoxon: 'hoxon-review.mp4',
};

function ffmpeg(args) {
  const res = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (res.status !== 0) throw new Error(`ffmpeg failed: ${args.join(' ')}`);
}

const mb = (file) => (statSync(file).size / 1024 / 1024).toFixed(2) + ' MB';

mkdirSync(outDir, { recursive: true });
let before = 0;
let after = 0;

for (const [id, file] of Object.entries(map)) {
  const src = join(sourceDir, file);
  if (!existsSync(src)) {
    console.warn(`⚠ missing ${src} — skipped`);
    continue;
  }
  const full = join(outDir, `${id}.mp4`);
  const preview = join(outDir, `${id}-preview.mp4`);
  const poster = join(outDir, `${id}.webp`);
  // Scale to max 720 px wide, keep aspect ratio, even dimensions, never upscale.
  const scale = (w) => `scale='min(${w},iw)':-2:flags=lanczos`;

  ffmpeg(['-i', src, '-vf', `${scale(720)},fps=30`, '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', full]);
  ffmpeg(['-ss', '0.5', '-i', src, '-t', '5', '-vf', `${scale(480)},fps=30`, '-c:v', 'libx264', '-profile:v', 'main', '-preset', 'slow', '-crf', '30', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', preview]);
  ffmpeg(['-ss', '1', '-i', src, '-frames:v', '1', '-vf', scale(540), '-c:v', 'libwebp', '-quality', '72', poster]);

  before += statSync(src).size;
  after += statSync(full).size + statSync(preview).size + statSync(poster).size;
  console.log(`✓ ${id.padEnd(18)} ${mb(src).padStart(10)} → full ${mb(full)}, preview ${mb(preview)}, poster ${mb(poster)}`);
}

console.log(`\nTotal: ${(before / 1024 / 1024).toFixed(1)} MB → ${(after / 1024 / 1024).toFixed(1)} MB`);
