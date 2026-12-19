"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { Sparkles } from "lucide-react";

import { intelHero } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * The hero's scene: one job, read down field by field. Each row holds what
 * the feed sent, in mono, and what it became beside it. Aplify Intelligence
 * reads a row, the row lights, and its tidied value arrives; the count at
 * the foot keeps score. Nine rows, because the point of the page is how far
 * down a job this goes.
 *
 * Arrivals are springs; the reading light is a discrete state on token
 * timing. Reduced motion shows the finished job.
 */

const FIELDS = intelHero.fields;
const DONE = FIELDS.length + 1;

const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1300 },
  ...FIELDS.map((_, i) => ({ step: i + 1, ms: 640 })),
  { step: DONE, ms: 4600 },
];
const STILL = FRAMES.length - 1;

export const FieldsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  const working = step >= 1 && step < DONE;
  const fixed = Math.min(FIELDS.length, step);
  const bar = useSpring({ p: fixed / FIELDS.length, immediate: reduced, config: { tension: 170, friction: 26 } });
  const arrive = useSprings(
    FIELDS.length,
    FIELDS.map((_, i) => ({ opacity: step > i ? 1 : 0, y: step > i ? 0 : 10, immediate: reduced })),
  );

  return (
    <SceneFrame sceneRef={ref} label={intelHero.label} size="" pad="p-5 md:p-10" still={reduced}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p className="hidden grid-cols-12 gap-x-4 border border-transparent px-4 text-crisp-small font-medium text-crisp-muted md:grid md:flex-1">
          <span className="col-span-9 col-start-4 md:col-span-5 md:col-start-3">{loose(intelHero.from)}</span>
          <span className="hidden md:col-span-5 md:block">{loose(intelHero.to)}</span>
        </p>
        <p
          className={`ml-auto flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-crisp-small font-medium ${TINT} ${working ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-band text-crisp-ink"}`}
        >
          <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
          {loose(step === DONE ? intelHero.done : intelHero.working)}
        </p>
      </div>

      <ul className="mt-5 flex flex-col">
        {FIELDS.map((f, i) => {
          const now = step === i + 1;
          const read = step > i + 1;
          return (
            <li
              key={f.field}
              className={`grid grid-cols-12 items-center gap-x-4 gap-y-1 rounded-crisp-small border px-3 py-3 md:px-4 ${TINT} ${now ? "border-crisp-accent bg-crisp-accent-wash" : "border-transparent"}`}
            >
              <span className="col-span-3 text-crisp-small text-crisp-muted md:col-span-2">{loose(f.field)}</span>
              <span
                className={`col-span-9 min-w-0 truncate text-crisp-small md:col-span-5 ${TINT} ${"missing" in f ? "text-crisp-muted" : "font-mono"} ${read ? "text-crisp-muted/60" : "missing" in f ? "" : "text-crisp-ink"}`}
              >
                {loose(f.raw)}
              </span>
              <animated.span
                style={arrive[i]}
                className="col-span-9 col-start-4 min-w-0 text-crisp-ui font-medium text-crisp-ink md:col-span-5 md:col-start-8"
              >
                {loose(f.clean)}
              </animated.span>
            </li>
          );
        })}
      </ul>

      <p className="mt-5 flex items-center gap-3 border-t border-crisp-rule pt-5 text-crisp-small text-crisp-muted">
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
    </SceneFrame>
  );
};
