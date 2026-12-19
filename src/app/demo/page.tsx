import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { demoMeta } from "@/data/content/crisp-demo";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispDemoView } from "@/views/crisp/demo";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: demoMeta.title,
  description: demoMeta.description,
  url: demoMeta.path,
});

export default function Demo() {
  return (
    <>
      <PageJsonLd title="Book a demo" description={demoMeta.description} path={demoMeta.path} />
      <CrispDemoView />
    </>
  );
}
