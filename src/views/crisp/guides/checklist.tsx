"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { Check } from "lucide-react";
import { useId, useState } from "react";

import { guideChrome } from "@/data/content/crisp-guides";

/**
 * A guide's working part: a checklist somebody runs on their own careers
 * site. Real checkboxes, so it works by keyboard and is read out properly.
 * Ticking fills a bar (a spring) and changes the verdict underneath, which
 * is announced politely. Nothing is saved or sent anywhere.
 */
export const Checklist = ({
  heading,
  intro,
  items,
  verdicts,
}: {
  heading: string;
  intro: string;
  items: readonly string[];
  verdicts: readonly [string, string, string];
}) => {
  const [ticked, setTicked] = useState<readonly boolean[]>(() =>
    items.map(() => false),
  );
  const reduced = useReducedMotion() ?? false;
  const id = useId();
  const count = ticked.filter(Boolean).length;
  const share = count / items.length;
  const verdict =
    share >= 0.84 ? verdicts[2] : share >= 0.34 ? verdicts[1] : verdicts[0];
  const bar = useSpring({
    scaleX: share,
    immediate: reduced,
    config: { tension: 220, friction: 28 },
  });

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <div className="p-6 md:p-8">
        <p className="text-crisp-small font-medium tracking-crisp-label text-crisp-accent uppercase">
          {guideChrome.checkLabel}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-4 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink"
        >
          {heading}
        </h2>
        <p className="mt-3 text-crisp-ui leading-crisp-body text-crisp-muted">
          {intro}
        </p>
      </div>

      <ul className="border-t border-crisp-rule">
        {items.map((item, i) => (
          <li key={item} className="border-b border-crisp-rule">
            <label className="group flex cursor-pointer items-start gap-4 px-6 py-4 transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-crisp-band md:px-8">
              <input
                type="checkbox"
                checked={ticked[i]}
                onChange={() =>
                  setTicked((t) => t.map((v, k) => (k === i ? !v : v)))
                }
                className="peer sr-only"
              />
              <span
                aria-hidden
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-crisp-small border text-crisp-action-ink transition-colors duration-[var(--duration-fast)] ease-entrance peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-crisp-action ${ticked[i] ? "border-crisp-accent bg-crisp-accent" : "border-crisp-rule bg-crisp-surface"}`}
              >
                <Check
                  strokeWidth={2.5}
                  className={`size-4 transition-opacity duration-[var(--duration-fast)] ease-entrance ${ticked[i] ? "opacity-100" : "opacity-0"}`}
                />
              </span>
              <span className="text-crisp-body leading-crisp-body text-crisp-ink">
                {item}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="p-6 md:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-crisp-small text-crisp-muted">
            <span className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">
              {count} of {items.length}
            </span>{" "}
            {guideChrome.tally}
          </p>
          <button
            type="button"
            onClick={() => setTicked(items.map(() => false))}
            disabled={count === 0}
            className="text-crisp-small font-medium text-crisp-accent transition-opacity duration-[var(--duration-fast)] ease-entrance hover:text-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action disabled:opacity-0"
          >
            {guideChrome.reset}
          </button>
        </div>
        <div
          aria-hidden
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-crisp-band"
        >
          <animated.div
            className="h-full origin-left rounded-full bg-crisp-accent"
            style={{ scaleX: bar.scaleX }}
          />
        </div>
        <p
          aria-live="polite"
          className="mt-5 text-crisp-body leading-crisp-body text-crisp-ink"
        >
          {verdict}
        </p>
      </div>
    </section>
  );
};
