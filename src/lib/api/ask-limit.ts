import { createHash } from "node:crypto";

import { bump } from "./store";

/**
 * The brake on "Ask Aplify" (Mike, 21 Dec 2026: with no real rate limit a
 * bot in a loop could run up the model bill).
 *
 * Three counts, each a fixed window:
 *   a person, a minute   someone hammering the box
 *   a person, a day      someone (or something) asking all day
 *   the whole site, a day   the ceiling, whoever is asking
 *
 * The counts live in the shared store (`store.ts`), so every server sees
 * the same numbers and they survive a cold start. That was the fault with
 * the first limiter: it counted in each server's own memory, so a new
 * server started from nought. The spend cap on the OpenAI project is still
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

/** A short, one-day stand-in for a visitor's address. */
export const hashAddress = (address: string, purpose: string) => {
  const day = new Date().toISOString().slice(0, 10);
  return createHash("sha256").update(`${purpose}:${day}:${address}`).digest("hex").slice(0, 20);
};

export const checkAskLimit = async (address: string): Promise<AskLimit> => {
  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  const minute = now.toISOString().slice(0, 16);
  const who = hashAddress(address, "ask");

  const [perMinute, perDay, site] = await bump([
    { key: `ask:m:${who}:${minute}`, seconds: MINUTE * 2 },
    { key: `ask:d:${who}:${day}`, seconds: DAY },
    { key: `ask:all:${day}`, seconds: DAY },
  ]);

  if (site > SITE_PER_DAY) return "site";
  if (perDay > PER_DAY) return "day";
  if (perMinute > PER_MINUTE) return "minute";
  return "ok";
};
