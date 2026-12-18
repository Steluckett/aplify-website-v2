"use client";

import { animated } from "@react-spring/web";
import { ArrowRight } from "lucide-react";

import { searchClosed } from "@/data/content/crisp-search";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { Chrome } from "../ui";
import { useArrive } from "../use-arrive";
import { loose, TINT, useTake } from "../use-take";

/**
 * A closed job, as a scene. Somebody follows an old link.
 *
 *   1. The job's own page, open for applications.
 *   2. Push in: the job closes. The page says so and the button changes
 *      from applying to seeing what is open.
 *   3. Pull back: the jobs open now, nearby, arrive underneath.
 */

const { page } = searchClosed;
type Frame = { closed?: boolean; next?: boolean; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { ms: 1800 },
  { closed: true, close: true, ms: 2000 },
  { closed: true, next: true, ms: 3800 },
];
const STILL = FRAMES.length - 1;

const Next = ({ still }: { still: boolean }) => {
  const trail = useArrive(page.next.length, still);
  return (
    <ul className="mt-2">
      {trail.map((style, i) => (
        <animated.li key={page.next[i].title} style={style} className="flex items-center justify-between gap-4 border-b border-crisp-rule py-4">
          <span className="min-w-0">
            <span className="block truncate text-crisp-button font-medium text-crisp-ink">{loose(page.next[i].title)}</span>
            <span className="block text-crisp-small text-crisp-muted">{page.next[i].place}</span>
          </span>
          <ArrowRight strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-accent" />
        </animated.li>
      ))}
    </ul>
  );
};

export const ClosedScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  return (
    <SceneFrame sceneRef={ref} label={page.label} pad="" zoom={f.close ? 1.35 : 1} origin="origin-[0%_30%]" still={reduced}>
      <Chrome address={page.address} />
      <div className="min-h-0 flex-1 p-5 md:p-10">
        <p
          className={`w-fit rounded-full px-3.5 py-1.5 text-crisp-small font-medium ${TINT} ${f.closed ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-accent-wash text-crisp-accent"}`}
        >
          {loose(f.closed ? page.status : page.open)}
        </p>
        <p className={`mt-5 text-crisp-section leading-crisp-title tracking-crisp-title ${TINT} ${f.closed ? "text-crisp-muted" : "text-crisp-ink"}`}>
          {loose(page.title)}
        </p>
        <p className="mt-1 text-crisp-ui text-crisp-muted">{loose(page.place)}</p>
        <span className="mt-5 flex flex-col gap-2.5">
          <i className="h-3 w-full rounded-full bg-crisp-wash" />
          <i className="h-3 w-4/5 rounded-full bg-crisp-wash" />
        </span>
        <span className="mt-6 inline-flex h-11 items-center rounded-full bg-crisp-action px-6 text-crisp-small font-medium text-crisp-ground">
          {loose(f.closed ? page.cta : page.apply)}
        </span>
        {f.next ? (
          <>
            <p className="mt-8 border-t border-crisp-rule pt-6 text-crisp-small font-medium text-crisp-muted">{loose(page.nextLabel)}</p>
            <Next still={reduced} />
          </>
        ) : null}
      </div>
    </SceneFrame>
  );
};
