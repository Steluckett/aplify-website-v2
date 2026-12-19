import type { Metadata } from "next";

import { intelMeta } from "@/data/content/crisp-intel";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispIntelView } from "@/views/crisp/intel";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: intelMeta.title,
  description: intelMeta.description,
  url: intelMeta.path,
});

export default function AplifyIntelligence() {
  return <CrispIntelView />;
}
