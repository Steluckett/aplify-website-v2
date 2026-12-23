import type { Metadata } from "next";

import { creativePage } from "@/data/content/crisp-creative";
import { CrispCreativeView } from "@/views/crisp/creative";
import { TeamOnly } from "@/views/crisp/insights";

/** For the team only: never indexed, whatever the site's own setting. */
export const metadata: Metadata = {
  title: creativePage.meta.title,
  robots: { index: false, follow: false },
};

/** Behind the team's sign-in wherever the site is deployed. */
export const dynamic = "force-dynamic";

export default function CreativePage() {
  return (
    <TeamOnly heading={creativePage.gate}>
      <CrispCreativeView />
    </TeamOnly>
  );
}
