"use client";

import { Check, X } from "lucide-react";

import { foundGoogle } from "@/data/content/crisp-found";

import { Marks } from "../marks";
import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * What Google reads on a job page, as a scene: six facts, as the ATS
 * leaves them, put right one at a time.
 *
 *   1. The facts as they are inside the ATS: wrong, missing or out of date.
 *   2. Push in: each is replaced in turn by what Aplify sends.
 *   3. Pull back: all six right, and labelled for Google for Jobs.
 */

const { check } = foundGoogle;
const N = check.rows.length;
type Frame = { fixed: number; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { fixed: 0, ms: 1700 },
  ...Array.from({ length: N }, (_, i) => ({ fixed: i + 1, close: true, ms: i === N - 1 ? 900 : 560 })),
  { fixed: N, ms: 3800 },
];
const STILL = FRAMES.length - 1;

export const CheckScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const done = f.fixed === N;
  return (
    <SceneFrame sceneRef={ref} label={check.label} pad="" zoom={f.close ? 1.3 : 1} origin="origin-[0%_52%]" still={reduced}>
      <div className="flex shrink-0 items-center gap-3 border-b border-crisp-rule px-5 py-4 md:px-10">
        <Marks names={["google"]} />
        <p className="text-crisp-button font-medium text-crisp-ink">{loose(check.title)}</p>
      </div>
      <ul className="flex min-h-0 flex-1 flex-col justify-center px-5 md:px-10">
        {check.rows.map((r, i) => {
          const on = f.fixed > i;
          return (
            <li key={r.field} className="grid grid-cols-[--spacing(26)_minmax(0,1fr)] items-center gap-4 border-b border-crisp-rule py-4 md:grid-cols-[--spacing(32)_minmax(0,1fr)]">
              <span className="text-crisp-small text-crisp-muted">{loose(r.field)}</span>
              <span className={`flex min-w-0 items-center gap-2.5 text-crisp-button ${TINT} ${on ? "font-medium text-crisp-ink" : "font-mono text-crisp-muted"}`}>
                <span className={`grid size-6 shrink-0 place-items-center rounded-full ${TINT} ${on ? "bg-crisp-outcome text-crisp-ground" : "bg-crisp-band text-crisp-muted"}`}>
                  {on ? <Check strokeWidth={ICON_STROKE} className="size-3.5" /> : <X strokeWidth={ICON_STROKE} className="size-3.5" />}
                </span>
                <span className="min-w-0 sm:truncate">{loose(on ? r.after : r.before)}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p
        className={`flex shrink-0 items-center gap-2.5 px-5 py-4 text-crisp-small font-medium md:px-10 ${TINT} ${done ? "bg-crisp-outcome-wash text-crisp-outcome" : "bg-crisp-band text-crisp-muted"}`}
      >
        {done ? <Check strokeWidth={ICON_STROKE} className="size-4" /> : null}
        {loose(done ? check.foot : check.before)}
      </p>
    </SceneFrame>
  );
};
