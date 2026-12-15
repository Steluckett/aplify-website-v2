"use client";

import { Search } from "lucide-react";

import { talentSearch } from "@/data/content/crisp-talent";

import { ICON_STROKE, TagRow } from "../primitives";
import { useLoopStep } from "../use-loop-step";

/**
 * The talent pool search, drawn in HTML: a plain-words query, three filters,
 * and three people whose own words differ from the query, arriving one at a
 * time. It is Aplify's own screen, so drawing it breaks no rule. Each change
 * is a discrete state on token timing (ADR-0014); reduced motion shows all
 * three people.
 */
const { scene } = talentSearch;
const fade = "transition-opacity duration-[var(--duration-slow)] ease-entrance";

export const SearchScene = () => {
  const { ref, step } = useLoopStep({
    frames: scene.people.length + 1,
    ms: 1100,
    still: scene.people.length,
  });
  return (
    <figure>
      <div
        ref={ref}
        role="img"
        aria-label={`A talent pool search for "${scene.query}" returning ${scene.people.map((p) => p.name).join(", ")}`}
        className="overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface"
      >
        <div className="flex min-h-16 items-center gap-3 border-b border-crisp-rule bg-crisp-band px-5 py-3.5">
          <span aria-hidden className="flex gap-1.5">
            <i className="size-2 rounded-full bg-crisp-wash-strong" />
            <i className="size-2 rounded-full bg-crisp-wash-strong" />
            <i className="size-2 rounded-full bg-crisp-wash-strong" />
          </span>
          <span className="text-crisp-small font-medium text-crisp-ink">{scene.window}</span>
        </div>
        <div className="flex flex-col gap-4 p-5 md:p-8">
          <div className="flex items-center gap-3 rounded-full border border-crisp-accent px-5 py-3">
            <Search aria-hidden strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-accent" />
            <span className="text-crisp-ui font-medium text-crisp-ink">{scene.query}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TagRow items={scene.filters} />
            <span className="text-crisp-label text-crisp-muted">{scene.resultsLabel}</span>
          </div>
          <ol className="flex flex-col gap-2">
            {scene.people.map((p, i) => (
              <li
                key={p.name}
                className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 rounded-crisp-panel bg-crisp-wash px-4 py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] ${fade} ${i < step ? "opacity-100" : "opacity-0"}`}
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-crisp-wash-strong text-crisp-label font-semibold text-crisp-ink">
                  {p.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className="min-w-0">
                  <span className="block text-crisp-ui font-medium text-crisp-ink">{p.name}</span>
                  <span className="block text-crisp-small text-crisp-muted">{p.line}</span>
                </span>
                <span className="col-start-2 text-crisp-small text-crisp-muted sm:col-start-3">
                  {p.place}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-3 text-crisp-small text-crisp-muted">{scene.caption}</figcaption>
    </figure>
  );
};
