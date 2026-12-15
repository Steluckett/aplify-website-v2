import { applyMeta } from "@/data/content/crisp-apply";

import { CrispShell } from "../shell";
import { ApplyAts, ApplyChoice, ApplyClose } from "./ats";
import { ApplyChanges } from "./changes";
import { ApplyHero } from "./hero";
import { ApplyProof } from "./proof";
import { ApplyReasons } from "./reasons";

/**
 * Aplify Apply (`/aplify-apply`): the second page of the CRISP sitemap, and
 * its money page. Seven sections, in the sitemap's order:
 *
 *   hero          the line, and the whole application on one phone
 *   why           four things that send people away
 *   what changes  questions first, and the "not suitable" page
 *   proof         Brandon Trust, the page's one gradient, a cost example
 *   your ATS      the hand-off, from Aplify's side
 *   your choice   with it and without it
 *   close         two-tone statement, one button
 */
export const CrispApplyView = () => (
  <CrispShell current={applyMeta.path}>
    <ApplyHero />
    <ApplyReasons />
    <ApplyChanges />
    <ApplyProof />
    <ApplyAts />
    <ApplyChoice />
    <ApplyClose />
  </CrispShell>
);
