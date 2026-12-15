"use client";

import { useReducedMotion } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

/**
 * Steps a drawn UI scene through its frames on a loop, the way the hero
 * phone does: one frame every `ms`, a longer hold on the last, then round
 * again. It only runs while the scene is on screen, and reduced motion gets
 * the one `still` frame. The frames themselves change by discrete state
 * (opacity, colour) on token timing, which ADR-0014 allows.
 */
export const useLoopStep = ({
  frames,
  ms,
  still,
}: {
  frames: number;
  ms: number;
  /** The frame shown under reduced motion. */
  still: number;
}) => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const last = frames - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    const t = window.setTimeout(
      () => setStep((s) => (s >= last ? 0 : s + 1)),
      step === last ? ms * 2 : ms,
    );
    return () => window.clearTimeout(t);
  }, [reduced, visible, step, last, ms]);

  return { ref, step: reduced ? still : step };
};
