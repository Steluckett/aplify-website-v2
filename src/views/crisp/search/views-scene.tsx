"use client";

import { animated, useSpring } from "@react-spring/web";

import { crispSearchScene as home } from "@/data/content/crisp";
import { searchViews } from "@/data/content/crisp-search";

import { SceneFrame, Switch } from "../scene-frame";
import { useArrive } from "../use-arrive";
import { loose, useTake } from "../use-take";

/**
 * List, grid or map, as a dark scene: the same jobs, shown each way in
 * turn, in the numbers Home's search scene shows them (eight in the list,
 * four in the grid, four on the map). The switch at the top is the one a candidate has; the results
 * under it arrive again each time, nearest first, and the map pushes in on
 * the nearest job while that job's card stays put at its foot.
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

/* The jobs are Home's (Stephen, 19 Dec 2026: this scene showed three where
   the Home one shows four in the grid and eight in the list, so the two read
   as different products). Same jobs, same counts; this one stays dark. */
const JOBS = home.jobs;
const LIST = [...home.jobs, ...home.more];

/* Where the four jobs sit on the map, in its own units. */
const SPOTS = [
  { x: 250, y: 70 },
  { x: 150, y: 225 },
  { x: 320, y: 215 },
  { x: 370, y: 140 },
] as const;

/** The stand-in summary on each grid card: a few lines, a different length on each. */
const SUMMARY = [
  ["w-full", "w-11/12", "w-3/5"],
  ["w-full", "w-4/5", "w-2/3"],
  ["w-11/12", "w-full", "w-1/2"],
  ["w-full", "w-full", "w-2/5"],
] as const;

const TIME = "shrink-0 rounded-full bg-crisp-accent-light px-2.5 py-1 text-crisp-small font-medium text-crisp-ink tabular-nums";

/** The map's own size, in its units. */
const MAP = { w: 440, h: 280 };
/** How far the map pushes in on the nearest job. */
const MAP_CLOSE = 1.5;

const Results = ({ view, close, still }: { view: View; close: boolean; still: boolean }) => {
  const trail = useArrive(view === 0 ? LIST.length : JOBS.length, still);
  /* The push-in is the MAP's, inside its own box, around the first pin, as
     on Home. It used to be the whole frame's, which carried the job's card
     at the foot out of sight just as it mattered (Stephen, 22 Dec 2026). */
  const { scale } = useSpring({ scale: close ? MAP_CLOSE : 1, immediate: still, config: { tension: 60, friction: 22 } });
  if (view === 2) {
    return (
      <div className="relative mt-5 min-h-0 flex-1 overflow-hidden rounded-crisp-card bg-crisp-ground/5">
        <animated.div
          className="size-full"
          style={{ scale, transformOrigin: `${(SPOTS[0].x / MAP.w) * 100}% ${(SPOTS[0].y / MAP.h) * 100}%` }}
        >
        <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} preserveAspectRatio="xMidYMid slice" className="block size-full">
          <path d="M-10 190 C 120 150, 220 230, 450 120" className="fill-none stroke-crisp-ground/10" strokeWidth={14} />
          <path d="M150 -10 C 190 90, 260 150, 330 290" className="fill-none stroke-crisp-ground/10" strokeWidth={10} />
          <path d="M-10 60 C 140 70, 300 30, 450 60" className="fill-none stroke-crisp-ground/10" strokeWidth={8} />
          {/* Where the person is: the scene's one orange mark. */}
          <circle cx={120} cy={150} r={16} className="fill-crisp-highlight/30" />
          <circle cx={120} cy={150} r={6} className="fill-crisp-highlight" />
          {trail.map((style, i) => (
            <animated.g key={JOBS[i].title} style={{ opacity: style.opacity }}>
              <circle cx={SPOTS[i].x} cy={SPOTS[i].y} r={15} className={i ? "fill-crisp-ground" : "fill-crisp-accent-light"} />
              <text x={SPOTS[i].x} y={SPOTS[i].y + 5} textAnchor="middle" className="fill-crisp-ink text-crisp-small font-medium">
                {i + 1}
              </text>
            </animated.g>
          ))}
        </svg>
        </animated.div>
        <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-4 rounded-crisp-small bg-crisp-ground px-4 py-3 text-crisp-ink">
          <span className="truncate text-crisp-ui font-medium">
            1 · {loose(JOBS[0].title)}, {JOBS[0].place}
          </span>
          <span className={TIME}>{loose(JOBS[0].min)}</span>
        </span>
      </div>
    );
  }

  if (view === 1)
    return (
      <ul className="mt-5 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3">
        {trail.map((style, i) => {
          const j = JOBS[i];
          return (
            <animated.li
              key={j.title}
              style={style}
              className="flex min-w-0 flex-col rounded-crisp-card border border-crisp-ground/15 bg-crisp-ground/5 p-4"
            >
              <span>
                {/* The travel time first: it is what people look for. */}
                <span className={`inline-flex ${TIME}`}>{loose(j.min)}</span>
                <span className="mt-2.5 block text-crisp-ui font-medium">{loose(j.title)}</span>
                <span className="mt-1 block text-crisp-small text-crisp-ground/60">{j.place}</span>
                <span className="mt-1 block text-crisp-small font-medium tabular-nums">{loose(j.pay)}</span>
                {/* The short summary each card carries, as lines of stand-in
                    text. Not on a phone: the cards there have no room for it. */}
                <span className="mt-4 hidden flex-col gap-1.5 sm:flex">
                  {SUMMARY[i % SUMMARY.length].map((w, n) => (
                    <i key={n} className={`block h-1.5 rounded-full bg-crisp-ground/15 ${w}`} />
                  ))}
                </span>
              </span>
            </animated.li>
          );
        })}
      </ul>
    );

  /* The list is the compact view: twice as many jobs in the same space. */
  return (
    <ul className="mt-5 flex min-h-0 flex-1 flex-col">
      {trail.map((style, i) => {
        const j = LIST[i];
        return (
          <animated.li
            key={j.title}
            style={style}
            className={`flex-1 items-center justify-between gap-4 border-crisp-ground/15 not-first:border-t ${i > 5 ? "hidden sm:flex" : "flex"}`}
          >
            <span className="min-w-0">
              <span className="block truncate text-crisp-ui font-medium">{loose(j.title)}</span>
              <span className="block truncate text-crisp-small text-crisp-ground/60">
                {j.place} · <span className="text-crisp-ground tabular-nums">{loose(j.pay)}</span>
              </span>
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
    <SceneFrame sceneRef={ref} label={scene.label} dark still={reduced}>
      <Switch options={scene.views.map((v) => v.label)} at={f.view} dark />
      <Results key={f.view} view={f.view} close={Boolean(f.close)} still={reduced} />
    </SceneFrame>
  );
};
