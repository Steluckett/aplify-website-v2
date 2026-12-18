"use client";

import { animated, useSprings } from "@react-spring/web";
import { Check } from "lucide-react";

import { searchCampaign } from "@/data/content/crisp-search";

import { SceneFrame } from "../scene-frame";
import { useArrive } from "../use-arrive";
import { loose, TINT, useTake } from "../use-take";

/**
 * A campaign, as one wide scene: one promise carried through three
 * screens, each lighting in turn.
 *
 *   1. The advert: night shifts in Leeds. Its button is pressed.
 *   2. The landing page says the same words, and the night jobs open now
 *      arrive under them. One is chosen.
 *   3. The application is in, and it carries the advert it came from.
 *
 * Each screen keeps its one note directly under it.
 */

const { advert, page, applied, label } = searchCampaign.flow;
type Frame = { step: 0 | 1 | 2; pressed?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { step: 0, ms: 1500 },
  { step: 0, pressed: true, ms: 700 },
  { step: 1, ms: 2200 },
  { step: 1, pressed: true, ms: 800 },
  { step: 2, ms: 3800 },
];
const STILL = FRAMES.length - 1;

const TAG = "text-crisp-label font-semibold tracking-crisp-label text-crisp-muted uppercase";
const TITLE = "text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink";

const Jobs = ({ pressed, still }: { pressed: boolean; still: boolean }) => {
  const trail = useArrive(page.jobs.length, still);
  return (
    <ul className="mt-5 flex flex-col gap-2">
      {trail.map((style, i) => (
        <animated.li
          key={page.jobs[i]}
          style={style}
          className={`rounded-crisp-panel px-4 py-3 text-crisp-ui ${TINT} ${pressed && i === 1 ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-band text-crisp-ink"}`}
        >
          {loose(page.jobs[i])}
        </animated.li>
      ))}
    </ul>
  );
};

const Note = ({ lead, text }: { lead: string; text: string }) => (
  <p className="mt-auto pt-6 text-crisp-small leading-crisp-body text-crisp-muted">
    <span className="font-medium text-crisp-ink">{lead}</span> {text}
  </p>
);

export const CampaignScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  /* A screen is lit once the take has reached it, and stays lit. */
  const lit = useSprings(
    3,
    [0, 1, 2].map((i) => ({ opacity: f.step >= i ? 1 : 0.25, immediate: reduced })),
  );
  const COL = "flex min-h-72 flex-col p-6 md:p-10";
  return (
    <SceneFrame sceneRef={ref} label={label} size="" pad="" still={reduced} className="lg:grid lg:grid-cols-[1fr_1.2fr_1fr]">
      <animated.div style={lit[0]} className={COL}>
        <span className={TAG}>{loose(advert.label)}</span>
        <span className="mt-8 text-crisp-small text-crisp-muted">{advert.source}</span>
        <span className={`mt-1 ${TITLE}`}>{loose(advert.title)}</span>
        <span
          className={`mt-6 self-start rounded-full px-4 py-2 text-crisp-small font-medium text-crisp-ground ${TINT} ${f.step === 0 && f.pressed ? "bg-crisp-accent" : "bg-crisp-ink"}`}
        >
          {loose(advert.cta)}
        </span>
        <Note {...advert.note} />
      </animated.div>

      <animated.div style={lit[1]} className={`${COL} border-t border-crisp-rule bg-crisp-band/45 lg:border-t-0 lg:border-l`}>
        <span className={TAG}>{loose(page.label)}</span>
        <span className={`mt-8 ${TITLE}`}>{loose(page.title)}</span>
        <span className="mt-1 text-crisp-small font-medium text-crisp-accent">{loose(page.count)}</span>
        {f.step >= 1 ? <Jobs pressed={f.step === 2 || Boolean(f.pressed)} still={reduced} /> : null}
        <Note {...page.note} />
      </animated.div>

      <animated.div style={lit[2]} className={`${COL} border-t border-crisp-rule lg:border-t-0 lg:border-l`}>
        <span className={TAG}>{loose(applied.label)}</span>
        <span className="mt-8 flex size-11 items-center justify-center rounded-full bg-crisp-outcome text-crisp-ground">
          <Check strokeWidth={2} className="size-5" />
        </span>
        <span className={`mt-4 ${TITLE}`}>{applied.title}</span>
        <span className="mt-2 self-start rounded-full bg-crisp-outcome-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-outcome">
          {loose(applied.source)}
        </span>
        <Note {...applied.note} />
      </animated.div>
    </SceneFrame>
  );
};
