import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";
import { googleFaq, googleMeta } from "@/data/content/crisp-found-google";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getFaqStructuredData } from "@/utils/seo/structured-data";
import { CrispFoundGoogleView } from "@/views/crisp/found-google";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: googleMeta.title,
  description: googleMeta.description,
  url: googleMeta.path,
});

export default function GoogleForJobs() {
  return (
    <>
      <PageJsonLd title="Google for Jobs" description={googleMeta.description} path={googleMeta.path} />
      {/* The page's questions and answers, as it shows them. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqStructuredData(googleFaq.items, googleMeta.path)) }}
      />
      <CrispFoundGoogleView />
    </>
  );
}
