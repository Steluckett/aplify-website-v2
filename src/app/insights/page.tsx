import type { Metadata } from "next";

import { insights } from "@/data/content/crisp-insights";
import { CrispInsightsView } from "@/views/crisp/insights";

/** For the team only: never indexed, whatever the site's own setting. */
export const metadata: Metadata = {
  title: insights.meta.title,
  robots: { index: false, follow: false },
};

/** Read fresh on every load: it depends on who is signed in and on what has been asked since. */
export const dynamic = "force-dynamic";

export default function InsightsPage() {
  return <CrispInsightsView />;
}
