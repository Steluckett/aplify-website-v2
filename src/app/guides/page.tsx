import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";
import { guidesMeta } from "@/data/content/crisp-guides";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispGuidesView } from "@/views/crisp/guides";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: guidesMeta.title,
  description: guidesMeta.description,
  url: guidesMeta.path,
});

export default function Guides() {
  return (
    <>
      <PageJsonLd title="Guides" description={guidesMeta.description} path={guidesMeta.path} />
      <CrispGuidesView />
    </>
  );
}
