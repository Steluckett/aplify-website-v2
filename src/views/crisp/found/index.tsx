import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { foundClean, foundClose, foundGuard, foundHero, foundImport, foundMeta } from "@/data/content/crisp-found";

import { Container, Grid, ICON_STROKE } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Intro, StageHero, Statement } from "../stage";
import { Ai, Boards, ChannelStrip, Google, Organic } from "./channels";
import { ImportScene } from "./import-scene";
import { CleanScene } from "./clean-scene";

/**
 * Get found (`/get-found`), redesigned 15 Dec 2026 to the Job search
 * standard: one idea a section, one large piece of drawn product, no two
 * neighbours alike. The page follows a job's own journey:
 *
 *   hero     the headline, then the four places a job goes as one panel of
 *            quick links with the platforms' marks (15 Dec 2026: where the
 *            jobs go comes first)
 *   AI search, google, organic, boards
 *            a section each (`channels.tsx`). Google, SEO and AI search
 *            are summaries since 23 Dec 2026, each linking to its own page
 *            under `/get-found/`; the job boards keep the full section
 *   clean    a grey band: one job, before and after, full width
 *   guard    the page's gradient: what Aplify Intelligence will never do
 *   import   copy left, last night's import in three figures right
 *   close    the two-tone statement
 */
const Guard = () => (
  <Statement id="found-guard" {...foundGuard}>
    <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 border-t border-crisp-action-ink/30 pt-10">
      {foundGuard.rules.map((r) => (
        <li key={r} className="flex items-center gap-2.5 text-crisp-body">
          <Check aria-hidden strokeWidth={2} className="size-5" />
          {r}
        </li>
      ))}
    </ul>
    <Link
      href={foundGuard.link.href}
      className="mt-10 inline-flex h-11 items-center gap-2 rounded-full bg-crisp-surface px-5 text-crisp-button font-medium text-crisp-ink transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-crisp-band focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-surface"
    >
      {foundGuard.link.label}
      <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
    </Link>
  </Statement>
);

const Import = () => (
  <section aria-label={foundImport.eyebrow} className="pb-20 md:pb-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Intro {...foundImport} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ImportScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** The clean-up, as one wide scene: the job as the ATS sent it, and as a person reads it. */
const Clean = () => (
  <section aria-label={foundClean.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Intro {...foundClean} center />
      <Reveal variant="rise" className="mt-14">
        <CleanScene />
      </Reveal>
    </Container>
  </section>
);

export const CrispFoundView = () => (
  <CrispShell current={foundMeta.path}>
    <StageHero id="found-hero" layout="center" bare {...foundHero}>
      <ChannelStrip />
    </StageHero>
    {/* AI search first (Stephen, 23 Dec 2026), then Google, SEO, the boards. */}
    <Ai />
    <Google />
    <Organic />
    <Boards />
    <Clean />
    <Guard />
    <Import />
    <CloseBand {...foundClose} />
  </CrispShell>
);
