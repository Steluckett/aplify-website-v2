"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";

import { talentRecords } from "@/data/content/crisp-talent";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * One person's record, as a scene: a single timeline that their
 * application and their talent pool membership both live on. Events
 * arrive in the order they happened while the line runs down to meet
 * them; the last one, joining the pool, is the point.
 */

const { record } = talentRecords;
const N = record.events.length;
const FRAMES: readonly { n: number; ms: number }[] = [
  { n: 0, ms: 900 },
  ...Array.from({ length: N }, (_, i) => ({ n: i + 1, ms: i === N - 1 ? 4000 : 850 })),
];

export const RecordScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, FRAMES.length - 1);
  const n = FRAMES[index].n;
  const line = useSpring({ h: Math.max(0, n - 1) / (N - 1), immediate: reduced, config: { tension: 70, friction: 22 } });
  const events = useSprings(
    N,
    record.events.map((_, i) => ({ opacity: n > i ? 1 : 0, x: n > i ? 0 : 14, immediate: reduced })),
  );
  const joined = n === N;
  return (
    <SceneFrame sceneRef={ref} label={record.label} still={reduced} className="justify-center">
      <p className="flex items-center justify-between gap-4">
        <span className="flex min-w-0 items-center gap-4">
          <i className="grid size-12 shrink-0 place-items-center rounded-full bg-crisp-band text-crisp-ui font-medium text-crisp-ink not-italic">{record.initials}</i>
          <span className="min-w-0">
            <span className="block truncate text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(record.name)}</span>
            <span className="block truncate text-crisp-small text-crisp-muted">{loose(record.line)}</span>
          </span>
        </span>
        <span className={`shrink-0 rounded-full bg-crisp-accent-wash px-3 py-1.5 text-crisp-label font-medium text-crisp-accent max-sm:hidden ${TINT} ${joined ? "" : "opacity-0"}`}>
          {loose(record.pool)}
        </span>
      </p>

      <div className="relative mt-9">
        <i className="absolute top-2 bottom-8 left-1.25 block w-px bg-crisp-rule" />
        <animated.i className="absolute top-2 bottom-8 left-1.25 block w-px origin-top bg-crisp-ink" style={{ scaleY: line.h }} />
        <ol className="flex flex-col gap-6">
          {record.events.map((e, i) => {
            const last = i === N - 1;
            return (
              <animated.li key={e.when} style={events[i]} className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 pl-8">
                <i className={`absolute top-1.5 left-0 block size-2.75 rounded-full ${last ? "bg-crisp-highlight" : "bg-crisp-ink"}`} />
                <span className="w-18 pt-0.5 text-crisp-small text-crisp-muted tabular-nums">{e.when}</span>
                <span>
                  <span className={`block text-crisp-button font-medium ${last ? "text-crisp-accent" : "text-crisp-ink"}`}>{loose(e.title)}</span>
                  <span className="mt-0.5 block text-crisp-ui leading-crisp-body text-crisp-muted">{loose(e.text)}</span>
                </span>
              </animated.li>
            );
          })}
        </ol>
      </div>
    </SceneFrame>
  );
};
