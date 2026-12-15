import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispHomeV2View } from "@/views/crisp/v2";

/** Home v2, kept beside Home for comparison. Not for indexing. */
export const metadata: Metadata = {
  ...buildMetadata({ title: `${siteConfig.name} - Home v2`, url: "/v2" }),
  robots: { index: false, follow: false },
};

export default function HomeV2() {
  return <CrispHomeV2View />;
}
