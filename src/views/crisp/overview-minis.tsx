"use client";

import {
  animated,
  useReducedMotion,
  useSpring,
  useSprings,
} from "@react-spring/web";
import {
  Briefcase,
  CarFront,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  crispApplyScene,
  crispFoundScene,
  crispPlatformScene,
  crispPoolScene,
  crispSearchScene,
} from "@/data/content/crisp";
import { foundHero } from "@/data/content/crisp-found";
import { platformCandidates } from "@/data/content/crisp-platform";

import { ICON_STROKE } from "./primitives";

/**
 * The small scenes in the "What Aplify does" cards (Stephen, 17 Dec 2026).
 * Not the chapters' scenes shrunk: a simplified drawing of the same idea,
 * set large and full width across the top of its card, almost as its
 * background. None sits in a panel: every one runs off the right edge and
 * the foot of its card. Knocked back at rest, where each sits
 * on its finished frame; on hover it starts from the beginning at once and
 * plays through once at full strength.
 *
 * One idea a card:
 *   Get found     a job's raw line becomes a clean one, and goes out
 *   Job search    a place is typed and the nearest jobs arrive
 *   Aplify Apply  three questions are answered, one after another
 *   Platform      an application lands and the candidate is emailed
 *   Talent pool   a person's quality score draws, with its reasons
 *
 * Arrivals, rings and bars are springs; swaps of state are discrete, on
 * token timing. Reduced motion keeps every card on its finished frame.
 */

const tint =
  "transition-[opacity,color,background-color,border-color] duration-[var(--duration-base)] ease-entrance";
/** `unwidow` ties a line's last two words together, which a narrow card cannot hold. */
const loose = (text: string) => text.replace(/ /g, " ");
/** Where every small scene starts: the same inset from the card's top and sides. */
const INSET = "absolute inset-x-6 top-6 lg:inset-x-8 lg:top-8";
const CARD = "rounded-crisp-card border border-crisp-rule bg-crisp-surface";
/** Where a scene that runs off the right starts: the same inset, top and left only. */
const START = "absolute top-6 left-6 lg:top-8 lg:left-8";
/** A white piece with a hairline, set straight on the card. */
const EDGE = "border border-crisp-rule bg-crisp-surface";

/**
 * Steps a small scene through its frames, once, while it is live:
 * `steps[i]` is how long frame `i` is held before the next. The last frame
 * is the finished one, where the scene stops, and also where it rests. It
 * does not loop (Stephen, 17 Dec 2026): hover plays it through one time.
 */
const useRun = (live: boolean, steps: readonly number[]) => {
  const reduced = Boolean(useReducedMotion());
  const playing = live && !reduced;
  const last = steps.length - 1;
  const [at, setAt] = useState(playing ? 0 : last);

  useEffect(() => {
    if (!playing || at >= last) return;
    const t = window.setTimeout(() => setAt((f) => f + 1), steps[at]);
    return () => window.clearTimeout(t);
  }, [playing, at, last, steps]);

  return { at, playing };
};

/** Mounts a run fresh each time the card goes live or rests, so going live starts at frame one, at once. */
const fresh = (Run: (props: { live: boolean }) => React.ReactNode) => {
  const Mini = ({ live }: { live: boolean }) => (
    <Run key={live ? "live" : "rest"} live={live} />
  );
  return Mini;
};

/* ── Get found ─────────────────────────────────────────────────────────── */

const [fTitle, fPay, fPlace] = foundHero.clean.pairs;
/** How far the marks rise in from, in pixels. */
const OUT_RISE = 16;
const MARKS = crispFoundScene.result.marks;
const FOUND_STEPS = [900, 550, 550, 700, 2600] as const;

const FoundRun = ({ live }: { live: boolean }) => {
  const { at, playing } = useRun(live, FOUND_STEPS);
  const out = useSprings(
    MARKS.length + 1,
    Array.from({ length: MARKS.length + 1 }, (_, i) => ({
      opacity: at >= 4 ? 1 : 0,
      y: at >= 4 ? 0 : OUT_RISE,
      delay: at >= 4 && playing ? i * 60 : 0,
      immediate: !playing,
    })),
  );
  /** A raw line and its clean one, in the same place: one shows, then the other. */
  const swap = (done: boolean, raw: string, clean: string, big = false) => (
    <>
      <span
        className={`absolute top-1/2 left-0 block -translate-y-1/2 font-mono text-crisp-muted ${big ? "text-crisp-ui" : "left-4 text-crisp-small"} ${tint} ${done ? "opacity-0" : "opacity-100"}`}
      >
        {loose(raw)}
      </span>
      <span
        className={`absolute top-1/2 left-0 block -translate-y-1/2 font-medium text-crisp-ink ${big ? "text-crisp-body" : "left-4 text-crisp-ui"} ${tint} ${done ? "opacity-100" : "opacity-0"}`}
      >
        {loose(clean)}
      </span>
    </>
  );

  /* No panel: the job is set straight on the card and runs off its right edge.
     Its title is at body size, never display size: set large it read as a
     second headline over the card's own (Stephen, 17 Dec 2026). */
  return (
    <div className={`${START} flex flex-col gap-4 whitespace-nowrap`}>
      <p className="flex items-center gap-2 text-crisp-small font-medium text-crisp-accent">
        <Sparkles strokeWidth={ICON_STROKE} className="size-4" />
        {loose(crispFoundScene.by)}
      </p>
      <p className="relative h-7 w-160">{swap(at >= 1, fTitle.raw, fTitle.clean, true)}</p>
      <div className="flex gap-3">
        <p className={`relative h-10 w-60 shrink-0 rounded-full ${EDGE}`}>{swap(at >= 2, fPay.raw, fPay.clean)}</p>
        <p className={`relative h-10 w-60 shrink-0 rounded-full ${EDGE}`}>{swap(at >= 3, fPlace.raw, fPlace.clean)}</p>
      </div>
      {/* Then it goes out: the places that read it, arriving one after another. */}
      <p className="flex gap-3">
        {out.map((style, i) => (
          <animated.span
            key={MARKS[i] ?? "boards"}
            style={style}
            className={`grid size-10 shrink-0 place-items-center rounded-full text-crisp-ink ${EDGE}`}
          >
            {MARKS[i] ? (
              <Image src={`/assets/marks/${MARKS[i]}.svg`} alt="" width={22} height={22} className="size-4.5 object-contain" />
            ) : (
              <Briefcase strokeWidth={ICON_STROKE} className="size-4" />
            )}
          </animated.span>
        ))}
      </p>
    </div>
  );
};

/* ── Job search ────────────────────────────────────────────────────────── */

const PLACE = crispSearchScene.suggestions[0];
/** Typed two characters at a time, quickly: this is a glance, not a demo. */
const CHUNK = 2;
const TYPING = Math.ceil(PLACE.length / CHUNK);
const SEARCH_STEPS = [...Array.from({ length: TYPING + 1 }, () => 55), 2600];

const SearchRun = ({ live }: { live: boolean }) => {
  const { at, playing } = useRun(live, SEARCH_STEPS);
  const found = at > TYPING;
  const typed = PLACE.slice(0, Math.min(at, TYPING) * CHUNK);
  const jobs = crispSearchScene.jobs.slice(0, 3);
  const cards = useSprings(
    jobs.length,
    jobs.map((_, i) => ({
      opacity: found ? 1 : 0,
      y: found ? 0 : 28,
      delay: found && playing ? i * 110 : 0,
      immediate: !playing,
    })),
  );

  return (
    <>
      <p
        className={`${INSET} flex h-14 items-center gap-3 rounded-full border border-crisp-rule bg-crisp-surface px-5 text-crisp-body text-crisp-ink`}
      >
        <MapPin
          strokeWidth={ICON_STROKE}
          className="size-5 shrink-0 text-crisp-accent"
        />
        <span className="min-w-0 flex-1 truncate">
          {loose(typed)}
          {playing && !found ? (
            <i className="ml-0.5 inline-block h-5 w-px translate-y-1 bg-crisp-ink" />
          ) : null}
        </span>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-crisp-ink text-crisp-ground">
          <CarFront strokeWidth={ICON_STROKE} className="size-4" />
        </span>
      </p>

      {/* Three jobs, large, running off the right and the foot of the card. */}
      <ul className="absolute top-28 left-6 flex gap-4 lg:top-32 lg:left-8">
        {cards.map((style, i) => {
          const j = jobs[i];
          return (
            <animated.li
              key={j.title}
              style={style}
              className={`${CARD} flex h-56 w-60 shrink-0 flex-col gap-3 p-5`}
            >
              <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-crisp-accent-wash px-3 py-1.5 text-crisp-ui font-medium text-crisp-accent tabular-nums">
                <CarFront strokeWidth={ICON_STROKE} className="size-4" />
                {j.min}
              </span>
              <span className="text-crisp-button font-medium text-crisp-ink">
                {loose(j.title)}
              </span>
              <span className="text-crisp-small text-crisp-muted">
                {j.place} · {loose(j.pay)}
              </span>
            </animated.li>
          );
        })}
      </ul>
    </>
  );
};

/* ── Aplify Apply ──────────────────────────────────────────────────────── */

const QUESTIONS = crispApplyScene.questions;
const APPLY_STEPS = [700, 450, 450, 2600] as const;

/**
 * Three questions, answered one after another. No tick: at rest it is a
 * form with its answers in, not a form with a big tick on it.
 */
const ApplyRun = ({ live }: { live: boolean }) => {
  const { at } = useRun(live, APPLY_STEPS);

  /* The form runs off the right edge and the foot of the card. */
  return (
    <ul className={`${START} -right-16 flex flex-col gap-3`}>
      {QUESTIONS.map((q, i) => {
        const yes = at > i;
        return (
          <li key={q} className={`${CARD} p-4`}>
            <span className="block truncate text-crisp-ui font-medium text-crisp-ink">{loose(q)}</span>
            <span className="mt-2.5 grid grid-cols-2 gap-2 text-center text-crisp-small font-medium">
              <span
                className={`rounded-full py-2 ${tint} ${yes ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash text-crisp-ink"}`}
              >
                {crispApplyScene.yes}
              </span>
              <span className="rounded-full bg-crisp-wash py-2 text-crisp-ink">{crispApplyScene.no}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
};

/* ── Platform ──────────────────────────────────────────────────────────── */

const PLATFORM_STEPS = [800, 900, 2600] as const;

const PlatformRun = ({ live }: { live: boolean }) => {
  const { at, playing } = useRun(live, PLATFORM_STEPS);
  const landed = at >= 1;
  const arrive = useSpring({ v: landed ? 1 : 0, immediate: !playing });
  const { fresh: newcomer, rows } = crispPlatformScene;

  const row = (person: { initials: string; name: string; job: string; place: string }, first: boolean) => (
    <div className={`flex items-center gap-4 px-6 py-4 ${first ? "bg-crisp-accent-wash" : ""}`}>
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-full text-crisp-ui font-medium ${first ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash text-crisp-muted"}`}
      >
        {person.initials}
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-2.5">
          <span className="text-crisp-body font-medium whitespace-nowrap text-crisp-ink">{loose(person.name)}</span>
          {/* Beside the name, not at the far end: the far end is off the card. */}
          {first ? (
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full bg-crisp-outcome px-2.5 py-1 text-crisp-label font-medium text-crisp-action-ink ${tint} ${at >= 2 ? "opacity-100" : "opacity-0"}`}
            >
              <Mail strokeWidth={ICON_STROKE} className="size-3" />
              {platformCandidates.email.sent}
            </span>
          ) : null}
        </span>
        <span className="block text-crisp-small whitespace-nowrap text-crisp-muted">
          {loose(person.job)} · {loose(person.place)}
        </span>
      </span>
    </div>
  );

  /* The list runs off the right edge and the foot of the card. */
  return (
    <div className={`${START} -right-16 ${CARD} overflow-hidden`}>
      {/* The new application opens a row for itself at the top. */}
      <animated.div className="grid" style={{ gridTemplateRows: arrive.v.to((v) => `${v}fr`), opacity: arrive.v }}>
        <div className="min-h-0 overflow-hidden border-b border-crisp-rule">{row(newcomer, true)}</div>
      </animated.div>
      {rows.map((r) => (
        <div key={r.name} className="border-crisp-rule not-last:border-b">
          {row(r, false)}
        </div>
      ))}
    </div>
  );
};

/* ── Talent pool ───────────────────────────────────────────────────────── */

const best = crispPoolScene.found[0];
const PARTS = crispPoolScene.profile.parts.slice(0, 3);
const POOL_STEPS = [500, 500, 400, 400, 2600] as const;
/** The ring's own units. */
const BOX = 40;
const R = 16;
const ROUND = 2 * Math.PI * R;

const PoolRun = ({ live }: { live: boolean }) => {
  const { at, playing } = useRun(live, POOL_STEPS);
  const ring = useSpring({ v: at >= 1 ? best.score : 0, immediate: !playing, config: { tension: 70, friction: 20 } });
  const bars = useSprings(
    PARTS.length,
    PARTS.map((p, i) => ({ fill: at >= i + 2 ? p.got / p.of : 0, immediate: !playing })),
  );

  /* The score, large, on the card itself; its reasons beside it, running off the right and the foot. */
  return (
    <>
      <span className={`${START} grid size-32 place-items-center rounded-full bg-crisp-surface`}>
        <svg viewBox={`0 0 ${BOX} ${BOX}`} className="absolute inset-0 size-full -rotate-90">
          <circle cx={BOX / 2} cy={BOX / 2} r={R} strokeWidth={3} className="fill-none stroke-crisp-wash-strong" />
          <animated.circle
            cx={BOX / 2}
            cy={BOX / 2}
            r={R}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={ROUND}
            strokeDashoffset={ring.v.to((n) => ROUND * (1 - n / 100))}
            className="fill-none stroke-crisp-outcome"
          />
        </svg>
        <animated.span className="relative text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">
          {ring.v.to((n) => Math.round(n))}
        </animated.span>
      </span>

      <div className={`absolute top-6 -right-12 left-44 lg:top-8 lg:left-48 ${CARD} p-6 pr-20`}>
        <p className="text-crisp-body font-medium whitespace-nowrap text-crisp-ink">{loose(best.name)}</p>
        <p className="text-crisp-small whitespace-nowrap text-crisp-muted">{loose(best.line)}</p>
        <ul className="mt-5 flex flex-col gap-4">
          {PARTS.map((p, i) => (
            <li key={p.label}>
              <span className="flex items-baseline justify-between gap-3 text-crisp-ui whitespace-nowrap">
                <span className="font-medium text-crisp-ink">{loose(p.label)}</span>
                <span className="text-crisp-small text-crisp-muted tabular-nums">
                  {p.got} / {p.of}
                </span>
              </span>
              <span className="mt-2 block h-2 overflow-hidden rounded-full bg-crisp-wash-strong">
                <animated.i className="block h-full origin-left rounded-full bg-crisp-accent" style={{ scaleX: bars[i].fill }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

/** The five, in journey order. */
export const MINIS = [
  fresh(FoundRun),
  fresh(SearchRun),
  fresh(ApplyRun),
  fresh(PlatformRun),
  fresh(PoolRun),
];
