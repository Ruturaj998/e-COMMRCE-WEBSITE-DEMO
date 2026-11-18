type Bucket = { count: number; resetsAt: number };
const buckets = new Map<string, Bucket>();

export function checkRateLimit(key: string, maxAttempts = 10, windowSeconds = 60) {
  const now = Date.now();
  const existing = buckets.get(key);
  if (!existing || existing.resetsAt <= now) {
    buckets.set(key, { count: 1, resetsAt: now + windowSeconds * 1000 });
    return { allowed: true, remaining: maxAttempts - 1 };
  }
  existing.count += 1;
  return { allowed: existing.count <= maxAttempts, remaining: Math.max(0, maxAttempts - existing.count) };
}
