import { Reveal } from "@/components/ui/reveal";
import { crispHero } from "@/data/content/crisp";

import { DemoButton, GhostLink } from "./demo-button";
import { CrispLogoMarquee } from "./logo-marquee";
import { Container, Grid } from "./primitives";
import { TypedWord } from "./typed-word";

/**
 * The hero fills the first screen (the viewport less the sticky header):
 * the headline centred in the space, and the client logo carousel along the
 * foot (Stephen, 15 Dec 2026). The headline alone, full width. The phone (`ApplyDevice`) is
 * out of every hero for now (Stephen, 15 Dec 2026) and kept in the folder.
 * The headline is Stephen's line of 2026-11-05 restructured so the typed,
 * cycling word comes last ("You got them this far. Don't lose them at
 * Apply."); each sentence holds together on its own line. No eyebrow: SonicJobs opens straight on
 * the headline. The page title and meta keep the approved
 * position line (see `app/page.tsx`).
 */
export const CrispHero = () => (
  <section
    aria-labelledby="crisp-hero"
    className="flex min-h-[calc(100svh-var(--raw-crisp-header))] flex-col"
  >
    <Container className="flex flex-1 items-center py-crisp-section">
      <Grid className="w-full items-center gap-y-14">
        <div className="col-span-12">
          <Reveal variant="up">
            <h1
              id="crisp-hero"
              className="text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
            >
              <span className="sr-only">{crispHero.sentence}</span>
              <span aria-hidden>
                <span className="inline-block text-balance">{crispHero.lead}</span>{" "}
                <span className="inline-block">
                  {crispHero.stem}{" "}
                  <TypedWord prefix={crispHero.prefix} words={crispHero.words} />
                </span>
              </span>
            </h1>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="mt-crisp-rhythm-lead max-w-crisp-measure-lead text-crisp-body leading-crisp-body text-crisp-muted">
              {crispHero.standfirst}{" "}
              <strong className="font-medium text-crisp-ink">
                {crispHero.standfirstStrong}
              </strong>
            </p>
          </Reveal>
          <Reveal variant="up" delay={200}>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton>{crispHero.primary}</DemoButton>
              <GhostLink href={crispHero.secondaryHref}>
                {crispHero.secondary}
              </GhostLink>
            </div>
          </Reveal>
        </div>
      </Grid>
    </Container>
    <CrispLogoMarquee />
  </section>
);
