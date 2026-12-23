import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

import { getServerEnv } from "@/env";

/**
 * The lock on the `/insights` page: one shared password, set as
 * `INSIGHTS_PASSWORD` in Vercel. Since 23 Dec 2026 the page also holds the
 * Book a demo enquiries, which ARE personal data (names, work emails), so
 * the password must be a long one known to few people. It is still one
 * password and a cookie, not accounts: if more than a handful of people
 * need it, or it is ever to hold more than enquiries, build real sign-in.
 *
 * Signing in sets a cookie holding an expiry time and a keyed hash of it,
 * never the password itself. The cookie is httpOnly, so page scripts cannot read it,
 * and changing the password signs everyone out. With no password set the
 * page is shut to everybody.
 */

export const INSIGHTS_COOKIE = "aplify_insights";
/** How long a sign-in lasts, in seconds. */
export const INSIGHTS_MAX_AGE = 12 * 60 * 60;

/**
 * The cookie's value: when the sign-in runs out, and a keyed hash of that
 * time made with the password. The time is checked HERE, on the server, so
 * a copied cookie stops working after `INSIGHTS_MAX_AGE` whatever the
 * browser is told (until 23 Dec 2026 it was one fixed hash, good for as long
 * as the password stood). Changing the password still signs everyone out.
 */
const sign = (password: string, until: number) => createHmac("sha256", password).update(`aplify-insights-v2:${until}`).digest("hex");
const tokenFor = (password: string, until: number) => `${until}.${sign(password, until)}`;

/** Compares two strings without giving away, by timing, how much of one matched. */
const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

/**
 * Whether the team-only pages that are NOT Insights are locked here (the
 * creative library, 23 Dec 2026). They are wherever the site is deployed,
 * and open on a machine running it by hand: the scripts that photograph
 * and film the adverts open those pages without signing in.
 */
export const teamLockApplies = () => Boolean(process.env.VERCEL);

export const insightsConfigured = () => Boolean(getServerEnv().INSIGHTS_PASSWORD);

/** The cookie value for a correct password, or `null` when it is wrong or none is set. */
export const insightsTokenFor = (given: string) => {
  const password = getServerEnv().INSIGHTS_PASSWORD;
  return password && same(given, password) ? tokenFor(password, Date.now() + INSIGHTS_MAX_AGE * 1000) : null;
};

export const isSignedInToInsights = async () => {
  const password = getServerEnv().INSIGHTS_PASSWORD;
  if (!password) return false;
  const held = (await cookies()).get(INSIGHTS_COOKIE)?.value ?? "";
  const [until, signature] = held.split(".");
  const at = Number(until);
  if (!signature || !Number.isSafeInteger(at) || at < Date.now()) return false;
  return same(signature, sign(password, at));
};
