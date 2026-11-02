/**
 * Optional rate limiting for form submissions (5 per 10 minutes per IP and form).
 * Active only when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set —
 * an in-memory fallback would not work on serverless hosting, so we don't pretend.
 */
import 'server-only';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

let limiter: Ratelimit | null | undefined;

function getLimiter(): Ratelimit | null {
  if (limiter !== undefined) return limiter;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  limiter =
    url && token
      ? new Ratelimit({
          redis: new Redis({ url, token }),
          limiter: Ratelimit.slidingWindow(5, '10 m'),
          prefix: 'aan:forms',
        })
      : null;
  return limiter;
}

/** true = allowed. Fails open if Redis is unreachable (never blocks real leads). */
export async function checkRateLimit(key: string): Promise<boolean> {
  const l = getLimiter();
  if (!l) return true;
  try {
    const { success } = await l.limit(key);
    return success;
  } catch {
    return true;
  }
}
