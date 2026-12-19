/**
 * Site-wide configuration — the single source of truth for SEO.
 *
 * Consumed by the metadata generator, `robots.ts`, `sitemap.ts`, and the
 * JSON-LD structured-data helper. Update the placeholder values per project.
 */
import { publicEnv } from "@/env";

/* A site that is switched on for search must know its own address, or its
   canonicals, sitemap and structured data all point at localhost. */
if (process.env.ALLOW_INDEXING === "true" && process.env.VERCEL_ENV === "production" && !publicEnv.NEXT_PUBLIC_SITE_URL) {
  throw new Error("ALLOW_INDEXING is true but NEXT_PUBLIC_SITE_URL is not set.");
}

export const siteConfig = {
  name: "Aplify",
  /**
   * The page's own promise: the Home hero's standfirst (`crispHero`), recut
   * 18 Dec 2026 when the share card moved to the CRISP hero. The share card
   * (`app/opengraph-image.tsx`) paints the same hero copy, so the
   * description and the card make one claim. A
   * description that says something the page does not is the fastest way to
   * a high bounce rate.
   */
  description:
    "A job search that works like the apps on people's phones, and an application they finish. On your own careers site, with your ATS or without one.",
  /**
   * Public origin, no trailing slash. Drives canonical URLs, OG tags, the
   * sitemap, and JSON-LD. **Set `NEXT_PUBLIC_SITE_URL` per environment** — the
   * localhost fallback would otherwise ship canonical tags pointing at a
   * machine no crawler can reach.
   */
  url: publicEnv.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /**
   * Optional share-image override. Left undefined so `app/opengraph-image.tsx`
   * generates the card — setting a path here would replace it.
   */
  ogImage: undefined as string | undefined,
  /**
   * Left unset until the account exists. A guessed handle does not degrade to
   * "no handle" — it tags whoever *does* own it on every share of this site,
   * so `twitter:site` is simply omitted instead.
   */
  twitterHandle: undefined as string | undefined,
  author: "Aplify",
  /** Browser theme-color (address bar / PWA). The CRISP site's white ground. */
  themeColor: "#ffffff",
} as const;
