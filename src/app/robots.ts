import type { MetadataRoute } from "next";

import { isIndexingAllowed } from "@/lib/indexing";
import { siteConfig } from "@/lib/site";

/**
 * Generates `/robots.txt`.
 *
 * Crawling is always allowed; whether pages may be INDEXED is decided by
 * `isIndexingAllowed()` and carried by the `noindex` meta tag and header.
 * Blocking crawlers here while the site is hidden would stop them reading
 * that `noindex`, so the sitemap is simply left out until indexing is on.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexingAllowed()) {
    return { rules: { userAgent: "*", allow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
