"use client";

import { useSprings } from "@react-spring/web";

/** The gap between one thing arriving and the next, in milliseconds. */
const STAGGER_MS = 90;

/**
 * Things arriving one after another, first to last, each rising a little as
 * it fades in: results, questions, fields, people. For the Home scenes.
 *
 * Each has its own spring and its own delay. `useTrail` was tried first and
 * brought them in last to first, which put the nearest job in last.
 * `still` (reduced motion) shows them all in place at once.
 */
export const useArrive = (count: number, still: boolean) =>
  useSprings(
    count,
    Array.from({ length: count }, (_, i) => ({
      from: { opacity: 0, y: 14 },
      to: { opacity: 1, y: 0 },
      delay: still ? 0 : i * STAGGER_MS,
      immediate: still,
    })),
  );
