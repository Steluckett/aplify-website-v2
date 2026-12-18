"use client";

import { animated, useSpring } from "@react-spring/web";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { talentAlone } from "@/data/content/crisp-talent";

import { BrandMark } from "../brand-mark";
import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * The talent pool on its own, as a scene. The client's website sits at the
 * top and does not change, except that a link to join appears in three
 * places, one at a time. A line then runs down to the talent pool, which
 * arrives on its own address in the same brand and fills in: what
 * candidates get, and what the team gets.
 */

const { scene } = talentAlone;
const PLACES = scene.places.length;
const FRAMES: readonly { links: number; line?: boolean; pool?: boolean; sides?: boolean; ms: number }[] = [
  { links: 0, ms: 1100 },
  ...Array.from({ length: PLACES }, (_, i) => ({ links: i + 1, ms: 650 })),
  { links: PLACES, line: true, ms: 700 },
  { links: PLACES, line: true, pool: true, ms: 900 },
  { links: PLACES, line: true, pool: true, sides: true, ms: 4200 },
];

const Bar = ({ address, chip, strong = false }: { address: string; chip: string; strong?: boolean }) => (
  <p className="flex items-center justify-between gap-3 border-b border-crisp-rule px-6 py-5">
    <span className="flex min-w-0 items-center gap-2.5 text-crisp-button font-medium text-crisp-ink">
      <BrandMark className="size-7 shrink-0" />
      <span className="truncate">{address}</span>
    </span>
    <span className={`shrink-0 rounded-full px-3 py-1 text-crisp-label font-medium ${strong ? "bg-crisp-accent-wash text-crisp-accent" : "bg-crisp-band text-crisp-muted"}`}>
      {loose(chip)}
    </span>
  </p>
);

const Window = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface ${className}`}>{children}</div>
);

export const AloneScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, FRAMES.length - 1);
  const f = FRAMES[index];
  const line = useSpring({ h: f.line ? 1 : 0, immediate: reduced });
  const pool = useSpring({ opacity: f.pool ? 1 : 0, y: f.pool ? 0 : 24, immediate: reduced });
  const sides = useSpring({ opacity: f.sides ? 1 : 0, y: f.sides ? 0 : 10, immediate: reduced });
  return (
    <SceneFrame sceneRef={ref} label={scene.label} still={reduced} className="justify-center bg-crisp-band">
      <Window>
        <Bar address={scene.site} chip={scene.kept} />
        <ul className="px-6 py-2">
          {scene.places.map((place, i) => (
            <li key={place} className="flex items-center justify-between gap-3 py-4 text-crisp-button text-crisp-muted not-last:border-b not-last:border-crisp-rule">
              {loose(place)}
              <span className={`flex items-center gap-1 text-crisp-small font-medium text-crisp-accent ${TINT} ${f.links > i ? "" : "opacity-0"}`}>
                {loose(scene.link)}
                <ArrowUpRight strokeWidth={ICON_STROKE} className="size-3.5" />
              </span>
            </li>
          ))}
        </ul>
      </Window>

      <div className="flex h-16 shrink-0 flex-col items-center">
        <animated.i className="block w-px flex-1 origin-top bg-crisp-accent" style={{ scaleY: line.h }} />
        <i className={`block size-2 shrink-0 rounded-full bg-crisp-highlight ${TINT} ${f.pool ? "" : "opacity-0"}`} />
      </div>

      <animated.div style={pool}>
        <Window>
          <Bar address={scene.pool} chip={scene.fresh} strong />
          <animated.div style={sides} className="grid grid-cols-2 gap-x-6 px-6 py-6">
            {scene.sides.map((side) => (
              <div key={side.who}>
                <p className="text-crisp-small font-medium text-crisp-muted">{loose(side.who)}</p>
                <ul className="mt-3 flex flex-col gap-2.5 text-crisp-button font-medium text-crisp-ink">
                  {side.items.map((it) => (
                    <li key={it}>{loose(it)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </animated.div>
        </Window>
      </animated.div>
    </SceneFrame>
  );
};
