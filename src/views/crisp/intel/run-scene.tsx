"use client";

import { animated, useSprings } from "@react-spring/web";
import { Check } from "lucide-react";

import { intelRun } from "@/data/content/crisp-intel";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * How it runs, drawn as a week in one job's life (it was a table).
 *
 * Across the top, three moments on a line. Under them, the job's nine
 * parts as chips. Monday night the job arrives and the chips fill, one
 * after another. On Wednesday the pay changes in the ATS: that one chip is
 * marked, in orange. That night only it is redone; the count says the
 * other eight were left alone.
 *
 * The chips filling is discrete state on token timing; the lines under
 * them arrive on springs. Reduced motion shows the last moment.
 */

const { moments, parts, changed } = intelRun;
const FILLED = parts.length; // every chip filled
const CHANGED = FILLED + 1;
const REDONE = FILLED + 2;

const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1100 },
  ...parts.map((_, i) => ({ step: i + 1, ms: i === parts.length - 1 ? 1500 : 170 })),
  { step: CHANGED, ms: 1900 },
  { step: REDONE, ms: 4800 },
];
const STILL = FRAMES.length - 1;

export const RunScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  const moment = step >= REDONE ? 2 : step >= CHANGED ? 1 : 0;
  const notes = useSprings(
    moments.length,
    moments.map((_, i) => ({ opacity: moment >= i ? 1 : 0.35, immediate: reduced })),
  );

  return (
    <SceneFrame sceneRef={ref} label={intelRun.label} size="" pad="p-6 md:p-12" still={reduced}>
      <ol className="grid gap-6 md:grid-cols-3 md:gap-0">
        {moments.map((m, i) => (
          <animated.li key={m.when} style={notes[i]} className="relative md:pr-8">
            <div className="flex items-center gap-4">
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-full text-crisp-small font-medium ${TINT} ${moment === i ? "bg-crisp-accent text-crisp-action-ink" : moment > i ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-band text-crisp-muted"}`}
              >
                {i + 1}
              </span>
              {i < moments.length - 1 ? <span className="hidden h-px flex-1 bg-crisp-rule md:block" /> : null}
            </div>
            <p className="mt-5 text-crisp-small font-medium text-crisp-muted">{loose(m.when)}</p>
            <p className="mt-1 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(m.what)}</p>
            <p className="mt-2 text-crisp-ui text-crisp-muted">{loose(m.note)}</p>
          </animated.li>
        ))}
      </ol>

      <ul className="mt-10 flex flex-wrap gap-2 border-t border-crisp-rule pt-8">
        {parts.map((part, i) => {
          const filled = step > i;
          const flagged = i === changed && step === CHANGED;
          const again = i === changed && step >= REDONE;
          return (
            <li
              key={part}
              className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-crisp-ui font-medium ${TINT} ${flagged ? "border-crisp-highlight bg-crisp-surface text-crisp-ink" : again ? "border-crisp-accent bg-crisp-accent text-crisp-action-ink" : filled ? "border-transparent bg-crisp-accent-wash text-crisp-accent" : "border-transparent bg-crisp-band text-crisp-muted"}`}
            >
              {flagged ? (
                <i className="block size-1.5 rounded-full bg-crisp-highlight" />
              ) : (
                <Check strokeWidth={2} className={`size-4 ${TINT} ${filled ? "" : "opacity-0"}`} />
              )}
              {loose(part)}
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-crisp-small text-crisp-muted">{loose(intelRun.kept)}</p>
    </SceneFrame>
  );
};
