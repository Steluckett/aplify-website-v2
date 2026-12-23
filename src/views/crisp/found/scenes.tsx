"use client";

import { ArrowRight, ArrowUp, Link2, MessageCircle } from "lucide-react";

import { foundAi, foundHero } from "@/data/content/crisp-found";

import { Marks } from "../marks";
import { ICON_STROKE } from "../primitives";
import { useLoopStep } from "../use-loop-step";

/**
 * Get found's drawn product.
 *
 * `CleanUp` is the hero: one job, as the ATS sent it and as it reads after
 * Aplify Intelligence. The four fields light in turn, left then right, so
 * the eye is walked from each raw value to what it became. A discrete state
 * loop on token timing (ADR-0014); reduced motion shows all four lit.
 */
const fade = "transition-[background-color,border-color,color,opacity] duration-[var(--duration-slow)] ease-entrance";

/** `stacked` keeps the two halves one above the other at every width, for a half-width stage (Home). */
export const CleanUp = ({ stacked = false }: { stacked?: boolean }) => {
  const { clean } = foundHero;
  const { ref, step } = useLoopStep({ frames: clean.pairs.length + 1, ms: 1500, still: clean.pairs.length });
  const lit = (i: number) => step === clean.pairs.length || step === i;
  return (
    <div
      ref={ref}
      role="img"
      aria-label={clean.label}
      className={`grid w-full overflow-hidden rounded-t-crisp-card border border-b-0 border-crisp-rule bg-crisp-surface ${stacked ? "grid-cols-[minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"}`}
    >
      <div className="p-6 md:p-10">
        <p className="text-crisp-small font-medium text-crisp-muted">{clean.fromLabel}</p>
        <ul className="mt-6 flex flex-col gap-2">
          {clean.pairs.map((p, i) => (
            <li
              key={p.field}
              className={`rounded-crisp-small px-4 py-3.5 font-mono text-crisp-ui ${fade} ${lit(i) ? "bg-crisp-wash-strong text-crisp-ink" : "bg-crisp-wash text-crisp-muted"}`}
            >
              {p.raw}
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className={`hidden items-center border-x border-crisp-rule px-5 ${stacked ? "" : "lg:flex"}`}>
        <ArrowRight strokeWidth={ICON_STROKE} className="size-5 text-crisp-accent" />
      </div>
      <div className={`border-t border-crisp-rule p-6 md:p-10 ${stacked ? "" : "lg:border-t-0"}`}>
        <p className="text-crisp-small font-medium text-crisp-outcome">{clean.toLabel}</p>
        <dl className="mt-6 flex flex-col gap-2">
          {clean.pairs.map((p, i) => (
            <div
              key={p.field}
              className={`flex items-center justify-between gap-4 rounded-crisp-small border px-4 py-3 ${fade} ${lit(i) ? "border-crisp-outcome bg-crisp-outcome-wash" : "border-crisp-rule"}`}
            >
              <dt className="text-crisp-small text-crisp-muted">{p.field}</dt>
              <dd
                className={`text-right font-medium text-crisp-ink ${i === 0 && !stacked ? "text-crisp-title leading-crisp-title tracking-crisp-title" : "text-crisp-button"}`}
              >
                {p.clean}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

/**
 * AI search, drawn as a chat: somebody asks, the assistant reads, and answers
 * with the job and the facts it found on the job page. A chat of Aplify's own
 * design carrying the assistants' marks, never a copy of their screens. The
 * turns arrive one at a time on the scene loop (discrete state, token
 * timing); every turn keeps its place from the start, so nothing jumps, and
 * reduced motion shows the finished chat.
 */
export const AskScene = () => {
  const { ask, marks } = foundAi;
  const { ref, step } = useLoopStep({ frames: 5, ms: 1300, still: 4 });
  const show = (from: number) => (step >= from ? "opacity-100" : "opacity-0");
  return (
    <div ref={ref} role="img" aria-label={ask.label}>
      {/* As tall as the other stages from `lg`, so the picture is deeper than
          the words beside it; the message box sits at its foot. */}
      <div className="overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:flex lg:min-h-crisp-stage-tall lg:flex-col">
        <p className="flex items-center gap-3 border-b border-crisp-rule px-5 py-4 text-crisp-button font-medium text-crisp-ink">
          <Marks names={marks} />
          {ask.chatTitle}
        </p>
        <div className="flex flex-col gap-5 p-5 md:p-6 lg:flex-1">
          <p className="ml-10 self-end rounded-crisp-card rounded-br-crisp-small bg-crisp-ink px-5 py-3.5 text-crisp-ui text-crisp-ground">
            {ask.question}
          </p>
          <div className="flex gap-3">
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-crisp-accent-wash text-crisp-accent ${fade} ${show(1)}`}
            >
              <MessageCircle aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
            </span>
            <div className="relative min-w-0 flex-1">
              <p
                className={`absolute top-2 left-0 flex items-center gap-2.5 text-crisp-small text-crisp-muted ${fade} ${step === 1 ? "opacity-100" : "opacity-0"}`}
              >
                <span aria-hidden className="flex gap-1">
                  <span className="size-1.5 rounded-full bg-crisp-accent" />
                  <span className="size-1.5 rounded-full bg-crisp-accent opacity-60" />
                  <span className="size-1.5 rounded-full bg-crisp-accent opacity-30" />
                </span>
                {ask.thinking}
              </p>
              <p className={`pt-1.5 text-crisp-ui leading-crisp-body text-crisp-ink ${fade} ${show(2)}`}>{ask.answer}</p>
              <div className={`mt-4 rounded-crisp-panel border border-crisp-rule p-4 md:p-5 ${fade} ${show(3)}`}>
                <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{ask.title}</p>
                <dl className="mt-3">
                  {ask.facts.map((f) => (
                    <div key={f.label} className="flex justify-between gap-4 border-t border-crisp-rule py-2.5">
                      <dt className="text-crisp-small text-crisp-muted">{f.label}</dt>
                      <dd className="text-crisp-small font-medium text-crisp-ink">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-crisp-accent-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-accent">
                  <Link2 aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                  {ask.source}
                </p>
              </div>
            </div>
          </div>
        </div>
        <p className="mx-5 mb-5 flex items-center justify-between gap-4 rounded-full bg-crisp-wash py-2 pr-2 pl-5 text-crisp-ui text-crisp-muted md:mx-6 md:mb-6">
          {ask.input}
          <span className="flex size-8 items-center justify-center rounded-full bg-crisp-ink text-crisp-ground">
            <ArrowUp aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
          </span>
        </p>
      </div>
      <p className="mt-3 text-crisp-small text-crisp-muted">{ask.note}</p>
    </div>
  );
};
