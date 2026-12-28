/** Small in-memory limiter. Per server instance only: use a shared store when you scale out. */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return false;
  recent.push(now); hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > windowMs) hits.delete(k);
  return true;
}

/** On Netlify the visitor address comes from its own header, which visitors cannot forge. */
export const clientKey = (h: Headers) => (process.env.NETLIFY && h.get("x-nf-client-connection-ip")) || h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "local";
