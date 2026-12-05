/**
 * Per-visitor limits for the free tools' API routes (D-088), so a script can't burn the YouTube quota or keep
 * PageSpeed functions busy. Responses are CDN-cached, so only cache misses count.
 *
 * Uses Upstash Redis when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set (shared by every server
 * instance). Without it, a per-instance in-memory window still stops a single client hammering one instance.
 */
import 'server-only';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

/** Requests allowed per visitor per 10 minutes. Comments cost up to 30 quota units each, so they get far fewer. */
const LIMITS = { youtube: 60, 'youtube-comments': 8, pagespeed: 10 } as const;
export type ToolBucket = keyof typeof LIMITS;

const WINDOW_MS = 10 * 60_000;
const MAX_KEYS = 5_000;

let shared: Partial<Record<ToolBucket, Ratelimit>> | null | undefined;

function upstash(bucket: ToolBucket): Ratelimit | null {
  if (shared === undefined) {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    shared = url && token ? {} : null;
    if (shared) {
      const redis = new Redis({ url: url!, token: token! });
      for (const b of Object.keys(LIMITS) as ToolBucket[]) {
        // fixedWindow uses one Redis round-trip per check; slidingWindow reads two buckets, so it would roughly
        // double the Upstash commands these routes spend. The exact window edge matters little for abuse control.
        shared[b] = new Ratelimit({ redis, limiter: Ratelimit.fixedWindow(LIMITS[b], '10 m'), prefix: `aan:tools:${b}` });
      }
    }
  }
  return shared?.[bucket] ?? null;
}

const memory = new Map<string, number[]>();

function memoryAllow(key: string, max: number): boolean {
  const now = Date.now();
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const ok = hits.length < max;
  if (ok) hits.push(now);
  memory.delete(key);
  memory.set(key, hits); // re-insert so the Map stays in least-recently-used order
  if (memory.size > MAX_KEYS) {
    for (const k of memory.keys()) {
      memory.delete(k);
      if (memory.size <= MAX_KEYS * 0.8) break;
    }
  }
  return ok;
}

/** The visitor's IP as set by the host (Vercel overwrites these headers, so visitors can't spoof them). */
export function clientIp(request: Request): string {
  return request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

/** true = allowed. Fails open if Redis is unreachable, but still applies the in-memory limit. */
export async function allowToolRequest(bucket: ToolBucket, request: Request): Promise<boolean> {
  const key = `${bucket}:${clientIp(request)}`;
  const limiter = upstash(bucket);
  if (limiter) {
    try {
      return (await limiter.limit(key)).success;
    } catch {
      /* Redis down: fall through to the in-memory window */
    }
  }
  return memoryAllow(key, LIMITS[bucket]);
}

export function tooManyRequests(): Response {
  return Response.json(
    { error: 'Too many requests from your connection. Please wait a few minutes and try again.' },
    { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '600' } },
  );
}
