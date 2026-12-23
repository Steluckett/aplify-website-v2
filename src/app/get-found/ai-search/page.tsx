import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";
import { aiFaq, aiMeta } from "@/data/content/crisp-found-ai";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getFaqStructuredData } from "@/utils/seo/structured-data";
import { CrispFoundAiView } from "@/views/crisp/found-ai";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: aiMeta.title,
  description: aiMeta.description,
  url: aiMeta.path,
});

export default function AiSearch() {
  return (
    <>
      <PageJsonLd title="AI search for jobs" description={aiMeta.description} path={aiMeta.path} />
      {/* The page's questions and answers, as it shows them. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqStructuredData(aiFaq.items, aiMeta.path)) }}
      />
      <CrispFoundAiView />
    </>
  );
}
