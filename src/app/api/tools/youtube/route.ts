import { allowToolRequest, tooManyRequests } from '@/lib/tool-rate-limit';
import { YtError, getChannel, getComments, getVideo } from '@/lib/youtube-tools';
import { parseChannelRef, parseVideoId } from '@/lib/youtube-url';

/**
 * GET /api/tools/youtube?op=video|channel|comments&q=<link, id or @handle> (D-085)
 * Backs the free YouTube tools. The API key stays on the server; inputs are validated before any quota is spent;
 * responses are cached at the CDN so repeat lookups cost nothing. Cross-site browser calls are refused.
 */

const CACHE: Record<string, string> = {
  video: 'public, s-maxage=3600, stale-while-revalidate=86400',
  channel: 'public, s-maxage=3600, stale-while-revalidate=86400',
  comments: 'public, s-maxage=300, stale-while-revalidate=600',
};

function fail(message: string, status = 400) {
  return Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function GET(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail('Not allowed.', 403);
  const url = new URL(request.url);
  const op = url.searchParams.get('op') ?? '';
  const q = (url.searchParams.get('q') ?? '').slice(0, 300);
  if (!(op in CACHE)) return fail('Unknown request.');
  // D-088: per-visitor limit before any quota is spent (cached responses never reach this)
  if (!(await allowToolRequest(op === 'comments' ? 'youtube-comments' : 'youtube', request))) return tooManyRequests();

  try {
    let data: unknown;
    if (op === 'channel') {
      const ref = parseChannelRef(q);
      if (!ref) return fail('Paste a channel link, an @handle, a channel ID (UC…) or a link to one of its videos.');
      data = await getChannel(ref);
    } else {
      const id = parseVideoId(q);
      if (!id) return fail('Paste a YouTube video or Shorts link.');
      data = op === 'video' ? await getVideo(id) : await getComments(id);
    }
    return Response.json(data, { headers: { 'Cache-Control': CACHE[op]! } });
  } catch (e) {
    if (e instanceof YtError) return fail(e.message, e.status);
    return fail('Something went wrong. Try again in a moment.', 500);
  }
}
