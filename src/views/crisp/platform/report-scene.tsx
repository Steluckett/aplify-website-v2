"use client";

import { animated, useSprings } from "@react-spring/web";

import { platformCandidates } from "@/data/content/crisp-platform";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Where each applicant came from, as a scene: the channels a recruiter
 * recognises, each bar growing in turn, largest first. The camera pushes
 * in while they grow and pulls back for the whole picture.
 *
 * The bars are shares of one invented week, not a claim about any client.
 */

const { sources } = platformCandidates;
const N = sources.bars.length;
type Frame = { n: number; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { n: 0, ms: 900 },
  ...Array.from({ length: N }, (_, i) => ({ n: i + 1, close: i < 3, ms: 620 })),
  { n: N, ms: 3800 },
];
const STILL = FRAMES.length - 1;

export const ReportScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const bars = useSprings(
    N,
    sources.bars.map((b, i) => ({ w: f.n > i ? b.share / 100 : 0, immediate: reduced, config: { tension: 70, friction: 22 } })),
  );
  return (
    <SceneFrame sceneRef={ref} label={sources.label} zoom={f.close ? 1.3 : 1} origin="origin-[0%_34%]" still={reduced} className="justify-center">
      <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(sources.title)}</p>
      <ul className="mt-8 flex flex-col gap-6">
        {sources.bars.map((b, i) => (
          <li key={b.label}>
            <span className={`text-crisp-button ${TINT} ${f.n > i ? "font-medium text-crisp-ink" : "text-crisp-muted"}`}>{loose(b.label)}</span>
            <span className="mt-2 block h-3 overflow-hidden rounded-full bg-crisp-band">
              <animated.span
                className={`block h-full origin-left rounded-full ${i === 0 ? "bg-crisp-accent" : i === 4 ? "bg-crisp-highlight" : "bg-crisp-ink"}`}
                style={{ scaleX: bars[i].w }}
              />
            </span>
          </li>
        ))}
      </ul>
    </SceneFrame>
  );
};
