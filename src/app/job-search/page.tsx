import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { searchMeta } from "@/data/content/crisp-search";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispSearchView } from "@/views/crisp/search";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: searchMeta.title,
  description: searchMeta.description,
  url: searchMeta.path,
});

export default function JobSearch() {
  return (
    <>
      <PageJsonLd title="Job search" description={searchMeta.description} path={searchMeta.path} />
      <CrispSearchView />
    </>
  );
}
