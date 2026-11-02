#!/usr/bin/env node
/**
 * Tells IndexNow search engines (Bing — which also feeds Copilot and ChatGPT search — Yandex, Seznam…)
 * that pages changed, so new solution pages are crawled within hours instead of weeks (docs/04-SEO.md).
 *
 * Usage, after a deploy:  INDEXNOW_KEY=<key> node scripts/indexnow.mjs [path …]
 *   - no paths: every URL in the live /sitemap.xml
 *   - paths:    only those, e.g. /solutions /solutions/retail-pos-software
 *
 * The same INDEXNOW_KEY must be set on the deployed site: it is served at /indexnow-key.txt, which is
 * how search engines confirm the ping came from the site owner. Generate a key once (any 8–128
 * letters, digits or dashes, e.g. `node -e "console.log(crypto.randomUUID())"`) and keep it.
 */
const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://arcadealliancenetwork.com').replace(/\/+$/, '');
const key = process.env.INDEXNOW_KEY;
if (!key || !/^[A-Za-z0-9-]{8,128}$/.test(key)) {
  console.error('Set INDEXNOW_KEY (8–128 letters, digits or dashes) — the same value as on the deployed site.');
  process.exit(1);
}

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => (p.startsWith('http') ? p : `${site}${p.startsWith('/') ? p : `/${p}`}`));
} else {
  const res = await fetch(`${site}/sitemap.xml`);
  if (!res.ok) throw new Error(`Could not read ${site}/sitemap.xml (${res.status})`);
  urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const keyCheck = await fetch(`${site}/indexnow-key.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== key) {
  console.error(`${site}/indexnow-key.txt does not return this key — set INDEXNOW_KEY on the deployed site and redeploy first.`);
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/indexnow-key.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (res.status >= 300) process.exit(1);
