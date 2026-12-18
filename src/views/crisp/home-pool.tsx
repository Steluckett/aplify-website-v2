"use client";

import {
  animated,
  useReducedMotion,
  useSpring,
  useSprings,
} from "@react-spring/web";
import { MapPin, Sparkles, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { crispPoolScene as scene } from "@/data/content/crisp";

import { ICON_STROKE } from "./primitives";
import { useArrive } from "./use-arrive";

/**
 * Home's Talent pool scene, on the job search scene's pattern (Stephen,
 * 17 Dec 2026), laid out after the product's Talent Pool screen, and the
 * first of the dark scenes: navy ground, the two brand colours lightened
 * to read on it. Light and dark are to alternate down Home.
 *
 * One take, on a loop:
 *   1. The pool, newest first.
 *   2. Push in on the search. Skills are typed in plain words.
 *   3. Pull back. Three people who fit arrive, best first, and each
 *      quality score draws itself.
 *   4. Push in on the best fit.
 *   5. Their profile slides up: the score out of 100, and the reasons for
 *      it filling in one at a time. Then "Find similar".
 *
 * The camera, the arrivals, the rings and the bars are springs; typing and
 * states are discrete, on token timing. It plays only while on screen, and
 * reduced motion gets the open profile, complete.
 *
 * Only the layout is the product's. Every name and score is invented.
 */

type Frame = {
  q?: string;
  found?: boolean;
  /** The profile is open, with this many reasons filled in. */
  card?: number;
  similar?: boolean;
  close?: "search" | "row";
  ms: number;
};

const TYPED = scene.search.typed;
/** Typed three characters at a time: it is a phrase, not a name. */
const CHUNK = 3;
const TYPING = Array.from({ length: Math.ceil(TYPED.length / CHUNK) }, (_, i) =>
  TYPED.slice(0, (i + 1) * CHUNK),
);
const PARTS = scene.profile.parts.length;

const FRAMES: readonly Frame[] = [
  { ms: 1200 },
  { q: "", close: "search", ms: 700 },
  ...TYPING.map((q, i) => ({
    q,
    close: "search" as const,
    ms: i === TYPING.length - 1 ? 700 : 170,
  })),
  { q: TYPED, found: true, ms: 2300 },
  { q: TYPED, found: true, close: "row", ms: 1100 },
  ...Array.from({ length: PARTS + 1 }, (_, i) => ({
    q: TYPED,
    found: true,
    card: i,
    ms: i === 0 ? 900 : 520,
  })),
  { q: TYPED, found: true, card: PARTS, similar: true, ms: 2400 },
];
const STILL = FRAMES.length - 1;
const CLOSE = { search: 1.5, row: 1.5 } as const;
const ORIGIN = { search: "origin-[0%_32%]", row: "origin-[0%_52%]" } as const;
/** The origin in force on every frame: the last close-up's, so pulling back never jumps. */
const ORIGINS = FRAMES.map((_, i) => {
  for (let k = i; k >= 0; k--) {
    const c = FRAMES[k].close;
    if (c) return ORIGIN[c];
  }
  return ORIGIN.search;
});

const tint =
  "transition-[opacity,color,background-color,border-color] duration-[var(--duration-base)] ease-entrance";
/** `unwidow` ties a line's last two words together, which a narrow row cannot hold. */
const loose = (text: string) => text.replace(/ /g, " ");

/** The ring's own units: a circle of this radius, drawn on a square of `BOX`. */
const BOX = 40;
const R = 16;
const ROUND = 2 * Math.PI * R;

/** A quality score: a ring that draws round to its share of 100, with the number counting up inside. */
const Score = ({
  value,
  still,
  large = false,
}: {
  value: number;
  still: boolean;
  large?: boolean;
}) => {
  const { v } = useSpring({
    from: { v: 0 },
    to: { v: value },
    immediate: still,
    config: { tension: 60, friction: 20 },
  });
  return (
    <span
      className={`relative grid shrink-0 place-items-center ${large ? "size-16" : "size-10"}`}
    >
      <svg
        viewBox={`0 0 ${BOX} ${BOX}`}
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx={BOX / 2}
          cy={BOX / 2}
          r={R}
          strokeWidth={3}
          className="fill-none stroke-crisp-ground/15"
        />
        <animated.circle
          cx={BOX / 2}
          cy={BOX / 2}
          r={R}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={ROUND}
          strokeDashoffset={v.to((n) => ROUND * (1 - n / 100))}
          className="fill-none stroke-crisp-outcome-light"
        />
      </svg>
      <animated.span
        className={`relative font-medium tabular-nums ${large ? "text-crisp-body" : "text-crisp-small"}`}
      >
        {v.to((n) => Math.round(n))}
      </animated.span>
    </span>
  );
};

type Person = {
  initials: string;
  name: string;
  line: string;
  place: string;
  status: string;
  score: number;
};

/** The people in one state of the list. Mounted fresh for each, so they arrive one after another. */
const People = ({
  people,
  lead,
  still,
}: {
  people: readonly Person[];
  lead: boolean;
  still: boolean;
}) => {
  const trail = useArrive(people.length, still);
  return (
    <ul>
      {trail.map((style, i) => {
        const p = people[i];
        const first = lead && i === 0;
        return (
          <animated.li
            key={p.name}
            style={style}
            className={`flex items-center gap-3 border-b border-crisp-ground/10 px-4 py-2.5 ${first ? "bg-crisp-ground/5" : ""}`}
          >
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-full text-crisp-label font-medium ${first ? "bg-crisp-accent-light text-crisp-ink" : "bg-crisp-ground/10 text-crisp-ground/70"}`}
            >
              {p.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-crisp-ui font-medium">
                {loose(p.name)}
              </span>
              <span className="block truncate text-crisp-small text-crisp-ground/60">
                {loose(p.line)} · {loose(p.place)}
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1.5 text-crisp-label text-crisp-ground/70 sm:flex">
              <i className="size-1.5 rounded-full bg-crisp-accent-light" />
              {loose(p.status)}
            </span>
            <Score value={p.score} still={still} />
          </animated.li>
        );
      })}
    </ul>
  );
};

/** How much of the card must be on screen before the scene starts. */
const IN_VIEW = 0.45;
/** The frame a paused scene rests on: its most telling one. */
const POSTER = FRAMES.findIndex((f) => f.found && !f.close && f.card === undefined);

/**
 * `paused` holds the scene on its poster frame until it is let go. Home's
 * overview uses it: the five scenes sit still in its cards and play on hover.
 */
export const HomePoolScene = ({
  paused = false,
  light = false,
}: {
  paused?: boolean;
  /** Shown light, with a hairline: for a hero, which never leads with a dark graphic. */
  light?: boolean;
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
    const t = window.setTimeout(
      () => setAt((f) => (f + 1) % FRAMES.length),
      FRAMES[at].ms,
    );
    return () => window.clearTimeout(t);
  }, [reduced, visible, paused, at]);

  const index = reduced ? STILL : at;
  const frame = FRAMES[index];
  const found = Boolean(frame.found);
  const open = frame.card !== undefined;
  const best = scene.found[0];

  const camera = useSpring({
    scale: frame.close ? CLOSE[frame.close] : 1,
    immediate: reduced,
  });
  const card = useSpring({ v: open ? 1 : 0, immediate: reduced });
  const bars = useSprings(
    PARTS,
    scene.profile.parts.map((p, i) => ({
      fill: (frame.card ?? 0) > i ? p.got / p.of : 0,
      immediate: reduced,
    })),
  );

  return (
    <div
      ref={ref}
      role="img"
      aria-label={scene.label}
      className={`w-full overflow-hidden rounded-crisp-stage bg-crisp-night text-crisp-ground ${light ? "crisp-scene-light border border-crisp-rule" : ""}`}
    >
      <animated.div
        aria-hidden
        className={`relative flex h-148 flex-col gap-4 p-5 md:gap-5 md:p-10 lg:h-crisp-stage-tall ${ORIGINS[index]}`}
        style={{ scale: camera.scale }}
      >
        <p className="flex shrink-0 items-center gap-2 text-crisp-button font-medium">
          <Users
            strokeWidth={ICON_STROKE}
            className="size-4 text-crisp-accent-light"
          />
          {scene.title}
        </p>

        <dl className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
          {scene.tiles.map((t, i) => (
            <div
              key={t.label}
              className={`rounded-crisp-panel border border-crisp-ground/15 bg-crisp-ground/5 px-3 py-2.5 ${i > 1 ? "hidden sm:block" : ""}`}
            >
              <dd
                className={`text-crisp-body font-medium tabular-nums ${i === 1 ? "text-crisp-accent-light" : ""}`}
              >
                {t.value}
              </dd>
              <dt className="mt-0.5 text-crisp-label text-crisp-ground/60">
                {loose(t.label)}
              </dt>
            </div>
          ))}
        </dl>

        <p
          className={`flex h-11 shrink-0 items-center gap-2.5 rounded-full border bg-crisp-ground/5 pr-1.5 pl-4 text-crisp-ui ${tint} ${frame.close === "search" ? "border-crisp-accent-light" : "border-crisp-ground/15"}`}
        >
          <Sparkles
            strokeWidth={ICON_STROKE}
            className="size-4 shrink-0 text-crisp-highlight"
          />
          <span
            className={`min-w-0 flex-1 truncate ${frame.q ? "" : "text-crisp-ground/50"}`}
          >
            {frame.q || loose(scene.search.placeholder)}
            {frame.close === "search" && frame.q ? (
              <i className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-crisp-ground" />
            ) : null}
          </span>
          <span className="hidden shrink-0 items-center gap-1 text-crisp-label text-crisp-ground/60 sm:flex">
            <MapPin strokeWidth={ICON_STROKE} className="size-3.5" />
            {loose(scene.search.near)}
          </span>
          <span className="shrink-0 rounded-full bg-crisp-accent-light px-3.5 py-1.5 text-crisp-small font-medium text-crisp-ink">
            {scene.search.button}
          </span>
        </p>

        <div className="min-h-0 flex-1 overflow-hidden rounded-crisp-panel border border-crisp-ground/15">
          <p className="border-b border-crisp-ground/10 bg-crisp-ground/5 px-4 py-2 text-crisp-label font-medium text-crisp-ground/70">
            {loose(found ? scene.count.found : scene.count.all)}
          </p>
          <People
            key={found ? "found" : "before"}
            people={found ? scene.found : scene.before}
            lead={found}
            still={reduced}
          />
        </div>

        {/* The profile: the score, and why. */}
        <animated.div
          className="absolute inset-x-4 top-15 bottom-4 flex flex-col justify-between rounded-crisp-card border border-crisp-ground/15 bg-crisp-night-raised p-5 md:inset-x-10 md:top-21 md:bottom-10"
          style={{ opacity: card.v, y: card.v.to((v) => `${(1 - v) * 30}%`) }}
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-crisp-accent-light text-crisp-small font-medium text-crisp-ink">
                {best.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-crisp-button font-medium">
                  {loose(best.name)}
                </span>
                <span className="block truncate text-crisp-small text-crisp-ground/60">
                  {loose(scene.profile.meta)}
                </span>
              </span>
              {open ? (
                <Score value={best.score} still={reduced} large />
              ) : (
                <span className="block size-16 shrink-0" />
              )}
            </div>
            <p className="mt-3 text-crisp-small text-crisp-ground/60">
              <span className="font-medium text-crisp-ground">
                {loose(scene.profile.scoreLabel)}.
              </span>{" "}
              {loose(scene.profile.scoreNote)}
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {scene.profile.parts.map((p, i) => {
              const on = (frame.card ?? 0) > i;
              return (
                <li key={p.label}>
                  <span className="flex items-baseline justify-between gap-3 text-crisp-small">
                    <span className="font-medium">{loose(p.label)}</span>
                    <span
                      className={`text-crisp-label tabular-nums ${tint} ${on ? "text-crisp-ground" : "text-crisp-ground/40"}`}
                    >
                      {p.got} / {p.of}
                    </span>
                  </span>
                  <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-crisp-ground/15">
                    <animated.i
                      className="block h-full origin-left rounded-full bg-crisp-accent-light"
                      style={{ scaleX: bars[i].fill }}
                    />
                  </span>
                  <span
                    className={`mt-1 block truncate text-crisp-label text-crisp-ground/60 ${tint} ${on ? "opacity-100" : "opacity-0"}`}
                  >
                    {loose(p.why)}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="flex gap-2 text-crisp-small font-medium whitespace-nowrap">
            {scene.profile.actions.map((a) => (
              <span
                key={a}
                className="rounded-full border border-crisp-ground/20 px-3.5 py-1.5"
              >
                {a}
              </span>
            ))}
            <span
              className={`rounded-full px-3.5 py-1.5 ${tint} ${frame.similar ? "bg-crisp-ground text-crisp-ink" : "bg-crisp-accent-light text-crisp-ink"}`}
            >
              {loose(scene.profile.similar)}
            </span>
          </p>
        </animated.div>
      </animated.div>
    </div>
  );
};
