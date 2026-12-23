/**
 * @fileoverview JSON-LD structured data helpers.
 *
 * Structured data tells search engines and AI assistants what the site IS
 * (an organisation, its website, the software it sells, this page and where
 * it sits) and not only what it says. Render the output inside a
 * `<script type="application/ld+json">` tag.
 */

import { company } from "@/data/content/crisp-legal";
import { siteConfig } from "@/lib/site";

const ORG = `${siteConfig.url}/#organization`;
const SITE = `${siteConfig.url}/#website`;
const PRODUCT = `${siteConfig.url}/#software`;

/**
 * Organization, WebSite and the product (SoftwareApplication) for the site
 * root. Emit once, in the root layout. The nodes are linked by `@id` so
 * crawlers treat them as related.
 *
 * The legal name and registered office are Companies House's (19 Dec 2026).
 * Deliberately absent until Stephen supplies them: `sameAs` (social
 * profiles). A guessed one is worse than none.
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
        legalName: company.legalName,
        address: {
          "@type": "PostalAddress",
          streetAddress: "113 Station Road, Delamere",
          addressLocality: "Northwich",
          postalCode: "CW8 2HZ",
          addressCountry: "GB",
        },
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

/**
 * A guide: an Article by the organisation, with a breadcrumb through its
 * section. `updated` is the date it was last revised (YYYY-MM-DD). It is not
 * shown on the page; it is here because search engines and assistants read
 * it to judge how fresh the article is.
 */
export function getArticleStructuredData({
  title,
  description,
  path,
  parent,
  updated,
  image,
}: {
  title: string;
  description: string;
  path: string;
  parent: { name: string; path: string };
  updated: string;
  image: string;
}) {
  const url = `${siteConfig.url}${path}`;
  const plain = (t: string) => t.replace(/\u00a0/g, " ");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: plain(title),
        description: plain(description),
        image: `${siteConfig.url}${image}`,
        inLanguage: "en-GB",
        datePublished: updated,
        dateModified: updated,
        author: { "@id": ORG },
        publisher: { "@id": ORG },
        isPartOf: { "@id": SITE },
        about: { "@id": PRODUCT },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: parent.name, item: `${siteConfig.url}${parent.path}` },
          { "@type": "ListItem", position: 3, name: plain(title), item: url },
        ],
      },
    ],
  };
}

/** A page of questions and answers, exactly as it shows them. */
export function getFaqStructuredData(items: readonly { q: string; a: readonly string[] }[], path = "/faq") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteConfig.url}${path}#faq`,
    inLanguage: "en-GB",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a.join(" ") },
    })),
  };
}
