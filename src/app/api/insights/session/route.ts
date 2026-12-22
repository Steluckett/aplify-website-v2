import { NextResponse } from "next/server";
import { z } from "zod";

import { ApiError, handle } from "@/lib/api";
import { hashAddress } from "@/lib/api/ask-limit";
import { INSIGHTS_COOKIE, INSIGHTS_MAX_AGE, insightsConfigured, insightsTokenFor } from "@/lib/api/insights-auth";
import { bump } from "@/lib/api/store";

/**
 * Signing in to and out of the `/insights` page.
 *
 * POST takes the shared password and, when it is right, sets the sign-in
 * cookie. Wrong guesses are counted per visitor (by a one-day hash of the
 * address, as the Ask Aplify limit does) and stopped after a handful, so
 * the password cannot be found by trying. DELETE clears the cookie.
 */

const schema = z.object({ password: z.string().min(1).max(200) });

const TRIES = 8;
const WINDOW = 15 * 60;

export const POST = handle(async (req) => {
  if (!insightsConfigured()) throw new ApiError(503, "not_configured", "No password has been set for this page yet.");

  const who = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const [tries] = await bump([{ key: `insights:try:${hashAddress(who, "insights")}`, seconds: WINDOW }]);
  if (tries > TRIES) throw new ApiError(429, "too_many", "Too many tries. Give it fifteen minutes.");

  const { password } = schema.parse(await req.json());
  const token = insightsTokenFor(password);
  if (!token) throw new ApiError(401, "wrong_password", "That isn't the password.");

  const res = NextResponse.json({ data: { ok: true } });
  res.cookies.set(INSIGHTS_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: INSIGHTS_MAX_AGE,
  });
  return res;
});

export const DELETE = handle(async () => {
  const res = NextResponse.json({ data: { ok: true } });
  res.cookies.delete(INSIGHTS_COOKIE);
  return res;
});
