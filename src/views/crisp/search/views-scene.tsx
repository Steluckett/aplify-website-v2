"use client";

import { animated } from "@react-spring/web";

import { searchViews } from "@/data/content/crisp-search";

import { SceneFrame, Switch } from "../scene-frame";
import { useArrive } from "../use-arrive";
import { loose, useTake } from "../use-take";

/**
 * List, grid or map, as a dark scene: the same three jobs, shown each way
 * in turn. The switch at the top is the one a candidate has; the results
 * under it arrive again each time, nearest first, and the camera pushes in
 * on the map.
 */

const { scene } = searchViews;
type View = 0 | 1 | 2;
type Frame = { view: View; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { view: 0, ms: 2600 },
  { view: 1, ms: 2600 },
  { view: 2, ms: 1100 },
  { view: 2, close: true, ms: 2800 },
  { view: 2, ms: 700 },
];
const STILL = 0;

/* Where the three jobs sit on the map, in its own units. */
const SPOTS = [
  { x: 250, y: 70 },
  { x: 300, y: 215 },
  { x: 340, y: 150 },
] as const;

const TIME = "shrink-0 rounded-full bg-crisp-accent-light px-3 py-1.5 text-crisp-small font-medium text-crisp-ink tabular-nums";

const Results = ({ view, still }: { view: View; still: boolean }) => {
  const trail = useArrive(scene.jobs.length, still);
  if (view === 2) {
    return (
      <div className="relative mt-5 min-h-0 flex-1 overflow-hidden rounded-crisp-card bg-crisp-ground/5">
        <svg viewBox="0 0 440 280" preserveAspectRatio="xMidYMid slice" className="block size-full">
          <path d="M-10 190 C 120 150, 220 230, 450 120" className="fill-none stroke-crisp-ground/10" strokeWidth={14} />
          <path d="M150 -10 C 190 90, 260 150, 330 290" className="fill-none stroke-crisp-ground/10" strokeWidth={10} />
          <path d="M-10 60 C 140 70, 300 30, 450 60" className="fill-none stroke-crisp-ground/10" strokeWidth={8} />
          {/* Where the person is: the scene's one orange mark. */}
          <circle cx={120} cy={150} r={16} className="fill-crisp-highlight/30" />
          <circle cx={120} cy={150} r={6} className="fill-crisp-highlight" />
          {trail.map((style, i) => (
            <animated.g key={scene.jobs[i].title} style={{ opacity: style.opacity }}>
              <circle cx={SPOTS[i].x} cy={SPOTS[i].y} r={15} className={i ? "fill-crisp-ground" : "fill-crisp-accent-light"} />
              <text x={SPOTS[i].x} y={SPOTS[i].y + 5} textAnchor="middle" className="fill-crisp-ink text-crisp-small font-medium">
                {i + 1}
              </text>
            </animated.g>
          ))}
        </svg>
        <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-4 rounded-crisp-small bg-crisp-ground px-4 py-3 text-crisp-ink">
          <span className="truncate text-crisp-ui font-medium">
            1 · {loose(scene.jobs[0].title)}, {scene.jobs[0].place}
          </span>
          <span className={TIME}>{loose(scene.jobs[0].min)}</span>
        </span>
      </div>
    );
  }
  return (
    <ul className={`mt-5 ${view === 1 ? "grid grid-cols-2 gap-3" : ""}`}>
      {trail.map((style, i) => {
        const j = scene.jobs[i];
        return view === 1 ? (
          <animated.li
            key={j.title}
            style={style}
            className="flex min-h-36 flex-col justify-between gap-6 rounded-crisp-card border border-crisp-ground/15 bg-crisp-ground/5 p-4 last:col-span-2 last:min-h-0"
          >
            <span className="text-crisp-button font-medium">{loose(j.title)}</span>
            <span className="flex items-center justify-between gap-2 text-crisp-small text-crisp-ground/60">
              {j.place}
              <span className={TIME}>{loose(j.min)}</span>
            </span>
          </animated.li>
        ) : (
          <animated.li key={j.title} style={style} className="flex items-center justify-between gap-4 border-b border-crisp-ground/15 py-5">
            <span className="min-w-0">
              <span className="block truncate text-crisp-button font-medium">{loose(j.title)}</span>
              <span className="mt-0.5 block text-crisp-small text-crisp-ground/60">{j.place}</span>
            </span>
            <span className={TIME}>{loose(j.min)}</span>
          </animated.li>
        );
      })}
    </ul>
  );
};

export const ViewsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  return (
    <SceneFrame sceneRef={ref} label={scene.label} dark zoom={f.close ? 1.35 : 1} origin="origin-[70%_55%]" still={reduced}>
      <Switch options={scene.views.map((v) => v.label)} at={f.view} dark />
      <Results key={f.view} view={f.view} still={reduced} />
    </SceneFrame>
  );
};
