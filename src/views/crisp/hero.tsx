import { Reveal } from "@/components/ui/reveal";
import { crispHero } from "@/data/content/crisp";

import { ApplyDevice } from "./apply-device";
import { DemoButton, GhostLink } from "./demo-button";
import { Container, Grid } from "./primitives";
import { TypedWord } from "./typed-word";

/**
 * The hero. Copy on seven columns, the phone on five, as SonicJobs sets its
 * headline beside a live graphic. The headline is the line Stephen chose on
 * 2026-11-05 ("You got them as far as Apply. Don't lose them there."), with
 * the last word typed and cycled. The page title and meta keep the approved
 * position line (see `app/page.tsx`).
 */
export const CrispHero = () => (
  <section aria-labelledby="crisp-hero" className="pt-16 pb-crisp-section md:pt-24">
    <Container>
      <Grid className="items-center gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          <Reveal variant="fade">
            <p className="mb-6 text-crisp-small font-medium text-crisp-muted">
              {crispHero.eyebrow}
            </p>
          </Reveal>
          <Reveal variant="up">
            <h1
              id="crisp-hero"
              className="text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
            >
              <span className="sr-only">{crispHero.sentence}</span>
              <span aria-hidden>
                {crispHero.lead} <TypedWord words={crispHero.words} />
                <br />
                {crispHero.close}
              </span>
            </h1>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="mt-8 max-w-[36rem] text-crisp-body leading-crisp-body text-crisp-muted">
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
        <div className="col-span-12 lg:col-span-5">
          <Reveal variant="rise" delay={150}>
            <ApplyDevice />
          </Reveal>
        </div>
      </Grid>
    </Container>
  </section>
);
