import { CrispHowItWorks } from "../how-it-works";
import { CrispLogoMarquee } from "../logo-marquee";
import { CrispCompare, CrispProblem } from "../problem";
import { CrispAts, CrispClose, CrispProof } from "../proof";
import { CrispShell } from "../shell";
import { CrispHeroV2 } from "./hero";

/**
 * Home v2 (`/v2`): the current Home with a live application in the hero.
 * Built beside Home, which stays at `/` exactly as it was (Stephen,
 * 15 Dec 2026: "on a new v2 of the page, I want to keep where we are up
 * to"). Every section below the hero is Home's own component, so a change
 * to Home carries into v2. Not for indexing.
 */
export const CrispHomeV2View = () => (
  <CrispShell current="/v2">
    <CrispHeroV2 />
    {/* The logos, under the fold: the hero is the demo's alone. */}
    <div className="border-t border-crisp-rule pt-12">
      <CrispLogoMarquee />
    </div>
    <CrispProblem />
    <CrispCompare />
    <CrispHowItWorks />
    <CrispProof />
    <CrispAts />
    <CrispClose />
  </CrispShell>
);
