/** Browser side of /api/tools/youtube (D-085): typed results and one fetch helper with readable errors. */

export interface YtVideo {
  id: string;
  title: string;
  channelId: string;
  channelTitle: string;
  publishedAt: string;
  tags: string[];
  hashtags: string[];
  description: string;
  categoryId: string;
  language: string;
  duration: string;
  views: number | null;
  likes: number | null;
  comments: number | null;
  thumbnail: string | null;
}

export interface YtChannel {
  id: string;
  title: string;
  handle: string;
  description: string;
  publishedAt: string;
  country: string;
  thumbnail: string | null;
  subscribers: number | null;
  views: number | null;
  videos: number | null;
  uploads: string;
}

export interface YtComment {
  id: string;
  author: string;
  authorId: string;
  avatar: string;
  text: string;
  likes: number;
  publishedAt: string;
}

export interface YtComments {
  video: { id: string; title: string; channelId: string; channelTitle: string; commentCount: number | null; thumbnail: string | null };
  comments: YtComment[];
  truncated: boolean;
}

export async function ytApi<T>(op: 'video' | 'channel' | 'comments', q: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api/tools/youtube?op=${op}&q=${encodeURIComponent(q.trim())}`);
  } catch {
    throw new Error('Could not connect. Check your internet and try again.');
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new Error(data.error ?? 'Something went wrong. Try again.');
  return data as T;
}

/** "PT1H2M10S" → "1:02:10" */
export function isoDuration(iso: string): string {
  const m = iso.match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return '';
  const h = Number(m[1] ?? 0) * 24 + Number(m[2] ?? 0);
  const min = Number(m[3] ?? 0);
  const s = Number(m[4] ?? 0);
  return h ? `${h}:${String(min).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${min}:${String(s).padStart(2, '0')}`;
}

export function shortDate(iso: string): string {
  const d = iso ? new Date(iso) : null;
  // YouTube reports some very old channels (including its own) as created in 1970: show nothing rather than that.
  if (!d || Number.isNaN(d.getTime()) || d.getUTCFullYear() < 2005) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
