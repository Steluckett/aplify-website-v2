import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { talentMeta } from "@/data/content/crisp-talent";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispTalentView } from "@/views/crisp/talent";

/** Talent pool. Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: talentMeta.title,
  description: talentMeta.description,
  url: talentMeta.path,
});

export default function TalentPool() {
  return (
    <>
      <PageJsonLd title="Talent pool" description={talentMeta.description} path={talentMeta.path} />
      <CrispTalentView />
    </>
  );
}
