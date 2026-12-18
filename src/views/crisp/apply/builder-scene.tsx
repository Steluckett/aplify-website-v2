"use client";

import { animated, useSprings } from "@react-spring/web";
import { CornerDownRight, GripVertical } from "lucide-react";

import { applyForm } from "@/data/content/crisp-apply";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, useTake } from "../use-take";

/**
 * Your form, as a scene: a form being built, not being filled in.
 *
 *   1. Fields are added one at a time.
 *   2. Push in: the yes or no question gets a follow-up that only shows
 *      after a yes. That is the point of the scene.
 *   3. Pull back: the CV and the consent box go on, and it is done.
 *
 * Each field is its own spring. Forms stay white.
 */

const { builder } = applyForm;
const N = builder.fields.length;
/** The follow-up: the field that only shows if it is needed. */
const FOLLOW = builder.fields.findIndex((f) => "when" in f);
type Frame = { n: number; close?: boolean; foot?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { n: 0, ms: 700 },
  ...Array.from({ length: FOLLOW }, (_, i) => ({ n: i + 1, ms: 620 })),
  { n: FOLLOW, close: true, ms: 900 },
  { n: FOLLOW + 1, close: true, ms: 2200 },
  ...Array.from({ length: N - FOLLOW - 1 }, (_, i) => ({ n: FOLLOW + 2 + i, ms: 620 })),
  { n: N, foot: true, ms: 3800 },
];
const STILL = FRAMES.length - 1;

export const BuilderScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const rows = useSprings(
    N,
    builder.fields.map((_, i) => ({
      opacity: f.n > i ? 1 : 0,
      y: f.n > i ? 0 : 14,
      immediate: reduced,
    })),
  );
  return (
    <SceneFrame sceneRef={ref} label={builder.label} pad="" zoom={f.close ? 1.4 : 1} origin="origin-[0%_52%]" still={reduced}>
      <p className="flex shrink-0 items-center justify-between gap-4 border-b border-crisp-rule px-5 py-4 text-crisp-ui md:px-10">
        <span className="font-medium text-crisp-ink">{loose(builder.title)}</span>
        <span className="text-crisp-small text-crisp-muted">{loose(builder.job)}</span>
      </p>
      <ul className="flex min-h-0 flex-1 flex-col gap-2.5 p-5 md:p-10">
        {rows.map((style, i) => {
          const field = builder.fields[i];
          const cond = "when" in field;
          return (
            <animated.li
              key={field.name}
              style={style}
              className={`flex items-center justify-between gap-4 rounded-crisp-small px-4 py-3.5 ${cond ? "ml-6 bg-crisp-accent-wash md:ml-10" : "bg-crisp-band"}`}
            >
              <span className="flex min-w-0 items-center gap-3">
                {cond ? (
                  <CornerDownRight strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-highlight" />
                ) : (
                  <GripVertical strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
                )}
                <span className="min-w-0">
                  <span className="block truncate text-crisp-ui font-medium text-crisp-ink">{loose(field.name)}</span>
                  {cond ? <span className="block text-crisp-small text-crisp-accent">{loose(field.when)}</span> : null}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-crisp-surface px-3 py-1 text-crisp-label font-medium text-crisp-muted">
                {loose(field.kind)}
              </span>
            </animated.li>
          );
        })}
        <li className={`mt-auto text-crisp-small font-medium text-crisp-accent ${f.foot ? "" : "invisible"}`}>{loose(builder.foot)}</li>
      </ul>
    </SceneFrame>
  );
};
