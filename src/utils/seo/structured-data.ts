/**
 * @fileoverview JSON-LD structured data helpers.
 *
 * Structured data tells search engines and AI assistants what the site IS
 * (an organisation, its website, the software it sells, this page and where
 * it sits) and not only what it says. Render the output inside a
 * `<script type="application/ld+json">` tag.
 */

import { siteConfig } from "@/lib/site";

const ORG = `${siteConfig.url}/#organization`;
const SITE = `${siteConfig.url}/#website`;
const PRODUCT = `${siteConfig.url}/#software`;

/**
 * Organization, WebSite and the product (SoftwareApplication) for the site
 * root. Emit once, in the root layout. The nodes are linked by `@id` so
 * crawlers treat them as related.
 *
 * Deliberately absent until Stephen supplies them: the organisation's
 * `legalName`, `address` and `sameAs` (social profiles). A guessed one is
 * worse than none.
 */
export function getSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/icon.png`,
        description: siteConfig.description,
      },
      {
        "@type": "WebSite",
        "@id": SITE,
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        inLanguage: "en-GB",
        publisher: { "@id": ORG },
      },
      {
        "@type": "SoftwareApplication",
        "@id": PRODUCT,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Recruitment software",
        operatingSystem: "Web",
        provider: { "@id": ORG },
      },
    ],
  };
}

/**
 * One page: a WebPage tied to the site, and a breadcrumb back to Home.
 * `path` is the page's own path ("/platform"); Home is "/".
 */
export function getPageStructuredData({ title, description, path }: { title: string; description: string; path: string }) {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const crumbs = [{ name: "Home", item: siteConfig.url }, ...(path === "/" ? [] : [{ name: title, item: url }])];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-GB",
        isPartOf: { "@id": SITE },
        about: { "@id": PRODUCT },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
      },
    ],
  };
}
