import { getPageStructuredData } from "@/utils/seo/structured-data";

/**
 * A page's own structured data: what this page is and where it sits. One
 * per route, beside its view. `title` is the plain page name, not the
 * browser title.
 */
export const PageJsonLd = (page: { title: string; description: string; path: string }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getPageStructuredData(page)) }} />
);
