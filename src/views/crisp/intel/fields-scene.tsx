"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import { intelHero } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { loose, TINT, useTake } from "../use-take";

/**
 * The hero's scene: one job, put right a line at a time, on a camera that
 * goes in close (Stephen, 19 Dec 2026: it read as a grid of text; go right
 * in on a line, pan across it, and give the pieces some substance).
 *
 * Every field is a row of two pieces across the full width: what the feed
 * held, as a black slip of mono text, and what it became, as a white card.
 *
 *   1. wide: the whole job as it arrived, nine black slips down the left
 *   2. the camera goes in on the first slip, close enough that only a
 *      couple of rows are in view, then pans across to the right as that
 *      row's card arrives. Down a row, and again.
 *   3. it pulls back: nine slips, nine cards
 *
 * The count is not in the drawing. It rides in the corner of the stage as
 * a small notice, so it is there however close the camera is.
 *
 * The camera and the arrivals are springs; lights and dimming are discrete
 * states on token timing. Reduced motion shows the finished job, wide.
 */

const FIELDS = intelHero.fields;
const ROWS = FIELDS.length;

type Frame = { row: number; side: "wide" | "raw" | "clean" | "done"; ms: number };
const FRAMES: readonly Frame[] = [
  { row: -1, side: "wide", ms: 1600 },
  ...FIELDS.flatMap((_, i): Frame[] => [
    { row: i, side: "raw", ms: i === 0 ? 1200 : 700 },
    { row: i, side: "clean", ms: 950 },
  ]),
  { row: ROWS, side: "done", ms: 4800 },
];
const STILL = FRAMES.length - 1;

/** How close the camera goes. At this, under four rows and under half the width are in view. */
const CLOSE = 2.6;
/* The drawing is a grid of equal rows: a row of column labels, then the
   fields, then one empty row the count's notice sits over. So a row's
   middle, as a share of the height, is exact. Across, the slip and the
   card have their middles here, as shares of the width. */
const GRID_ROWS = ROWS + 2;
const rowAt = (row: number) => (row + 1.5) / GRID_ROWS;
const SLIP_AT = 0.2;
const CARD_AT = 0.8;
/** The pan that puts a point at the middle of the stage, kept inside the drawing's edges. */
const pan = (at: number) => Math.max((1 - CLOSE) * 100, Math.min(0, (0.5 - CLOSE * at) * 100));

export const FieldsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const frame = FRAMES[index];
  const close = frame.side === "raw" || frame.side === "clean";
  /** How many fields have been put right. */
  const fixed = frame.side === "done" ? ROWS : frame.side === "clean" ? frame.row + 1 : Math.max(0, frame.row);

  const camera = useSpring({
    scale: close ? CLOSE : 1,
    x: close ? pan(frame.side === "raw" ? SLIP_AT : CARD_AT) : 0,
    y: close ? pan(rowAt(frame.row)) : 0,
    immediate: reduced,
    config: { tension: 110, friction: 24 },
  });
  const bar = useSpring({ p: fixed / ROWS, immediate: reduced, config: { tension: 170, friction: 26 } });
  const cards = useSprings(
    ROWS,
    FIELDS.map((_, i) => ({ opacity: fixed > i ? 1 : 0, x: fixed > i ? 0 : -14, immediate: reduced })),
  );

  return (
    <div
      ref={ref}
      role="img"
      aria-label={intelHero.label}
      className="relative w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-band"
    >
      <animated.div
        aria-hidden
        className="grid h-140 origin-top-left px-3 py-2 md:h-176 md:px-8 md:py-4"
        style={{
          gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
          scale: camera.scale,
          x: camera.x.to((v) => `${v}%`),
          y: camera.y.to((v) => `${v}%`),
        }}
      >
        {/* The column labels sit on the same grid as the pieces under them. */}
        <p className="grid grid-cols-12 items-end gap-x-2 pb-2 text-crisp-label font-medium text-crisp-muted md:gap-x-4 md:text-crisp-small">
          <span className="col-span-5 px-3 md:px-4">{loose(intelHero.from)}</span>
          <span className="col-span-5 col-start-8 px-3 md:px-4">{loose(intelHero.to)}</span>
        </p>

        {FIELDS.map((f, i) => {
          const now = close && frame.row === i;
          const done = fixed > i;
          const missing = "missing" in f;
          return (
            <div
              key={f.field}
              className={`grid grid-cols-12 items-stretch gap-x-2 py-1 md:gap-x-4 md:py-1.5 ${TINT} ${close && !now ? "opacity-35" : ""}`}
            >
              {/* What the feed held: a black slip, or a dashed gap where it held nothing. */}
              <div
                className={`col-span-5 flex min-w-0 flex-col justify-center rounded-crisp-small px-3 md:px-4 ${TINT} ${
                  missing
                    ? "border border-dashed border-crisp-muted/50 text-crisp-muted"
                    : `bg-crisp-night ${done && !now ? "text-crisp-ground/45" : "text-crisp-ground"}`
                }`}
              >
                <span className={`text-crisp-label font-medium uppercase ${missing ? "" : "text-crisp-ground/50"}`}>{loose(f.field)}</span>
                <span className={`truncate text-crisp-label md:text-crisp-small ${missing ? "" : "font-mono"}`}>{loose(f.raw)}</span>
              </div>

              {/* The hand-over: lit while this row is being read, ticked once it is done. */}
              <div className="col-span-2 flex items-center justify-center">
                <span
                  className={`flex size-6 items-center justify-center rounded-full md:size-8 ${TINT} ${
                    done
                      ? "bg-crisp-accent text-crisp-action-ink"
                      : now
                        ? "bg-crisp-ink text-crisp-ground"
                        : "bg-crisp-surface text-crisp-muted"
                  }`}
                >
                  {done ? (
                    <Check strokeWidth={2.5} className="size-3 md:size-4" />
                  ) : now ? (
                    <Sparkles strokeWidth={ICON_STROKE} className="size-3 text-crisp-highlight md:size-4" />
                  ) : (
                    <ArrowRight strokeWidth={ICON_STROKE} className="size-3 md:size-4" />
                  )}
                </span>
              </div>

              {/* What it became: a white card, arriving from the left. */}
              <animated.div
                style={{ opacity: cards[i].opacity, x: cards[i].x }}
                className="col-span-5 flex min-w-0 flex-col justify-center rounded-crisp-small border border-crisp-rule bg-crisp-surface px-3 md:px-4"
              >
                <span className="text-crisp-label font-medium text-crisp-accent uppercase">{loose(f.field)}</span>
                <span className="truncate text-crisp-label font-medium text-crisp-ink md:text-crisp-ui">{loose(f.clean)}</span>
              </animated.div>
            </div>
          );
        })}
      </animated.div>

      {/* The count, as a notice in the corner: outside the camera, so always in view. */}
      <p
        aria-hidden
        className="absolute right-3 bottom-3 flex items-center gap-3 rounded-full bg-crisp-ink py-2 pr-4 pl-3 text-crisp-small font-medium text-crisp-ground md:right-5 md:bottom-5"
      >
        <span className={`flex size-6 items-center justify-center rounded-full ${TINT} ${fixed === ROWS ? "bg-crisp-accent" : "bg-crisp-ground/15"}`}>
          {fixed === ROWS ? <Check strokeWidth={2.5} className="size-3.5" /> : <Sparkles strokeWidth={ICON_STROKE} className="size-3.5 text-crisp-highlight" />}
        </span>
        <span className="tabular-nums">
          {loose(intelHero.count.replace("{n}", String(fixed)).replace("{total}", String(ROWS)))}
        </span>
        <span className="hidden h-1 w-16 overflow-hidden rounded-full bg-crisp-ground/20 sm:block">
          <animated.span
            className="block h-full origin-left rounded-full bg-crisp-accent-light"
            style={{ transform: bar.p.to((p) => `scaleX(${p})`) }}
          />
        </span>
      </p>
    </div>
  );
};
