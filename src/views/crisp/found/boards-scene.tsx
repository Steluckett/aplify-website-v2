"use client";

import { animated, useSpring } from "@react-spring/web";
import { Check, CornerDownLeft, Rss } from "lucide-react";
import Image from "next/image";

import { foundBoards } from "@/data/content/crisp-found";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Job boards, as a scene: one clean list of jobs, sent as a separate feed
 * to each board.
 *
 *   1. The clean list.
 *   2. Push in: each board's tile lights as its feed comes up to date.
 *   3. Pull back: every apply link returns to the client's own form.
 */

const { feed } = foundBoards;
const N = feed.boards.length;
type Frame = { sent: number; back?: boolean; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { sent: 0, ms: 1500 },
  ...Array.from({ length: N }, (_, i) => ({ sent: i + 1, close: true, ms: 800 })),
  { sent: N, back: true, ms: 3800 },
];
const STILL = FRAMES.length - 1;

export const BoardsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const back = useSpring({ v: f.back ? 1 : 0, immediate: reduced });
  return (
    <SceneFrame sceneRef={ref} label={feed.label} zoom={f.close ? 1.2 : 1} origin="origin-[0%_56%]" still={reduced}>
      <div className="shrink-0 rounded-crisp-card bg-crisp-ink px-6 py-5 text-crisp-ground">
        <p className="text-crisp-button font-medium">{loose(feed.source)}</p>
        <p className="mt-1 text-crisp-small text-crisp-ground/60">{loose(feed.count)}</p>
      </div>
      <span className="ml-10 h-6 w-px shrink-0 bg-crisp-accent" />

      {/* A tile for each board: its own mark, large, and its feed coming up to date. */}
      <ul className="grid min-h-0 flex-1 grid-cols-2 gap-3">
        {feed.boards.map((b, i) => {
          const on = f.sent > i;
          return (
            <li
              key={b.name}
              className={`flex flex-col justify-between gap-4 rounded-crisp-card border p-5 ${TINT} ${on ? "border-crisp-accent" : "border-crisp-rule"}`}
            >
              <span className="flex items-center justify-between gap-3 text-crisp-label font-medium text-crisp-muted">
                <span className="flex items-center gap-2">
                  <Rss strokeWidth={ICON_STROKE} className={`size-4 ${TINT} ${on ? "text-crisp-accent" : ""}`} />
                  {loose(feed.feedLabel)}
                </span>
              </span>
              <Image src={b.logo} alt={b.name} width={480} height={132} className="h-11 w-auto max-w-full self-start object-contain" />
              <span className={`flex items-center gap-1.5 text-crisp-small font-medium text-crisp-accent ${TINT} ${on ? "" : "opacity-0"}`}>
                <Check strokeWidth={2} className="size-4" />
                {loose(feed.state)}
              </span>
            </li>
          );
        })}
      </ul>

      <animated.p
        className="mt-4 flex shrink-0 items-center gap-2.5 rounded-crisp-card bg-crisp-accent-wash px-5 py-4 text-crisp-ui font-medium text-crisp-ink"
        style={{ opacity: back.v, y: back.v.to((v) => (1 - v) * 20) }}
      >
        <CornerDownLeft strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-highlight" />
        {loose(feed.back)}
      </animated.p>
    </SceneFrame>
  );
};
