"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { Bus, CarFront, Footprints, LayoutGrid, List, type LucideIcon, Map as MapIcon, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { crispSearchScene as scene } from "@/data/content/crisp";

import { ICON_STROKE } from "./primitives";
import { useArrive } from "./use-arrive";

/**
 * Home's job search scene, as a motion graphic (Stephen, 17 Dec 2026: "show
 * the search working… zooming in, zooming out to different bits as it's
 * getting filled in", and four jobs in every view, grid first).
 *
 * One take, on a loop:
 *   1. Close on the search box. A place is typed, the suggestions drop, one
 *      is picked.
 *   2. Pull back. Four jobs arrive as a grid, nearest first, each with a
 *      car and its drive time at the top and an Apply button.
 *   3. A list, which is the compact view: eight jobs in the same space.
 *   4. The same four on a map, which pushes in on the nearest and out again.
 *
 * The card is the device (Stephen, 17 Dec 2026): no stage round it and no
 * frame set into one. The scene runs edge to edge in the chapter's own
 * card, which on a light scene has one grey hairline and on a dark one
 * none, and it is not drawn as a phone or a browser.
 *
 * The camera and the map are springs; so is the way results arrive. Typing,
 * the dropdown and the tab are discrete state on token timing. It plays
 * only while on screen, and reduced motion gets the finished grid.
 */

type View = (typeof scene.views)[number]["id"];
type Frame = {
  /** What is in the search box. */
  q: string;
  open?: boolean;
  picked?: boolean;
  view?: View;
  /** The map pushed in on the nearest job. */
  near?: boolean;
  ms: number;
};

const FULL = scene.suggestions[0];
const FRAMES: readonly Frame[] = [
  { q: "", ms: 1000 },
  ...scene.typed.split("").map((_, i) => ({ q: scene.typed.slice(0, i + 1), open: i > 1, ms: 240 })),
  { q: scene.typed, open: true, ms: 800 },
  { q: scene.typed, open: true, picked: true, ms: 700 },
  { q: FULL, view: "grid", ms: 3000 },
  { q: FULL, view: "list", ms: 2600 },
  { q: FULL, view: "map", ms: 1300 },
  { q: FULL, view: "map", near: true, ms: 2400 },
  { q: FULL, view: "map", ms: 1300 },
];
/** The finished grid: what reduced motion shows. */
const STILL = FRAMES.findIndex((f) => f.view === "grid");
/** How far the camera pushes in on the search box, and the map on its nearest job. */
const CLOSE = 1.22;
const MAP_CLOSE = 1.7;

const VIEW_ICON: Record<View, LucideIcon> = { grid: LayoutGrid, list: List, map: MapIcon };
const MODES = [CarFront, Bus, Footprints];

/* The map, in its own units: where the person and the four jobs sit. */
const MAP = { w: 440, h: 330 };
const YOU = { x: 110, y: 170 };
const SPOTS = [
  { x: 215, y: 95 },
  { x: 95, y: 265 },
  { x: 310, y: 250 },
  { x: 350, y: 150 },
] as const;

/** `unwidow` ties a title's last two words together, which a narrow card cannot hold. */
const loose = (text: string) => text.replace(/\u00a0/g, " ");

/** The stand-in summary on each grid card: a few lines, a different length on each. */
const SUMMARY = [
  ["w-full", "w-11/12", "w-3/5"],
  ["w-full", "w-4/5", "w-2/3"],
  ["w-11/12", "w-full", "w-1/2"],
  ["w-full", "w-full", "w-2/5"],
] as const;

const tint = "transition-[opacity,color,background-color,border-color] duration-[var(--duration-base)] ease-entrance";

/** The drive time, with its car. */
const Drive = ({ min }: { min: string }) => (
  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-crisp-accent-wash px-2.5 py-1 text-crisp-small font-medium text-crisp-accent tabular-nums">
    <CarFront strokeWidth={ICON_STROKE} className="size-3.5" />
    {min}
  </span>
);

/** The four jobs in one view. Mounted fresh for each view, so they arrive one after another. */
/** The way in to Aplify Apply, on every job in every view. */
const Apply = ({ className = "" }: { className?: string }) => (
  <span
    className={`inline-flex shrink-0 items-center rounded-full bg-crisp-action px-3.5 py-1.5 text-crisp-small font-medium text-crisp-action-ink ${className}`}
  >
    {scene.apply}
  </span>
);

/** The list is the compact view: it carries on past the four the grid has room for. */
const LIST = [...scene.jobs, ...scene.more];

const Results = ({ view, near, still }: { view: View; near: boolean; still: boolean }) => {
  const trail = useArrive(view === "list" ? LIST.length : scene.jobs.length, still);
  const map = useSpring({ scale: near ? MAP_CLOSE : 1, card: near ? 1 : 0, immediate: still });

  if (view === "grid")
    return (
      <ul className="grid h-full grid-cols-2 grid-rows-2 gap-3">
        {trail.map((style, i) => {
          const j = scene.jobs[i];
          return (
            <animated.li
              key={j.title}
              style={style}
              className="flex min-w-0 flex-col justify-between gap-3 rounded-crisp-panel border border-crisp-rule p-4"
            >
              <span>
                {/* The drive time first: it is what people look for. */}
                <Drive min={j.min} />
                <span className="mt-2.5 block text-crisp-ui font-medium text-crisp-ink">{loose(j.title)}</span>
                <span className="mt-1 block text-crisp-small text-crisp-muted">{j.place}</span>
                <span className="mt-1 block text-crisp-small font-medium text-crisp-ink tabular-nums">
                  {loose(j.pay)}
                </span>
                {/* The short summary each card carries, as lines of stand-in
                    text. Not on a phone: the cards there have no room for it. */}
                <span className="mt-4 hidden flex-col gap-1.5 sm:flex">
                  {SUMMARY[i % SUMMARY.length].map((w, n) => (
                    <i key={n} className={`block h-1.5 rounded-full bg-crisp-wash-strong ${w}`} />
                  ))}
                </span>
              </span>
              <span>
                <Apply />
              </span>
            </animated.li>
          );
        })}
      </ul>
    );

  if (view === "list")
    return (
      <ul className="flex h-full flex-col">
        {trail.map((style, i) => {
          const j = LIST[i];
          return (
            <animated.li
              key={j.title}
              style={style}
              className={`flex-1 items-center justify-between gap-3 border-crisp-rule not-first:border-t ${i > 5 ? "hidden sm:flex" : "flex"}`}
            >
              <span className="min-w-0">
                <span className="block truncate text-crisp-ui font-medium text-crisp-ink">{loose(j.title)}</span>
                <span className="block truncate text-crisp-small text-crisp-muted">
                  {j.place} · <span className="text-crisp-ink tabular-nums">{loose(j.pay)}</span>
                </span>
              </span>
              {/* Side by side where there is room; one over the other on a phone. */}
              <span className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-2">
                <Drive min={j.min} />
                <Apply />
              </span>
            </animated.li>
          );
        })}
      </ul>
    );

  const first = scene.jobs[0];
  return (
    <div className="relative h-full overflow-hidden rounded-crisp-panel bg-crisp-wash">
      <animated.div
        className="size-full"
        style={{
          scale: map.scale,
          transformOrigin: `${(SPOTS[0].x / MAP.w) * 100}% ${(SPOTS[0].y / MAP.h) * 100}%`,
        }}
      >
        <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} preserveAspectRatio="xMidYMid slice" className="block size-full">
          <path d="M-10 215 C 120 170, 220 260, 450 140" className="fill-none stroke-crisp-surface" strokeWidth={14} />
          <path d="M150 -10 C 190 100, 260 170, 330 340" className="fill-none stroke-crisp-surface" strokeWidth={10} />
          <path d="M-10 70 C 140 80, 300 35, 450 70" className="fill-none stroke-crisp-surface" strokeWidth={8} />
          <path d="M40 340 C 80 250, 60 120, 20 -10" className="fill-none stroke-crisp-surface" strokeWidth={6} />
          {/* Where the person is: the scene's one orange mark. */}
          <circle cx={YOU.x} cy={YOU.y} r={16} className="fill-crisp-highlight/20" />
          <circle cx={YOU.x} cy={YOU.y} r={6} className="fill-crisp-highlight" />
          {SPOTS.map((s, i) => (
            <g key={scene.jobs[i].title}>
              <circle cx={s.x} cy={s.y} r={15} className={i === 0 ? "fill-crisp-action" : "fill-crisp-ink"} />
              <text x={s.x} y={s.y + 5} textAnchor="middle" className="fill-crisp-ground text-crisp-small font-medium">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
      </animated.div>
      <animated.span
        className="absolute inset-x-0 top-3 mx-auto w-fit rounded-full border border-crisp-rule bg-crisp-surface px-3.5 py-1.5 text-crisp-small font-medium text-crisp-ink"
        style={{ opacity: map.card.to((v) => 1 - v) }}
      >
        {scene.area}
      </animated.span>
      <animated.span
        className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-crisp-small border border-crisp-rule bg-crisp-surface px-4 py-3"
        style={{ opacity: map.card, y: map.card.to((v) => `${(1 - v) * 40}%`) }}
      >
        <span className="min-w-0">
          <span className="flex items-center gap-2">
            <span className="truncate text-crisp-ui font-medium text-crisp-ink">{first.title}</span>
            <Drive min={first.min} />
          </span>
          <span className="mt-1 block truncate text-crisp-small text-crisp-muted">
            {first.place} · <span className="text-crisp-ink tabular-nums">{loose(first.pay)}</span>
          </span>
        </span>
        <Apply />
      </animated.span>
    </div>
  );
};

/** How much of the card must be on screen before the scene starts. */
const IN_VIEW = 0.45;
/** The frame a paused scene rests on: its most telling one. */
const POSTER = STILL;

/**
 * `paused` holds the scene on its poster frame until it is let go. Home's
 * overview uses it: the five scenes sit still in its cards and play on hover.
 */
export const HomeSearchScene = ({
  paused = false,
  dark = false,
}: {
  paused?: boolean;
  /** Shown on the black, with no hairline. Home shows it this way (19 Dec
      2026) so the chapters alternate; the Job search page's hero stays light. */
  dark?: boolean;
}) => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [at, setAt] = useState(paused ? POSTER : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        /* From the top each time it comes into view, so nobody joins it half way through. */
        if (e.isIntersecting && !paused) setAt(0);
      },
      { threshold: IN_VIEW },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [paused]);

  useEffect(() => {
    if (reduced || !visible || paused) return;
    const t = window.setTimeout(() => setAt((f) => (f + 1) % FRAMES.length), FRAMES[at].ms);
    return () => window.clearTimeout(t);
  }, [reduced, visible, paused, at]);

  const frame = FRAMES[reduced ? STILL : at];
  const searching = !frame.view;
  const camera = useSpring({ scale: searching ? CLOSE : 1, immediate: reduced });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={scene.label}
      className={`w-full overflow-hidden rounded-crisp-stage bg-crisp-surface ${dark ? "crisp-scene-dark text-crisp-ink" : "border border-crisp-rule"}`}
    >
      <animated.div aria-hidden className="flex h-156 origin-top-left flex-col gap-4 p-5 md:gap-5 md:p-10 lg:h-crisp-stage-tall" style={{ scale: camera.scale }}>
        {/* The search: a place, and how they travel. */}
        <div className="relative z-10">
          <p
            className={`flex h-12 items-center gap-2.5 rounded-full border px-4 text-crisp-ui ${tint} ${searching ? "border-crisp-accent" : "border-crisp-rule"}`}
          >
            <MapPin strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-accent" />
            <span className={frame.q ? "text-crisp-ink" : "text-crisp-muted"}>{frame.q || scene.placeholder}</span>
            {searching && frame.q ? <i className="-ml-2 h-4 w-px bg-crisp-ink" /> : null}
          </p>
          <ul
            className={`absolute inset-x-0 top-full mt-2 overflow-hidden rounded-crisp-panel border border-crisp-rule bg-crisp-surface ${tint} ${frame.open ? "opacity-100" : "opacity-0"}`}
          >
            {scene.suggestions.map((s, i) => (
              <li
                key={s}
                className={`flex items-center gap-2.5 px-4 py-3 text-crisp-ui not-first:border-t not-first:border-crisp-rule ${tint} ${frame.picked && i === 0 ? "bg-crisp-accent-wash font-medium text-crisp-accent" : "text-crisp-ink"}`}
              >
                <MapPin strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-crisp-small text-crisp-muted">
            <span className="flex gap-1">
              {MODES.map((Icon, i) => (
                <span
                  key={Icon.displayName}
                  className={`grid size-8 place-items-center rounded-full ${i === 0 ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-wash text-crisp-muted"}`}
                >
                  <Icon strokeWidth={ICON_STROKE} className="size-4" />
                </span>
              ))}
            </span>
            <span className="hidden sm:inline">{scene.mode}</span>
          </p>
          <p className="flex gap-1 rounded-full bg-crisp-wash p-1">
            {scene.views.map((v) => {
              const Icon = VIEW_ICON[v.id];
              const on = frame.view === v.id;
              return (
                <span
                  key={v.id}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-crisp-small font-medium ${tint} ${on ? "bg-crisp-ink text-crisp-ground" : "text-crisp-muted"}`}
                >
                  <Icon strokeWidth={ICON_STROKE} className="size-3.5" />
                  <span className="hidden sm:inline">{v.label}</span>
                </span>
              );
            })}
          </p>
        </div>

        <div className="min-h-0 flex-1">
          {frame.view ? (
            <Results key={frame.view} view={frame.view} near={Boolean(frame.near)} still={reduced} />
          ) : (
            /* Before the search: where the jobs will be. */
            <ul className="grid h-full grid-cols-2 grid-rows-2 gap-3">
              {scene.jobs.map((j) => (
                <li key={j.title} className="rounded-crisp-panel bg-crisp-wash" />
              ))}
            </ul>
          )}
        </div>
      </animated.div>
    </div>
  );
};
