/**
 * Server-only YouTube Data API v3 calls for the free creator tools (D-085): video details and tags, channel lookup,
 * and comments for the giveaway picker. Same rules as src/lib/youtube.ts (D-009): the key never reaches the browser,
 * responses are cached, and failures come back as a readable error instead of a throw.
 * Quota: videos.list and channels.list cost 1 unit each; commentThreads.list 1 unit per 100 comments (capped).
 */
import 'server-only';
import type { ChannelRef } from './youtube-url';

const API = 'https://www.googleapis.com/youtube/v3';
const MAX_COMMENT_PAGES = 30; // 3,000 comments = 30 units

export class YtError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

async function call<T>(path: string, params: Record<string, string>, revalidate: number): Promise<T> {
  // D-088: a separate key (own quota) keeps heavy tool use from emptying the quota the creators page uses
  const key = process.env.YOUTUBE_TOOLS_API_KEY || process.env.YOUTUBE_API_KEY;
  if (!key) throw new YtError('This tool is not available right now.', 503);
  const qs = new URLSearchParams({ ...params, key });
  let res: Response;
  try {
    res = await fetch(`${API}/${path}?${qs}`, { next: { revalidate } });
  } catch {
    throw new YtError('YouTube could not be reached. Try again in a moment.', 502);
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: { errors?: { reason?: string }[] } } | null;
    const reason = body?.error?.errors?.[0]?.reason ?? '';
    if (reason === 'commentsDisabled') throw new YtError('Comments are turned off for this video.', 403);
    if (reason === 'quotaExceeded' || reason === 'dailyLimitExceeded') throw new YtError('The tool has reached today’s YouTube limit. Please try again tomorrow.', 429);
    if (res.status === 404 || reason === 'videoNotFound') throw new YtError('That video was not found — check the link.', 404);
    throw new YtError('YouTube returned an error. Check the link and try again.', 502);
  }
  return (await res.json()) as T;
}

const n = (v?: string) => (v === undefined ? null : Number.isFinite(Number(v)) ? Number(v) : null);
const thumb = (t?: Record<string, { url?: string } | undefined>) => t?.maxres?.url ?? t?.high?.url ?? t?.medium?.url ?? t?.default?.url ?? null;

interface ApiVideo {
  id: string;
  snippet?: {
    title?: string;
    description?: string;
    channelId?: string;
    channelTitle?: string;
    publishedAt?: string;
    tags?: string[];
    categoryId?: string;
    defaultAudioLanguage?: string;
    thumbnails?: Record<string, { url?: string }>;
  };
  statistics?: { viewCount?: string; likeCount?: string; commentCount?: string };
  contentDetails?: { duration?: string };
}

export async function getVideo(id: string) {
  const data = await call<{ items?: ApiVideo[] }>('videos', { part: 'snippet,statistics,contentDetails', id }, 3600);
  const v = data.items?.[0];
  if (!v) throw new YtError('That video was not found, or it is private.', 404);
  const description = v.snippet?.description ?? '';
  return {
    id: v.id,
    title: v.snippet?.title ?? '',
    channelId: v.snippet?.channelId ?? '',
    channelTitle: v.snippet?.channelTitle ?? '',
    publishedAt: v.snippet?.publishedAt ?? '',
    tags: v.snippet?.tags ?? [],
    hashtags: Array.from(new Set(description.match(/#[\p{L}\p{N}_]+/gu) ?? [])),
    description: description.slice(0, 5000),
    categoryId: v.snippet?.categoryId ?? '',
    language: v.snippet?.defaultAudioLanguage ?? '',
    duration: v.contentDetails?.duration ?? '',
    views: n(v.statistics?.viewCount),
    likes: n(v.statistics?.likeCount),
    comments: n(v.statistics?.commentCount),
    thumbnail: thumb(v.snippet?.thumbnails),
  };
}

interface ApiChannel {
  id: string;
  snippet?: { title?: string; description?: string; customUrl?: string; publishedAt?: string; country?: string; thumbnails?: Record<string, { url?: string }> };
  statistics?: { viewCount?: string; subscriberCount?: string; hiddenSubscriberCount?: boolean; videoCount?: string };
  contentDetails?: { relatedPlaylists?: { uploads?: string } };
}

export async function getChannel(ref: ChannelRef) {
  let params: Record<string, string>;
  if (ref.kind === 'video') {
    const v = await getVideo(ref.value);
    params = { id: v.channelId };
  } else if (ref.kind === 'id') params = { id: ref.value };
  else if (ref.kind === 'handle') params = { forHandle: ref.value };
  else params = { forUsername: ref.value };
  const part = 'snippet,statistics,contentDetails';
  let data = await call<{ items?: ApiChannel[] }>('channels', { part, ...params }, 3600);
  // Old /c/ links: the name is often also the channel's handle.
  if (!data.items?.length && ref.kind === 'user') data = await call<{ items?: ApiChannel[] }>('channels', { part, forHandle: ref.value }, 3600);
  const c = data.items?.[0];
  if (!c) throw new YtError('No channel found. Try the @handle or a link to one of its videos.', 404);
  return {
    id: c.id,
    title: c.snippet?.title ?? '',
    handle: c.snippet?.customUrl ?? '',
    description: (c.snippet?.description ?? '').slice(0, 600),
    publishedAt: c.snippet?.publishedAt ?? '',
    country: c.snippet?.country ?? '',
    thumbnail: thumb(c.snippet?.thumbnails),
    subscribers: c.statistics?.hiddenSubscriberCount ? null : n(c.statistics?.subscriberCount),
    views: n(c.statistics?.viewCount),
    videos: n(c.statistics?.videoCount),
    uploads: c.contentDetails?.relatedPlaylists?.uploads ?? '',
  };
}

interface ApiThread {
  id: string;
  snippet?: {
    topLevelComment?: {
      snippet?: { authorDisplayName?: string; authorProfileImageUrl?: string; authorChannelId?: { value?: string }; textDisplay?: string; textOriginal?: string; likeCount?: number; publishedAt?: string };
    };
    totalReplyCount?: number;
  };
}

export async function getComments(videoId: string) {
  const video = await getVideo(videoId);
  const comments: { id: string; author: string; authorId: string; avatar: string; text: string; likes: number; publishedAt: string }[] = [];
  let pageToken = '';
  let pages = 0;
  do {
    const data = await call<{ items?: ApiThread[]; nextPageToken?: string }>(
      'commentThreads',
      { part: 'snippet', videoId, maxResults: '100', order: 'time', textFormat: 'plainText', ...(pageToken ? { pageToken } : {}) },
      300,
    );
    for (const t of data.items ?? []) {
      const s = t.snippet?.topLevelComment?.snippet;
      if (!s) continue;
      comments.push({
        id: t.id,
        author: s.authorDisplayName ?? '',
        authorId: s.authorChannelId?.value ?? s.authorDisplayName ?? t.id,
        avatar: s.authorProfileImageUrl ?? '',
        text: (s.textOriginal ?? s.textDisplay ?? '').slice(0, 1000),
        likes: s.likeCount ?? 0,
        publishedAt: s.publishedAt ?? '',
      });
    }
    pageToken = data.nextPageToken ?? '';
    pages += 1;
  } while (pageToken && pages < MAX_COMMENT_PAGES);
  return {
    video: { id: video.id, title: video.title, channelId: video.channelId, channelTitle: video.channelTitle, commentCount: video.comments, thumbnail: video.thumbnail },
    comments,
    truncated: Boolean(pageToken),
  };
}
