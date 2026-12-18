"use client";

import { animated, useSprings } from "@react-spring/web";

import { platformDash } from "@/data/content/crisp-platform";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * What came in today, as a dark scene.
 *
 *   1. The four headline figures run up.
 *   2. Push in on one person: their history arrives an event at a time,
 *      from applying to a note from the hiring manager.
 *
 * The figures and the events are springs. The person is invented.
 */

const { glance } = platformDash;
const EVENTS = glance.timeline.length;
type Frame = { counted?: boolean; events: number; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { events: 0, ms: 700 },
  { counted: true, events: 0, ms: 1900 },
  ...Array.from({ length: EVENTS }, (_, i) => ({ counted: true, events: i + 1, close: true, ms: 800 })),
  { counted: true, events: EVENTS, ms: 3600 },
];
const STILL = FRAMES.length - 1;

export const GlanceScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const counts = useSprings(
    glance.tiles.length,
    glance.tiles.map((t) => ({ v: f.counted ? Number(t.value) : 0, immediate: reduced, config: { tension: 70, friction: 22 } })),
  );
  const events = useSprings(
    EVENTS,
    glance.timeline.map((_, i) => ({ opacity: f.events > i ? 1 : 0, y: f.events > i ? 0 : 12, immediate: reduced })),
  );
  return (
    <SceneFrame sceneRef={ref} label={glance.label} dark zoom={f.close ? 1.35 : 1} origin="origin-[0%_82%]" still={reduced}>
      <dl className="grid shrink-0 grid-cols-2 gap-3">
        {glance.tiles.map((t, i) => (
          <div key={t.label} className="rounded-crisp-card bg-crisp-ground/5 p-5">
            <animated.dd
              className={`text-crisp-statement leading-crisp-display tracking-crisp-display tabular-nums ${i === 3 ? "text-crisp-outcome-light" : i === 0 ? "text-crisp-accent-light" : ""}`}
            >
              {counts[i].v.to((n) => Math.round(n))}
            </animated.dd>
            <dt className="mt-1 text-crisp-small text-crisp-ground/60">{loose(t.label)}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-auto pt-6">
        <p className="flex items-center justify-between gap-4 border-b border-crisp-ground/15 pb-4">
          <span className="text-crisp-title leading-crisp-title tracking-crisp-title">{loose(glance.person)}</span>
          <span className={`shrink-0 rounded-full px-3 py-1.5 text-crisp-small font-medium ${TINT} ${f.events ? "bg-crisp-accent-light text-crisp-ink" : "bg-crisp-ground/10 text-crisp-ground/60"}`}>
            {loose(glance.applied)}
          </span>
        </p>
        <ol>
          {events.map((style, i) => (
            <animated.li key={glance.timeline[i].what} style={style} className="flex items-center justify-between gap-4 border-b border-crisp-ground/10 py-3.5 text-crisp-ui">
              <span className="min-w-0 truncate">{loose(glance.timeline[i].what)}</span>
              <span className="shrink-0 text-crisp-small text-crisp-ground/60">{glance.timeline[i].when}</span>
            </animated.li>
          ))}
        </ol>
      </div>
    </SceneFrame>
  );
};
