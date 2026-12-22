import { Reveal } from "@/components/ui/reveal";
import { crispHero } from "@/data/content/crisp";

import { AskCta } from "../ask";
import { DemoButton } from "../demo-button";
import { Container } from "../primitives";
import { RollWord } from "../roll-word";
import { LiveApply } from "./live-apply";
import { NutshellNudge } from "./nutshell-spotlight";

/**
 * The v2 hero (second pass, Stephen, 15 Dec 2026: "bigger and more
 * engaging... the demo should be the obvious focus"). One full screen:
 *
 *   - the headline at full display size, on the left, floated midway
 *     between the header and the copy, and held to three lines so
 *     its two short lines leave the right of the screen free;
 *   - the live application (`LiveApply`) as the top half of a large phone,
 *     rising from the bottom-right corner into that free space, beside the
 *     headline's short lines;
 *   - the standfirst and buttons bottom left.
 *
 * Every competitor shows a screenshot of a form; Aplify sells a form people
 * finish, so this one can be finished. The logos sit under the fold, in the
 * strip after the hero. Below 1280px the three stack: headline, copy, demo.
 *
 * The phone is cut off at the hero's bottom edge, so the hero is never
 * shorter than `--raw-crisp-hero-min`: on a short laptop screen it runs a
 * little past the fold instead of hiding the demo's buttons.
 */
export const CrispHeroV2 = () => (
  <section
    aria-labelledby="crisp-hero"
    className="relative flex flex-col overflow-hidden xl:min-h-[max(calc(100svh-var(--raw-crisp-header)),var(--raw-crisp-hero-min))]"
  >
    <Container className="relative flex flex-1 flex-col justify-between gap-12 pt-12">
      {/* The headline floats in the middle of the space between the header
          and the copy, not hard against the top (Stephen, 15 Dec 2026). */}
      <Reveal variant="up" className="flex flex-1 items-center">
        <h1
          id="crisp-hero"
          className="max-w-crisp-measure-hero text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
        >
          <span className="sr-only">{crispHero.sentence}</span>
          <span aria-hidden>
            <span className="inline-block text-balance">{crispHero.lead}</span>{" "}
            <span className="inline-block">
              {crispHero.stem}{" "}
              <RollWord prefix={crispHero.prefix} words={crispHero.words} />
            </span>
          </span>
        </h1>
      </Reveal>

      <div className="max-w-crisp-measure-lead xl:max-w-crisp-measure-aside xl:pb-16">
        <Reveal variant="up" delay={120}>
          <p className="text-crisp-body leading-crisp-body text-crisp-muted">
            {crispHero.standfirst}{" "}
            <strong className="font-medium text-crisp-ink">{crispHero.standfirstStrong}</strong>
          </p>
        </Reveal>
        <Reveal variant="up" delay={200}>
          <div className="mt-9 flex flex-wrap gap-3">
            <DemoButton>{crispHero.primary}</DemoButton>
            {/* The first-visit nudge sits above this button's left edge. */}
            <span className="relative inline-flex">
              <NutshellNudge />
              <AskCta question={crispHero.ask.question}>{crispHero.ask.label}</AskCta>
            </span>
          </div>
        </Reveal>
      </div>

      {/* The phone. In the flow below 1280px, where the headline's short
          lines would run under it; from 1280px it is laid over the hero's
          lower right, from just under the headline's first line to the
          bottom edge, and it widens again on the largest screens. */}
      <div className="mx-auto w-full max-w-md xl:absolute xl:top-crisp-phone-top xl:right-0 xl:bottom-0 xl:mx-0 2xl:max-w-lg">
        <Reveal variant="rise" delay={150} className="h-full">
          <LiveApply />
        </Reveal>
      </div>
    </Container>
  </section>
);
