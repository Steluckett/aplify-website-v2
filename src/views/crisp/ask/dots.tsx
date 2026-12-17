"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";

/** One pass of the wave across the three dots, in milliseconds. */
const WAVE_MS = 1200;
/** How far behind the dot before it each dot runs, as a share of the wave. */
const LAG = 0.18;
/** The share of the wave a dot spends lit. */
const LIT = 0.5;
const REST_OPACITY = 0.25;
const REST_SCALE = 0.8;
/** The dots at rest: what reduced motion shows. */
const STILL = [1, 0.6, 0.3];

/** 0 at rest, rising to 1 and back while the wave passes dot `i`. */
function lift(phase: number, i: number) {
  const t = (((phase - i * LAG) % 1) + 1) % 1;
  return t < LIT ? Math.sin((Math.PI * t) / LIT) : 0;
}

/**
 * The three thinking dots for Ask Aplify, lit one after another in a wave
 * (Stephen, 16 Dec 2026: "animate the dots"). One react-spring clock drives
 * all three, so they can never drift out of step. Decorative: the words
 * beside them carry the status.
 */
export function AskDots() {
  const reduced = useReducedMotion();
  const { phase } = useSpring({
    from: { phase: 0 },
    to: { phase: 1 },
    loop: true,
    config: { duration: WAVE_MS },
    pause: Boolean(reduced),
  });

  return (
    <span aria-hidden className="flex gap-1">
      {STILL.map((still, i) => (
        <animated.i
          key={still}
          className="size-1.5 rounded-full bg-crisp-accent"
          style={
            reduced
              ? { opacity: still }
              : {
                  opacity: phase.to((p) => REST_OPACITY + (1 - REST_OPACITY) * lift(p, i)),
                  scale: phase.to((p) => REST_SCALE + (1 - REST_SCALE) * lift(p, i)),
                }
          }
        />
      ))}
    </span>
  );
}
