"use client";

import type { ReactNode } from "react";

import { applyHero } from "@/data/content/crisp-apply";

import { useLoopStep } from "../use-loop-step";

/**
 * The Aplify Apply page's hero: the whole application on one phone, drawn in
 * HTML. Where the Home phone shows only the questions, this one walks all
 * four steps under a step rail (Questions, Details, CV, Done), because the
 * page's claim is the length of the journey.
 *
 * Eight frames: three questions answered in turn, the details, the CV prompt,
 * the CV added, then the thank-you. Each change is a discrete state on token
 * timing (ADR-0014). Reduced motion holds the questions, all answered.
 */
const { device } = applyHero;
const FRAMES = 8;
const STEP_MS = 1400;
/** Which of the four screens a frame shows. */
const screenOf = (f: number) => (f <= 3 ? 0 : f === 4 ? 1 : f <= 6 ? 2 : 3);

const fade = "transition-opacity duration-[var(--duration-slow)] ease-entrance";
const tint = "transition-colors duration-[var(--duration-base)] ease-entrance";

const Screen = ({
  on,
  children,
}: {
  on: boolean;
  children: ReactNode;
}) => (
  <div
    aria-hidden={!on}
    className={`absolute inset-0 flex flex-col gap-2.5 ${fade} ${on ? "opacity-100" : "opacity-0"}`}
  >
    {children}
  </div>
);

export const JourneyDevice = () => {
  const { ref, step } = useLoopStep({ frames: FRAMES, ms: STEP_MS, still: 3 });
  const screen = screenOf(step);
  const done = screen === 3;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A phone showing an Aplify Apply application: three yes or no questions, contact details, a CV added from the phone, then a thank-you"
      className="relative mx-auto flex aspect-[9/17] w-full max-w-80 flex-col gap-4 overflow-hidden rounded-crisp-device border border-crisp-rule bg-crisp-surface p-4"
    >
      <p className="text-crisp-small text-crisp-muted">{device.context}</p>

      <ol className="grid grid-cols-4 gap-1.5">
        {device.steps.map((s, i) => (
          <li key={s} className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 ${tint} ${i > screen ? "bg-crisp-wash-strong" : done ? "bg-crisp-outcome" : "bg-crisp-accent"}`}
            />
            <span
              className={`text-crisp-label font-medium ${tint} ${i === screen ? "text-crisp-ink" : "text-crisp-muted"}`}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>

      <div className="relative flex-1">
        <Screen on={screen === 0}>
          {device.questions.map((q, i) => (
            <div
              key={q.q}
              className={`rounded-crisp-panel border border-crisp-rule p-3 ${fade} ${i <= step ? "opacity-100" : "opacity-40"}`}
            >
              <p className="text-crisp-small leading-snug font-medium">{q.q}</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {["Yes", "No"].map((opt) => (
                  <span
                    key={opt}
                    className={`rounded-full py-1.5 text-center text-crisp-small ${tint} ${i < step && opt === q.a ? "bg-crisp-action text-crisp-action-ink" : "bg-crisp-wash text-crisp-ink"}`}
                  >
                    {opt}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Screen>

        <Screen on={screen === 1}>
          {device.details.map((d) => (
            <div key={d.label} className="rounded-crisp-panel border border-crisp-rule px-3 py-2.5">
              <p className="text-crisp-label text-crisp-muted">{d.label}</p>
              <p className="mt-0.5 text-crisp-small font-medium">{d.value}</p>
            </div>
          ))}
        </Screen>

        <Screen on={screen === 2}>
          <div
            className={`flex flex-1 flex-col items-center justify-center gap-2 rounded-crisp-panel border px-4 text-center ${tint} ${step === 6 ? "border-crisp-accent bg-crisp-accent-wash" : "border-dashed border-crisp-rule"}`}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className={`size-7 ${tint} ${step === 6 ? "text-crisp-accent" : "text-crisp-muted"}`}>
              <path
                d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20V3.5ZM14 3.5v4h4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-crisp-small font-medium">
              {step === 6 ? device.cv.file : device.cv.prompt}
            </p>
            <p className="text-crisp-label text-crisp-muted">
              {step === 6 ? device.cv.added : device.cv.hint}
            </p>
          </div>
        </Screen>

        <Screen on={done}>
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-crisp-outcome text-crisp-action-ink">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
                <path d="M5 12.5 10 17 19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-crisp-title leading-crisp-title tracking-crisp-title">{device.done}</p>
            <p className="text-crisp-small text-crisp-muted">{device.doneNote}</p>
          </div>
        </Screen>
      </div>

      <span
        className={`rounded-full bg-crisp-ink py-3 text-center text-crisp-small font-medium text-crisp-ground ${fade} ${done ? "opacity-0" : "opacity-100"}`}
      >
        {screen === 2 ? device.send : device.next}
      </span>
    </div>
  );
};
