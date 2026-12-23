"use client";

import { animated } from "@react-spring/web";
import { Search } from "lucide-react";

import { foundSeen } from "@/data/content/crisp-found";

import { Marks } from "../marks";
import { ICON_STROKE } from "../primitives";
import { Caret, SceneFrame } from "../scene-frame";
import { useArrive } from "../use-arrive";
import { loose, typing, useTake } from "../use-take";

/**
 * What a search for one of your own jobs shows, as a scene. The search is
 * typed, and three listings arrive in the order Google shows them: another
 * employer's, complete; yours, through a job board, with no pay; and one
 * of yours that closed last month. The numbers match the notes beside it.
 */

const { results } = foundSeen;
type Frame = { q: string; rows?: boolean; close?: boolean; ms: number };
const TYPED = typing(results.query, 4);

const FRAMES: readonly Frame[] = [
  { q: "", ms: 800 },
  ...TYPED.map((q, i) => ({ q, close: true, ms: i === TYPED.length - 1 ? 600 : 150 })),
  { q: results.query, rows: true, ms: 5200 },
];
const STILL = FRAMES.length - 1;

const LOOK = {
  good: { card: "bg-crisp-band", chip: "bg-crisp-surface text-crisp-ink", title: "text-crisp-ink" },
  weak: { card: "bg-crisp-accent-wash", chip: "bg-crisp-surface text-crisp-muted", title: "font-mono text-crisp-muted" },
  dead: { card: "bg-crisp-band", chip: "bg-crisp-surface text-crisp-muted line-through", title: "text-crisp-muted" },
} as const;

/** A numbered tag: ties a listing in the scene to its explanation beside it. */
export const Tag = ({ n }: { n: number }) => (
  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-crisp-rule bg-crisp-surface text-crisp-small font-medium text-crisp-ink">
    {n}
  </span>
);

const Listings = ({ still }: { still: boolean }) => {
  const trail = useArrive(results.listings.length, still);
  return (
    <ul className="mt-3 flex flex-col gap-3">
      {trail.map((style, i) => {
        const l = results.listings[i];
        const look = LOOK[l.state];
        return (
          <animated.li key={`${l.title}-${l.via}`} style={style} className={`flex gap-4 rounded-crisp-card p-4 md:p-5 ${look.card}`}>
            <Tag n={i + 1} />
            <span className="min-w-0 flex-1">
              <span className={`block truncate text-crisp-button font-medium ${look.title}`}>{loose(l.title)}</span>
              <span className="mt-1 flex flex-wrap items-center gap-x-2 text-crisp-small text-crisp-muted">
                {loose(l.who)}
                <span>·</span>
                <span className={l.state === "weak" ? "font-medium text-crisp-accent" : ""}>{loose(l.via)}</span>
              </span>
              <span className="mt-3 flex flex-wrap gap-2">
                {l.chips.map((chip) => (
                  <span key={chip} className={`rounded-full px-2.5 py-1 text-crisp-small ${look.chip}`}>
                    {loose(chip)}
                  </span>
                ))}
              </span>
            </span>
          </animated.li>
        );
      })}
    </ul>
  );
};

export const SeenScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  return (
    <SceneFrame sceneRef={ref} label={results.label} zoom={f.close ? 1.4 : 1} origin="origin-[0%_8%]" still={reduced}>
      <div className="flex shrink-0 items-center gap-3">
        <Marks names={["google"]} />
        <span className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full bg-crisp-band px-4 text-crisp-ui text-crisp-ink">
          <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
          <span className="truncate">
            {f.q}
            {f.close ? <Caret /> : null}
          </span>
        </span>
      </div>
      {f.rows ? (
        <>
          <p className="mt-6 text-crisp-small font-medium text-crisp-muted">{results.title}</p>
          <Listings still={reduced} />
        </>
      ) : null}
    </SceneFrame>
  );
};
