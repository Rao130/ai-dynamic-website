/**
 * Minimal in-memory sliding-window rate limiter.
 *
 * This is sufficient for a single-instance deployment or demo, and stops
 * naive abuse of the /api/contact and /api/chat routes out of the box.
 *
 * IMPORTANT — production guidance: on serverless/multi-instance hosting
 * (e.g. Vercel with multiple regions/lambdas) in-memory state is NOT
 * shared across instances. For real production traffic, swap the Map
 * below for a shared store such as Upstash Redis (`@upstash/ratelimit`)
 * or Vercel Edge Config / KV — the function signature below is designed
 * to make that a drop-in replacement.
 */

interface Bucket {
  count: number;
  windowStart: number;
}

const buckets = new Map<string, Bucket>();

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetInMs: number;
}

export function rateLimit(
  key: string,
  { limit = 5, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {}
): RateLimitResult {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || now - existing.windowStart > windowMs) {
    buckets.set(key, { count: 1, windowStart: now });
    return { success: true, remaining: limit - 1, resetInMs: windowMs };
  }

  if (existing.count >= limit) {
    return {
      success: false,
      remaining: 0,
      resetInMs: windowMs - (now - existing.windowStart),
    };
  }

  existing.count += 1;
  return {
    success: true,
    remaining: limit - existing.count,
    resetInMs: windowMs - (now - existing.windowStart),
  };
}

/** Periodically clear stale buckets so memory doesn't grow unbounded. */
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const cutoff = Date.now() - 5 * 60_000;
    for (const [key, bucket] of buckets.entries()) {
      if (bucket.windowStart < cutoff) buckets.delete(key);
    }
  }, 5 * 60_000).unref?.();
}
