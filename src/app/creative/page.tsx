import type { Metadata } from "next";

import { creativePage } from "@/data/content/crisp-creative";
import { CrispCreativeView } from "@/views/crisp/creative";

/** For the team only: never indexed, whatever the site's own setting. */
export const metadata: Metadata = {
  title: creativePage.meta.title,
  robots: { index: false, follow: false },
};

export default function CreativePage() {
  return <CrispCreativeView />;
}
