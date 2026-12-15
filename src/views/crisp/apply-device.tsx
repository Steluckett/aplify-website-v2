"use client";

import { useReducedMotion } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

import { crispHero } from "@/data/content/crisp";

/**
 * The hero's product moment: Aplify Apply's questions-first step on a phone,
 * drawn in HTML (as SonicJobs draws its chat answers), so it is crisp at any
 * size and can be recorded straight into the UI videos.
 *
 * It plays a loop: each question is answered in turn, the button changes to
 * "Add your CV", then the confirmation shows, and it starts again. Every
 * change is a discrete state (opacity, colour) on token timing, which
 * ADR-0014 allows as CSS transitions. It runs only while on screen, and
 * reduced motion shows one still frame with every question answered.
 */
const STEP_MS = 1500;
const { device } = crispHero;
const LAST = device.questions.length; // the "Add your CV" frame
const DONE = LAST + 1;

export const ApplyDevice = () => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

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
      () => setStep((s) => (s >= DONE ? 0 : s + 1)),
      step === DONE ? STEP_MS * 2 : STEP_MS,
    );
    return () => window.clearTimeout(t);
  }, [reduced, visible, step]);

  const at = reduced ? LAST : step;
  const fade =
    "transition-opacity duration-[var(--duration-slow)] ease-entrance";
  const tint =
    "transition-colors duration-[var(--duration-base)] ease-entrance";

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A phone showing Aplify Apply: three yes or no questions before the application, then a confirmation"
      className="relative mx-auto aspect-[9/17] w-full max-w-80 overflow-hidden rounded-crisp-device border border-crisp-rule bg-crisp-surface p-4"
    >
      {/* The one gradient moment in the hero: a soft glow at the foot. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-30%] -bottom-1/3 h-2/3 bg-[image:var(--crisp-sweep)] opacity-25 blur-3xl"
      />

      <div className={`relative flex h-full flex-col gap-3 ${fade} ${at === DONE ? "opacity-0" : "opacity-100"}`}>
        <p className="text-crisp-small text-crisp-muted">
          {device.context} · {device.step}
        </p>
        <ol className="flex flex-col gap-2.5">
          {device.questions.map((q, i) => {
            const answered = i < at;
            const current = i === at;
            return (
              <li
                key={q.q}
                className={`rounded-crisp-panel border border-crisp-rule bg-crisp-surface p-3 ${fade} ${answered || current ? "opacity-100" : "opacity-40"}`}
              >
                <p className="text-crisp-small leading-snug font-medium">{q.q}</p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {["Yes", "No"].map((opt) => (
                    <span
                      key={opt}
                      className={`rounded-full py-1.5 text-center text-crisp-small ${tint} ${answered && opt === q.a ? "bg-crisp-action text-crisp-action-ink" : "bg-crisp-wash text-crisp-ink"}`}
                    >
                      {opt}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
        <span
          className={`mt-auto rounded-full bg-crisp-ink py-3 text-center text-crisp-small font-medium text-crisp-ground`}
        >
          {at >= LAST ? device.last : device.next}
        </span>
      </div>

      <div
        aria-hidden={at !== DONE}
        className={`absolute inset-4 flex flex-col items-center justify-center gap-3 text-center ${fade} ${at === DONE ? "opacity-100" : "opacity-0"}`}
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-crisp-outcome text-crisp-action-ink">
          <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
            <path d="M5 12.5 10 17 19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="text-crisp-title leading-crisp-display tracking-crisp-title">{device.done}</p>
        <p className="text-crisp-small text-crisp-muted">{device.doneNote}</p>
      </div>
    </div>
  );
};
