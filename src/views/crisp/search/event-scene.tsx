"use client";

import { animated, useSpring } from "@react-spring/web";
import { Check, MapPin } from "lucide-react";

import { searchEvents } from "@/data/content/crisp-search";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * An open day, as a dark scene: the same short sign-up as a job.
 *
 *   1. The event: the day, the venue, the places booked so far.
 *   2. Push in: a name and a mobile number, and nothing else.
 *   3. Booked. The places counted go up by one.
 */

const t = searchEvents.ticket;
type Frame = { filled: number; booked?: boolean; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { filled: 0, ms: 1600 },
  { filled: 1, close: true, ms: 900 },
  { filled: 2, close: true, ms: 1100 },
  { filled: 2, booked: true, ms: 3800 },
];
const STILL = FRAMES.length - 1;

export const EventScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const booked = t.booked + (f.booked ? 1 : 0);
  const bar = useSpring({ w: booked / t.places, immediate: reduced });
  return (
    <SceneFrame
      sceneRef={ref}
      label={t.label}
      dark
      size="h-140 lg:h-crisp-stage"
      zoom={f.close ? 1.3 : 1}
      origin="origin-[0%_78%]"
      still={reduced}
      className="justify-center"
    >
      <div className="flex items-center gap-5">
        <p className="shrink-0 rounded-crisp-card bg-crisp-outcome px-5 py-4 text-center">
          <span className="block text-crisp-section leading-crisp-title tracking-crisp-title">{t.day}</span>
          <span className="block text-crisp-label text-crisp-ground/80">{loose(t.time)}</span>
        </p>
        <div className="min-w-0">
          <p className="text-crisp-title leading-crisp-title tracking-crisp-title">{loose(t.title)}</p>
          <p className="mt-2 flex items-center gap-2 text-crisp-small text-crisp-ground/60">
            <MapPin strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
            {loose(t.venue)}
          </p>
        </div>
      </div>

      <div className="mt-7">
        <div className="h-2 overflow-hidden rounded-full bg-crisp-ground/15">
          <animated.span className="block h-full origin-left rounded-full bg-crisp-outcome-light" style={{ scaleX: bar.w }} />
        </div>
        <p className="mt-2 text-crisp-small text-crisp-ground/60">
          <b className="font-medium text-crisp-ground tabular-nums">
            {booked} {t.of} {t.places}
          </b>{" "}
          {loose(t.bookedLabel)}
        </p>
      </div>

      <div className="mt-7 grid gap-2 sm:grid-cols-2">
        {t.fields.map((field, i) => (
          <p key={field.label} className={`rounded-crisp-small border px-4 py-3 ${TINT} ${f.filled > i ? "border-crisp-ground/15 bg-crisp-ground/5" : "border-crisp-ground/15"}`}>
            <span className="block text-crisp-label text-crisp-ground/60">{field.label}</span>
            <span className={`mt-0.5 block text-crisp-ui tabular-nums ${TINT} ${f.filled > i ? "" : "text-transparent"}`}>{field.value}</span>
          </p>
        ))}
      </div>

      <p
        className={`mt-4 flex items-center gap-2.5 self-start rounded-full px-5 py-2.5 text-crisp-small font-medium ${TINT} ${f.booked ? "bg-crisp-outcome text-crisp-ground" : "bg-crisp-ground text-crisp-ink"}`}
      >
        {f.booked ? <Check strokeWidth={2.5} className="size-4" /> : null}
        {loose(f.booked ? t.done : t.cta)}
      </p>
      <p className={`mt-3 text-crisp-small text-crisp-ground/60 ${TINT} ${f.booked ? "" : "opacity-0"}`}>{loose(t.doneNote)}</p>
    </SceneFrame>
  );
};
