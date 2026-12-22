"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { Check, Lock, MousePointer2, Truck } from "lucide-react";

import { searchCampaign } from "@/data/content/crisp-search";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { Chrome } from "../ui";
import { useArrive } from "../use-arrive";
import { loose, TINT, useTake } from "../use-take";

/**
 * A campaign, as one wide scene: one promise carried through three
 * screens, each lighting in turn.
 *
 *   1. The advert: delivery drivers wanted in Leeds. A pointer comes to its
 *      button and taps it.
 *   2. The landing page says the same words. Its search is locked to
 *      driving jobs in Leeds, and the four open now arrive as a grid, the
 *      site's own job cards. The pointer picks one.
 *   3. The application is in, and it carries the advert it came from.
 *
 * Each screen keeps its one note directly under it.
 *
 * FIXED HEIGHT (Stephen, 22 Dec 2026). The jobs used to be added to the
 * page when their turn came, so the whole card grew and shrank as it
 * played. Now every screen is its full size from the start: the jobs hold
 * their room unseen until they arrive, and from `lg` the three columns are
 * one set height.
 */

const { advert, page, applied, label } = searchCampaign.flow;
type Frame = { step: 0 | 1 | 2; point?: boolean; pressed?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { step: 0, ms: 1100 },
  { step: 0, point: true, ms: 800 },
  { step: 0, point: true, pressed: true, ms: 600 },
  { step: 1, ms: 2200 },
  { step: 1, point: true, ms: 800 },
  { step: 1, point: true, pressed: true, ms: 700 },
  { step: 2, ms: 3800 },
];
const STILL = FRAMES.length - 1;
/** The job the pointer picks on the landing page. */
const PICK = 0;

const TAG = "text-crisp-label font-semibold tracking-crisp-label text-crisp-muted uppercase";
const SCREEN = "overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface";
const COL = "flex flex-col p-6 md:p-8 lg:h-156";

/** The pointer: it slides in to whatever is about to be tapped. Set it inside a `relative` target. */
const Pointer = ({ on, still }: { on: boolean; still: boolean }) => {
  const s = useSpring({ opacity: on ? 1 : 0, x: on ? 0 : 22, y: on ? 0 : 26, immediate: still, config: { tension: 170, friction: 22 } });
  return (
    <animated.span aria-hidden style={s} className="pointer-events-none absolute right-3 -bottom-3 z-10 text-crisp-ink">
      <MousePointer2 strokeWidth={ICON_STROKE} className="size-6 fill-crisp-surface" />
    </animated.span>
  );
};

/** The landing page's results: the site's own job cards, two by two, arriving nearest first. */
const Jobs = ({ point, picked, still }: { point: boolean; picked: boolean; still: boolean }) => {
  const trail = useArrive(page.jobs.length, still);
  return (
    <ul className="mt-4 grid grid-cols-2 gap-2">
      {trail.map((style, i) => {
        const j = page.jobs[i];
        const on = picked && i === PICK;
        return (
          <animated.li
            key={j.title}
            style={style}
            className={`relative flex min-w-0 flex-col rounded-crisp-panel border p-3 ${TINT} ${on ? "border-crisp-accent bg-crisp-accent-wash" : "border-crisp-rule bg-crisp-surface"}`}
          >
            <span className="self-start rounded-full bg-crisp-accent-wash px-2 py-0.5 text-crisp-label font-medium text-crisp-accent tabular-nums">
              {loose(j.min)}
            </span>
            <span className="mt-2 truncate text-crisp-ui font-medium text-crisp-ink">{loose(j.title)}</span>
            <span className="truncate text-crisp-small text-crisp-muted">{j.place}</span>
            <span className="truncate text-crisp-small font-medium text-crisp-ink tabular-nums">{loose(j.pay)}</span>
            {i === PICK ? <Pointer on={point} still={still} /> : null}
          </animated.li>
        );
      })}
    </ul>
  );
};

const Note = ({ lead, text }: { lead: string; text: string }) => (
  <p className="pt-6 lg:min-h-20 text-crisp-small leading-crisp-body text-crisp-muted">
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
  const tapped = f.step > 0 || Boolean(f.pressed);
  const arrived = f.step >= 1;
  const picked = f.step === 2 || (f.step === 1 && Boolean(f.pressed));

  return (
    <SceneFrame sceneRef={ref} label={label} size="" pad="" still={reduced} className="lg:grid lg:grid-cols-[1fr_1.25fr_1fr]">
      {/* 1. The advert, as it sits in a feed. */}
      <animated.div style={lit[0]} className={COL}>
        <span className={TAG}>{loose(advert.label)}</span>
        <div className={`mt-6 flex flex-1 flex-col p-4 ${SCREEN}`}>
          <p className="flex items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-crisp-ink text-crisp-label font-semibold text-crisp-ground">
              {advert.initial}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-crisp-small font-medium text-crisp-ink">{loose(advert.by)}</span>
              <span className="block text-crisp-label text-crisp-muted">{advert.source}</span>
            </span>
          </p>
          <span className="mt-4 grid min-h-28 flex-1 place-items-center rounded-crisp-panel bg-crisp-band text-crisp-muted">
            <Truck strokeWidth={ICON_STROKE} className="size-9" />
          </span>
          <p className="mt-4 text-crisp-button font-medium text-crisp-ink">{loose(advert.title)}</p>
          <span
            className={`relative mt-4 flex h-10 items-center justify-center rounded-full text-crisp-small font-medium text-crisp-ground ${TINT} ${tapped ? "bg-crisp-accent" : "bg-crisp-ink"}`}
          >
            {loose(advert.cta)}
            <Pointer on={f.step === 0 && Boolean(f.point)} still={reduced} />
          </span>
        </div>
        <Note {...advert.note} />
      </animated.div>

      {/* 2. The page it opens: the same words, and only those jobs. */}
      <animated.div style={lit[1]} className={`${COL} border-t border-crisp-rule bg-crisp-band/45 lg:border-t-0 lg:border-l`}>
        <span className={TAG}>{loose(page.label)}</span>
        <div className={`mt-6 flex-1 ${SCREEN}`}>
          <Chrome address={page.address} />
          <div className="p-4">
            <p className="text-crisp-button font-medium text-crisp-ink">{loose(page.title)}</p>
            <p className="mt-3 flex flex-wrap items-center gap-1.5">
              <Lock strokeWidth={ICON_STROKE} className="size-3.5 text-crisp-muted" />
              {page.locks.map((l) => (
                <span key={l} className="rounded-full bg-crisp-wash px-2.5 py-1 text-crisp-label font-medium text-crisp-ink">
                  {l}
                </span>
              ))}
              <span className="ml-auto text-crisp-small font-medium text-crisp-accent tabular-nums">{loose(page.count)}</span>
            </p>
            {/* Always there, so the screen keeps its height; unseen until the advert is tapped. */}
            <div className={arrived ? "" : "invisible"}>
              <Jobs key={arrived ? "in" : "out"} point={f.step === 1 && Boolean(f.point)} picked={picked} still={reduced} />
            </div>
          </div>
        </div>
        <Note {...page.note} />
      </animated.div>

      {/* 3. The application, with where it came from. */}
      <animated.div style={lit[2]} className={`${COL} border-t border-crisp-rule lg:border-t-0 lg:border-l`}>
        <span className={TAG}>{loose(applied.label)}</span>
        <div className={`mt-6 flex flex-1 flex-col items-start justify-center p-6 ${SCREEN}`}>
          <span className="flex size-11 items-center justify-center rounded-full bg-crisp-outcome text-crisp-ground">
            <Check strokeWidth={2} className="size-5" />
          </span>
          <span className="mt-5 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{applied.title}</span>
          <span className="mt-1 text-crisp-ui text-crisp-muted">{loose(applied.job)}</span>
          <span className="mt-5 rounded-full bg-crisp-outcome-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-outcome">
            {loose(applied.source)}
          </span>
        </div>
        <Note {...applied.note} />
      </animated.div>
    </SceneFrame>
  );
};
