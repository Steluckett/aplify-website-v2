import { getServerEnv } from "@/env";

/**
 * The site's one small store: an Upstash Redis database reached over its
 * REST API with `fetch` (no package). It holds two things only, neither of
 * them personal: the counters behind Ask Aplify's rate limit
 * (`ask-limit.ts`) and the list of questions people have asked
 * (`ask-log.ts`).
 *
 * `redis` sends commands as one pipeline and returns each result, or `null`
 * when the store is not set up (local development) or does not answer. A
 * caller must always cope with `null`: nothing a visitor does may fail
 * because the store is down.
 */
export const redis = async (commands: readonly (readonly (string | number)[])[]): Promise<unknown[] | null> => {
  const env = getServerEnv();
  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands.map((c) => c.map(String))),
      signal: AbortSignal.timeout(2000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows: { result?: unknown; error?: string }[] = await res.json();
    if (rows.some((r) => r.error)) return null;
    return rows.map((r) => r.result);
  } catch {
    return null;
  }
};

const memory = new Map<string, { n: number; until: number }>();

const bumpInMemory = (key: string, seconds: number) => {
  const now = Date.now();
  const hit = memory.get(key);
  if (!hit || hit.until < now) {
    /* Old windows are dropped as new ones start, so the map cannot grow for ever. */
    if (memory.size > 5000) for (const [k, v] of memory) if (v.until < now) memory.delete(k);
    memory.set(key, { n: 1, until: now + seconds * 1000 });
    return 1;
  }
  hit.n += 1;
  return hit.n;
};

/**
 * Adds one to each counter and returns the new counts. A counter lives for
 * `seconds`. Counted in the store, or in this server's memory when the store
 * is unavailable: weaker, but never a refusal because the store is down.
 */
export const bump = async (keys: readonly { key: string; seconds: number }[]): Promise<number[]> => {
  const rows = await redis(keys.flatMap((k) => [["INCR", k.key], ["EXPIRE", k.key, k.seconds]]));
  const counts = rows ? keys.map((_, i) => rows[i * 2]) : null;
  return counts && counts.every((n): n is number => typeof n === "number")
    ? counts
    : keys.map((k) => bumpInMemory(k.key, k.seconds));
};
