"use client";

import { animated, useSprings } from "@react-spring/web";
import { Check } from "lucide-react";

import { talentCompare } from "@/data/content/crisp-talent";

import { CardLabel } from "../primitives";
import { loose, useTake } from "../use-take";

/**
 * A typical talent pool against this one, side by side (rebuilt 23 Dec 2026:
 * two equal halves of small text read flat). The typical pool is a flat grey
 * panel, small and quiet, with a label on each row naming what is compared.
 * Aplify's pool is a white card that stands taller than the grey panel and
 * overlaps it, blue along its top edge, its lines set at title size and
 * arriving first to last. Rows line up across the two through a subgrid.
 * Real text throughout, not a picture; no shadow, no black.
 */

const { pairs, theirs, ours } = talentCompare;
const N = pairs.length;
const FRAMES: readonly { n: number; ms: number }[] = [
  { n: 0, ms: 900 },
  ...Array.from({ length: N }, (_, i) => ({ n: i + 1, ms: i === N - 1 ? 4200 : 950 })),
];

/** Both panels span the head row and every pair, and share those rows. */
const SPAN = { gridRow: `span ${N + 1}` } as const;
const PANEL = "grid md:grid-rows-subgrid";
const ROW = "border-t border-crisp-rule py-5 md:py-6";

export const CompareScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, FRAMES.length - 1);
  const n = FRAMES[index].n;
  const rows = useSprings(
    N,
    pairs.map((_, i) => ({ opacity: n > i ? 1 : 0, x: n > i ? 0 : -18, immediate: reduced })),
  );
  return (
    <div ref={ref} className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:py-6">
      <section
        aria-label={theirs}
        style={SPAN}
        className={`${PANEL} rounded-crisp-stage bg-crisp-band px-6 pt-8 pb-12 md:rounded-r-none md:pr-16 md:pb-4 md:pl-10`}
      >
        <p className="pb-5 text-crisp-small font-medium text-crisp-muted">{loose(theirs)}</p>
        <ul className="contents">
          {pairs.map((p) => (
            <li key={p.what} className={`grid gap-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] sm:gap-6 ${ROW}`}>
              <span className="text-crisp-small font-medium text-crisp-ink">{p.what}</span>
              <span className="text-crisp-ui leading-crisp-body text-crisp-muted">{p.theirs}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-label={ours}
        style={SPAN}
        className={`${PANEL} relative -mt-6 rounded-crisp-stage border border-t-2 border-crisp-rule border-t-crisp-accent bg-crisp-surface px-6 pt-8 pb-4 md:-my-6 md:-ml-6 md:px-10 md:py-14`}
      >
        <p className="pb-5">
          <CardLabel active>{loose(ours)}</CardLabel>
        </p>
        <ol className="contents">
          {pairs.map((p, i) => (
            <animated.li key={p.what} style={rows[i]} className={`flex items-start gap-4 ${ROW}`}>
              <Check aria-hidden strokeWidth={2.5} className="mt-1.5 size-5 shrink-0 text-crisp-accent" />
              <span>
                <span className="mb-1 block text-crisp-small font-medium text-crisp-muted md:sr-only">{p.what}</span>
                <span className="block text-crisp-title leading-crisp-title tracking-crisp-display text-crisp-ink">
                  {p.ours}
                </span>
              </span>
            </animated.li>
          ))}
        </ol>
      </section>
    </div>
  );
};
