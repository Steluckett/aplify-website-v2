"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { type CSSProperties, type ReactNode, createContext, useContext, useEffect, useMemo, useState } from "react";

import { useTake } from "../use-take";

/**
 * How an advert moves. A moving advert is the still one, built up: it plays
 * through a number of BEATS, and each piece of it names the beat it arrives
 * on. After the last beat it holds, complete, then starts again. A still
 * advert is every beat at once.
 *
 * The clock is the site's own (`useTake`): it only runs while the advert is
 * on screen, restarts when it comes back into view, and reduced motion gets
 * the finished frame. Arrivals and growth are springs; a swap of colour is
 * a state change on token timing (hard rule 1, ADR-0014).
 */

/** Every beat at once: a still advert. */
const STILL = Number.POSITIVE_INFINITY;
/** How long a beat lasts, and how long the finished advert holds, in ms. */
const BEAT_MS = 520;
const HOLD_MS = 3800;
/** How far a piece rises as it arrives, as a share of the advert's short side. */
const RISE = 2.4;
/** How much larger than its size a big headline's line arrives. */
const SLAM = 1.08;

const Beat = createContext(STILL);
export const useBeat = () => useContext(Beat);
export const BeatProvider = Beat.Provider;

const frameSets = new Map<number, readonly { ms: number }[]>();
const framesFor = (beats: number) => {
  const found = frameSets.get(beats);
  if (found) return found;
  const made = Array.from({ length: beats + 1 }, (_, i) => ({ ms: i === beats ? HOLD_MS : BEAT_MS }));
  frameSets.set(beats, made);
  return made;
};

/** The advert's clock. Put `ref` on its root; hand `beat` to `BeatProvider`. */
export const usePlay = (moving: boolean, beats: number) => {
  const { ref, index } = useTake(framesFor(beats), beats);
  return { ref, beat: moving ? index : STILL };
};

/** A piece that fades up into place on its beat. */
export const Rise = ({
  at,
  children,
  className = "",
  style,
}: {
  at: number;
  children: ReactNode;
  className?: string;
  /** Extra placement that comes from data, such as how far a picture is nudged. */
  style?: CSSProperties;
}) => {
  const beat = useBeat();
  const reduced = Boolean(useReducedMotion());
  const on = beat >= at;
  const s = useSpring({ opacity: on ? 1 : 0, y: on ? 0 : RISE, immediate: beat === STILL || reduced || !on });
  return (
    <animated.div className={className} style={{ ...style, opacity: s.opacity, transform: s.y.to((v) => `translateY(${v}cqmin)`) }}>
      {children}
    </animated.div>
  );
};

/**
 * A line of a big headline landing on its beat: it arrives a little large
 * and settles to size, the way a film trailer puts up its titles.
 */
export const Slam = ({ at, children, className = "", style }: { at: number; children: ReactNode; className?: string; style?: CSSProperties }) => {
  const beat = useBeat();
  const reduced = Boolean(useReducedMotion());
  const on = beat >= at;
  const s = useSpring({ opacity: on ? 1 : 0, scale: on ? 1 : SLAM, immediate: beat === STILL || reduced || !on });
  return (
    <animated.div className={`origin-left ${className}`} style={{ ...style, opacity: s.opacity, transform: s.scale.to((v) => `scale(${v})`) }}>
      {children}
    </animated.div>
  );
};

/** A bar that grows to its size on its beat: `to` is a percentage of its track. */
export const Grow = ({
  at,
  to,
  along,
  className = "",
}: {
  at: number;
  to: number;
  along: "width" | "height";
  className?: string;
}) => {
  const beat = useBeat();
  const reduced = Boolean(useReducedMotion());
  const on = beat >= at;
  const s = useSpring({ size: on ? to : 0, immediate: beat === STILL || reduced || !on });
  return <animated.i className={className} style={{ [along]: s.size.to((v) => `${v}%`) }} />;
};

/** How fast typing goes, in ms a step, two characters a step. */
const TYPE_MS = 60;

/** Words typed out from their beat. Before it, the field is empty. */
export const Typed = ({ at, text }: { at: number; text: string }) => {
  const beat = useBeat();
  const reduced = Boolean(useReducedMotion());
  const on = beat >= at;
  const live = beat !== STILL && !reduced;
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!live) return;
    if (!on) {
      const t = window.setTimeout(() => setShown(0), 0);
      return () => window.clearTimeout(t);
    }
    if (shown >= text.length) return;
    const t = window.setTimeout(() => setShown((n) => n + 2), TYPE_MS);
    return () => window.clearTimeout(t);
  }, [live, on, shown, text.length]);

  return <>{live ? text.slice(0, shown) : text}</>;
};

/** How long the caret is on, then off, in ms. A state flip, never a keyframe. */
const CARET_MS = 530;

/** The orange caret that ends a one-liner. It blinks only on a moving advert. */
export const Caret = () => {
  const beat = useBeat();
  const reduced = Boolean(useReducedMotion());
  const live = beat !== STILL && !reduced;
  const [on, setOn] = useState(true);

  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => setOn((v) => !v), CARET_MS);
    return () => window.clearInterval(t);
  }, [live]);

  return <i className={`ad-caret ${live && !on ? "opacity-0" : ""}`} />;
};

/**
 * A search box that types what people really look for, one after another,
 * and clears between them. Sits above a one-liner about what nobody types.
 * Still, it shows the first.
 */
export const useCycle = (queries: readonly string[], at: number) => {
  const beat = useBeat();
  const reduced = Boolean(useReducedMotion());
  const live = beat !== STILL && !reduced && beat >= at;
  const [state, setState] = useState({ q: 0, n: 0, hold: 0 });
  const steps = useMemo(() => queries.map((q) => Math.ceil(q.length / 2)), [queries]);

  useEffect(() => {
    if (!live) return;
    const t = window.setTimeout(
      () =>
        setState((s) => {
          if (s.n < steps[s.q]) return { ...s, n: s.n + 1 };
          if (s.hold < HOLD_STEPS) return { ...s, hold: s.hold + 1 };
          return { q: (s.q + 1) % queries.length, n: 0, hold: 0 };
        }),
      TYPE_MS,
    );
    return () => window.clearTimeout(t);
  }, [live, state, steps, queries.length]);

  return live ? queries[state.q].slice(0, state.n * 2) : beat === STILL || reduced ? queries[0] : "";
};
/** How many typing steps a finished query is held for before the next. */
const HOLD_STEPS = 22;
