/**
 * @fileoverview Standardised metadata + viewport generators for pages.
 *
 * `generateMetadata` builds a Next.js `Metadata` object — basic meta tags,
 * OpenGraph, Twitter cards, canonical URL, icons, robots. `metadataBase` is
 * always set (from `siteConfig`) so relative URLs (OG image, canonical)
 * resolve to absolute — required by social scrapers.
 *
 * `generateViewport` builds the `Viewport` export. `themeColor` lives here, not
 * in `Metadata` — Next deprecated it on the metadata object.
 */

import { Metadata, Viewport } from "next";

import { isIndexingAllowed } from "@/lib/indexing";
import { siteConfig } from "@/lib/site";

interface MetadataProps {
  title?: string;
  description?: string;
  /** Canonical path (e.g. `/about`) or absolute URL for this page. Leave it
   *  out and the page has no canonical: right for the layout's defaults,
   *  which the 404 page inherits, and wrong for any real page. */
  url?: string;
  /** Open Graph / Twitter image — path under `public/` or absolute URL. */
  ogImage?: string;
  twitterHandle?: string;
  author?: string;
  siteName?: string;
}

export function generateMetadata({
  title = siteConfig.name,
  description = siteConfig.description,
  url,
  ogImage = siteConfig.ogImage,
  twitterHandle = siteConfig.twitterHandle,
  author = siteConfig.author,
  siteName = siteConfig.name,
}: MetadataProps = {}): Metadata {
  /* Every page's browser title ends in the brand, once. */
  const fullTitle = title.includes(siteName) ? title : `${title} - ${siteName}`;
  /* A page that sets its own `openGraph` replaces the root's, share image
     and all, so the generated card is named here or inner pages have none. */
  const shareImage = ogImage ?? "/opengraph-image";

  return {
    // Resolves every relative URL below to an absolute one.
    metadataBase: new URL(siteConfig.url),
    title: fullTitle,
    description,
    authors: [{ name: author }],
    creator: author,
    publisher: author,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      ...(url ? { url } : {}),
      siteName,
      // Omitted on purpose when there is no override: `app/opengraph-image.tsx`
      // generates the card and Next emits the tags for it, at the right size.
      // An explicit `images` here would replace that, not add to it.
      images: [{ url: shareImage, width: 1200, height: 630 }],
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      // Omitted rather than guessed: an `@handle` nobody owns here credits a
      // stranger on every share (see `siteConfig.twitterHandle`).
      ...(twitterHandle ? { site: twitterHandle, creator: twitterHandle } : {}),
      images: [shareImage],
    },
    // No `icons` block: `app/icon.png` and `app/apple-icon.png` are the source,
    // and an explicit entry here would override them rather than supplement.
    manifest: "/manifest.webmanifest",
    // Off until the site is switched on for search: see `lib/indexing.ts`.
    robots: isIndexingAllowed() ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export function generateViewport(): Viewport {
  return {
    themeColor: siteConfig.themeColor,
    width: "device-width",
    initialScale: 1,
  };
}
