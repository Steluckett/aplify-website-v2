"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { Check, Sparkles } from "lucide-react";

import { intelHero } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { loose, TINT, useTake } from "../use-take";

/**
 * The hero's scene: the feed comes in, and Aplify Intelligence reads it a
 * field at a time (Stephen, 19 Dec 2026, fourth cut: black slips pulled the
 * eye to the wrong side, and filled blue ticks were heavy. What matters is
 * what each field becomes).
 *
 *   1. the feed arrives: one quiet grey sheet on the left, its nine lines
 *      coming in from the top, in mono, as a file would
 *   2. a small dark reader, the one strong mark, steps down the sheet. The
 *      line it is on lifts to white and ink; beside it, what that line
 *      became arrives as a white card. A light tick is left behind.
 *   3. the reader is done: a quiet sheet on the left, nine cards on the right
 *
 * So the left never competes: it is grey on a grey sheet until it is being
 * read. The stage itself is white (Stephen, same day: he preferred it to a
 * grey one); the cards are outlined on it and carry the only ink.
 *
 * The camera eases in a little and follows the reader down. (A cut that
 * went in to 2.6x and panned across every row was tried the same day and
 * was dizzying.) The drawing is inset at the sides by what the push takes
 * off, so no row is cropped. The count rides in the corner, outside the
 * camera. Camera and arrivals are springs; lights are discrete states on
 * token timing. Reduced motion shows the finished job, wide.
 */

const FIELDS = intelHero.fields;
const ROWS = FIELDS.length;

type Frame = { row: number; side: "empty" | "arrive" | "row" | "done"; ms: number };
const FRAMES: readonly Frame[] = [
  { row: -1, side: "empty", ms: 350 },
  { row: -1, side: "arrive", ms: 1900 },
  ...FIELDS.map((_, i): Frame => ({ row: i, side: "row", ms: i === 0 ? 1400 : 1000 })),
  { row: ROWS, side: "done", ms: 4800 },
];
const STILL = FRAMES.length - 1;

/** How far the camera eases in. Gentle: the whole width of a row stays in view. */
const CLOSE = 1.2;
/* The drawing is a grid of equal rows: a row of column labels, then the
   fields, then one empty row the count's notice sits over. So a row's
   middle, as a share of the height, is exact. */
const GRID_ROWS = ROWS + 2;
const rowAt = (row: number) => (row + 1.5) / GRID_ROWS;
const INSET = `${((1 - 1 / CLOSE) / 2) * 100}%`;
/** The pan that puts a point at the middle of the stage, kept inside the drawing's edges. */
const pan = (at: number) => Math.max((1 - CLOSE) * 100, Math.min(0, (0.5 - CLOSE * at) * 100));
/** The gap between one line of the feed arriving and the next, in milliseconds. */
const FEED_STAGGER = 110;

export const FieldsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const frame = FRAMES[index];
  const close = frame.side === "row";
  const here = frame.side !== "empty";
  /** How many fields have been put right. */
  const fixed = frame.side === "done" ? ROWS : close ? frame.row + 1 : 0;

  const camera = useSpring({
    scale: close ? CLOSE : 1,
    x: close ? pan(0.5) : 0,
    y: close ? pan(rowAt(frame.row)) : 0,
    immediate: reduced,
    config: { tension: 90, friction: 26 },
  });
  const bar = useSpring({ p: fixed / ROWS, immediate: reduced, config: { tension: 170, friction: 26 } });
  /* The feed's lines come in from the top, one after another, and are gone
     at once when the take starts over. */
  const feed = useSprings(
    ROWS,
    FIELDS.map((_, i) => ({
      opacity: here ? 1 : 0,
      y: here ? 0 : -8,
      delay: here && !reduced ? i * FEED_STAGGER : 0,
      immediate: reduced || !here,
    })),
  );
  const cards = useSprings(
    ROWS,
    FIELDS.map((_, i) => ({ opacity: fixed > i ? 1 : 0, x: fixed > i ? 0 : -14, immediate: reduced })),
  );

  return (
    <div
      ref={ref}
      role="img"
      aria-label={intelHero.label}
      className="relative w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <animated.div
        aria-hidden
        className="grid h-140 origin-top-left grid-cols-12 gap-x-2 py-2 md:h-176 md:gap-x-4 md:py-4"
        style={{
          /* Inset by exactly what the push takes off each side, so no row is cropped. */
          paddingInline: INSET,
          gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
          scale: camera.scale,
          x: camera.x.to((v) => `${v}%`),
          y: camera.y.to((v) => `${v}%`),
        }}
      >
        {/* The column labels sit on the same grid as what is under them. */}
        <p className="col-span-5 self-end px-3 pb-2 text-crisp-label font-medium text-crisp-muted md:px-4 md:text-crisp-small">
          {loose(intelHero.from)}
        </p>
        <p className="col-span-5 col-start-8 self-end px-3 pb-2 text-crisp-label font-medium text-crisp-ink md:px-4 md:text-crisp-small">
          {loose(intelHero.to)}
        </p>

        {/* The feed, as one sheet behind its nine lines. */}
        <div
          className="col-span-5 col-start-1 rounded-crisp-card bg-crisp-band"
          style={{ gridRow: `2 / span ${ROWS}` }}
        />

        {FIELDS.map((f, i) => {
          const now = close && frame.row === i;
          const done = fixed > i;
          const missing = "missing" in f;
          const row = { gridRow: i + 2 };
          return (
            <div key={f.field} className="contents">
              {/* A line of the feed: grey on grey, until it is the one being read. */}
              <animated.div
                style={{ ...row, opacity: feed[i].opacity, y: feed[i].y }}
                className={`col-span-5 col-start-1 mx-1 my-0.5 flex min-w-0 flex-col justify-center rounded-crisp-small px-2 md:mx-1.5 md:my-1 md:px-3 ${TINT} ${now ? "bg-crisp-surface" : ""}`}
              >
                <span className={`text-crisp-label font-medium uppercase ${TINT} ${now ? "text-crisp-accent" : "text-crisp-muted/70"}`}>
                  {loose(f.field)}
                </span>
                <span
                  className={`truncate text-crisp-label md:text-crisp-small ${missing ? "" : "font-mono"} ${TINT} ${now ? "text-crisp-ink" : done ? "text-crisp-muted/60" : "text-crisp-muted"}`}
                >
                  {loose(f.raw)}
                </span>
              </animated.div>

              {/* The reader: the one strong mark, on the line it is reading. A light tick where it has been. */}
              <div style={row} className="col-span-2 col-start-6 flex items-center justify-center">
                {now ? (
                  <span className="flex size-6 items-center justify-center rounded-full bg-crisp-ink md:size-8">
                    <Sparkles strokeWidth={ICON_STROKE} className="size-3 text-crisp-highlight md:size-4" />
                  </span>
                ) : (
                  <Check strokeWidth={2} className={`size-3.5 text-crisp-accent md:size-4 ${TINT} ${done ? "" : "opacity-0"}`} />
                )}
              </div>

              {/* What it became: the only white, and the only ink, on the stage. */}
              <animated.div
                style={{ ...row, opacity: cards[i].opacity, x: cards[i].x }}
                className="col-span-5 col-start-8 my-0.5 flex min-w-0 flex-col justify-center rounded-crisp-small border border-crisp-rule bg-crisp-surface px-3 md:my-1 md:px-4"
              >
                <span className="text-crisp-label font-medium text-crisp-muted uppercase">{loose(f.field)}</span>
                <span className="truncate text-crisp-label font-medium text-crisp-ink md:text-crisp-body">{loose(f.clean)}</span>
              </animated.div>
            </div>
          );
        })}
      </animated.div>

      {/* The count, as a notice in the corner: outside the camera, so always in view. */}
      <p
        aria-hidden
        className="absolute right-3 bottom-3 flex items-center gap-3 rounded-full border border-crisp-rule bg-crisp-surface py-2 pr-4 pl-3 text-crisp-small font-medium text-crisp-ink md:right-5 md:bottom-5"
      >
        {fixed === ROWS ? (
          <Check strokeWidth={2} className="size-4 text-crisp-accent" />
        ) : (
          <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-muted" />
        )}
        <span className="tabular-nums">
          {loose(intelHero.count.replace("{n}", String(fixed)).replace("{total}", String(ROWS)))}
        </span>
        <span className="hidden h-1 w-16 overflow-hidden rounded-full bg-crisp-band sm:block">
          <animated.span
            className="block h-full origin-left rounded-full bg-crisp-accent"
            style={{ transform: bar.p.to((p) => `scaleX(${p})`) }}
          />
        </span>
      </p>
    </div>
  );
};
