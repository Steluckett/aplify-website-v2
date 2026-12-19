"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { Sparkles } from "lucide-react";

import { intelHero } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { loose, TINT, useTake } from "../use-take";

/**
 * The hero's scene: one job, read down field by field, on one camera, as
 * Home's scenes are (Stephen, 19 Dec 2026: zoom and pan as each item is put
 * right, not all nine in a row from a distance).
 *
 *   1. wide: the whole job as it arrived, nine rows of what the feed held
 *   2. the camera pushes in on the first row and follows Aplify
 *      Intelligence down, a row at a time: the row lights, and what it
 *      became arrives beside it
 *   3. it pulls back: the whole job, tidied, and the count
 *
 * The camera and the arrivals are springs; the reading light is a discrete
 * state on token timing. Reduced motion shows the finished job, wide.
 */

const FIELDS = intelHero.fields;
const DONE = FIELDS.length + 1;

const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1500 },
  ...FIELDS.map((_, i) => ({ step: i + 1, ms: i === 0 ? 1400 : 1000 })),
  { step: DONE, ms: 4800 },
];
const STILL = FRAMES.length - 1;

/** How far the camera pushes in while it follows the rows. */
const CLOSE = 1.38;
/* Where the rows sit down the card, as shares of its height: the first
   row's middle, and the step from one row to the next. The camera centres
   on the row being read and stops at the card's top and foot. */
const FIRST = 0.17;
const STEP = 0.082;
const panFor = (row: number) => {
  const centred = (0.5 - CLOSE * (FIRST + row * STEP)) * 100;
  return Math.max((1 - CLOSE) * 100, Math.min(0, centred));
};

export const FieldsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  const close = step >= 1 && step < DONE;
  const fixed = Math.min(FIELDS.length, step);

  const camera = useSpring({
    scale: close ? CLOSE : 1,
    y: close ? panFor(step - 1) : 0,
    immediate: reduced,
    config: { tension: 120, friction: 26 },
  });
  const bar = useSpring({ p: fixed / FIELDS.length, immediate: reduced, config: { tension: 170, friction: 26 } });
  const arrive = useSprings(
    FIELDS.length,
    FIELDS.map((_, i) => ({ opacity: step > i ? 1 : 0, y: step > i ? 0 : 10, immediate: reduced })),
  );

  return (
    <div
      ref={ref}
      role="img"
      aria-label={intelHero.label}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <animated.div
        aria-hidden
        className="flex h-176 origin-top-left flex-col p-5 md:h-164 md:p-10"
        style={{ scale: camera.scale, y: camera.y.to((v) => `${v}%`) }}
      >
        <div className="flex items-center gap-4">
          <p className="hidden flex-1 grid-cols-12 gap-x-4 border border-transparent px-4 text-crisp-small font-medium text-crisp-muted md:grid">
            <span className="col-span-4 col-start-3">{loose(intelHero.from)}</span>
            <span className="col-span-6">{loose(intelHero.to)}</span>
          </p>
          <p
            className={`ml-auto flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-crisp-small font-medium ${TINT} ${close ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-band text-crisp-ink"}`}
          >
            <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
            {loose(step === DONE ? intelHero.done : intelHero.working)}
          </p>
        </div>

        <ul className="mt-4 flex flex-1 flex-col justify-between">
          {FIELDS.map((f, i) => {
            const now = step === i + 1;
            const read = step > i + 1;
            return (
              <li
                key={f.field}
                className={`grid grid-cols-12 items-center gap-x-4 gap-y-1 rounded-crisp-small border px-3 py-2.5 md:px-4 md:py-3 ${TINT} ${now ? "border-crisp-accent bg-crisp-accent-wash" : "border-transparent"}`}
              >
                <span className="col-span-3 text-crisp-small text-crisp-muted md:col-span-2">{loose(f.field)}</span>
                <span
                  className={`col-span-9 min-w-0 truncate text-crisp-small md:col-span-4 ${TINT} ${"missing" in f ? "text-crisp-muted" : "font-mono"} ${read ? "text-crisp-muted/60" : "missing" in f ? "" : "text-crisp-ink"}`}
                >
                  {loose(f.raw)}
                </span>
                <animated.span
                  style={arrive[i]}
                  className="col-span-9 col-start-4 min-w-0 text-crisp-ui font-medium text-crisp-ink md:col-span-6 md:col-start-7"
                >
                  {loose(f.clean)}
                </animated.span>
              </li>
            );
          })}
        </ul>

        <p className="mt-4 flex items-center gap-3 border-t border-crisp-rule pt-4 text-crisp-small text-crisp-muted">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-crisp-band">
            <animated.span
              className="block h-full origin-left rounded-full bg-crisp-accent"
              style={{ transform: bar.p.to((p) => `scaleX(${p})`) }}
            />
          </span>
          <span className="shrink-0 font-medium text-crisp-ink">
            {loose(intelHero.count.replace("{n}", String(fixed)).replace("{total}", String(FIELDS.length)))}
          </span>
        </p>
      </animated.div>
    </div>
  );
};
