export type RateRecord = { count: number; ts: number };

const WINDOW_MS = 15 * 60 * 1000;

export function getRateStore(): Map<string, RateRecord> {
  // @ts-expect-error attach to globalThis for simple memory store
  globalThis.__rate = globalThis.__rate || new Map<string, RateRecord>();
  // @ts-expect-error
  return globalThis.__rate as Map<string, RateRecord>;
}

export function checkRate(ip: string, limit = 100): boolean {
  // Disable rate limiting in non-production to avoid interfering with local dev and retries
  if (process.env.NODE_ENV !== "production") {
    return true;
  }
  const store = getRateStore();
  const now = Date.now();
  const rec = store.get(ip);
  if (!rec || now - rec.ts > WINDOW_MS) {
    store.set(ip, { count: 1, ts: now });
    return true;
  }
  if (rec.count >= limit) return false;
  rec.count += 1;
  store.set(ip, rec);
  return true;
}


