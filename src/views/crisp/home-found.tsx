"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { Search, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { crispFoundScene as scene } from "@/data/content/crisp";
import { foundHero } from "@/data/content/crisp-found";

import { ICON_STROKE } from "./primitives";

/**
 * Home's Get found scene: dark, edge to edge, on the job search scene's
 * pattern (Stephen, 17 Dec 2026). The card is the device; on the navy it
 * has no border.
 *
 * One take, on a loop:
 *   1. Close on one job as the ATS sent it.
 *   2. Aplify Intelligence works down it, the camera following: the title,
 *      pay and place each give way to what a person would read; a short
 *      summary for the job card is written; the wall of a description is
 *      set out under headings.
 *   3. Pull back, and cut to the result: somebody searches, and this job
 *      is the answer, in a light card on the navy.
 *
 * It is all of the work, not one part of it, and it ends on a result, not
 * a list of engines ticked off: jobs are structured for every search
 * engine and AI assistant, so the marks are examples under a line that
 * says "every".
 *
 * The camera, the swaps and the cut are springs. States are discrete, on
 * token timing. It plays only while on screen, and reduced motion gets the
 * result.
 */

const pairs = foundHero.clean.pairs.slice(0, scene.lines);
const LINES = pairs.length;
const PARTS = scene.summary.parts.length;

type Frame = {
  /** How many lines are cleaned, and how much of the summary is written. */
  cleaned: number;
  written: number;
  /** The description has been set out. */
  improved?: boolean;
  /** How far down the job the close-up has travelled, in percent of the card. 0 with no close-up. */
  close?: number;
  result?: boolean;
  ms: number;
};

/** The close-up follows the work down the card: the lines, the summary, the description. */
const AT = { lines: 0, summary: -16, description: -33 } as const;

const FRAMES: readonly Frame[] = [
  { cleaned: 0, written: 0, close: AT.lines, ms: 1400 },
  ...Array.from({ length: LINES }, (_, i) => ({ cleaned: i + 1, written: 0, close: AT.lines, ms: 650 })),
  { cleaned: LINES, written: 0, close: AT.summary, ms: 700 },
  ...Array.from({ length: PARTS }, (_, i) => ({ cleaned: LINES, written: i + 1, close: AT.summary, ms: 480 })),
  { cleaned: LINES, written: PARTS, close: AT.description, ms: 900 },
  { cleaned: LINES, written: PARTS, improved: true, close: AT.description, ms: 1300 },
  { cleaned: LINES, written: PARTS, improved: true, ms: 1100 },
  { cleaned: LINES, written: PARTS, improved: true, result: true, ms: 3600 },
];
const STILL = FRAMES.length - 1;
const CLOSE = 1.4;

const tint = "transition-[opacity,color,background-color,border-color] duration-[var(--duration-base)] ease-entrance";
/** `unwidow` ties a line's last two words together, which a narrow row cannot hold. */
const loose = (text: string) => text.replace(/ /g, " ");

const PANEL = "rounded-crisp-small border px-4 py-3";
const panel = (active: boolean, done: boolean) =>
  `${PANEL} ${tint} ${active ? "border-crisp-accent-light bg-crisp-ground/10" : done ? "border-crisp-ground/15 bg-crisp-ground/5" : "border-transparent bg-crisp-ground/5"}`;

/** A small state tag on a panel: what was done to it. */
const Tag = ({ on, children }: { on: boolean; children: string }) => (
  <span
    className={`rounded-full bg-crisp-outcome-light px-2 py-0.5 text-crisp-label font-medium text-crisp-ink ${tint} ${on ? "opacity-100" : "opacity-0"}`}
  >
    {children}
  </span>
);

/** A line of stand-in text. */
const Bar = ({ className = "" }: { className?: string }) => (
  <i className={`block h-1.5 rounded-full bg-current ${className}`} />
);

/** One line of the job: what the ATS sent, giving way to what it becomes. */
const Line = ({
  field,
  raw,
  clean,
  done,
  active,
  still,
}: {
  field: string;
  raw: string;
  clean: string;
  done: boolean;
  active: boolean;
  still: boolean;
}) => {
  const { v } = useSpring({ v: done ? 1 : 0, immediate: still });
  return (
    <li className={panel(active, done)}>
      <span className="block text-crisp-label text-crisp-ground/50">{field}</span>
      <span className="relative mt-1 block">
        {/* Both are always set, one over the other, so the row never changes
            height; the old line is gone before the new one arrives. */}
        <animated.span
          className="block truncate font-mono text-crisp-ui text-crisp-ground/60"
          style={{ opacity: v.to((n) => Math.max(0, 1 - n * 2.5)) }}
        >
          {loose(raw)}
        </animated.span>
        <animated.span
          className="absolute inset-0 block truncate text-crisp-button font-medium"
          style={{ opacity: v.to((n) => Math.max(0, (n - 0.4) / 0.6)), y: v.to((n) => `${(1 - n) * 40}%`) }}
        >
          {loose(clean)}
        </animated.span>
      </span>
    </li>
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
export const HomeFoundScene = ({
  paused = false,
  light = false,
}: {
  paused?: boolean;
  /** Shown light, with a hairline. Home shows it this way (19 Dec 2026): the
      black Aplify Intelligence panel sits directly above it. */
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
    const t = window.setTimeout(() => setAt((f) => (f + 1) % FRAMES.length), FRAMES[at].ms);
    return () => window.clearTimeout(t);
  }, [reduced, visible, paused, at]);

  const frame = FRAMES[reduced ? STILL : at];
  const close = frame.close !== undefined;
  const result = Boolean(frame.result);
  const linesDone = frame.cleaned === LINES;
  const written = frame.written === PARTS;
  const improved = Boolean(frame.improved);
  const [title, pay, place] = pairs;

  const camera = useSpring({ scale: close ? CLOSE : 1, y: frame.close ?? 0, immediate: reduced });
  const cut = useSpring({ v: result ? 1 : 0, immediate: reduced });
  const set = useSpring({ v: improved ? 1 : 0, immediate: reduced });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={scene.label}
      className={`relative w-full overflow-hidden rounded-crisp-stage bg-crisp-night text-crisp-ground ${light ? "crisp-scene-light border border-crisp-rule" : ""}`}
    >
      {/* The work: one job, top to bottom. */}
      <animated.div
        aria-hidden
        className="flex h-164 origin-top-left flex-col gap-3 p-5 md:p-10 lg:h-crisp-stage-tall"
        style={{
          scale: camera.scale,
          y: camera.y.to((v) => `${v}%`),
          opacity: cut.v.to((v) => Math.max(0, 1 - v * 2.5)),
        }}
      >
        <p className="flex shrink-0 items-center justify-between gap-3 text-crisp-small">
          <span className="flex items-center gap-2 font-medium">
            <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
            {loose(scene.by)}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-crisp-label font-medium ${tint} ${improved ? "bg-crisp-outcome-light text-crisp-ink" : frame.cleaned ? "bg-crisp-accent-light text-crisp-ink" : "bg-crisp-ground/10 text-crisp-ground/70"}`}
          >
            {loose(improved ? scene.after : frame.cleaned ? scene.working : scene.before)}
          </span>
        </p>

        <ul className="flex shrink-0 flex-col gap-2">
          {pairs.map((p, i) => (
            <Line
              key={p.field}
              field={p.field}
              raw={p.raw}
              clean={p.clean}
              done={frame.cleaned > i}
              active={close && frame.cleaned === i}
              still={reduced}
            />
          ))}
        </ul>

        {/* The summary: written, a phrase at a time. */}
        <div className={`shrink-0 ${panel(linesDone && !written && close, written)}`}>
          <p className="flex items-center justify-between gap-3">
            <span className="text-crisp-label text-crisp-ground/50">{loose(scene.summary.label)}</span>
            <Tag on={written}>{scene.summary.tag}</Tag>
          </p>
          <p className="mt-1.5 text-crisp-ui leading-crisp-body">
            {scene.summary.parts.map((part, i) => (
              <span key={part} className={`${tint} ${frame.written > i ? "opacity-100" : "opacity-0"}`}>
                {loose(part)}{" "}
              </span>
            ))}
          </p>
        </div>

        {/* The description: a wall, then the same words set out under headings. */}
        <div className={`min-h-0 flex-1 ${panel(written && !improved && close, improved)}`}>
          <p className="flex items-center justify-between gap-3">
            <span className="text-crisp-label text-crisp-ground/50">{loose(scene.description.label)}</span>
            <Tag on={improved}>{scene.description.tag}</Tag>
          </p>
          <div className="relative mt-3 text-crisp-ground/40">
            <animated.div className="flex flex-col gap-2" style={{ opacity: set.v.to((v) => Math.max(0, 1 - v * 2.5)) }}>
              {["w-full", "w-full", "w-11/12", "w-full", "w-full", "w-3/5"].map((w, i) => (
                <Bar key={i} className={w} />
              ))}
            </animated.div>
            <animated.div
              className="absolute inset-x-0 top-0 flex flex-col gap-2.5"
              style={{ opacity: set.v.to((v) => Math.max(0, (v - 0.4) / 0.6)) }}
            >
              {scene.description.headings.map((h, i) => (
                <div key={h} className="flex flex-col gap-2">
                  <span className="text-crisp-small font-medium text-crisp-ground">{loose(h)}</span>
                  <Bar className={i ? "w-2/3" : "w-11/12"} />
                  <Bar className={i ? "w-1/2" : "w-3/4"} />
                </div>
              ))}
            </animated.div>
          </div>
        </div>
      </animated.div>

      {/* The result: somebody searches, and this job is the answer. */}
      <animated.div
        aria-hidden
        className="absolute inset-0 flex flex-col justify-center gap-5 p-5 md:gap-6 md:p-10"
        style={{ opacity: cut.v.to((v) => Math.max(0, (v - 0.4) / 0.6)), y: cut.v.to((v) => `${(1 - v) * 6}%`) }}
      >
        <p className="flex h-12 items-center gap-3 rounded-full border border-crisp-ground/20 bg-crisp-ground/5 px-5 text-crisp-ui">
          <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-accent-light" />
          <span className="truncate">{loose(scene.result.query)}</span>
        </p>

        {/* Light, the roles are swapped for the scene, so the card asks for
            "night" and "ground" to come out white with navy type. */}
        <div
          className={`rounded-crisp-card p-6 md:p-8 ${light ? "border border-crisp-rule bg-crisp-night text-crisp-ground" : "bg-crisp-surface text-crisp-ink"}`}
        >
          <p className="text-crisp-small text-crisp-muted">{scene.result.site}</p>
          <p className="mt-2 text-crisp-title leading-crisp-title tracking-crisp-title">{loose(title.clean)}</p>
          <p className="mt-2 text-crisp-ui font-medium">
            {loose(pay.clean)} · {loose(place.clean)}
          </p>
          <p className="mt-3 text-crisp-ui leading-crisp-body text-crisp-muted">
            {scene.summary.parts.map(loose).join(" ")}
          </p>
          <p className="mt-5">
            <span className="inline-block rounded-full bg-crisp-action px-5 py-2 text-crisp-small font-medium text-crisp-action-ink">
              {scene.result.apply}
            </span>
          </p>
        </div>

        {/* The results underneath it: this job is the first of them. */}
        <div className="flex flex-col gap-3 text-crisp-ground/25">
          {["w-2/5", "w-1/3"].map((w) => (
            <div key={w} className="flex flex-col gap-2.5 rounded-crisp-card border border-crisp-ground/10 p-5">
              <Bar className={w} />
              <Bar className="w-4/5" />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="flex shrink-0 -space-x-2">
            {scene.result.marks.map((m) => (
              <span
                key={m}
                className="grid size-9 place-items-center rounded-full border border-crisp-ground/25 bg-crisp-night"
              >
                <Image
                  src={`/assets/marks/${m}.svg`}
                  alt=""
                  width={18}
                  height={18}
                  className={`size-4.5 object-contain ${m === "openai" && !light ? "invert" : ""}`}
                />
              </span>
            ))}
          </span>
          <p className="text-crisp-small leading-crisp-body text-crisp-ground/70">{loose(scene.result.line)}</p>
        </div>
      </animated.div>
    </div>
  );
};
