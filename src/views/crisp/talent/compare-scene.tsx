"use client";

import { animated, useSprings } from "@react-spring/web";
import { Check, Minus } from "lucide-react";

import { talentCompare } from "@/data/content/crisp-talent";

import { loose, useTake } from "../use-take";

/**
 * A typical talent pool against this one, as one wide card in two halves:
 * the typical pool on grey, already there; Aplify's answer to each line
 * arriving on white, first to last. Real text throughout, not a picture.
 */

const { pairs, theirs, ours } = talentCompare;
const N = pairs.length;
const FRAMES: readonly { n: number; ms: number }[] = [
  { n: 0, ms: 900 },
  ...Array.from({ length: N }, (_, i) => ({ n: i + 1, ms: i === N - 1 ? 4200 : 950 })),
];

const CELL = "flex items-start gap-3 px-6 py-5 md:px-10";
const HEAD = "px-6 pt-8 pb-3 text-crisp-small font-medium md:px-10";

export const CompareScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, FRAMES.length - 1);
  const n = FRAMES[index].n;
  const rows = useSprings(
    N,
    pairs.map((_, i) => ({ opacity: n > i ? 1 : 0, x: n > i ? 0 : -18, immediate: reduced })),
  );
  return (
    <div ref={ref} className="overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface">
      <div aria-hidden className="grid grid-cols-2 max-md:hidden">
        <p className={`bg-crisp-band text-crisp-muted ${HEAD}`}>{loose(theirs)}</p>
        <p className={`text-crisp-ink ${HEAD}`}>{loose(ours)}</p>
      </div>
      <ol>
        {pairs.map((p, i) => (
          <li key={p.ours} className="grid md:grid-cols-2">
            <p className={`bg-crisp-band text-crisp-ui leading-crisp-body text-crisp-muted ${CELL}`}>
              <Minus aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0" />
              <span>
                <span className="sr-only md:hidden">{theirs}: </span>
                {p.theirs}
              </span>
            </p>
            <animated.p style={rows[i]} className={`text-crisp-button leading-crisp-body font-medium text-crisp-ink ${CELL}`}>
              <Check aria-hidden strokeWidth={2.5} className="mt-1 size-4 shrink-0 text-crisp-accent" />
              <span>
                <span className="sr-only md:hidden">{ours}: </span>
                {p.ours}
              </span>
            </animated.p>
          </li>
        ))}
      </ol>
      <div aria-hidden className="grid grid-cols-2 max-md:hidden">
        <i className="block h-5 bg-crisp-band" />
      </div>
    </div>
  );
};
