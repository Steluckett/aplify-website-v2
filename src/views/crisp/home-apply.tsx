"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { Check, FileText, Lock, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { crispApplyScene as scene } from "@/data/content/crisp";

import { ICON_STROKE } from "./primitives";
import { useArrive } from "./use-arrive";

/**
 * Home's Aplify Apply scene, on the pattern the job search scene set
 * (Stephen, 17 Dec 2026: "so we haven't just got a mobile sat there… all
 * the animations from now on need to follow the pattern").
 *
 * One take, on a loop:
 *   1. Close on the Apply button of a job page, with the advert above it
 *      (its facts, then the description under headings). It is pressed.
 *   2. Pull back. The form has opened on the same page, and the address
 *      has not changed. Three yes or no questions are answered. (No step
 *      bar: Aplify Apply does not have one, so drawing one misleads.)
 *   3. Push in on the details as they fill in.
 *   4. Pull back. A CV is added from the phone.
 *   5. Done, and the application slides up as it lands in the dashboard.
 *
 * The address bar never changes, in any frame: that is "no redirect",
 * shown and not said. The camera and the arrivals are springs; answers,
 * and fields are discrete state on token timing. It plays only
 * while on screen, and reduced motion gets the finished frame.
 */

type Step = 0 | 1 | 2 | 3;
type Frame = {
  /** Still the job page: the form has not opened. */
  page?: boolean;
  pressed?: boolean;
  step?: Step;
  /** How many questions are answered, fields filled. */
  answered?: number;
  filled?: number;
  cv?: boolean;
  /** What the camera is close on. */
  close?: "button" | "fields";
  ms: number;
};

const FRAMES: readonly Frame[] = [
  { page: true, close: "button", ms: 1200 },
  { page: true, close: "button", pressed: true, ms: 550 },
  { step: 0, answered: 0, ms: 800 },
  { step: 0, answered: 1, ms: 450 },
  { step: 0, answered: 2, ms: 450 },
  { step: 0, answered: 3, ms: 800 },
  { step: 1, filled: 0, close: "fields", ms: 600 },
  { step: 1, filled: 1, close: "fields", ms: 550 },
  { step: 1, filled: 2, close: "fields", ms: 550 },
  { step: 1, filled: 3, close: "fields", ms: 800 },
  { step: 2, ms: 900 },
  { step: 2, cv: true, ms: 1000 },
  { step: 3, ms: 3000 },
];
const STILL = FRAMES.length - 1;
const CLOSE = { button: 1.3, fields: 1.6 } as const;
/**
 * Where each close-up grows from. The fields push in hard from their left
 * edge, so the labels and what is typed stay in frame and the rest runs off
 * the right and the top: close enough to bleed off the frame, not so little
 * that it only crowds the edge (Stephen, 17 Dec 2026).
 */
const ORIGIN = {
  button: "origin-bottom-left",
  fields: "origin-[0%_20%]",
} as const;
/** The origin in force on every frame: the last close-up's, so pulling back never jumps. */
const ORIGINS = FRAMES.map((_, i) => {
  for (let k = i; k >= 0; k--) {
    const c = FRAMES[k].close;
    if (c) return ORIGIN[c];
  }
  return ORIGIN.button;
});

/** The stand-in lines of the advert under each heading on the job page. */
const PAGE_LINES = [
  ["w-full", "w-11/12", "w-full", "w-4/5", "w-3/5"],
  ["w-4/5", "w-full", "w-11/12", "w-full", "w-2/3"],
  ["w-full", "w-11/12", "w-4/5", "w-1/2"],
] as const;
/** A phone has room for this many lines a section. */
const PHONE_LINES = 3;

const tint =
  "transition-[opacity,color,background-color,border-color] duration-[var(--duration-base)] ease-entrance";
/** `unwidow` ties a line's last two words together, which a narrow frame cannot hold. */
const loose = (text: string) => text.replace(/ /g, " ");

/** One step's contents. Mounted fresh for each step, so its parts arrive one after another. */
const Body = ({ frame, still }: { frame: Frame; still: boolean }) => {
  const count = frame.page
    ? scene.page.sections.length + 1
    : frame.step === 0
      ? scene.questions.length
      : frame.step === 1
        ? scene.fields.length
        : 1;
  const trail = useArrive(count, still);
  const landed = useSpring({
    v: frame.step === 3 ? 1 : 0,
    delay: still ? 0 : 500,
    immediate: still,
  });

  if (frame.page)
    return (
      <ul className="flex h-full flex-col gap-6 overflow-hidden">
        <animated.li style={trail[0]} className="flex flex-wrap gap-1.5">
          {scene.page.chips.map((c) => (
            <span
              key={c}
              className="rounded-full bg-crisp-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-ink"
            >
              {loose(c)}
            </span>
          ))}
        </animated.li>
        {scene.page.sections.map((heading, i) => (
          <animated.li
            key={heading}
            style={trail[i + 1]}
            className="flex flex-col gap-2"
          >
            <span className="text-crisp-ui font-medium text-crisp-ink">
              {loose(heading)}
            </span>
            {PAGE_LINES[i].map((w, n) => (
              <i
                key={n}
                className={`h-2 shrink-0 rounded-full bg-crisp-wash-strong ${w} ${n >= PHONE_LINES ? "hidden sm:block" : "block"}`}
              />
            ))}
          </animated.li>
        ))}
      </ul>
    );

  if (frame.step === 0)
    return (
      <ul className="flex h-full flex-col gap-3">
        {trail.map((style, i) => {
          const yes = (frame.answered ?? 0) > i;
          return (
            <animated.li
              key={scene.questions[i]}
              style={style}
              className="rounded-crisp-panel border border-crisp-rule p-3.5"
            >
              <span className="block text-crisp-ui font-medium text-crisp-ink">
                {loose(scene.questions[i])}
              </span>
              <span className="mt-3 grid grid-cols-2 gap-2 text-center text-crisp-small font-medium">
                <span
                  className={`rounded-full py-2 ${tint} ${yes ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash text-crisp-ink"}`}
                >
                  {scene.yes}
                </span>
                <span className="rounded-full bg-crisp-wash py-2 text-crisp-ink">
                  {scene.no}
                </span>
              </span>
            </animated.li>
          );
        })}
      </ul>
    );

  if (frame.step === 1)
    return (
      <ul className="flex h-full flex-col gap-3">
        {trail.map((style, i) => {
          const f = scene.fields[i];
          const filled = (frame.filled ?? 0) > i;
          const typing = (frame.filled ?? 0) === i;
          return (
            <animated.li key={f.label} style={style}>
              <span className="block text-crisp-small text-crisp-muted">
                {f.label}
              </span>
              <span
                className={`mt-1.5 flex h-12 items-center justify-between gap-3 rounded-crisp-small border px-4 text-crisp-ui text-crisp-ink ${tint} ${typing ? "border-crisp-accent" : "border-crisp-rule"}`}
              >
                <span
                  className={`truncate ${tint} ${filled ? "opacity-100" : "opacity-0"}`}
                >
                  {f.value}
                </span>
                {typing ? <i className="h-4 w-px bg-crisp-ink" /> : null}
                <Check
                  strokeWidth={ICON_STROKE}
                  className={`size-4 shrink-0 text-crisp-accent ${tint} ${filled ? "opacity-100" : "opacity-0"}`}
                />
              </span>
            </animated.li>
          );
        })}
      </ul>
    );

  if (frame.step === 2)
    return (
      <animated.div
        style={trail[0]}
        className={`flex h-full flex-col items-center justify-center gap-3 rounded-crisp-panel border px-6 text-center ${tint} ${frame.cv ? "border-crisp-accent bg-crisp-accent-wash" : "border-dashed border-crisp-rule"}`}
      >
        <span
          className={`grid size-14 place-items-center rounded-full ${tint} ${frame.cv ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash text-crisp-accent"}`}
        >
          {frame.cv ? (
            <FileText strokeWidth={ICON_STROKE} className="size-6" />
          ) : (
            <Upload strokeWidth={ICON_STROKE} className="size-6" />
          )}
        </span>
        <span className="text-crisp-button font-medium text-crisp-ink">
          {frame.cv ? scene.cv.file : scene.cv.ask}
        </span>
        <span
          className={`text-crisp-small ${frame.cv ? "font-medium text-crisp-accent" : "text-crisp-muted"}`}
        >
          {frame.cv ? scene.cv.added : loose(scene.cv.hint)}
        </span>
      </animated.div>
    );

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-4 text-center">
      <animated.span
        style={trail[0]}
        className="grid size-20 place-items-center rounded-full bg-crisp-outcome text-crisp-action-ink"
      >
        <Check strokeWidth={ICON_STROKE} className="size-10" />
      </animated.span>
      <animated.span
        style={trail[0]}
        className="-mt-0 flex flex-col gap-1 pb-20"
      >
        <span className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
          {scene.done.title}
        </span>
        <span className="text-crisp-ui text-crisp-muted">
          {scene.done.text}
        </span>
      </animated.span>
      {/* The other end of it: the application arriving. */}
      <animated.span
        className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 rounded-crisp-small border border-crisp-outcome bg-crisp-outcome-wash px-4 py-3 text-left"
        style={{ opacity: landed.v, y: landed.v.to((v) => `${(1 - v) * 40}%`) }}
      >
        <span className="min-w-0">
          <span className="block text-crisp-small font-medium text-crisp-outcome">
            {loose(scene.landed.label)}
          </span>
          <span className="block truncate text-crisp-ui font-medium text-crisp-ink">
            {scene.landed.who} · {loose(scene.job.title)}
          </span>
        </span>
        <span className="shrink-0 text-crisp-small text-crisp-muted">
          {loose(scene.landed.when)}
        </span>
      </animated.span>
    </div>
  );
};

/** How much of the card must be on screen before the scene starts. */
const IN_VIEW = 0.45;
/** The frame a paused scene rests on: its most telling one. */
const POSTER = FRAMES.findIndex((f) => f.answered === 3);

/**
 * `paused` holds the scene on its poster frame until it is let go. Home's
 * overview uses it: the five scenes sit still in its cards and play on hover.
 */
export const HomeApplyScene = ({ paused = false }: { paused?: boolean }) => {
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
  const camera = useSpring({
    scale: frame.close ? CLOSE[frame.close] : 1,
    immediate: reduced,
  });
  const step = frame.step ?? -1;
  const last = step === 3;
  const button = frame.page
    ? scene.apply
    : step === 2
      ? scene.send
      : scene.next;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={scene.label}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <animated.div
        aria-hidden
        className={`flex h-148 flex-col gap-4 p-5 md:gap-5 md:p-10 lg:h-crisp-stage-tall ${ORIGINS[index]}`}
        style={{ scale: camera.scale }}
      >
        {/* The address: the same in every frame. */}
        <p className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-crisp-wash px-4 text-crisp-small text-crisp-muted">
          <Lock strokeWidth={ICON_STROKE} className="size-3.5 shrink-0" />
          <span className="truncate">{scene.address}</span>
        </p>

        <div className="shrink-0">
          <p className="text-crisp-button font-medium text-crisp-ink">
            {loose(scene.job.title)}
          </p>
          <p className="mt-0.5 text-crisp-small text-crisp-muted">
            {loose(scene.job.meta)}
          </p>
        </div>

        <div className="min-h-0 flex-1">
          <Body
            key={frame.page ? "page" : step}
            frame={frame}
            still={reduced}
          />
        </div>

        <p
          className={`flex h-12 shrink-0 items-center justify-center rounded-full text-crisp-button font-medium text-crisp-action-ink ${tint} ${last ? "opacity-0" : "opacity-100"} ${frame.pressed ? "bg-crisp-action-hover" : "bg-crisp-action"}`}
        >
          {button}
        </p>
      </animated.div>
    </div>
  );
};
