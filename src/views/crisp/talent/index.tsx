import { talentMeta } from "@/data/content/crisp-talent";

import { CrispShell } from "../shell";
import {
  TalentChecks,
  TalentClose,
  TalentHero,
  TalentJoin,
  TalentRecords,
  TalentSearch,
} from "./sections";

/**
 * Talent pool (`/talent-pool`). Added 15 Dec 2026 on Stephen's decision: it
 * is ready to use, so it is on the site now, ahead of the sitemap's "phase
 * two". No proof section: no client uses it yet, and the page says nothing
 * that implies one does.
 *
 *   hero      the line
 *   joining   what a candidate meets, six cards
 *   search    the search scene and what recruiters can do
 *   checks    the AI profile checks, said plainly
 *   records   one record per person, and consent
 *   close     two-tone statement, one button
 */
export const CrispTalentView = () => (
  <CrispShell current={talentMeta.path}>
    <TalentHero />
    <TalentJoin />
    <TalentSearch />
    <TalentChecks />
    <TalentRecords />
    <TalentClose />
  </CrispShell>
);
