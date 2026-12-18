"use client";

import { animated, useSprings } from "@react-spring/web";

import { foundImport } from "@/data/content/crisp-found";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Last night's import, as a dark scene.
 *
 *   1. The three counts run up: added, changed, removed.
 *   2. Push in on the list of changes as they arrive.
 *   3. The removed jobs are taken down from each place they were showing.
 *
 * The counts and the rows are springs. The jobs are invented.
 */

const { report } = foundImport;
const ROWS = report.changes.length;
type Frame = { counted?: boolean; rows: number; down: number; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { rows: 0, down: 0, ms: 700 },
  { counted: true, rows: 0, down: 0, ms: 1600 },
  ...Array.from({ length: ROWS }, (_, i) => ({ counted: true, rows: i + 1, down: 0, close: true, ms: 520 })),
  ...report.places.map((_, i) => ({ counted: true, rows: ROWS, down: i + 1, ms: i === report.places.length - 1 ? 3800 : 700 })),
];
const STILL = FRAMES.length - 1;

const CHIP = {
  Added: "bg-crisp-accent-light text-crisp-ink",
  Changed: "bg-crisp-ground/10 text-crisp-ground",
  Removed: "bg-crisp-outcome-light text-crisp-ink",
} as const;

export const ImportScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const counts = useSprings(
    report.rows.length,
    report.rows.map((r) => ({ v: f.counted ? Number(r.value) : 0, immediate: reduced, config: { tension: 70, friction: 22 } })),
  );
  const rows = useSprings(
    ROWS,
    report.changes.map((_, i) => ({ opacity: f.rows > i ? 1 : 0, y: f.rows > i ? 0 : 12, immediate: reduced })),
  );
  return (
    <SceneFrame sceneRef={ref} label={report.label} dark zoom={f.close ? 1.3 : 1} origin="origin-[0%_60%]" still={reduced}>
      <p className="shrink-0 text-crisp-small font-medium text-crisp-ground/60">{loose(report.title)}</p>
      <dl className="mt-5 grid shrink-0 grid-cols-3 gap-4">
        {report.rows.map((r, i) => (
          <div key={r.label}>
            <animated.dd
              className={`text-crisp-statement leading-crisp-display tracking-crisp-display tabular-nums ${i === 2 ? "text-crisp-outcome-light" : i === 0 ? "text-crisp-accent-light" : ""}`}
            >
              {counts[i].v.to((n) => Math.round(n))}
            </animated.dd>
            <dt className="mt-1 text-crisp-ui text-crisp-ground/60">{r.label}</dt>
          </div>
        ))}
      </dl>

      <ul className="mt-8 border-t border-crisp-ground/15">
        {rows.map((style, i) => {
          const c = report.changes[i];
          return (
            <animated.li key={c.title} style={style} className="flex items-center gap-4 border-b border-crisp-ground/10 py-3.5">
              <span className={`w-20 shrink-0 rounded-full py-1 text-center text-crisp-label font-medium ${CHIP[c.state]}`}>{c.state}</span>
              <span className="min-w-0">
                <span className={`block truncate text-crisp-ui font-medium ${c.state === "Removed" ? "text-crisp-ground/60 line-through" : ""}`}>{loose(c.title)}</span>
                <span className="block text-crisp-small text-crisp-ground/60">{c.place}</span>
              </span>
            </animated.li>
          );
        })}
      </ul>

      <p className="mt-auto flex flex-wrap items-center gap-2 pt-6 text-crisp-small">
        <span className="mr-1 text-crisp-ground/60">{loose(report.gone)}</span>
        {report.places.map((place, i) => (
          <span
            key={place}
            className={`rounded-full px-3 py-1.5 font-medium ${TINT} ${f.down > i ? "bg-crisp-outcome-light text-crisp-ink" : "bg-crisp-ground/10 text-crisp-ground/50"}`}
          >
            {loose(place)}
          </span>
        ))}
      </p>
    </SceneFrame>
  );
};
