/**
 * GET /api/tools/pagespeed?url=<page>&strategy=mobile|desktop (D-085)
 * Runs Google PageSpeed Insights for the speed & SEO checker. Uses PAGESPEED_API_KEY when set (free, 25,000 tests a
 * day); without it, Google's shared keyless quota is tried, which is often used up. The ~1–2 MB Lighthouse report is
 * trimmed to the scores, metrics and audits the tool shows, and cached at the CDN for 30 minutes per URL.
 */

import { allowToolRequest, tooManyRequests } from '@/lib/tool-rate-limit';

export const maxDuration = 60;

const PSI = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const LAB = ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index'];

interface Audit {
  id: string;
  title: string;
  description?: string;
  score: number | null;
  scoreDisplayMode?: string;
  displayValue?: string;
  details?: { type?: string; overallSavingsMs?: number; data?: string };
  metricSavings?: Record<string, number>;
}
interface Category {
  id: string;
  title: string;
  score: number | null;
  auditRefs: { id: string; weight: number; group?: string }[];
}
interface Psi {
  loadingExperience?: { overall_category?: string; metrics?: Record<string, { percentile: number; category: string }> };
  lighthouseResult?: { finalDisplayedUrl?: string; fetchTime?: string; categories: Record<string, Category>; audits: Record<string, Audit> };
  error?: { message?: string; code?: number };
}

function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

function validUrl(raw: string): string | null {
  try {
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.') || /^(localhost|127\.|10\.|192\.168\.|0\.)/.test(u.hostname)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

/** Keeps only what the tool displays: scores, field data, lab metrics, failing audits, the screenshot. */
function trim(data: Psi) {
  const lh = data.lighthouseResult!;
  const keep = new Set<string>([...LAB, 'final-screenshot']);
  const categories: Record<string, Category> = {};
  for (const [key, c] of Object.entries(lh.categories)) {
    categories[key] = { id: c.id, title: c.title, score: c.score, auditRefs: c.auditRefs.map((r) => ({ id: r.id, weight: r.weight, group: r.group })) };
    for (const r of c.auditRefs) {
      const a = lh.audits[r.id];
      if (a && a.score !== null && a.score < 0.9) keep.add(r.id);
    }
  }
  const audits: Record<string, Audit> = {};
  for (const id of keep) {
    const a = lh.audits[id];
    if (!a) continue;
    audits[id] = {
      id: a.id,
      title: a.title,
      description: (a.description ?? '').slice(0, 400),
      score: a.score,
      scoreDisplayMode: a.scoreDisplayMode,
      displayValue: a.displayValue,
      details: id === 'final-screenshot' ? { data: a.details?.data } : { type: a.details?.type, overallSavingsMs: a.details?.overallSavingsMs },
      metricSavings: a.metricSavings,
    };
  }
  return {
    loadingExperience: data.loadingExperience ? { overall_category: data.loadingExperience.overall_category, metrics: data.loadingExperience.metrics } : undefined,
    lighthouseResult: { finalDisplayedUrl: lh.finalDisplayedUrl, fetchTime: lh.fetchTime, categories, audits },
  };
}

export async function GET(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail('Not allowed.', 403);
  const params = new URL(request.url).searchParams;
  const target = validUrl((params.get('url') ?? '').slice(0, 500));
  if (!target) return fail('Enter a full public web address, for example https://www.example.com');
  // D-088: each test keeps a function busy for up to a minute, so limit tests per visitor
  if (!(await allowToolRequest('pagespeed', request))) return tooManyRequests();
  const strategy = params.get('strategy') === 'desktop' ? 'desktop' : 'mobile';

  const qs = new URLSearchParams({ url: target, strategy });
  for (const c of ['PERFORMANCE', 'ACCESSIBILITY', 'BEST_PRACTICES', 'SEO']) qs.append('category', c);
  const key = process.env.PAGESPEED_API_KEY;
  if (key) qs.set('key', key);

  let res: Response;
  try {
    res = await fetch(`${PSI}?${qs}`, { cache: 'no-store', signal: AbortSignal.timeout(55_000) });
  } catch {
    return fail('Google took too long to test the page. Try again in a moment.', 504);
  }
  const data = (await res.json().catch(() => ({}))) as Psi;
  if (!res.ok || data.error || !data.lighthouseResult) {
    if (res.status === 429) return fail('Google’s free test limit is used up for the moment. Please try again later.', 429);
    const msg = data.error?.message ?? '';
    if (/FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|DNS|NO_FCP|NOT_HTML/i.test(msg)) return fail('Google could not load that page. Check the address and that the site is public.', 422);
    return fail('The test could not finish. Check the address and try again.', 502);
  }
  return Response.json(trim(data), { headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' } });
}
