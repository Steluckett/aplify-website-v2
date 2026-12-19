"use client";

import { animated, useSprings } from "@react-spring/web";
import { Bus, MapPin } from "lucide-react";

import { intelPlace } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { Caret, SceneFrame } from "../scene-frame";
import { loose, TINT, typing, useTake } from "../use-take";

/**
 * Place and region, on the black. The address is typed as the feed holds
 * it. Looked up by its name, a pin lands far away; then the postcode is
 * checked and the job is put where it really is, the wrong pin fading with
 * the distance it was out by. Underneath, three spellings of one region
 * close into one, and with a real pin a travel time can be given.
 *
 * The map is a drawing of roads, not a map of anywhere. Reduced motion
 * shows the job in its right place.
 */

const { scene } = intelPlace;
const TYPED = typing(scene.raw, 3);

type Frame = { typed: number; step: number; ms: number };
const FRAMES: readonly Frame[] = [
  ...TYPED.map((_, i) => ({ typed: i, step: 0, ms: 55 })),
  { typed: TYPED.length - 1, step: 1, ms: 1700 }, // the wrong pin
  { typed: TYPED.length - 1, step: 2, ms: 1500 }, // the right pin
  { typed: TYPED.length - 1, step: 3, ms: 1300 }, // three spellings
  { typed: TYPED.length - 1, step: 4, ms: 1200 }, // one region
  { typed: TYPED.length - 1, step: 5, ms: 4400 }, // the travel time
];
const STILL = FRAMES.length - 1;

/** Roads, as lines across a square the map is stretched over. */
const ROADS = ["M0 30 C25 26 45 40 100 34", "M0 72 C30 64 60 78 100 66", "M22 0 C26 30 18 60 28 100", "M70 0 C64 34 76 62 68 100", "M0 52 L100 48"];

export const PlaceScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { typed, step } = FRAMES[index];
  const on = [step >= 1, step >= 2, step >= 3, step >= 4, step >= 5];
  const arrive = useSprings(
    on.length,
    on.map((shown) => ({ opacity: shown ? 1 : 0, y: shown ? 0 : 12, immediate: reduced })),
  );

  return (
    <SceneFrame sceneRef={ref} label={scene.label} dark size="min-h-148 lg:min-h-crisp-stage-tall" still={reduced}>
      <p className="rounded-crisp-small bg-crisp-ground/10 px-4 py-3 font-mono text-crisp-small text-crisp-ground">
        {TYPED[typed]}
        {step === 0 ? <Caret dark /> : null}
      </p>

      <div className="relative mt-4 min-h-64 flex-1 overflow-hidden rounded-crisp-small bg-crisp-night-raised">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {ROADS.map((d) => (
            <path key={d} d={d} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          ))}
          {/* How far out the name put it. */}
          <line
            x1={20}
            y1={24}
            x2={68}
            y2={66}
            stroke="currentColor"
            strokeOpacity={step >= 2 ? 0.35 : 0}
            strokeWidth={1}
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
            className={TINT}
          />
        </svg>

        {/* Where the name put it. */}
        <div className="absolute -translate-x-3 -translate-y-full" style={{ left: "20%", top: "24%" }}>
        <animated.div style={arrive[0]}>
          <div className={`flex items-start gap-2 ${TINT} ${step >= 2 ? "opacity-45" : ""}`}>
            <MapPin strokeWidth={ICON_STROKE} className="size-6 shrink-0" />
            <p className="text-crisp-small">
              <span className={`block font-medium ${step >= 2 ? "line-through" : ""}`}>{loose(scene.wrong.name)}</span>
              <span className="block text-crisp-ground/60">{loose(step >= 2 ? scene.wrong.miles : scene.wrong.note)}</span>
            </p>
          </div>
        </animated.div>
        </div>

        {/* Where the postcode puts it. */}
        <div className="absolute -translate-x-3 -translate-y-full" style={{ left: "68%", top: "66%" }}>
        <animated.div style={arrive[1]}>
          <div className="flex items-start gap-2 text-crisp-accent-light">
            {/* The one orange mark: the pin in the right place. */}
            <MapPin strokeWidth={ICON_STROKE} className="size-6 shrink-0 text-crisp-highlight" />
            <p className="text-crisp-small">
              <span className="block font-medium text-crisp-ground">{loose(scene.right.name)}</span>
              <span className="block">{loose(scene.right.note)}</span>
            </p>
          </div>
        </animated.div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <animated.div style={arrive[2]} className="rounded-crisp-small bg-crisp-ground/10 px-4 py-3.5">
          <p className="text-crisp-label font-medium text-crisp-ground/60">{loose(scene.region.label)}</p>
          {/* Both states hold the same space, so the card never changes height. */}
          <p className="mt-2 grid text-crisp-small">
            <span className={`col-start-1 row-start-1 flex flex-wrap gap-1.5 font-mono ${TINT} ${step >= 4 ? "opacity-0" : ""}`}>
              {scene.region.spellings.map((sp) => (
                <span key={sp} className="rounded-full bg-crisp-ground/10 px-2 py-1">
                  {sp}
                </span>
              ))}
            </span>
            <span className={`col-start-1 row-start-1 self-center text-crisp-ui font-medium ${TINT} ${step >= 4 ? "" : "opacity-0"}`}>
              {loose(scene.region.clean)}
            </span>
          </p>
        </animated.div>
        <animated.div style={arrive[4]} className="flex items-center gap-3 rounded-crisp-small bg-crisp-ground/10 px-4 py-3.5">
          <Bus strokeWidth={ICON_STROKE} className="size-5 shrink-0 text-crisp-accent-light" />
          <p className="text-crisp-small">
            <span className="block text-crisp-ui font-medium">{loose(scene.travel)}</span>
            <span className="block text-crisp-ground/60">{loose(scene.travelLabel)}</span>
          </p>
        </animated.div>
      </div>
    </SceneFrame>
  );
};
