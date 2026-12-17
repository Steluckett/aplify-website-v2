"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

import { crispProblem } from "@/data/content/crisp";

/**
 * The leak: the completion problem, drawn as a river (Stephen, 17 Dec
 * 2026). People pour in from off the left edge of the screen as one wide,
 * winding stream, in the site's sky. It meets three walls, the job advert,
 * the job search and the apply form. At each, part of the stream hits the
 * wall, drops down it and comes to rest in a heap at its foot. What is
 * left by the far side is a handful, and those few are the win: they turn
 * violet, swell and gather at the right.
 *
 * So the finished picture is three heaps, the largest at the form, and a
 * few who got through. It holds, clears, and runs again.
 *
 * It replaced a single line drawn across a chart, which was SonicJobs' own
 * device. Cuts along the way: straight lanes with heaps (a diagram, not a
 * flow), then a river with no heaps (the loss drained away with it). This
 * is both: it flows like the second and lands like the first.
 *
 * Nothing here is a statistic except the last wall: of those who reach the
 * form, the share who stop there is drawn to Brandon Trust's approved 85%.
 * The first two walls carry no figure and claim none.
 *
 * One spring is the clock. Every dot's place is worked out from it and the
 * dot's own start, so the stream never bunches. Reduced motion gets the
 * finished picture, still.
 */

const { leak } = crispProblem;

/** Where the walls stand across the screen, in percent. */
const GATES = [25, 50, 75] as const;
/** The stream starts off screen, and the ones who get through gather about here, in percent. */
const FROM = -6;
const HOME = 94;
/** How many people are in one run. */
const COUNT = 180;
/**
 * How many of them stop at each wall; the rest get through. Of the 84 who
 * reach the form, 70 stop: five in six, drawn to the approved 85%.
 */
const DROP = [50, 46, 70] as const;

/** One run, the hold on the finished picture, and the clearing before the next, in milliseconds. */
const RUN_MS = 11000;
const HOLD_MS = 2800;
const CLEAR_MS = 500;
/** How much of the run the last person waits before setting off, and how much a full crossing takes. */
const STAGGER = 0.52;
const CROSSING = 0.44;
/** The stream's middle, how far it spreads, and how far it winds, in percent of the field's height. */
const MIDDLE = 30;
const SPREAD = 15;
const WIND = 7;
/** How many bends there are across the screen, and how many times they travel past in one run. */
const BENDS = 1.6;
const DRIFT = 2.5;
/** Each dot's own small wobble, in percent of the height. */
const WOBBLE = 2;
/** A dot that stops: how much further the stream would have carried it while it drops, in percent of the width. */
const FALL_OVER = 9;
/**
 * The heap at the foot of a wall: its floor in percent of the height, how
 * many it is wide, a slot and the gap to the wall in pixels, and how faded
 * the ones in it are.
 */
const FLOOR = 96;
const HEAP_WIDE = 8;
const SLOT = 11;
const HEAP_GAP = 9;
const AT_REST = 0.5;
/** The ones who make it: over how much of the width they turn, and how large they get. */
const WIN_OVER = 7;
const WIN_SCALE = 2.2;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const TAU = Math.PI * 2;

/** A small seeded generator, so the stream is the same on the server and in the browser. */
const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Dot = {
  /** When in the run it sets off, 0 to `STAGGER`. */
  wait: number;
  /** Where it sits across the stream, -1 to 1, and its own wobble. */
  lane: number;
  wobble: number;
  /** The wall it stops at (0, 1, 2), or 3 if it gets through. */
  fate: number;
  /** Its place in its wall's heap, or among those who got through. */
  col: number;
  row: number;
  big: boolean;
};

const DOTS: readonly Dot[] = (() => {
  const rnd = seeded(20261217);
  const fates = [
    ...DROP.flatMap((n, gate) => Array.from({ length: n }, () => gate)),
    ...Array.from({ length: COUNT - DROP.reduce((a, b) => a + b, 0) }, () => 3),
  ];
  /* Mix the fates through the stream, so no stretch of it is all one kind. */
  for (let i = fates.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [fates[i], fates[j]] = [fates[j], fates[i]];
  }
  /* In setting-off order, so the first to reach a wall take the bottom of its heap. */
  const placed = [0, 0, 0, 0];
  return fates.map((fate, i) => {
    const slot = placed[fate]++;
    return {
      wait: ((i + rnd() * 0.9) / COUNT) * STAGGER,
      /* Two draws averaged: more of the stream in the middle than at its banks. */
      lane: rnd() + rnd() - 1,
      wobble: rnd() * TAU,
      fate,
      col: slot % HEAP_WIDE,
      row: Math.floor(slot / HEAP_WIDE),
      big: rnd() > 0.6,
    };
  });
})();

/** Where the middle of the stream is at `x` percent across, at clock `p`. */
const bend = (x: number, p: number) => MIDDLE + WIND * Math.sin(TAU * ((x / 100) * BENDS - p * DRIFT));

/**
 * One dot at clock `p`. `x` and `y` are percent of the field; `dx` and `dy`
 * are pixels on top, for its slot in a heap. `rest` is how settled a
 * stopped dot is, and `won` how much of a winner one that got through is.
 */
const place = (dot: Dot, p: number) => {
  const flowed = FROM + clamp((p - dot.wait) / CROSSING) * (106 - FROM);
  const own = dot.lane * SPREAD + WOBBLE * Math.sin(TAU * (p * 4) + dot.wobble);

  if (dot.fate === 3) {
    const stop = HOME + dot.lane * 3;
    const x = Math.min(flowed, stop);
    const won = clamp((x - GATES[2]) / WIN_OVER);
    return { x, y: bend(x, p) + own * (1 - 0.3 * won), dx: 0, dy: 0, rest: 0, won };
  }

  const wall = GATES[dot.fate];
  if (flowed <= wall) return { x: flowed, y: bend(flowed, p) + own, dx: 0, dy: 0, rest: 0, won: 0 };
  /* Hits the wall, then drops down it, gathering speed, into its slot. */
  const fell = clamp((flowed - wall) / FALL_OVER);
  const rest = fell * fell;
  const from = bend(wall, dot.wait + ((wall - FROM) / (106 - FROM)) * CROSSING) + own;
  return {
    x: wall,
    y: from + (FLOOR - from) * rest,
    dx: -(HEAP_GAP + dot.col * SLOT) * clamp(fell * 1.6),
    dy: -dot.row * SLOT * rest,
    rest,
    won: 0,
  };
};

export const CrispLeak = () => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [{ p, show }, api] = useSpring(() => ({ p: 1, show: 1 }));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    let alive = true;
    /* A run, a hold on the finished picture, a clearing, and again. From the
       top each time it comes into view. */
    void api.start({
      to: async (next) => {
        while (alive) {
          await next({ show: 0, config: { duration: CLEAR_MS } });
          await next({ p: 0, immediate: true });
          await next({ show: 1, immediate: true });
          await next({ p: 1, config: { duration: RUN_MS } });
          await next({ show: 1, delay: HOLD_MS, immediate: true });
        }
      },
    });
    return () => {
      alive = false;
      api.stop();
    };
  }, [api, reduced, visible]);

  return (
    <figure className="mt-crisp-rhythm-content">
      <figcaption className="sr-only">{leak.label}</figcaption>

      {/* Full width of the screen: the stream comes in from its very edge. */}
      <div aria-hidden>
        <div ref={ref} className="relative h-72 overflow-hidden md:h-88">
          {GATES.map((g) => (
            <i key={g} className="absolute inset-y-0 w-px bg-crisp-rule" style={{ left: `${g}%` }} />
          ))}
          <animated.div className="absolute inset-0" style={{ opacity: show }}>
            {size.w
              ? DOTS.map((dot, i) => (
                  <animated.i
                    key={i}
                    className={`absolute top-0 left-0 block rounded-full bg-crisp-accent ${dot.big ? "-mt-1.5 -ml-1.5 size-3" : "-mt-1 -ml-1 size-2"}`}
                    style={{
                      x: p.to((v) => {
                        const at = place(dot, v);
                        return (at.x / 100) * size.w + at.dx;
                      }),
                      y: p.to((v) => {
                        const at = place(dot, v);
                        return (at.y / 100) * size.h + at.dy;
                      }),
                      opacity: p.to((v) => 1 - (1 - AT_REST) * place(dot, v).rest),
                      /* In the heap everyone is the same small size; a winner swells. */
                      scale:
                        dot.fate === 3
                          ? p.to((v) => 1 + (WIN_SCALE - 1) * place(dot, v).won)
                          : dot.big
                            ? p.to((v) => 1 - 0.33 * place(dot, v).rest)
                            : 1,
                    }}
                  >
                    {/* The ones who make it: violet, with a glow that opens as they cross. */}
                    {dot.fate === 3 ? (
                      <>
                        <animated.i
                          className="absolute -inset-1.5 block rounded-full bg-crisp-outcome/25"
                          style={{ opacity: p.to((v) => place(dot, v).won) }}
                        />
                        <animated.i
                          className="absolute inset-0 block rounded-full bg-crisp-outcome"
                          style={{ opacity: p.to((v) => place(dot, v).won) }}
                        />
                      </>
                    ) : null}
                  </animated.i>
                ))
              : null}
          </animated.div>
        </div>

        {/* Each gate's name, with weight, over why people leave there. */}
        <div className="relative mt-5 h-16">
          {leak.gates.map((g, i) => (
            <p
              key={g.label}
              className="absolute top-0 -translate-x-1/2 text-center whitespace-nowrap"
              style={{ left: `${GATES[i]}%` }}
            >
              <span className="block text-crisp-body font-medium text-crisp-ink md:text-crisp-title md:leading-crisp-title md:tracking-crisp-title">
                <span className="md:hidden">{g.short}</span>
                <span className="hidden md:inline">{g.label}</span>
              </span>
              <span className="mt-1.5 hidden text-crisp-small text-crisp-muted md:block">{g.why}</span>
            </p>
          ))}
        </div>
      </div>
    </figure>
  );
};
