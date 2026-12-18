"use client";

import { animated, useSprings } from "@react-spring/web";

import { foundOrganic } from "@/data/content/crisp-found";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Organic search, as a dark scene: the job's own page on the client's site,
 * and the sitemap that tells search engines about it.
 *
 *   1. The job's page: its address, title, facts and a way to apply.
 *   2. Push in on the sitemap: the new job is added, the live one stays,
 *      and the closed one is taken off.
 */

const { page } = foundOrganic;
type Frame = { facts?: boolean; map: number; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { map: 0, ms: 1200 },
  { facts: true, map: 0, ms: 1700 },
  ...page.map.map((_, i) => ({ facts: true, map: i + 1, close: true, ms: 900 })),
  { facts: true, map: page.map.length, ms: 3600 },
];
const STILL = FRAMES.length - 1;

const STATE = {
  Added: "bg-crisp-accent-light text-crisp-ink",
  Current: "bg-crisp-ground/10 text-crisp-ground/70",
  Removed: "bg-crisp-ground/10 text-crisp-ground/50 line-through",
} as const;

export const OrganicScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const rows = useSprings(
    page.map.length,
    page.map.map((_, i) => ({ opacity: f.map > i ? 1 : 0, y: f.map > i ? 0 : 12, immediate: reduced })),
  );
  return (
    <SceneFrame sceneRef={ref} label={page.label} dark zoom={f.close ? 1.35 : 1} origin="origin-[0%_82%]" still={reduced}>
      <p className="shrink-0 truncate rounded-full bg-crisp-ground/10 px-4 py-2 font-mono text-crisp-small text-crisp-ground/70">
        {page.address}
      </p>
      <p className="mt-7 text-crisp-section leading-crisp-title tracking-crisp-title">{loose(page.title)}</p>
      <ul className={`mt-4 flex flex-wrap gap-2 ${TINT} ${f.facts ? "" : "opacity-0"}`}>
        {page.facts.map((fact) => (
          <li key={fact} className="rounded-full bg-crisp-ground/10 px-3 py-1.5 text-crisp-small">
            {loose(fact)}
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex h-10 items-center self-start rounded-full bg-crisp-ground px-5 text-crisp-small font-medium text-crisp-ink">
        {loose(page.apply)}
      </span>

      <div className="mt-auto border-t border-crisp-ground/15 pt-6">
        <p className="text-crisp-small font-medium text-crisp-ground/60">{loose(page.mapTitle)}</p>
        <ul className="mt-2">
          {rows.map((style, i) => {
            const m = page.map[i];
            return (
              <animated.li key={m.path} style={style} className="flex items-center gap-4 border-b border-crisp-ground/10 py-3">
                <span className={`w-20 shrink-0 rounded-full py-1 text-center text-crisp-label font-medium ${STATE[m.state]}`}>{m.state}</span>
                <span className={`truncate font-mono text-crisp-small ${m.state === "Removed" ? "text-crisp-ground/50 line-through" : ""}`}>{m.path}</span>
              </animated.li>
            );
          })}
        </ul>
      </div>
    </SceneFrame>
  );
};
