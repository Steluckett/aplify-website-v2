import type { MetadataRoute } from "next";

import { guides } from "@/data/content/crisp-guides";
import { siteConfig } from "@/lib/site";

/**
 * Generates `/sitemap.xml`. Lists Home and the six CRISP pages.
 */
/** Every public CRISP page. `/v1` and `/classic` are comparisons, not for indexing. */
const PAGES = ["/aplify-apply", "/job-search", "/get-found", "/get-found/google-for-jobs", "/get-found/ai-search", "/get-found/seo-for-jobs", "/platform", "/talent-pool", "/aplify-intelligence", "/pricing", "/customers", "/guides", "/faq", "/demo", "/privacy", "/cookies", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    ...PAGES.map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    /* Each guide, with the date it was last revised. */
    ...guides.map((g) => ({
      url: `${siteConfig.url}/guides/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
