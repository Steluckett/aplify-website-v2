import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { platformMeta } from "@/data/content/crisp-platform";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispPlatformView } from "@/views/crisp/platform";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: platformMeta.title,
  description: platformMeta.description,
  url: platformMeta.path,
});

export default function Platform() {
  return (
    <>
      <PageJsonLd title="Platform" description={platformMeta.description} path={platformMeta.path} />
      <CrispPlatformView />
    </>
  );
}
