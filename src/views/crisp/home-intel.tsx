"use client";

import { animated, useSprings } from "@react-spring/web";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { crispIntelBand } from "@/data/content/crisp";
import { intelHero } from "@/data/content/crisp-intel";

import { Container, Grid, ICON_STROKE } from "./primitives";
import { Intro } from "./stage";
import { loose, TINT, useTake } from "./use-take";

/**
 * Home's Aplify Intelligence band: what the five chapters under it stand
 * on, said once. The page's own hero scene on the left; copy on the right with the way
 * through to the page. The scene is the page's hero at a quarter of the length: four lines
 * of one job's feed on a quiet grey sheet, a small reader stepping down
 * them, and what each became arriving beside it as a white card.
 *
 * No camera here: four rows need none. Arrivals are springs; the reader's
 * lights are discrete states on token timing. Reduced motion shows all
 * four put right.
 */

const ROWS = intelHero.fields.filter((f) => (crispIntelBand.fields as readonly string[]).includes(loose(f.field)));
const DONE = ROWS.length + 1;

const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1300 },
  ...ROWS.map((_, i) => ({ step: i + 1, ms: i === 0 ? 1300 : 1050 })),
  { step: DONE, ms: 4200 },
];
const STILL = FRAMES.length - 1;

const Scene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  const cards = useSprings(
    ROWS.length,
    ROWS.map((_, i) => ({ opacity: step > i ? 1 : 0, x: step > i ? 0 : -14, immediate: reduced })),
  );

  return (
    <div
      ref={ref}
      role="img"
      aria-label={crispIntelBand.label}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface p-5 md:p-10"
    >
      <div aria-hidden className="grid grid-cols-12 gap-x-2 gap-y-2 md:gap-x-4">
        <p className="col-span-5 px-3 text-crisp-small font-medium text-crisp-muted md:px-4">{loose(crispIntelBand.from)}</p>
        <p className="col-span-5 col-start-8 px-3 text-crisp-small font-medium text-crisp-ink md:px-4">{loose(crispIntelBand.to)}</p>

        {/* The feed, as one sheet behind its lines. */}
        <div className="col-span-5 col-start-1 rounded-crisp-card bg-crisp-band" style={{ gridRow: `2 / span ${ROWS.length}` }} />

        {ROWS.map((f, i) => {
          const now = step === i + 1;
          const done = step > i;
          const missing = "missing" in f;
          const row = { gridRow: i + 2 };
          return (
            <div key={f.field} className="contents">
              <div
                style={row}
                className={`col-span-5 col-start-1 m-1.5 flex min-w-0 flex-col justify-center rounded-crisp-small px-2 py-3 md:px-3 md:py-4 ${TINT} ${now ? "bg-crisp-surface" : ""}`}
              >
                <span className={`text-crisp-label font-medium uppercase ${TINT} ${now ? "text-crisp-accent" : "text-crisp-muted/70"}`}>
                  {loose(f.field)}
                </span>
                <span
                  className={`truncate text-crisp-small ${missing ? "" : "font-mono"} ${TINT} ${now ? "text-crisp-ink" : done ? "text-crisp-muted/60" : "text-crisp-muted"}`}
                >
                  {loose(f.raw)}
                </span>
              </div>

              <div style={row} className="col-span-2 col-start-6 flex items-center justify-center">
                {now ? (
                  <span className="flex size-8 items-center justify-center rounded-full bg-crisp-ink">
                    <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
                  </span>
                ) : (
                  <Check strokeWidth={2} className={`size-4 text-crisp-accent ${TINT} ${done ? "" : "opacity-0"}`} />
                )}
              </div>

              <animated.div
                style={{ ...row, opacity: cards[i].opacity, x: cards[i].x }}
                className="col-span-5 col-start-8 my-1.5 flex min-w-0 flex-col justify-center rounded-crisp-small border border-crisp-rule bg-crisp-surface px-3 md:px-4"
              >
                <span className="text-crisp-label font-medium text-crisp-muted uppercase">{loose(f.field)}</span>
                <span className="truncate text-crisp-ui font-medium text-crisp-ink md:text-crisp-body">{loose(f.clean)}</span>
              </animated.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const CrispIntelBand = () => (
  <section id={crispIntelBand.id} aria-label={crispIntelBand.eyebrow} className="scroll-mt-24 bg-crisp-band py-20 md:py-28">
    <Container>
      <Grid className="items-center gap-y-12">
        {/* Scene left, copy right (Stephen, 19 Dec 2026): the chapter under
            it is copy left, so the two alternate down the page. */}
        <div className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8">
          <Intro eyebrow={crispIntelBand.eyebrow} heading={crispIntelBand.heading} copy={crispIntelBand.copy} />
          <Reveal variant="up" delay={140}>
            <Link
              href={crispIntelBand.link.href}
              className="mt-8 inline-flex items-center gap-2 text-crisp-button font-medium text-crisp-accent transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
            >
              {crispIntelBand.link.label}
              <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
            </Link>
          </Reveal>
        </div>
        <Reveal variant="rise" className="col-span-12 lg:order-1 lg:col-span-6">
          <Scene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);
