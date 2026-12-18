"use client";

import { animated, useReducedMotion, useTransition } from "@react-spring/web";
import { useEffect, useState } from "react";

/**
 * The hero's changing phrase, rolled (Stephen, 18 Dec 2026: the typed word
 * and its cursor were too close to SonicJobs). The phrase sits in a fixed
 * slot; every few seconds it rolls up and out as the next rolls up into
 * place from below, on a soft spring, like a line changing on a departures
 * board. The headline is a whole sentence at every moment.
 *
 * The slot is as wide as the longest phrase, so nothing around it moves.
 * It clips what is rolling through, with room above and below so no
 * descender is shaved (the headline's leading is tight), and its top and
 * bottom edges are faded so a phrase leaving never rides over the line
 * above. The travel is short for the same reason.
 *
 * The visible phrase is aria-hidden: the heading carries the full sentence
 * for screen readers (see `hero.tsx`). Reduced motion holds the first
 * phrase, still.
 */
const HOLD_MS = 2600;

export const RollWord = ({
  words,
  prefix,
}: {
  words: readonly string[];
  /** A word that travels with the phrase ("at"), so the pair never splits. */
  prefix?: string;
}) => {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % words.length), HOLD_MS);
    return () => window.clearInterval(t);
  }, [reduced, words.length]);

  const rolls = useTransition(reduced ? 0 : index, {
    initial: null,
    from: { y: 70, opacity: 0 },
    enter: { y: 0, opacity: 1 },
    leave: { y: -70, opacity: 0 },
    config: { tension: 170, friction: 24 },
    immediate: Boolean(reduced),
  });

  return (
    <span aria-hidden className="whitespace-nowrap">
      {prefix ? `${prefix} ` : null}
      <span className="-my-[0.2em] inline-grid overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_9%,black_91%,transparent)] py-[0.2em] align-bottom">
        {/* Every phrase, unseen, in the one cell: the slot is as wide as the widest. */}
        {words.map((w) => (
          <span key={w} className="invisible col-start-1 row-start-1">
            {w}.
          </span>
        ))}
        {rolls((style, i) => (
          <animated.span
            className="col-start-1 row-start-1"
            style={{ opacity: style.opacity, y: style.y.to((v) => `${v}%`) }}
          >
            <span className="text-crisp-accent">{words[i]}</span>.
          </animated.span>
        ))}
      </span>
    </span>
  );
};
