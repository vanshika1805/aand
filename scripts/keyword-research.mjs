/**
 * Buyer-keyword research (D-079): real search phrases from Google and Bing autocomplete, seeded from the site's own
 * content — every service, solution, industry and location guide — and mapped to the page that should rank for them.
 *
 * Usage:  node scripts/keyword-research.mjs [--max-requests=4000]
 * Output: docs/seo/keywords.csv (every phrase) and docs/seo/keyword-map.md (top phrases per page).
 *
 * - Autocomplete shows what people actually type, ranked by popularity — not monthly volumes (those come from
 *   Google Keyword Planner or Search Console). `score` is a popularity proxy: higher positions and both engines.
 * - Throttled (~4 requests/s), backs off on errors; responses are cached in node_modules/.cache, so a re-run only
 *   fetches what is missing.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const read = (p) => readFileSync(join(root, p), 'utf8');
const maxRequests = Number(process.argv.find((a) => a.startsWith('--max-requests='))?.split('=')[1] ?? 4000);

// ── Seeds: page → head terms ─────────────────────────────────────────────────────────────────────────────────
/** Service pages (docs/04-SEO.md §2) and the phrases buyers use for them in India. `local`: also searched "in {city}". */
const serviceSeeds = {
  '/services/web-development': { local: ['website development company', 'web development company', 'website designing company'], terms: ['website design company', 'ecommerce website development', 'website developer', 'wordpress website development', 'shopify website development', 'nextjs development company', 'landing page design service', 'website redesign services'] },
  '/services/app-development': { local: ['app development company', 'mobile app development company'], terms: ['android app development company', 'ios app development company', 'flutter app development company', 'react native app development company', 'app developer', 'hire app developer'] },
  '/services/software-solutions': { local: ['software development company', 'custom software development company'], terms: ['saas development company', 'crm software development', 'erp software development company', 'offshore software development', 'hire developers india'] },
  '/services/development': { local: ['it company', 'software company'], terms: ['best development company in india', 'it services company'] },
  '/services/ai-solutions': { local: ['ai development company'], terms: ['ai company', 'generative ai development company', 'ai solutions company', 'ai consulting services'] },
  '/services/ai-agents': { local: ['chatbot development company'], terms: ['ai chatbot development company', 'ai agent development company', 'whatsapp chatbot development', 'ai voice agent', 'customer support chatbot'] },
  '/services/ai-automation': { local: [], terms: ['ai automation agency', 'business process automation services', 'workflow automation services', 'rpa company', 'n8n automation agency'] },
  '/services/custom-ai': { local: [], terms: ['machine learning development company', 'computer vision development company', 'predictive analytics services', 'custom ai solutions'] },
  '/services/ai-apps': { local: [], terms: ['ai app development company', 'ai saas development', 'build an ai app'] },
  '/services/marketing': { local: ['digital marketing agency', 'digital marketing company', 'seo company'], terms: ['seo services', 'performance marketing agency', 'google ads agency', 'meta ads agency'] },
  '/services/influencer-marketing': { local: ['influencer marketing agency'], terms: ['youtube influencer marketing agency', 'gaming influencer marketing', 'creator marketing agency', 'influencer marketing company', 'youtuber promotion service'] },
  '/services/social-media-marketing': { local: ['social media marketing agency'], terms: ['social media marketing company', 'instagram marketing agency', 'social media management services'] },
  '/services/organic-growth': { local: [], terms: ['youtube channel growth service', 'instagram growth service', 'youtube channel management services', 'youtube seo services'] },
  '/services/pr-brand-marketing': { local: ['pr agency'], terms: ['pr agency for startups', 'press release distribution services', 'brand marketing agency'] },
  '/services/ads-productions': { local: ['ad film production house'], terms: ['video ad production company', 'performance creative agency', 'ad agency'] },
  '/services/branding-design': { local: ['branding agency', 'logo design company'], terms: ['logo designer', 'brand identity design agency', 'graphic design company'] },
  '/services/content-creation': { local: ['content creation agency'], terms: ['content marketing agency', 'video production company'] },
  '/services/vfx-video-editing': { local: ['video editing services'], terms: ['video editing for youtubers', 'youtube video editor', 'video editing agency', 'gaming video editor', 'vfx company', 'motion graphics services', 'hire video editor', 'reels editing services'] },
  '/services/gfx-thumbnail-design': { local: [], terms: ['youtube thumbnail design', 'thumbnail designer', 'thumbnail design service'] },
  '/services/script-content-writing': { local: [], terms: ['youtube script writing services', 'content writing services', 'seo content writing services'] },
  '/services/ugc-content': { local: [], terms: ['ugc content creators', 'ugc video ads', 'ugc agency'] },
  '/creators': { local: [], terms: ['youtube creators india', 'gaming youtubers india', 'hire youtubers for promotion', 'youtube sponsorship', 'youtuber collaboration'] },
};

/** Solutions and industries: `slug: '…'` followed by `keyword: '…'` in their content files. */
function pairs(file, prefix) {
  const out = [];
  let slug = null;
  for (const line of read(file).split(/\r?\n/)) {
    const s = line.match(/^\s+slug: '([^']+)'/);
    if (s) slug = s[1];
    const k = line.match(/^\s+keyword: '([^']+)'/);
    if (k && slug) out.push({ page: `${prefix}/${slug}`, term: k[1].toLowerCase() });
  }
  return out;
}
const solutionDir = 'src/content/solutions/live';
const solutionSeeds = readdirSync(join(root, solutionDir)).flatMap((f) => pairs(`${solutionDir}/${f}`, '/solutions'));
const industrySeeds = pairs('src/content/industries.ts', '/industries');

/** Location guides (src/content/locations/places.ts) plus the big metros buyers search from. */
const places = [];
{
  let slug = null;
  let kind = null;
  for (const line of read('src/content/locations/places.ts').split(/\r?\n/)) {
    const s = line.match(/^ {4}slug: '([^']+)'/);
    if (s) { slug = s[1]; kind = null; }
    const k = line.match(/^ {4}kind: '([^']+)'/);
    if (k) kind = k[1];
    const n = line.match(/^ {4}name: '([^']+)'/);
    if (n && slug && kind) { places.push({ slug, kind, name: n[1] }); slug = null; }
  }
}
const metros = ['Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Noida', 'Gurgaon', 'Jaipur', 'Indore', 'Chandigarh', 'Prayagraj', 'Ghaziabad', 'Gorakhpur', 'Bareilly'];
const cities = [...places.filter((p) => p.kind !== 'state').map((p) => p.name.replace(/ NCR$/, '')), ...metros];
const placeOf = (q) => places.find((p) => q.includes(p.name.toLowerCase().replace(/ ncr$/, '')));

// ── Queries ──────────────────────────────────────────────────────────────────────────────────────────────────
const queries = new Map(); // query → { page, seed, engines }
const add = (q, page, seed, engines = ['google']) => {
  q = q.toLowerCase().replace(/\s+/g, ' ').trim();
  if (!queries.has(q)) queries.set(q, { page, seed, engines });
};
for (const [page, { local, terms }] of Object.entries(serviceSeeds)) {
  for (const t of [...local, ...terms]) {
    for (const m of ['{t}', 'best {t}', '{t} in india', '{t} near me', '{t} cost', '{t} for']) add(m.replace('{t}', t), page, t, ['google', 'bing']);
  }
  for (const t of local) for (const c of cities) add(`${t} in ${c}`, page, t);
}
for (const { page, term } of [...solutionSeeds, ...industrySeeds]) {
  for (const m of ['{t}', 'best {t}', '{t} for', '{t} price', '{t} in india', '{t} company']) add(m.replace('{t}', term), page, term, m === '{t}' ? ['google', 'bing'] : ['google']);
}
for (const p of places) add(`software company in ${p.name}`, `/locations/india/${p.slug}`, 'software company');
for (const c of ['usa', 'uk', 'canada', 'australia', 'dubai', 'singapore', 'saudi arabia', 'europe']) {
  for (const m of ['offshore software development {c}', 'hire indian developers {c}', 'software development company india for {c}']) add(m.replace('{c}', c), '/locations', 'offshore software development');
}

// ── Fetching (cached, throttled) ─────────────────────────────────────────────────────────────────────────────
const cacheDir = join(root, 'node_modules/.cache');
const cacheFile = join(cacheDir, 'keyword-research.json');
mkdirSync(cacheDir, { recursive: true });
const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {};
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const endpoints = {
  google: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=in&ie=utf-8&oe=utf-8&q=${encodeURIComponent(q)}`,
  bing: (q) => `https://api.bing.com/osjson.aspx?market=en-IN&query=${encodeURIComponent(q)}`,
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let delay = 250;
let fetched = 0;
let failures = 0;
async function suggest(engine, q) {
  const key = `${engine}:${q}`;
  if (cache[key]) return cache[key];
  if (fetched >= maxRequests) return null;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      fetched++;
      const res = await fetch(endpoints[engine](q), { headers: { 'User-Agent': UA, 'Accept-Language': 'en-IN,en;q=0.9' } });
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      const list = (await res.json())[1];
      if (!Array.isArray(list)) throw new Error('unexpected response');
      failures = 0;
      return (cache[key] = list.map(String));
    } catch (e) {
      failures++;
      delay = Math.min(delay * 2, 4000);
      console.warn(`  ${engine} "${q}": ${e.message} — waiting ${10 * (attempt + 1)}s`);
      if (failures >= 8) throw new Error('Too many failures in a row — stopping; re-run later to resume from the cache.');
      await sleep(10_000 * (attempt + 1));
    }
  }
  return null;
}

const jobs = [...queries].flatMap(([q, meta]) => meta.engines.map((engine) => ({ engine, q, meta })));
console.log(`${queries.size} queries (${jobs.length} requests, ${jobs.filter((j) => cache[`${j.engine}:${j.q}`]).length} cached)`);
const results = [];
let done = 0;
async function worker() {
  while (jobs.length) {
    const job = jobs.shift();
    const before = fetched;
    const list = await suggest(job.engine, job.q);
    if (list) results.push({ ...job, list });
    if (++done % 200 === 0) {
      console.log(`  ${done} done, ${fetched} fetched`);
      writeFileSync(cacheFile, JSON.stringify(cache));
    }
    // pause only after a real request (cached answers and skipped ones past --max-requests are instant)
    if (fetched > before) {
      await sleep(delay);
      if (delay > 250) delay = Math.max(250, delay * 0.95);
    }
  }
}
try {
  await Promise.all([worker(), worker()]);
} finally {
  writeFileSync(cacheFile, JSON.stringify(cache));
}

// ── Filtering, intent and mapping ────────────────────────────────────────────────────────────────────────────
const stop = new Set('a an and the for in of to on with near me best top india indian company companies agency agencies services service cost price for my how what is are vs online free'.split(' '));
const words = (s) => s.toLowerCase().match(/[a-z0-9+#.]+/g) ?? [];
const core = (s) => words(s).filter((w) => !stop.has(w) && w.length > 1);
const notBuyer = /\b(jobs?|salary|salaries|vacanc|internship|fresher|work from home|course|courses|training|syllabus|certificat|tutorial|pdf|ppt|project report|final year|mini project|github|download|crack|apk|login|resume|cv|interview|wikipedia|meaning in hindi|class \d+|exam|free|code|html|css|source code|system design|for (\w+ )?developers|citation|mla|apa)\b/;
/** Places in countries the site does not target (docs/04-SEO.md §11) — phrases naming them are dropped. */
const offMarket = /\b(pakistan|karachi|lahore|islamabad|bangladesh|dhaka|nigeria|lagos|abuja|south africa|johannesburg|cape town|durban|pretoria|boksburg|kenya|nairobi|ghana|accra|philippines|manila|cebu|nepal|kathmandu|sri lanka|colombo|egypt|cairo|indonesia|jakarta|malaysia|kuala lumpur|vietnam|ho chi minh)\b/;
/** Indian cities beyond the location guides, so the `location` column catches them too. */
const moreIndia = ['Bhubaneswar', 'Coimbatore', 'Kochi', 'Thiruvananthapuram', 'Visakhapatnam', 'Vijayawada', 'Nagpur', 'Nashik', 'Thane', 'Navi Mumbai', 'Vadodara', 'Rajkot', 'Bhopal', 'Gwalior', 'Jabalpur', 'Raipur', 'Ranchi', 'Patna', 'Guwahati', 'Dehradun', 'Mohali', 'Ludhiana', 'Amritsar', 'Jodhpur', 'Udaipur', 'Kota', 'Mysore', 'Mangalore', 'Madurai', 'Trichy', 'Faridabad', 'Meerut', 'Aligarh', 'Jhansi', 'Ayodhya', 'Mathura', 'Saharanpur', 'Delhi', 'New Delhi', 'Bengaluru'];
const buyerRe = /\b(compan|agenc|services?|developers?|freelanc|hire|hiring a|cost|price|pricing|charges|quote|best|top|near me|software|apps?|tool|solution|consultan|firm|studio|expert|outsourc|packages?|provider|maker|builder|designer|editor|writer|creators?|production|system)/;
const researchRe = /^(how|what|why|which|when|is|can|does|do|should|who)\b|\b(guide|tips|examples|ideas|benefits|vs|difference|meaning|types of|template)\b/;

const rows = new Map();
for (const { engine, q, meta, list } of results) {
  list.forEach((s, i) => {
    const kw = s.toLowerCase().replace(/\s+/g, ' ').trim();
    if (!kw || notBuyer.test(kw) || offMarket.test(kw)) return;
    const seedCore = core(meta.seed);
    if (seedCore.length && !core(kw).some((w) => seedCore.includes(w) || seedCore.some((c) => c.length > 3 && (w.startsWith(c) || c.startsWith(w))))) return;
    const weight = engine === 'google' ? (10 - Math.min(i, 9)) / 10 : ((12 - Math.min(i, 11)) / 12) * 0.6;
    const row = rows.get(kw) ?? { keyword: kw, page: meta.page, seed: meta.seed, score: 0, engines: new Set(), best: 99 };
    row.score += weight;
    row.engines.add(engine);
    row.best = Math.min(row.best, i + 1);
    rows.set(kw, row);
  });
}
const list = [...rows.values()].map((r) => {
  const place = placeOf(r.keyword);
  const city = place?.name ?? [...cities, ...moreIndia].find((c) => new RegExp(`\\b${c.toLowerCase()}\\b`).test(r.keyword)) ?? '';
  const intent = researchRe.test(r.keyword) ? 'research' : buyerRe.test(r.keyword) || city ? 'buyer' : 'other';
  const score = +(r.score * (r.engines.size > 1 ? 1.25 : 1)).toFixed(2);
  return { ...r, city, locationPage: place ? `/locations/india/${place.slug}` : '', intent, score, engines: [...r.engines].join('+') };
});
list.sort((a, b) => a.page.localeCompare(b.page) || b.score - a.score);

// ── Output ───────────────────────────────────────────────────────────────────────────────────────────────────
mkdirSync(join(root, 'docs/seo'), { recursive: true });
const csv = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const header = ['keyword', 'intent', 'target_page', 'location', 'location_page', 'score', 'best_position', 'engines', 'seed'];
writeFileSync(
  join(root, 'docs/seo/keywords.csv'),
  [header.join(','), ...list.map((r) => [r.keyword, r.intent, r.page, r.city, r.locationPage, r.score, r.best, r.engines, r.seed].map(csv).join(','))].join('\n') + '\n',
);
const byPage = Object.groupBy(list, (r) => r.page);
const counts = Object.groupBy(list, (r) => r.intent);
const md = [
  '# Keyword map — buyer searches by page (D-079)',
  '',
  `Generated by \`scripts/keyword-research.mjs\` on ${new Date().toISOString().slice(0, 10)} from Google and Bing autocomplete (India, English).`,
  `**${list.length.toLocaleString('en-IN')} phrases** — buyer ${counts.buyer?.length ?? 0}, research ${counts.research?.length ?? 0}, other ${counts.other?.length ?? 0}. Full list: \`keywords.csv\`.`,
  '',
  '`score` = how high and how often a phrase appears in autocomplete (both engines count more). It is a popularity',
  'signal, not a monthly volume. Check volumes in Google Keyword Planner and real impressions in Search Console.',
  '',
  ...Object.entries(byPage)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .flatMap(([page, rs]) => {
      const buyer = rs.filter((r) => r.intent === 'buyer').slice(0, 12);
      const questions = rs.filter((r) => r.intent === 'research').slice(0, 5);
      return [
        `## \`${page}\` — ${rs.length} phrases`,
        '',
        `Top buyer searches: ${buyer.map((r) => `${r.keyword} (${r.score})`).join(' · ') || '—'}`,
        ...(questions.length ? ['', `Questions: ${questions.map((r) => r.keyword).join(' · ')}`] : []),
        '',
      ];
    }),
].join('\n');
writeFileSync(join(root, 'docs/seo/keyword-map.md'), md);
console.log(`\n${list.length} phrases → docs/seo/keywords.csv, docs/seo/keyword-map.md (${fetched} fetched this run)`);
console.log(Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, v.length])));
