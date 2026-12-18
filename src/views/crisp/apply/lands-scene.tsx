"use client";

import { animated, useSprings } from "@react-spring/web";
import { Check, FileText, ListChecks, MapPin, Megaphone } from "lucide-react";

import { applyAts } from "@/data/content/crisp-apply";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Into your dashboard, as a dark scene: one application, and everything
 * that comes with it and happens to it.
 *
 *   1. The application lands: who, for which job, and the advert that
 *      brought them.
 *   2. Push in on what arrived with it: their answers, their CV, how far
 *      away they live.
 *   3. Pull back. The team moves it on a stage at a time, and each move
 *      is recorded: the emails that went, and the talent pool invitation.
 *
 * It promises nothing about the ATS: applications land in the dashboard.
 * Everything in it is invented.
 */

const { record } = applyAts;
const PARTS = record.parts.length;
const EVENTS = record.events.length;
const PART_ICONS = [ListChecks, FileText, MapPin];
/** The stage the application has reached once this many events have happened. */
const STAGE_AT = [0, 0, 1, 2, 2, 2];

type Frame = { parts: number; events: number; close?: boolean; ms: number };
const FRAMES: readonly Frame[] = [
  { parts: 0, events: 0, ms: 1200 },
  ...Array.from({ length: PARTS }, (_, i) => ({ parts: i + 1, events: 1, close: true, ms: i === PARTS - 1 ? 1300 : 650 })),
  ...Array.from({ length: EVENTS - 1 }, (_, i) => ({ parts: PARTS, events: i + 2, ms: i === EVENTS - 2 ? 4000 : 900 })),
];
const STILL = FRAMES.length - 1;

export const LandsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const stage = STAGE_AT[f.events];
  const parts = useSprings(
    PARTS,
    record.parts.map((_, i) => ({ opacity: f.parts > i ? 1 : 0, y: f.parts > i ? 0 : 12, immediate: reduced })),
  );
  const events = useSprings(
    EVENTS,
    record.events.map((_, i) => ({ opacity: f.events > i ? 1 : 0, y: f.events > i ? 0 : 12, immediate: reduced })),
  );
  return (
    <SceneFrame sceneRef={ref} label={record.label} dark zoom={f.close ? 1.3 : 1} origin="origin-[0%_30%]" still={reduced}>
      <div className="flex shrink-0 items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-crisp-section leading-crisp-title tracking-crisp-title">{loose(record.person)}</p>
          <p className="mt-1 truncate text-crisp-small text-crisp-ground/60">{loose(record.job)}</p>
        </div>
        {/* New, not yet opened: the scene's one orange mark. */}
        <i className={`mt-3 block size-2.5 shrink-0 rounded-full bg-crisp-highlight ${TINT} ${f.events > 1 ? "opacity-0" : ""}`} />
      </div>

      <p className="mt-4 flex shrink-0 items-center gap-2 self-start rounded-full bg-crisp-ground/10 px-3.5 py-1.5 text-crisp-small font-medium">
        <Megaphone strokeWidth={ICON_STROKE} className="size-4 text-crisp-accent-light" />
        {record.sourceLabel} · {loose(record.source)}
      </p>

      <ol className="mt-5 flex shrink-0 gap-1 rounded-full bg-crisp-ground/10 p-1 text-crisp-small font-medium">
        {record.stages.map((s, i) => (
          <li
            key={s}
            className={`flex-1 rounded-full py-1.5 text-center ${TINT} ${i === stage ? "bg-crisp-accent-light text-crisp-ink" : i < stage ? "text-crisp-ground" : "text-crisp-ground/50"}`}
          >
            {s}
          </li>
        ))}
      </ol>

      <dl className="mt-5 grid shrink-0 grid-cols-3 gap-2">
        {parts.map((style, i) => {
          const Icon = PART_ICONS[i];
          return (
            <animated.div key={record.parts[i].label} style={style} className="rounded-crisp-card bg-crisp-ground/5 p-4">
              <Icon strokeWidth={ICON_STROKE} className="size-4 text-crisp-accent-light" />
              <dt className="mt-3 text-crisp-label text-crisp-ground/60">{record.parts[i].label}</dt>
              <dd className="mt-0.5 truncate text-crisp-small font-medium">{loose(record.parts[i].value)}</dd>
            </animated.div>
          );
        })}
      </dl>

      <ol className="mt-5 min-h-0 flex-1 border-t border-crisp-ground/15">
        {events.map((style, i) => (
          <animated.li key={record.events[i].name} style={style} className="flex items-center gap-3.5 border-b border-crisp-ground/10 py-3">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-crisp-accent-light text-crisp-ink">
              <Check strokeWidth={3} className="size-3" />
            </span>
            <span className="min-w-0 flex-1 truncate text-crisp-ui">{loose(record.events[i].name)}</span>
            <span className="shrink-0 text-crisp-small text-crisp-ground/60">{loose(record.events[i].detail)}</span>
          </animated.li>
        ))}
      </ol>
    </SceneFrame>
  );
};
