"use client";

import { animated, useSprings } from "@react-spring/web";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { crispIntelBand } from "@/data/content/crisp";
import { intelHero } from "@/data/content/crisp-intel";

import { Container, ICON_STROKE, Sentences } from "./primitives";
import { loose, TINT, useTake } from "./use-take";

/**
 * Home's Aplify Intelligence section: what the five chapters under it stand
 * on, said once, and drawn unlike them (Stephen, 19 Dec 2026: a grey band
 * was weak, and the page already has a run of left-right sections).
 *
 * One full-width panel on the black, the site's colour for its dark scenes:
 * the one dark block on Home's white, so it reads as the footing the rest
 * sits on. The copy is on the right. The scene has no card of its own: it
 * is a screen set into the panel's left, with one rounded corner, running
 * off the panel's left edge and its foot, as the screens in the overview
 * cards above run off theirs.
 *
 * The scene is the Aplify Intelligence page's hero at a quarter of the
 * length: four lines of one job's feed, a small reader stepping down them,
 * and what each became arriving beside it as a white card, the only white
 * in the panel. No camera: four rows need none. Arrivals are springs; the
 * reader's lights are discrete states on token timing. Reduced motion
 * shows all four put right.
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
      className="rounded-tr-crisp-stage border-t border-r border-crisp-ground/15 bg-crisp-night-raised p-5 pb-10 md:p-10 md:pb-14"
    >
      <div aria-hidden className="grid grid-cols-12 gap-x-2 gap-y-2 md:gap-x-4">
        <p className="col-span-5 px-3 text-crisp-small font-medium text-crisp-ground/50 md:px-4">{loose(crispIntelBand.from)}</p>
        <p className="col-span-5 col-start-8 px-3 text-crisp-small font-medium md:px-4">{loose(crispIntelBand.to)}</p>

        {/* The feed, as one sheet behind its lines. */}
        <div className="col-span-5 col-start-1 rounded-crisp-card bg-crisp-ground/5" style={{ gridRow: `2 / span ${ROWS.length}` }} />

        {ROWS.map((f, i) => {
          const now = step === i + 1;
          const done = step > i;
          const missing = "missing" in f;
          const row = { gridRow: i + 2 };
          return (
            <div key={f.field} className="contents">
              <div
                style={row}
                className={`col-span-5 col-start-1 m-1.5 flex min-w-0 flex-col justify-center rounded-crisp-small px-2 py-3 md:px-3 md:py-4 ${TINT} ${now ? "bg-crisp-ground/10" : ""}`}
              >
                <span className={`text-crisp-label font-medium uppercase ${TINT} ${now ? "text-crisp-accent-light" : "text-crisp-ground/40"}`}>
                  {loose(f.field)}
                </span>
                <span
                  className={`truncate text-crisp-small ${missing ? "" : "font-mono"} ${TINT} ${now ? "text-crisp-ground" : done ? "text-crisp-ground/35" : "text-crisp-ground/60"}`}
                >
                  {loose(f.raw)}
                </span>
              </div>

              <div style={row} className="col-span-2 col-start-6 flex items-center justify-center">
                {now ? (
                  <span className="flex size-8 items-center justify-center rounded-full bg-crisp-ground">
                    <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
                  </span>
                ) : (
                  <Check strokeWidth={2} className={`size-4 text-crisp-accent-light ${TINT} ${done ? "" : "opacity-0"}`} />
                )}
              </div>

              <animated.div
                style={{ ...row, opacity: cards[i].opacity, x: cards[i].x }}
                className="col-span-5 col-start-8 my-1.5 flex min-w-0 flex-col justify-center rounded-crisp-small bg-crisp-ground px-3 md:px-4"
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
  <section id={crispIntelBand.id} aria-labelledby={`${crispIntelBand.id}-title`} className="scroll-mt-24 pb-16 md:pb-24">
    <Container>
      <div className="grid overflow-hidden rounded-crisp-stage bg-crisp-night text-crisp-ground lg:grid-cols-12">
        <div className="flex flex-col justify-center p-8 md:p-14 lg:order-2 lg:col-span-5 lg:col-start-8 lg:py-36">
          <Reveal variant="fade">
            <p className="text-crisp-small font-medium tracking-crisp-label text-crisp-accent-light uppercase">{crispIntelBand.eyebrow}</p>
          </Reveal>
          <Reveal variant="up">
            <h2
              id={`${crispIntelBand.id}-title`}
              className="mt-4 text-crisp-section leading-crisp-title font-normal tracking-crisp-title"
            >
              <Sentences>{crispIntelBand.heading}</Sentences>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={80}>
            <p className="mt-5 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-ground/70">{crispIntelBand.copy}</p>
          </Reveal>
          <Reveal variant="up" delay={140}>
            <Link
              href={crispIntelBand.link.href}
              className="mt-8 inline-flex items-center gap-2 text-crisp-button font-medium text-crisp-accent-light transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-ground"
            >
              {crispIntelBand.link.label}
              <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
            </Link>
          </Reveal>
        </div>
        {/* The screen: flush to the panel's left and foot, so it runs off both. */}
        <div className="self-end pt-2 pr-8 md:pr-14 lg:order-1 lg:col-span-7 lg:pt-16 lg:pr-0">
          <Scene />
        </div>
      </div>
    </Container>
  </section>
);
