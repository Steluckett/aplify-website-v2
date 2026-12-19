"use client";

import { animated, useSprings } from "@react-spring/web";
import { ChevronRight } from "lucide-react";

import { intelTitle } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * The title, taken apart. It sits at the top in pieces, as the feed holds
 * it: a role, a shift, a town, a contract and a reference. Each piece is
 * read in turn and goes to the field it belongs in underneath; the
 * reference goes nowhere. The registration stays in the title, and says so.
 * Last, the job is filed under a job family.
 *
 * Reduced motion shows everything in its place.
 */

const { scene } = intelTitle;
const PIECES = scene.pieces;
const FILED = PIECES.length + 1;

const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1400 },
  ...PIECES.map((_, i) => ({ step: i + 1, ms: 1000 })),
  { step: FILED, ms: 4400 },
];
const STILL = FRAMES.length - 1;

/** The step at which a field's piece has been read. */
const READ_AT = (key: string) => PIECES.findIndex((p) => p.to === key) + 1;
const DROP_AT = READ_AT("drop");

export const TitleScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  /* The four fields, then the dropped reference, then the job family. */
  const shown = [...scene.fields.map((f) => step >= READ_AT(f.key)), step >= DROP_AT, step >= FILED];
  const arrive = useSprings(
    shown.length,
    shown.map((on) => ({ opacity: on ? 1 : 0, y: on ? 0 : 12, immediate: reduced })),
  );

  return (
    <SceneFrame sceneRef={ref} label={scene.label} size="lg:min-h-crisp-stage" still={reduced}>
      <p className="text-crisp-small font-medium text-crisp-muted">{loose(scene.from)}</p>
      <p className="mt-3 flex flex-wrap gap-1.5 font-mono text-crisp-small">
        {PIECES.map((piece, i) => {
          const now = step === i + 1;
          const read = step > i + 1;
          return (
            <span
              key={piece.text}
              className={`rounded-crisp-small border px-2.5 py-2 ${TINT} ${now ? "border-crisp-accent bg-crisp-accent-wash text-crisp-ink" : read ? `border-transparent bg-crisp-band text-crisp-muted/60 ${piece.to === "drop" ? "line-through" : ""}` : "border-transparent bg-crisp-band text-crisp-ink"}`}
            >
              {piece.text}
            </span>
          );
        })}
      </p>

      <dl className="mt-6 flex flex-1 flex-col justify-center">
        {scene.fields.map((f, i) => (
          <div key={f.key} className="grid grid-cols-12 items-center gap-x-4 border-t border-crisp-rule py-4">
            <dt className="col-span-4 text-crisp-small text-crisp-muted md:col-span-3">{loose(f.label)}</dt>
            <animated.dd style={arrive[i]} className="col-span-8 flex flex-wrap items-center gap-x-3 gap-y-1 md:col-span-9">
              <span className={f.key === "title" ? "text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink" : "text-crisp-body font-medium text-crisp-ink"}>
                {loose(f.value)}
              </span>
              {f.key === "title" ? (
                <span className="flex items-center gap-2 text-crisp-small text-crisp-muted">
                  <i className="block size-1.5 rounded-full bg-crisp-highlight" />
                  {loose(scene.kept)}
                </span>
              ) : null}
            </animated.dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-crisp-rule pt-5">
        <animated.p style={arrive[scene.fields.length + 1]} className="flex flex-wrap items-center gap-2 text-crisp-small">
          <span className="text-crisp-muted">{loose(scene.family.label)}</span>
          {scene.family.path.map((part, i) => (
            <span key={part} className="flex items-center gap-2">
              {i > 0 ? <ChevronRight strokeWidth={ICON_STROKE} className="size-4 text-crisp-muted" /> : null}
              <span className="rounded-full bg-crisp-accent-wash px-3 py-1.5 font-medium text-crisp-accent">{loose(part)}</span>
            </span>
          ))}
        </animated.p>
        <animated.p style={arrive[scene.fields.length]} className="text-crisp-small text-crisp-muted">
          {loose(scene.dropped)}
        </animated.p>
      </div>
    </SceneFrame>
  );
};
