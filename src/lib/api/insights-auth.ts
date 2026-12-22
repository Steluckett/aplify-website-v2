import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

import { getServerEnv } from "@/env";

/**
 * The lock on the `/insights` page: one shared password, set as
 * `INSIGHTS_PASSWORD` in Vercel. It guards a list of anonymous questions,
 * not personal data, so it is one password and a cookie, not accounts.
 *
 * Signing in sets a cookie holding a keyed hash of the password, never the
 * password itself. The cookie is httpOnly, so page scripts cannot read it,
 * and changing the password signs everyone out. With no password set the
 * page is shut to everybody.
 */

export const INSIGHTS_COOKIE = "aplify_insights";
/** How long a sign-in lasts, in seconds. */
export const INSIGHTS_MAX_AGE = 12 * 60 * 60;

const tokenFor = (password: string) => createHmac("sha256", password).update("aplify-insights-v1").digest("hex");

/** Compares two strings without giving away, by timing, how much of one matched. */
const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export const insightsConfigured = () => Boolean(getServerEnv().INSIGHTS_PASSWORD);

/** The cookie value for a correct password, or `null` when it is wrong or none is set. */
export const insightsTokenFor = (given: string) => {
  const password = getServerEnv().INSIGHTS_PASSWORD;
  return password && same(given, password) ? tokenFor(password) : null;
};

export const isSignedInToInsights = async () => {
  const password = getServerEnv().INSIGHTS_PASSWORD;
  if (!password) return false;
  const held = (await cookies()).get(INSIGHTS_COOKIE)?.value;
  return Boolean(held) && same(held ?? "", tokenFor(password));
};
