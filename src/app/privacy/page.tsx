import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { privacy } from "@/data/content/crisp-legal";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispLegalView } from "@/views/crisp/legal";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: `${privacy.meta.title} - Aplify`,
  description: privacy.meta.description,
  url: privacy.path,
});

export default function PrivacyPage() {
  return (
    <>
      <PageJsonLd title={privacy.meta.title} description={privacy.meta.description} path={privacy.path} />
      <CrispLegalView doc={privacy} />
    </>
  );
}
