import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";
import { faqGroups, faqMeta } from "@/data/content/crisp-faq";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getFaqStructuredData } from "@/utils/seo/structured-data";
import { CrispFaqView } from "@/views/crisp/faq";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: faqMeta.title,
  description: faqMeta.description,
  url: faqMeta.path,
});

export default function FaqPage() {
  return (
    <>
      <PageJsonLd title="Questions and answers" description={faqMeta.description} path={faqMeta.path} />
      {/* Every question and its answer, as the page shows them. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqStructuredData(faqGroups.flatMap((g) => g.items))) }}
      />
      <CrispFaqView />
    </>
  );
}
