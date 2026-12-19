"use client";

import { animated, useSpring, useTrail } from "@react-spring/web";
import { Search } from "lucide-react";
import Image from "next/image";

import { crispFoundScene as scene } from "@/data/content/crisp";
import { foundHero } from "@/data/content/crisp-found";

import { ICON_STROKE } from "./primitives";
import { Caret } from "./scene-frame";
import { TINT, loose, typing, useTake } from "./use-take";

/**
 * Home's Get found scene: the search, and nothing of the tidy-up (Stephen,
 * 19 Dec 2026). The Aplify Intelligence panel directly above it on Home
 * already shows a job's feed being put right, so this one starts where that
 * ends: the job is clean, and people find it. Light, with a hairline,
 * because that panel is black.
 *
 * One take, on a loop:
 *   1. Close on a search box as somebody types what they are after.
 *   2. Pull back: the jobs results arrive, and one of them is yours, with
 *      its pay, its place and a way to apply.
 *   3. Cut to an AI assistant. Somebody asks it the same thing in their own
 *      words, and it answers with the same job and where it read it.
 *
 * Under both, all the time: the marks, as examples, and a line that says
 * "every". The job is the Get found page's (`foundHero`).
 *
 * The camera, the arrivals and the cut are springs. Typing and the lights
 * are discrete states on token timing. Reduced motion gets the answer.
 */

const [title, pay, place] = foundHero.clean.pairs;
const QUERY = loose(scene.search.query);
const SAID = scene.assistant.answer.length;

type Frame = {
  /** What is in the search box so far. */
  q: string;
  /** The camera is close on the search box. */
  close?: boolean;
  results?: boolean;
  /** Your job is picked out among the results. */
  pick?: boolean;
  /** The cut to the assistant. */
  ask?: boolean;
  /** How much of the answer has been said. */
  said: number;
  source?: boolean;
  ms: number;
};

const FRAMES: readonly Frame[] = [
  { q: "", close: true, said: 0, ms: 700 },
  ...typing(QUERY, 3).map((q) => ({ q, close: true, said: 0, ms: 130 })),
  { q: QUERY, close: true, said: 0, ms: 500 },
  { q: QUERY, results: true, said: 0, ms: 1700 },
  { q: QUERY, results: true, pick: true, said: 0, ms: 2400 },
  { q: QUERY, results: true, pick: true, ask: true, said: 0, ms: 1300 },
  ...Array.from({ length: SAID }, (_, i) => ({
    q: QUERY,
    results: true,
    pick: true,
    ask: true,
    said: i + 1,
    ms: 560,
  })),
  { q: QUERY, results: true, pick: true, ask: true, said: SAID, source: true, ms: 4200 },
];
const STILL = FRAMES.length - 1;
/** How far the camera pushes in on the search box. */
const CLOSE = 1.35;
/** The other results: stand-ins, each a title and a line. */
const OTHERS = ["w-2/5", "w-1/3", "w-1/2"] as const;

/** A line of stand-in text. */
const Bar = ({ className = "" }: { className?: string }) => (
  <i className={`block h-1.5 rounded-full bg-current ${className}`} />
);

const Mark = ({ name }: { name: string }) => (
  <span className="grid size-9 place-items-center rounded-full border border-crisp-rule bg-crisp-surface">
    <Image src={`/assets/marks/${name}.svg`} alt="" width={18} height={18} className="size-4.5 object-contain" />
  </span>
);

/** The job, as a result: the same card in the search results and under the assistant's answer. */
const Job = ({ picked = false }: { picked?: boolean }) => (
  <div
    className={`rounded-crisp-card border bg-crisp-surface p-5 md:p-6 ${TINT} ${picked ? "border-crisp-accent" : "border-crisp-rule"}`}
  >
    <p className="text-crisp-small text-crisp-muted">{scene.site}</p>
    <p className="mt-1.5 text-crisp-title leading-crisp-title tracking-crisp-title">{loose(title.clean)}</p>
    <p className="mt-2 text-crisp-ui font-medium">
      {loose(pay.clean)} · {loose(place.clean)}
    </p>
    <p className="mt-2 text-crisp-ui leading-crisp-body text-crisp-muted">{loose(scene.search.summary)}</p>
    <p className="mt-4">
      <span className="inline-block rounded-full bg-crisp-action px-5 py-2 text-crisp-small font-medium text-crisp-action-ink">
        {scene.apply}
      </span>
    </p>
  </div>
);

export const HomeFoundScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const frame = FRAMES[index];
  const results = Boolean(frame.results);
  const ask = Boolean(frame.ask);

  const camera = useSpring({ scale: frame.close ? CLOSE : 1, immediate: reduced });
  const cut = useSpring({ v: ask ? 1 : 0, immediate: reduced });
  const source = useSpring({ v: frame.source ? 1 : 0, immediate: reduced });
  const trail = useTrail(OTHERS.length + 1, {
    opacity: results ? 1 : 0,
    y: results ? 0 : 14,
    immediate: reduced || !results,
  });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={scene.label}
      className="relative h-164 w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:h-crisp-stage-tall"
    >
      {/* The search: a box, what is typed in it, and the jobs it brings back. */}
      <animated.div
        aria-hidden
        className="absolute inset-0 flex origin-top-left flex-col gap-4 p-5 md:p-10"
        style={{ scale: camera.scale, opacity: cut.v.to((v) => Math.max(0, 1 - v * 2.5)) }}
      >
        <p
          className={`flex h-12 shrink-0 items-center gap-3 rounded-full border bg-crisp-surface px-5 text-crisp-ui ${TINT} ${frame.close ? "border-crisp-accent" : "border-crisp-rule"}`}
        >
          <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-accent" />
          <span className="truncate">
            {frame.q || <span className="text-crisp-muted">{loose(scene.search.placeholder)}</span>}
            {frame.close && <Caret />}
          </span>
        </p>

        <p className={`flex shrink-0 items-baseline gap-2 text-crisp-small ${TINT} ${results ? "opacity-100" : "opacity-0"}`}>
          <span className="font-medium">{scene.search.heading}</span>
          <span className="text-crisp-muted">{loose(scene.search.near)}</span>
        </p>

        <animated.div style={trail[0]}>
          <Job picked={Boolean(frame.pick)} />
        </animated.div>
        {OTHERS.map((w, i) => (
          <animated.div
            key={w}
            style={trail[i + 1]}
            className="flex shrink-0 flex-col gap-2.5 rounded-crisp-card border border-crisp-rule p-5 text-crisp-wash-strong"
          >
            <Bar className={w} />
            <Bar className="w-4/5" />
          </animated.div>
        ))}
      </animated.div>

      {/* The assistant: asked in somebody's own words, it answers with the same job. */}
      <animated.div
        aria-hidden
        className="absolute inset-0 flex flex-col gap-5 p-5 md:p-10"
        style={{ opacity: cut.v.to((v) => Math.max(0, (v - 0.4) / 0.6)), y: cut.v.to((v) => `${(1 - v) * 4}%`) }}
      >
        <p className="shrink-0 text-crisp-small font-medium text-crisp-muted">{scene.assistant.name}</p>
        <p className="max-w-4/5 shrink-0 self-end rounded-crisp-card bg-crisp-band px-5 py-3 text-crisp-ui leading-crisp-body">
          {loose(scene.assistant.question)}
        </p>
        <p className="shrink-0 text-crisp-button leading-crisp-body">
          {scene.assistant.answer.map((part, i) => (
            <span key={part} className={`${TINT} ${frame.said > i ? "opacity-100" : "opacity-0"}`}>
              {loose(part)}{" "}
            </span>
          ))}
        </p>
        <animated.div
          className="shrink-0"
          style={{ opacity: source.v, y: source.v.to((v) => `${(1 - v) * 14}px`) }}
        >
          <p className="mb-2.5 text-crisp-label font-medium text-crisp-muted uppercase">{scene.assistant.source}</p>
          <Job picked />
        </animated.div>
      </animated.div>

      {/* Under both, all the time: where else it is read. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 flex items-center gap-4 border-t border-crisp-rule bg-crisp-surface px-5 py-4 md:px-10 md:py-5"
      >
        <span className="flex shrink-0 -space-x-2">
          {scene.marks.map((m) => (
            <Mark key={m} name={m} />
          ))}
        </span>
        <p className="text-crisp-small leading-crisp-body text-crisp-muted">{loose(scene.line)}</p>
      </div>
    </div>
  );
};
