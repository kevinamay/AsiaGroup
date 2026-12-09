interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const BUCKETS = new Map<string, RateLimitBucket>();
const MAX_BUCKETS = 2000;

function pruneExpired(now: number) {
  if (BUCKETS.size < MAX_BUCKETS) return;
  for (const [key, bucket] of BUCKETS) {
    if (bucket.resetAt <= now) {
      BUCKETS.delete(key);
    }
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function checkRateLimit(
  namespace: string,
  clientIp: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  pruneExpired(now);

  const key = `${namespace}:${clientIp}`;
  const current = BUCKETS.get(key);
  if (!current || current.resetAt <= now) {
    BUCKETS.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
