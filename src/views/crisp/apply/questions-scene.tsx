"use client";

import { animated, useSpring } from "@react-spring/web";
import { Check } from "lucide-react";

import { applyChanges } from "@/data/content/crisp-apply";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Questions first, as a scene: the application's opening, on a phone-width
 * form. Forms stay white.
 *
 *   1. Two questions, each answered yes, and each steps aside.
 *   2. The third: a full driving licence. The answer is no. (No push in
 *      here: it crowded the buttons against the card's edge.)
 *   3. A kind no, there and then, before anything has been filled in.
 */

const { scene } = applyChanges;
const QUESTIONS = [...scene.asked, scene.question];
const LAST = QUESTIONS.length - 1;
type Frame = { q: number; picked?: boolean; result?: boolean; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { q: 0, ms: 1300 },
  { q: 0, picked: true, ms: 650 },
  { q: 1, ms: 1100 },
  { q: 1, picked: true, ms: 650 },
  { q: 2, close: true, ms: 1500 },
  { q: 2, picked: true, close: true, ms: 900 },
  { q: 2, picked: true, result: true, ms: 4200 },
];
const STILL = FRAMES.length - 1;

export const QuestionsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const result = useSpring({ v: f.result ? 1 : 0, immediate: reduced });
  /* On the last question the answer is no; on the others, yes. */
  const pick = f.q === LAST ? 1 : 0;
  return (
    <SceneFrame sceneRef={ref} label={scene.label} zoom={1} still={reduced}>
      <p className="shrink-0 text-crisp-small text-crisp-muted">{loose(scene.context)}</p>

      <ul className="mt-5 flex shrink-0 flex-col gap-2">
        {scene.asked.map((q, i) => (
          <li
            key={q}
            className={`flex items-center justify-between gap-4 rounded-crisp-small bg-crisp-band px-4 py-3 text-crisp-small ${TINT} ${f.q > i ? "" : "opacity-0"}`}
          >
            <span className="min-w-0 truncate text-crisp-muted">{loose(q)}</span>
            <span className="flex shrink-0 items-center gap-1.5 font-medium text-crisp-ink">
              <Check strokeWidth={2.5} className="size-3.5 text-crisp-accent" />
              {scene.yes}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-7 shrink-0">
        <p key={f.q} className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">
          {loose(QUESTIONS[f.q])}
        </p>
        <p className="mt-6 grid grid-cols-2 gap-3">
          {[scene.yes, scene.no].map((a, i) => (
            <span
              key={a}
              className={`rounded-full border py-3.5 text-center text-crisp-button font-medium ${TINT} ${f.picked && i === pick ? "border-crisp-ink bg-crisp-ink text-crisp-ground" : "border-crisp-rule text-crisp-ink"}`}
            >
              {a}
            </span>
          ))}
        </p>
      </div>

      <animated.div
        className="mt-auto rounded-crisp-card bg-crisp-outcome-wash p-5 md:p-6"
        style={{ opacity: result.v, y: result.v.to((v) => (1 - v) * 24) }}
      >
        <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(scene.title)}</p>
        <p className="mt-2 text-crisp-ui leading-crisp-body text-crisp-muted">{loose(scene.body)}</p>
        <p className="mt-4 text-crisp-small font-medium text-crisp-outcome">{loose(scene.foot)}</p>
      </animated.div>
    </SceneFrame>
  );
};
