"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { useEffect, useRef } from "react";

/**
 * A figure that runs to its value once, when it first comes on screen: a
 * spring from `from` to `value`. The server renders the final value and a
 * screen reader always gets it, so nothing depends on the motion. Reduced
 * motion leaves the figure still.
 */
export const CountUp = ({
  value,
  from = 0,
  suffix = "",
}: {
  value: number;
  from?: number;
  suffix?: string;
}) => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [{ n }, api] = useSpring(() => ({
    n: value,
    config: { tension: 50, friction: 26 },
  }));

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    api.set({ n: from });
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        api.start({ n: value });
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [api, from, value, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <animated.span aria-hidden>
        {n.to((v) => `${Math.round(v)}${suffix}`)}
      </animated.span>
    </span>
  );
};
