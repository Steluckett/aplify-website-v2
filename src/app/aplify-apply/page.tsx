import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { applyMeta } from "@/data/content/crisp-apply";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispApplyView } from "@/views/crisp/apply";

/** Aplify Apply. Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: applyMeta.title,
  description: applyMeta.description,
  url: applyMeta.path,
});

export default function AplifyApply() {
  return (
    <>
      <PageJsonLd title="Aplify Apply" description={applyMeta.description} path={applyMeta.path} />
      <CrispApplyView />
    </>
  );
}
