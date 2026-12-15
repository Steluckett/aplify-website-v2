import { BookDemoOverlay } from "@/views/site/book-demo";

import { CrispFooter } from "./footer";
import { CrispHero } from "./hero";
import { CrispHowItWorks } from "./how-it-works";
import { CrispNav } from "./nav";
import { CrispLogoMarquee } from "./logo-marquee";
import { CrispCompare, CrispProblem } from "./problem";
import { CrispAts, CrispClose, CrispProof } from "./proof";

/**
 * CRISP: the third homepage direction (branch `design/crisp-home`).
 *
 * Built to the sitemap proposal of 15 Dec 2026 (Home, eight sections) in a
 * look measured off sonicjobs.com and fitted to the Brand Playbook: see
 * `src/app/crisp.css` for every value and departure, and
 * obsidian/frontend/crisp-option.md. The Aurora page is kept at /classic.
 *
 * Order, from the sitemap:
 *   hero           the line, the typed word, the phone
 *   logos          five clients, a slow carousel
 *   problem        completion, with the Brandon Trust line drawn
 *   compare        the ATS way beside Aplify Apply, then the statement
 *   how it works   three tabs that hand on to each other
 *   proof          the one gradient moment
 *   your ATS       nothing replaced
 *   close          two-tone statement, one button
 */
export const CrispView = () => (
  <div className="crisp">
    <CrispNav />
    <BookDemoOverlay />
    <main className="w-full overflow-x-clip">
      <CrispHero />
      <CrispLogoMarquee />
      <CrispProblem />
      <CrispCompare />
      <CrispHowItWorks />
      <CrispProof />
      <CrispAts />
      <CrispClose />
    </main>
    <CrispFooter />
  </div>
);
