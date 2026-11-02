/**
 * Server-only YouTube Data API v3 client (decision D-009).
 * - The API key never reaches the browser (no NEXT_PUBLIC_ prefix).
 * - Responses are cached for 24 h, so the whole creator network costs ~34 quota units per day.
 * - Never throws: on any failure the caller gets null and shows static data instead.
 */
import 'server-only';

export interface ChannelStats {
  handle: string;
  title: string;
  avatar: string | null;
  subscribers: number | null;
  videos: number | null;
  views: number | null;
}

const API = 'https://www.googleapis.com/youtube/v3/channels';
const DAY = 86400;

interface ApiChannel {
  snippet?: {
    title?: string;
    thumbnails?: { default?: { url?: string }; medium?: { url?: string }; high?: { url?: string } };
  };
  statistics?: {
    subscriberCount?: string;
    hiddenSubscriberCount?: boolean;
    videoCount?: string;
    viewCount?: string;
  };
}

function toNumber(value: string | undefined): number | null {
  if (!value) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

async function fetchChannel(handle: string, key: string): Promise<ChannelStats | null> {
  const clean = handle.replace(/^@/, '');
  const url = `${API}?part=snippet,statistics&forHandle=${encodeURIComponent(clean)}&key=${key}`;
  try {
    const res = await fetch(url, { next: { revalidate: DAY, tags: ['youtube'] } });
    if (!res.ok) return null;
    const data = (await res.json()) as { items?: ApiChannel[] };
    const item = data.items?.[0];
    if (!item) return null;
    const stats = item.statistics ?? {};
    return {
      handle,
      title: item.snippet?.title ?? clean,
      avatar: item.snippet?.thumbnails?.medium?.url ?? item.snippet?.thumbnails?.default?.url ?? null,
      subscribers: stats.hiddenSubscriberCount ? null : toNumber(stats.subscriberCount),
      videos: toNumber(stats.videoCount),
      views: toNumber(stats.viewCount),
    };
  } catch {
    return null;
  }
}

/** Live stats for many handles. Returns an empty map when no API key is configured. */
export async function getChannels(handles: string[]): Promise<Record<string, ChannelStats>> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return {};
  const unique = Array.from(new Set(handles));
  const results = await Promise.all(unique.map((h) => fetchChannel(h, key)));
  const map: Record<string, ChannelStats> = {};
  results.forEach((r) => {
    if (r) map[r.handle] = r;
  });
  return map;
}

/** Sum of visible subscriber counts (null when nothing is available). */
export function totalSubscribers(map: Record<string, ChannelStats>): number | null {
  const values = Object.values(map)
    .map((c) => c.subscribers)
    .filter((n): n is number => typeof n === 'number');
  return values.length ? values.reduce((a, b) => a + b, 0) : null;
}
