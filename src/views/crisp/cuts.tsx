"use client";

import { animated, useReducedMotion, useSprings } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

import { crispProblem } from "@/data/content/crisp";

/**
 * The cuts (Home's problem section): a candidate's route as a bar graph
 * that falls away at eight places and ends on one thin orange bar, the few
 * who actually applied (Stephen, 21 and 22 Dec 2026, from "death by a
 * thousand cuts"). Bare on the grey band, no frame, no figures. Laid across
 * the page from `md` and down it on a phone.
 *
 * THE ENTRANCE is the point being made. Each bar arrives on its own, one
 * after another, at the height of the bar before it, and then drops to its
 * own height: so every cut is seen to take something away. Its label fades
 * in as it lands. One spring a bar, started once when the figure comes into
 * view; reduced motion shows the finished graph.
 */

/** How tall each bar is, in rem: it loses most of its height early. */
const HEIGHT = [5.5, 4.4, 3.4, 2.6, 1.9, 1.3, 0.8, 0.45] as const;
/** The last bar, in orange. Shorter than every cut before it. */
const END = 0.25;
/** A phone has less room across than a desktop has up: the same bars at half the size. */
const PHONE = 0.5;
/** The pause between one bar starting and the next, in ms. */
const STEP = 170;

/** Every bar's own size, the orange one last. */
const SIZES = [...HEIGHT, END];
/** Where bar `i` starts from: the size of the bar before it (the first grows from nothing). */
const before = (i: number) => (i === 0 ? 0 : SIZES[i - 1]);
/** A bar's size at `t` of its fall, 0 to 1. */
const at = (i: number, t: number) => before(i) + (SIZES[i] - before(i)) * t;

/** A short upright tick joining a label to its bar. */
const Tick = () => <i aria-hidden className="block h-3 w-px bg-crisp-muted/50" />;

export const Cuts = () => {
  const { cuts } = crispProblem;
  const labels = [...cuts.items, cuts.end];
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const on = seen || reduced;
  /* `show` brings the bar in at the last bar's height; `fall` then drops it
     to its own, a beat later, on a spring with a little weight to it. */
  const bars = useSprings(
    labels.length,
    labels.map((_, i) => ({
      show: on ? 1 : 0,
      fall: on ? 1 : 0,
      delay: (key: string) => (on && !reduced ? i * STEP + (key === "fall" ? 140 : 0) : 0),
      immediate: reduced,
      config: (key: string) => (key === "fall" ? { tension: 150, friction: 17 } : { tension: 260, friction: 30 }),
    })),
  );

  return (
    <figure ref={ref} className="mt-crisp-rhythm-content" role="img" aria-label={cuts.label}>
      {/* Bars with a 2px corner standing on one baseline. Labels alternate:
          over the bar's own top (so they ride down with it), or under the
          baseline. */}
      <ol aria-hidden className="hidden gap-2 md:flex">
        {labels.map((label, i) => {
          const last = i === labels.length - 1;
          const up = i % 2 === 0;
          const { show, fall } = bars[i];
          const text = `text-crisp-small leading-snug text-balance text-crisp-ink ${last ? "font-medium" : ""}`;
          return (
            <li key={label} className="grid min-w-0 flex-1 grid-rows-[10.5rem_4.5rem]">
              <span className="flex flex-col items-center justify-end">
                {up ? (
                  <animated.span style={{ opacity: fall }} className="mb-1.5 flex flex-col items-center gap-1.5 text-center">
                    <span className={text}>{label}</span>
                    <Tick />
                  </animated.span>
                ) : null}
                <animated.i
                  className={`block w-full rounded-xs ${last ? "bg-crisp-highlight" : "bg-crisp-accent"}`}
                  style={{ opacity: show, height: fall.to((t) => `${at(i, t)}rem`) }}
                />
              </span>
              {up ? (
                <span />
              ) : (
                <animated.span style={{ opacity: fall }} className="flex flex-col items-center justify-start gap-1.5 pt-1.5 text-center">
                  <Tick />
                  <span className={text}>{label}</span>
                </animated.span>
              )}
            </li>
          );
        })}
      </ol>

      {/* A phone: the same graph on its side, bars growing from the left edge. */}
      <ol aria-hidden className="flex flex-col gap-1.5 md:hidden">
        {labels.map((label, i) => {
          const last = i === labels.length - 1;
          const { show, fall } = bars[i];
          /* The orange bar is not halved: at half it would be a hairline. */
          const size = (t: number) => (last ? before(i) * PHONE + (END - before(i) * PHONE) * t : at(i, t) * PHONE);
          return (
            <li key={label} className={`flex items-center gap-5 ${last ? "pt-1.5" : ""}`}>
              <span className="flex w-12 shrink-0 justify-start">
                <animated.i
                  className={`block h-10 rounded-xs ${last ? "bg-crisp-highlight" : "bg-crisp-accent"}`}
                  style={{ opacity: show, width: fall.to((t) => `${size(t)}rem`) }}
                />
              </span>
              <animated.span style={{ opacity: fall }} className={`text-crisp-ui text-crisp-ink ${last ? "font-medium" : ""}`}>
                {label}
              </animated.span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
};
