// Simple in-memory IP rate limiter: N requests per window.
// TODO: swap for Upstash Ratelimit (Redis) before deploying to serverless /
// multi-instance environments — an in-memory Map does not survive cold starts
// and is not shared across regions.

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

export function rateLimit(
  key: string,
  now: number = Date.now(),
): { ok: boolean; remaining: number; retryAfterSeconds: number } {
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, remaining: MAX_REQUESTS - 1, retryAfterSeconds: 0 };
  }

  if (bucket.count >= MAX_REQUESTS) {
    return {
      ok: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;
  return {
    ok: true,
    remaining: MAX_REQUESTS - bucket.count,
    retryAfterSeconds: 0,
  };
}

// Best-effort client IP from common proxy headers.
export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}
