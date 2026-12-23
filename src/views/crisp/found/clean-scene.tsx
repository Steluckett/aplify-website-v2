"use client";

import { animated, useSprings } from "@react-spring/web";
import { ArrowRight, Banknote, Clock, MapPin, Sparkles } from "lucide-react";

import { crispFoundScene as work } from "@/data/content/crisp";
import { foundClean, foundHero } from "@/data/content/crisp-found";

import { ICON_STROKE } from "../primitives";
import { loose, TINT, useTake } from "../use-take";

/**
 * Cleaned up once, as one wide scene in two halves (Stephen, 18 Dec 2026:
 * the before-and-after panel felt old beside the rest).
 *
 *   left, black   the job as the ATS sent it: a record written for a
 *                 database, in mono, with a wall of text under it
 *   right, white  the same job as a person will read it, building itself
 *
 * Aplify Intelligence reads down the left a line at a time, and each line
 * it reads arrives on the right as what it became: the title, then pay,
 * place and hours, then a summary written for the job card (it opens on
 * the job title and says what the job asks for), then the description
 * given headings. Every value on the right can be traced to
 * the left.
 *
 * Arrivals are springs; the reading line is a discrete state on token
 * timing. Reduced motion shows the finished job.
 */

const { clean } = foundHero;
const PAIRS = clean.pairs;
const SUMMARY = foundClean.summary;
const PARTS = SUMMARY.length;
/* Steps: 1 to 4 read a field each, then the summary a part at a time, then the description, then done. */
const SUMMARY_FROM = PAIRS.length + 1;
const DESCRIBED = SUMMARY_FROM + PARTS;
const DONE = DESCRIBED + 1;

type Frame = { step: number; ms: number };
const FRAMES: readonly Frame[] = [
  { step: 0, ms: 1300 },
  ...PAIRS.map((_, i) => ({ step: i + 1, ms: 850 })),
  ...Array.from({ length: PARTS }, (_, i) => ({ step: SUMMARY_FROM + i, ms: 650 })),
  { step: DESCRIBED, ms: 1100 },
  { step: DONE, ms: 4200 },
];
const STILL = FRAMES.length - 1;

const FACT_ICONS = [Banknote, MapPin, Clock];
/** The wall of description the ATS sends: no headings, no breaks. Widths only. */
const WALL = ["w-full", "w-11/12", "w-full", "w-4/5", "w-full", "w-2/3"];

export const CleanScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  const reading = step >= 1 && step < DONE;
  /* What has arrived on the right: the title, three facts, the summary, the description, the button. */
  const shown = [step >= 1, step >= 2, step >= 3, step >= 4, step >= SUMMARY_FROM, step >= DESCRIBED, step >= DONE];
  const arrive = useSprings(
    shown.length,
    shown.map((on) => ({ opacity: on ? 1 : 0, y: on ? 0 : 14, immediate: reduced })),
  );
  const parts = Math.max(0, Math.min(PARTS, step - SUMMARY_FROM + 1));

  return (
    <div
      ref={ref}
      role="img"
      aria-label={clean.label}
      className="grid w-full overflow-hidden rounded-crisp-stage border border-crisp-rule lg:grid-cols-2"
    >
      {/* As the ATS sent it. */}
      <div aria-hidden className="flex min-w-0 flex-col bg-crisp-night p-6 text-crisp-ground md:p-12 lg:min-h-136">
        <p className="text-crisp-small font-medium text-crisp-ground/60">{loose(work.before)}</p>
        <ul className="mt-6 flex flex-col gap-2">
          {PAIRS.map((p, i) => {
            const now = step === i + 1;
            const read = step > i + 1;
            return (
              <li
                key={p.field}
                className={`flex items-center gap-4 rounded-crisp-small border px-4 py-3.5 font-mono text-crisp-small ${TINT} ${now ? "border-crisp-accent-light bg-crisp-ground/10 text-crisp-ground" : read ? "border-transparent bg-crisp-ground/5 text-crisp-ground/40" : "border-transparent bg-crisp-ground/5 text-crisp-ground/70"}`}
              >
                <span className="w-12 shrink-0 text-crisp-ground/40">{p.field.toUpperCase()}</span>
                <span className="min-w-0 max-sm:break-words sm:truncate">{p.raw}</span>
              </li>
            );
          })}
        </ul>
        {/* A phone gets the four fields alone: with the wall of text the
            record was a screen tall and had scrolled away before the tidied
            job arrived beneath it. */}
        <div
          className={`mt-2 flex flex-1 flex-col gap-2.5 rounded-crisp-small border px-4 py-4 max-sm:hidden ${TINT} ${step >= SUMMARY_FROM && step < DONE ? "border-crisp-accent-light bg-crisp-ground/10" : "border-transparent bg-crisp-ground/5"}`}
        >
          {WALL.slice(0, 3).map((w, i) => (
            <span key={i} className={`block h-2 rounded-full bg-crisp-ground/20 ${w}`} />
          ))}
          {/* The two lines the summary's duties and requirement come from. */}
          {foundClean.raw.map((line) => (
            <span key={line} className="truncate font-mono text-crisp-small text-crisp-ground/70">
              {line}
            </span>
          ))}
          {WALL.slice(3).map((w, i) => (
            <span key={i} className={`block h-2 rounded-full bg-crisp-ground/20 ${w}`} />
          ))}
        </div>
      </div>

      {/* As a person reads it. */}
      <div aria-hidden className="relative flex min-w-0 flex-col bg-crisp-surface p-6 md:p-12 lg:min-h-136">
        <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-crisp-small font-medium text-crisp-muted">
          {loose(clean.toLabel)}
          <span className={`flex items-center gap-2 rounded-full px-3 py-1.5 ${TINT} ${reading ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-band text-crisp-ink"}`}>
            <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
            {loose(reading ? work.working : work.by)}
          </span>
        </p>

        <animated.p style={arrive[0]} className="mt-8 text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">
          {loose(PAIRS[0].clean)}
        </animated.p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {PAIRS.slice(1).map((p, i) => {
            const Icon = FACT_ICONS[i];
            return (
              <animated.li
                key={p.field}
                style={arrive[i + 1]}
                className="flex items-center gap-2 rounded-full bg-crisp-band px-3.5 py-2 text-crisp-ui font-medium text-crisp-ink"
              >
                <Icon strokeWidth={ICON_STROKE} className="size-4 text-crisp-accent" />
                {loose(p.clean)}
              </animated.li>
            );
          })}
        </ul>

        <animated.div style={arrive[4]} className="mt-7 border-t border-crisp-rule pt-6">
          <p className="text-crisp-label font-medium text-crisp-muted">{loose(work.summary.label)}</p>
          {/* The whole summary holds its place, unseen, so the card is its
              full height from the start and never grows as the words come. */}
          <p className="mt-2 grid text-crisp-body leading-crisp-body text-crisp-ink">
            <span className="invisible col-start-1 row-start-1">{SUMMARY.map(loose).join(" ")}</span>
            <span className="col-start-1 row-start-1">{SUMMARY.slice(0, parts).map(loose).join(" ")}</span>
          </p>
        </animated.div>

        <animated.div style={arrive[5]} className="mt-6 grid grid-cols-2 gap-5 border-t border-crisp-rule pt-6">
          {work.description.headings.map((h) => (
            <div key={h}>
              <p className="text-crisp-ui font-medium text-crisp-ink">{loose(h)}</p>
              <span className="mt-3 flex flex-col gap-2">
                <span className="block h-2 w-full rounded-full bg-crisp-wash-strong" />
                <span className="block h-2 w-5/6 rounded-full bg-crisp-wash-strong" />
                <span className="block h-2 w-2/3 rounded-full bg-crisp-wash-strong" />
              </span>
            </div>
          ))}
        </animated.div>

        <animated.p
          style={arrive[6]}
          className="mt-8 flex items-center gap-2 self-start rounded-full bg-crisp-action px-6 py-3 text-crisp-button font-medium text-crisp-action-ink"
        >
          {loose(work.result.apply)}
          <ArrowRight strokeWidth={ICON_STROKE} className="size-4" />
        </animated.p>
      </div>
    </div>
  );
};
