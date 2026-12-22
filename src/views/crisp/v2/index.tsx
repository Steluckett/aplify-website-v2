import { CrispChapters } from "../chapters";
import { CrispIntelBand } from "../home-intel";
import { CrispLogoMarquee } from "../logo-marquee";
import { CrispOverview } from "../overview";
import { CrispProblem } from "../problem";
import { CrispAts, CrispClose, CrispProof, CrispStart } from "../proof";
import { CrispShell } from "../shell";
import { CrispHeroV2 } from "./hero";

/**
 * Home (`/`), from 15 Dec 2026: the version with a live application in the
 * hero. It was built beside the first Home as "v2" and Stephen made it the
 * home page the same day; the folder keeps the name. The first Home is kept
 * at `/v1`, not for indexing, and every section below the hero is still its
 * component, so the two only differ in the hero.
 */
export const CrispHomeV2View = () => (
  <CrispShell current="/">
    <CrispHeroV2 />
    {/* The logos, under the fold: the hero is the demo's alone. */}
    <div className="border-t border-crisp-rule pt-12">
      <CrispLogoMarquee />
    </div>
    {/* The problem, then what Aplify is, then each part of it in the order
        a job and a candidate meet them. The race that used to follow the
        problem was about the application alone, and now leads Aplify Apply. */}
    <CrispProblem />
    <CrispOverview />
    {/* What the five chapters stand on, said once before them. */}
    <CrispIntelBand />
    <CrispChapters />
    <CrispProof />
    <CrispAts />
    <CrispStart />
    <CrispClose />
  </CrispShell>
);
