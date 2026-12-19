import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { foundMeta } from "@/data/content/crisp-found";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispFoundView } from "@/views/crisp/found";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: foundMeta.title,
  description: foundMeta.description,
  url: foundMeta.path,
});

export default function GetFound() {
  return (
    <>
      <PageJsonLd title="Get found" description={foundMeta.description} path={foundMeta.path} />
      <CrispFoundView />
    </>
  );
}
