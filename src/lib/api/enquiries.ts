import { randomBytes } from "node:crypto";

import type { Arrival } from "@/lib/arrival";

import { redis } from "./store";

/**
 * The Book a demo enquiries (23 Dec 2026), kept so the team can see who
 * asked, whether they have been answered and when their demo is. Read and
 * worked on the `/insights` page, behind its password.
 *
 * THIS IS PERSONAL DATA, unlike the question list beside it: a name, a work
 * email address and an organisation. So:
 * - an enquiry is deleted on its own after `KEEP_DAYS`, and can be deleted
 *   by hand from the page at any time;
 * - it is only ever read by code that has checked the Insights sign-in;
 * - the privacy notice says it is kept, for how long and with whom
 *   (`crisp-legal.ts`). Change it there if it changes here.
 *
 * Each enquiry is one key holding its JSON, with a list of ids beside it
 * ordered by time, and one more key that turns the private token in its
 * confirmation email's link into its id. Changes are read, altered and
 * written back: fine for a handful of people, not built for crowds.
 */

/** How long an enquiry is kept. */
export const KEEP_DAYS = 365;
const KEEP_SECONDS = KEEP_DAYS * 24 * 60 * 60;
const INDEX = "enq:index";
const key = (id: string) => `enq:${id}`;
const tokenKey = (token: string) => `enq:tok:${token}`;

export type Outcome = "onboarding" | "live" | "lost";

export interface EnquiryNote {
  t: number;
  text: string;
}

export interface Enquiry {
  id: string;
  /** The private part of the link in their confirmation email. */
  token: string;
  /** When it came in, in ms. */
  t: number;
  name: string;
  email: string;
  organisation: string;
  hires: string;
  team: string;
  topics: string[];
  ats: string;
  note: string;
  /** Where they came from: the referring site and any campaign tags, noted
   *  when they arrived (`lib/arrival`). Absent on enquiries from before
   *  23 Dec 2026, and when the browser would not hold it. */
  arrival?: Arrival;
  /** What became of the confirmation email: sent, refused, or not set up here. */
  confirm: "sent" | "failed" | "off";
  /** When the email's link was first followed, in ms. */
  clicked?: number;
  /** When one of the team marked them as emailed back, in ms. */
  replied?: number;
  /** The demo's date and time as picked, "YYYY-MM-DDTHH:mm", UK clock time. */
  demoAt?: string;
  /** What came of it, once the demo has happened: they are being set up,
   *  they are live, or it is not going ahead. Unset until then. */
  outcome?: Outcome;
  /** When `outcome` was last set, in ms. */
  outcomeAt?: number;
  notes: EnquiryNote[];
}

export type NewEnquiry = Omit<Enquiry, "id" | "token" | "t" | "notes" | "confirm">;

/** Used when the store is not set up (local development), so the page can
 *  still be tried. On `globalThis` because routes and pages are bundled apart. */
const holder = globalThis as typeof globalThis & { aplifyEnquiries?: Map<string, Enquiry> };
const memory = (holder.aplifyEnquiries ??= new Map<string, Enquiry>());

const arrivalOf = (raw: unknown): Arrival | undefined => {
  if (!raw || typeof raw !== "object") return undefined;
  const a = raw as Partial<Record<keyof Arrival, unknown>>;
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    referrer: text(a.referrer),
    landing: text(a.landing),
    source: text(a.source),
    medium: text(a.medium),
    campaign: text(a.campaign),
    term: text(a.term),
    content: text(a.content),
  };
};

const parse = (raw: unknown): Enquiry | null => {
  if (typeof raw !== "string") return null;
  try {
    const e = JSON.parse(raw) as Partial<Enquiry>;
    if (typeof e.id !== "string" || typeof e.t !== "number" || typeof e.email !== "string") return null;
    return {
      id: e.id,
      token: e.token ?? "",
      t: e.t,
      name: e.name ?? "",
      email: e.email,
      organisation: e.organisation ?? "",
      hires: e.hires ?? "",
      team: e.team ?? "",
      topics: Array.isArray(e.topics) ? e.topics : [],
      ats: e.ats ?? "",
      note: e.note ?? "",
      arrival: arrivalOf(e.arrival),
      confirm: e.confirm === "sent" || e.confirm === "failed" ? e.confirm : "off",
      clicked: typeof e.clicked === "number" ? e.clicked : undefined,
      replied: typeof e.replied === "number" ? e.replied : undefined,
      demoAt: typeof e.demoAt === "string" ? e.demoAt : undefined,
      outcome: e.outcome === "onboarding" || e.outcome === "live" || e.outcome === "lost" ? e.outcome : undefined,
      outcomeAt: typeof e.outcomeAt === "number" ? e.outcomeAt : undefined,
      notes: Array.isArray(e.notes) ? e.notes.filter((n) => typeof n?.text === "string" && typeof n?.t === "number") : [],
    };
  } catch {
    return null;
  }
};

/** The id and private token for an enquiry about to be made. */
export const newEnquiryIds = () => ({ id: randomBytes(8).toString("hex"), token: randomBytes(12).toString("hex") });

export const saveEnquiry = async (ids: { id: string; token: string }, confirm: Enquiry["confirm"], given: NewEnquiry) => {
  const enquiry: Enquiry = { ...given, ...ids, confirm, t: Date.now(), notes: [] };
  const saved = await redis([
    ["SET", key(enquiry.id), JSON.stringify(enquiry), "EX", KEEP_SECONDS],
    ["SET", tokenKey(enquiry.token), enquiry.id, "EX", KEEP_SECONDS],
    ["ZADD", INDEX, enquiry.t, enquiry.id],
    ["ZREMRANGEBYSCORE", INDEX, 0, enquiry.t - KEEP_SECONDS * 1000],
  ]);
  if (!saved) memory.set(enquiry.id, enquiry);
  return enquiry;
};

/** Newest first. `connected` is false when the shared store is not in use. */
export const listEnquiries = async (most = 500): Promise<{ enquiries: Enquiry[]; connected: boolean; at: number }> => {
  const at = Date.now();
  const index = await redis([["ZRANGE", INDEX, 0, most - 1, "REV"]]);
  const ids = index && Array.isArray(index[0]) ? (index[0] as unknown[]).map(String) : null;
  if (!ids) return { enquiries: [...memory.values()].sort((a, b) => b.t - a.t), connected: false, at };
  if (!ids.length) return { enquiries: [], connected: true, at };
  const rows = await redis([["MGET", ...ids.map(key)]]);
  const raw = rows && Array.isArray(rows[0]) ? (rows[0] as unknown[]) : [];
  return { enquiries: raw.flatMap((r) => parse(r) ?? []), connected: true, at };
};

const getEnquiry = async (id: string): Promise<Enquiry | null> => {
  const rows = await redis([["GET", key(id)]]);
  return rows ? parse(rows[0]) : (memory.get(id) ?? null);
};

/** Reads an enquiry, changes it and writes it back. `null` when it is not there. */
export const updateEnquiry = async (id: string, change: (e: Enquiry) => Enquiry): Promise<Enquiry | null> => {
  const found = await getEnquiry(id);
  if (!found) return null;
  const next = change(found);
  /* KEEPTTL: an edit must not put off the day it is deleted. */
  const saved = await redis([["SET", key(id), JSON.stringify(next), "KEEPTTL"]]);
  if (!saved) memory.set(id, next);
  return next;
};

export const deleteEnquiry = async (id: string) => {
  const found = await getEnquiry(id);
  const gone = await redis([
    ["DEL", key(id)],
    ["ZREM", INDEX, id],
    ...(found?.token ? [["DEL", tokenKey(found.token)]] : []),
  ]);
  if (!gone) memory.delete(id);
};

/** Records that an email's private link was followed, the first time only. */
export const markClicked = async (token: string) => {
  if (!/^[a-f0-9]{24}$/.test(token)) return;
  const rows = await redis([["GET", tokenKey(token)]]);
  const id = rows ? (typeof rows[0] === "string" ? rows[0] : null) : ([...memory.values()].find((e) => e.token === token)?.id ?? null);
  if (!id) return;
  await updateEnquiry(id, (e) => (e.clicked ? e : { ...e, clicked: Date.now() }));
};
