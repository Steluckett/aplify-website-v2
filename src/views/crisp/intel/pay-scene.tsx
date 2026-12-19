"use client";

import { animated, useSprings } from "@react-spring/web";
import { ArrowRight } from "lucide-react";

import { intelPay } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Pay: what five recruiters typed, down the left in mono, and the one way
 * it is shown, arriving on the right a row at a time. The last row has no
 * figure in it, so what arrives is "Not shown": the only orange mark here,
 * because it is the rule that matters most. Then the line under them all.
 *
 * Reduced motion shows every row resolved.
 */

const ROWS = intelPay.rows;
const DONE = ROWS.length + 1;

const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1200 },
  ...ROWS.map((_, i) => ({ step: i + 1, ms: 900 })),
  { step: DONE, ms: 4200 },
];
const STILL = FRAMES.length - 1;

export const PayScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  const arrive = useSprings(
    ROWS.length + 1,
    [...ROWS, null].map((_, i) => ({ opacity: step > i ? 1 : 0, y: step > i ? 0 : 12, immediate: reduced })),
  );

  return (
    <SceneFrame sceneRef={ref} label={intelPay.label} size="lg:min-h-crisp-stage" still={reduced}>
      <p className="grid grid-cols-2 gap-x-6 text-crisp-small font-medium text-crisp-muted">
        <span>{loose(intelPay.from)}</span>
        <span className="pl-8">{loose(intelPay.to)}</span>
      </p>

      <ul className="mt-4 flex flex-1 flex-col justify-center">
        {ROWS.map((r, i) => {
          const now = step === i + 1;
          const none = i === ROWS.length - 1;
          return (
            <li key={r.raw} className="grid grid-cols-2 items-center gap-x-6 border-t border-crisp-rule py-4 md:py-5">
              <span
                className={`min-w-0 truncate rounded-crisp-small border px-3 py-2 font-mono text-crisp-small ${TINT} ${now ? "border-crisp-accent bg-crisp-accent-wash text-crisp-ink" : step > i ? "border-transparent bg-crisp-band text-crisp-muted" : "border-transparent bg-crisp-band text-crisp-ink"}`}
              >
                {r.raw}
              </span>
              <animated.span style={arrive[i]} className="flex min-w-0 items-center gap-3">
                <ArrowRight strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
                {none ? (
                  <span className="flex items-center gap-2 text-crisp-ui text-crisp-muted">
                    <i className="block size-1.5 rounded-full bg-crisp-highlight" />
                    {loose(r.clean)}
                  </span>
                ) : (
                  <span className="text-crisp-body font-medium text-crisp-ink">{loose(r.clean)}</span>
                )}
              </animated.span>
            </li>
          );
        })}
      </ul>

      <animated.p style={arrive[ROWS.length]} className="border-t border-crisp-rule pt-5 text-crisp-small text-crisp-muted">
        {loose(intelPay.foot)}
      </animated.p>
    </SceneFrame>
  );
};
