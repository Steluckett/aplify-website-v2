import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";
import { seoFaq, seoMeta } from "@/data/content/crisp-found-seo";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getFaqStructuredData } from "@/utils/seo/structured-data";
import { CrispFoundSeoView } from "@/views/crisp/found-seo";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: seoMeta.title,
  description: seoMeta.description,
  url: seoMeta.path,
});

export default function SeoForJobs() {
  return (
    <>
      <PageJsonLd title="SEO for job pages" description={seoMeta.description} path={seoMeta.path} />
      {/* The page's questions and answers, as it shows them. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqStructuredData(seoFaq.items, seoMeta.path)) }}
      />
      <CrispFoundSeoView />
    </>
  );
}
