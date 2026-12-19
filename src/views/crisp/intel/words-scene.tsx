"use client";

import { animated, useSprings } from "@react-spring/web";

import { intelWords } from "@/data/content/crisp-intel";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * The summary and the description. At the top, the description as the feed
 * holds it: one block in capitals, its first line the pay and reference all
 * over again. That line is struck, since the advert already shows them.
 * Then the page builds underneath: a summary for the job card, four headed
 * sections one after another, and last the employer's own words taking the
 * place of the feed's.
 *
 * Reduced motion shows the finished page.
 */

const { scene } = intelWords;
const HEADINGS = scene.headings;
const SUMMARY_AT = 2;
const HEADINGS_FROM = 3;
const VOICE_AT = HEADINGS_FROM + HEADINGS.length;

const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1500 },
  { step: 1, ms: 1500 }, // the repeated line struck
  { step: SUMMARY_AT, ms: 1700 },
  ...HEADINGS.map((_, i) => ({ step: HEADINGS_FROM + i, ms: 520 })),
  { step: VOICE_AT, ms: 4800 },
];
const STILL = FRAMES.length - 1;

/** Lines of body copy under a heading, as bars: widths only. */
const BARS = ["w-full", "w-5/6", "w-2/3"];

export const WordsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const { step } = FRAMES[index];
  const shown = [step >= 1, step >= SUMMARY_AT, ...HEADINGS.map((_, i) => step >= HEADINGS_FROM + i), step >= VOICE_AT];
  const arrive = useSprings(
    shown.length,
    shown.map((on) => ({ opacity: on ? 1 : 0, y: on ? 0 : 12, immediate: reduced })),
  );
  const voiced = step >= VOICE_AT;
  /* The summary, split around the phrase the employer's voice changes. */
  const [before, after] = loose(scene.summary).split(loose(scene.voice.to));

  return (
    <SceneFrame sceneRef={ref} label={scene.label} size="lg:min-h-crisp-stage-tall" still={reduced}>
      <p className="text-crisp-small font-medium text-crisp-muted">{loose(scene.from)}</p>
      <div className="mt-3 flex flex-col gap-2 rounded-crisp-small bg-crisp-band px-4 py-4 font-mono text-crisp-small text-crisp-ink">
        {scene.raw.map((line, i) => (
          <span key={line} className={`truncate ${TINT} ${i === 0 && step >= 1 ? "text-crisp-muted/60 line-through" : ""}`}>
            {line}
          </span>
        ))}
        <i className="block h-2 w-11/12 rounded-full bg-crisp-wash-strong" />
        <i className="block h-2 w-2/3 rounded-full bg-crisp-wash-strong" />
      </div>
      <animated.p style={arrive[0]} className="mt-2 flex items-center gap-2 text-crisp-small text-crisp-muted">
        <i className="block size-1.5 shrink-0 rounded-full bg-crisp-highlight" />
        {loose(scene.gone)}
      </animated.p>

      <p className="mt-7 border-t border-crisp-rule pt-6 text-crisp-small font-medium text-crisp-muted">{loose(scene.to)}</p>

      <animated.div style={arrive[1]} className="mt-4">
        <p className="text-crisp-label font-medium text-crisp-muted">{loose(scene.summaryLabel)}</p>
        <p className="mt-2 text-crisp-body leading-crisp-body text-crisp-ink">
          {loose(before)}
          <span className={`-mx-0.5 rounded-sm px-0.5 ${TINT} ${voiced ? "bg-crisp-accent-wash text-crisp-accent" : ""}`}>
            {loose(voiced ? scene.voice.to : scene.voice.from)}
          </span>
          {loose(after ?? "")}
        </p>
      </animated.div>

      <div className="mt-6 grid flex-1 content-start grid-cols-2 gap-x-6 gap-y-5 border-t border-crisp-rule pt-6">
        {HEADINGS.map((h, i) => (
          <animated.div key={h} style={arrive[2 + i]}>
            <p className="text-crisp-ui font-medium text-crisp-ink">{loose(h)}</p>
            <span className="mt-3 flex flex-col gap-2">
              {BARS.map((w) => (
                <i key={w} className={`block h-2 rounded-full bg-crisp-wash-strong ${w}`} />
              ))}
            </span>
          </animated.div>
        ))}
      </div>

      <animated.p
        style={arrive[2 + HEADINGS.length]}
        className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-crisp-rule pt-5 text-crisp-small"
      >
        <span className="font-medium text-crisp-ink">{loose(scene.voice.label)}</span>
        <span className="text-crisp-muted line-through">{loose(scene.voice.from)}</span>
        <span className="font-medium text-crisp-accent">{loose(scene.voice.to)}</span>
      </animated.p>
    </SceneFrame>
  );
};
