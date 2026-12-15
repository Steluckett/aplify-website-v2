"use client";

import { Check } from "lucide-react";

import { applyAts } from "@/data/content/crisp-apply";

import { useLoopStep } from "../use-loop-step";

/**
 * One application's record in the Aplify dashboard, its four events lighting
 * in turn (applied, in the dashboard, status changed, the candidate
 * emailed). It promises nothing about the ATS: applications land in the
 * dashboard, and an ATS connection is on request. Reduced motion shows all four done.
 */
const { record } = applyAts;
const tint = "transition-colors duration-[var(--duration-base)] ease-entrance";

export const HandoffRecord = () => {
  const { ref, step } = useLoopStep({
    frames: record.steps.length + 1,
    ms: 1300,
    still: record.steps.length,
  });
  return (
    <figure>
      <div
        ref={ref}
        role="img"
        aria-label={`An application record: ${record.steps.map((s) => s.name).join(", ")}`}
        className="overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-crisp-rule px-5 py-4 md:px-8">
          <p className="text-crisp-ui font-medium text-crisp-ink">
            {record.title} · {record.person}
          </p>
          <p className="text-crisp-small text-crisp-muted">{record.job}</p>
        </div>
        <ol className="flex flex-col gap-2 p-3 md:p-5">
          {record.steps.map((s, i) => {
            const on = i < step;
            return (
              <li
                key={s.name}
                className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 rounded-crisp-panel px-4 py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] ${tint} ${on ? "bg-crisp-outcome-wash" : "bg-crisp-wash"}`}
              >
                <span
                  className={`flex size-5 items-center justify-center rounded-full ${tint} ${on ? "bg-crisp-outcome text-crisp-action-ink" : "bg-crisp-wash-strong text-transparent"}`}
                >
                  <Check aria-hidden strokeWidth={2.5} className="size-3" />
                </span>
                <span className={`text-crisp-ui font-medium ${tint} ${on ? "text-crisp-ink" : "text-crisp-muted"}`}>
                  {s.name}
                </span>
                <span className="col-start-2 text-crisp-small text-crisp-muted sm:col-start-3">
                  {s.detail}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="border-t border-crisp-rule bg-crisp-band px-5 py-3 text-crisp-label text-crisp-ink md:px-8">
          <span className="text-crisp-muted">{record.sourceLabel}</span> · {record.source}
        </p>
      </div>
      <figcaption className="mt-3 text-crisp-small text-crisp-muted">{record.caption}</figcaption>
    </figure>
  );
};
