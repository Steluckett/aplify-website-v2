import { randomBytes } from "node:crypto";

import { redis } from "./store";

/**
 * The list of questions people ask Ask Aplify (Stephen, 22 Dec 2026), kept
 * so the site can be made to answer what is asked most, and so it is plain
 * where Ask Aplify had no answer. Read on the `/insights` page.
 *
 * NOTHING HERE IDENTIFIES ANYONE. An entry is the question, the time, what
 * came back, and a random number the panel makes up each time a page loads.
 * That number is only there so questions asked in one sitting can be read
 * as a thread ("did they have to ask twice?"). It is not a cookie, is not
 * kept in the browser, is not linked to an address, and a new one is made
 * on the next page. No address, device or account is stored with it.
 *
 * A question is free text, so someone may type a detail about themselves.
 * Email addresses and phone numbers are taken out before it is saved, and
 * entries are dropped after `KEEP_DAYS`. The privacy notice says all this
 * (`crisp-legal.ts`): change it there if it changes here.
 */

const KEY = "ask:log";
/** How long a question is kept. */
export const KEEP_DAYS = 180;
/** The most entries kept, whatever their age. */
const KEEP_MOST = 20000;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface AskEntry {
  /** When, in ms. */
  t: number;
  /** The question, with any email address or phone number taken out. */
  q: string;
  /** The sitting it was asked in: a random id from the panel, or "". */
  s: string;
  /** Whether Ask Aplify had an answer from its knowledge. */
  c: boolean;
  /** The answer's headline. */
  h: string;
  /** The pages the answer pointed to, by label. */
  l: string[];
}

/** Takes out the two things most likely to be personal in a typed question. */
const scrub = (text: string) =>
  text
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[email removed]")
    .replace(/\+?\d(?:[\s().-]?\d){8,}/g, "[number removed]");

/** Used when the store is not set up (local development), so the page can still be tried.
 *  Hung on `globalThis` because the route that writes and the page that reads
 *  are bundled apart, and would otherwise each get a list of their own. */
const holder = globalThis as typeof globalThis & { aplifyAskLog?: string[] };
const memory = (holder.aplifyAskLog ??= []);

export const logAsk = async (entry: Omit<AskEntry, "t">) => {
  const t = Date.now();
  /* A sorted set needs each member to be different: `i` makes it so. */
  const member = JSON.stringify({ ...entry, q: scrub(entry.q), t, i: randomBytes(4).toString("hex") });
  const saved = await redis([
    ["ZADD", KEY, t, member],
    ["ZREMRANGEBYSCORE", KEY, 0, t - KEEP_DAYS * DAY_MS],
    ["ZREMRANGEBYRANK", KEY, 0, -(KEEP_MOST + 1)],
  ]);
  if (!saved) {
    memory.unshift(member);
    memory.length = Math.min(memory.length, 500);
  }
};

/** The newest entries first. `connected` is false when the shared store is not in use. */
export const readAskLog = async (most = 5000): Promise<{ entries: AskEntry[]; connected: boolean; at: number }> => {
  const rows = await redis([["ZRANGE", KEY, 0, most - 1, "REV"]]);
  const raw = rows && Array.isArray(rows[0]) ? (rows[0] as unknown[]) : null;
  const entries = (raw ?? memory).flatMap((m) => {
    try {
      const e = JSON.parse(String(m)) as Partial<AskEntry>;
      return typeof e.t === "number" && typeof e.q === "string"
        ? [{ t: e.t, q: e.q, s: e.s ?? "", c: Boolean(e.c), h: e.h ?? "", l: Array.isArray(e.l) ? e.l : [] }]
        : [];
    } catch {
      return [];
    }
  });
  /* `at` is when it was read, so the page that shows it need not ask the clock itself. */
  return { entries, connected: raw !== null, at: Date.now() };
};
