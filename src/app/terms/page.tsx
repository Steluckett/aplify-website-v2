import type { Metadata } from "next";

import { terms } from "@/data/content/crisp-legal";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispLegalView } from "@/views/crisp/legal";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: `${terms.meta.title} - Aplify`,
  description: terms.meta.description,
  url: terms.path,
});

export default function TermsPage() {
  return <CrispLegalView doc={terms} />;
}
