/**
 * Validated environment variables.
 *
 * `publicEnv` holds `NEXT_PUBLIC_*` values — inlined into the client bundle,
 * safe in the browser. `getServerEnv()` holds server-only values (secrets) —
 * never read it from client code; on the client those values are `undefined`.
 *
 * A missing/invalid variable fails fast with a clear zod error rather than
 * surfacing as a confusing runtime bug later.
 */

import { z } from "zod";

/**
 * Treat an empty env var as unset.
 *
 * `cp .env.example .env` leaves declared-but-blank keys (`CONTACT_ENDPOINT=`),
 * which reach us as `""` — and `""` is not `undefined`, so an `.optional()`
 * schema would reject it as "Invalid URL". Without this, the documented setup
 * flow would break every optional variable the moment someone copied the
 * example file.
 */
const optionalUrl = () =>
  z.preprocess((v) => (v === "" ? undefined : v), z.url().optional());

const optionalText = () => z.preprocess((v) => (v === "" ? undefined : v), z.string().optional());

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: optionalUrl(),
  /** A Google Analytics 4 measurement id ("G-XXXXXXXXXX"). Not a secret: it
   *  is in every page that loads Analytics. Unset, the site has no Analytics,
   *  no cookie banner and sets no cookies. Set, visitors are asked first
   *  (`views/crisp/consent.tsx`) and the cookies and privacy pages say so. */
  NEXT_PUBLIC_GA_ID: z.preprocess((v) => (v === "" ? undefined : v), z.string().regex(/^G-[A-Z0-9]+$/).optional()),
});

const serverSchema = z.object({
  /** Optional upstream the contact endpoint forwards leads to (CRM / webhook). */
  CONTACT_ENDPOINT: optionalUrl(),
  /** OpenAI key and model for "Ask Aplify" (`app/api/ask`). OpenAI because
   *  Aplify already uses it, so the site adds no new supplier. Use a key
   *  made for the website alone. Without both, the route answers from a
   *  fixed sample in development and is off in production. */
  OPENAI_API_KEY: optionalText(),
  OPENAI_MODEL: optionalText(),
  /** The shared counts behind Ask Aplify's rate limit (`lib/api/ask-limit`):
   *  an Upstash Redis database's REST address and token. Vercel's Upstash
   *  integration sets these itself, under one pair of names or the other.
   *  Without them the limit is kept in each server's memory, which is weaker. */
  UPSTASH_REDIS_REST_URL: optionalUrl(),
  UPSTASH_REDIS_REST_TOKEN: optionalText(),
  KV_REST_API_URL: optionalUrl(),
  KV_REST_API_TOKEN: optionalText(),
  /** The password for the `/insights` page, where the questions people ask
   *  Ask Aplify are read. Set it in Vercel; without it the page is shut. */
  INSIGHTS_PASSWORD: optionalText(),
  /** "Book a demo" (`app/api/demo`): a SendGrid key limited to Mail Send,
   *  where requests go, and the address they come from (on the domain
   *  SendGrid is authenticated for). Without all three the form logs in
   *  development and is off in production. */
  SENDGRID_API_KEY: optionalText(),
  DEMO_TO_EMAIL: optionalText(),
  DEMO_FROM_EMAIL: optionalText(),
  /** Google Search Console's verification code, when the site is verified
   *  by a tag in the page and not by a DNS record: the `content` value of the
   *  `google-site-verification` tag Search Console gives. Not a secret. */
  GOOGLE_SITE_VERIFICATION: optionalText(),
});

/** Public env — safe to read anywhere (server or client). */
export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
});

let cachedServerEnv: z.infer<typeof serverSchema> | undefined;

/**
 * Server-only env. Call from route handlers / server code only — parsed
 * lazily so the client bundle never evaluates it.
 */
export function getServerEnv() {
  cachedServerEnv ??= serverSchema.parse({
    CONTACT_ENDPOINT: process.env.CONTACT_ENDPOINT,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    OPENAI_MODEL: process.env.OPENAI_MODEL,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
    KV_REST_API_URL: process.env.KV_REST_API_URL,
    KV_REST_API_TOKEN: process.env.KV_REST_API_TOKEN,
    INSIGHTS_PASSWORD: process.env.INSIGHTS_PASSWORD,
    SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
    DEMO_TO_EMAIL: process.env.DEMO_TO_EMAIL,
    DEMO_FROM_EMAIL: process.env.DEMO_FROM_EMAIL,
    GOOGLE_SITE_VERIFICATION: process.env.GOOGLE_SITE_VERIFICATION,
  });
  return cachedServerEnv;
}
