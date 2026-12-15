import type { Metadata } from "next";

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
  return <CrispApplyView />;
}
