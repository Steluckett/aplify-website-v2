import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

/**
 * Generates `/sitemap.xml`. Lists Home and the six CRISP pages.
 */
/** Every public CRISP page. `/v1` and `/classic` are comparisons, not for indexing. */
const PAGES = ["/aplify-apply", "/job-search", "/get-found", "/platform", "/talent-pool", "/aplify-intelligence", "/pricing", "/faq", "/demo", "/privacy", "/cookies", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    ...PAGES.map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
