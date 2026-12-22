import { createHash } from "node:crypto";

import { getServerEnv } from "@/env";

/**
 * The brake on "Ask Aplify" (Mike, 21 Dec 2026: with no real rate limit a
 * bot in a loop could run up the model bill).
 *
 * Three counts, each a fixed window:
 *   a person, a minute   someone hammering the box
 *   a person, a day      someone (or something) asking all day
 *   the whole site, a day   the ceiling, whoever is asking
 *
 * The counts live in Upstash Redis, reached over its REST API with `fetch`
 * (no package), so they are shared by every server and survive a cold
 * start. That was the fault with the first limiter: it counted in each
 * server's own memory, so a new server started from nought. Without the
 * Upstash variables set, or if Upstash cannot be reached, the same counts
 * are kept in memory instead: weaker, but a question is never refused
 * because the store is down. The spend cap on the OpenAI project is still
 * the last line.
 *
 * A visitor's address is never stored. The key is a short hash of the
 * address and the date, so it cannot be turned back into an address, is
 * different every day, and expires within a day.
 */

/** Far above what a person typing reaches; well below what a loop does. */
const PER_MINUTE = 10;
const PER_DAY = 100;
/** Every visitor together, in a day. */
const SITE_PER_DAY = 1500;

const MINUTE = 60;
const DAY = 24 * 60 * 60;

/** Which limit stopped the question, or none. */
export type AskLimit = "ok" | "minute" | "day" | "site";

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

/** Adds one to each key and returns the new counts, or `null` if the store is not set up or does not answer. */
const bumpInStore = async (keys: readonly { key: string; seconds: number }[]) => {
  const env = getServerEnv();
  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(keys.flatMap((k) => [["INCR", k.key], ["EXPIRE", k.key, String(k.seconds)]])),
      signal: AbortSignal.timeout(1500),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const rows: { result?: unknown }[] = await res.json();
    const counts = keys.map((_, i) => rows[i * 2]?.result);
    return counts.every((n): n is number => typeof n === "number") ? counts : null;
  } catch {
    return null;
  }
};

export const checkAskLimit = async (address: string): Promise<AskLimit> => {
  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  const minute = now.toISOString().slice(0, 16);
  const who = createHash("sha256").update(`ask:${day}:${address}`).digest("hex").slice(0, 20);

  const keys = [
    { key: `ask:m:${who}:${minute}`, seconds: MINUTE * 2 },
    { key: `ask:d:${who}:${day}`, seconds: DAY },
    { key: `ask:all:${day}`, seconds: DAY },
  ] as const;

  const [perMinute, perDay, site] = (await bumpInStore(keys)) ?? keys.map((k) => bumpInMemory(k.key, k.seconds));

  if (site > SITE_PER_DAY) return "site";
  if (perDay > PER_DAY) return "day";
  if (perMinute > PER_MINUTE) return "minute";
  return "ok";
};
