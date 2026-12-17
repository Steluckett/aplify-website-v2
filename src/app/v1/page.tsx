import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispView } from "@/views/crisp";

/** The first Home, kept for comparison now that v2 is the home page. Not for indexing. */
export const metadata: Metadata = {
  ...buildMetadata({ title: `${siteConfig.name} - Home v1`, url: "/v1" }),
  robots: { index: false, follow: false },
};

export default function HomeV1() {
  return <CrispView />;
}
