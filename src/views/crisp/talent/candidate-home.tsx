"use client";

import { animated, useSpring } from "@react-spring/web";
import {
  ArrowUpRight,
  BellRing,
  FileText,
  HeartHandshake,
  IdCard,
  MapPin,
  Newspaper,
  Settings,
} from "lucide-react";

import { talentCandidate } from "@/data/content/crisp-talent";

import { useEffect, useRef } from "react";

import { BrandMark } from "../brand-mark";
import { ICON_STROKE } from "../primitives";
import { useArrive } from "../use-arrive";
import { loose, TINT, useTake } from "../use-take";

/**
 * The candidate's own talent pool dashboard, as a scene. Laid out after
 * the real one (seen 18 Dec 2026): the site's bar, one nudge, six tiles
 * with their counters, then the latest jobs and stories for them.
 *
 *   1. They land. The one nudge asks for a CV.
 *   2. The CV is read and their details fill in from it.
 *   3. The nudge moves on to job alerts; they go on, and it is done.
 *   4. The latest jobs for them arrive, then stories.
 *   5. The page scrolls down to bring the stories into view.
 *
 * Only the layout is the product's. Every word in it is invented.
 */

type Frame = {
  cv?: 0 | 1 | 2;
  nudge: 0 | 1 | 2;
  press?: boolean;
  jobs?: boolean;
  stories?: boolean;
  scroll?: boolean;
  ms: number;
};

const FRAMES: readonly Frame[] = [
  { nudge: 0, ms: 1500 },
  { nudge: 0, press: true, ms: 500 },
  { cv: 1, nudge: 0, ms: 1200 },
  { cv: 2, nudge: 1, ms: 1500 },
  { cv: 2, nudge: 1, press: true, ms: 500 },
  { cv: 2, nudge: 2, ms: 1100 },
  { cv: 2, nudge: 2, jobs: true, ms: 1800 },
  { cv: 2, nudge: 2, jobs: true, stories: true, ms: 1500 },
  { cv: 2, nudge: 2, jobs: true, stories: true, scroll: true, ms: 4200 },
];
const STILL = FRAMES.length - 1;

const { screen } = talentCandidate;

const TILE_ICONS = [
  IdCard,
  FileText,
  BellRing,
  Newspaper,
  Settings,
  HeartHandshake,
] as const;

const Jobs = ({ still }: { still: boolean }) => {
  const trail = useArrive(screen.jobs.length, still);
  return (
    <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {trail.map((style, i) => {
        const j = screen.jobs[i];
        return (
          <animated.li
            key={j.title}
            style={style}
            className={`rounded-crisp-card border border-crisp-rule p-3.5 ${i === 2 ? "max-sm:hidden" : ""}`}
          >
            <span className="block truncate text-crisp-small font-medium text-crisp-ink">
              {loose(j.title)}
            </span>
            <span className="mt-2 flex items-center gap-1.5 text-crisp-label text-crisp-muted">
              <MapPin strokeWidth={ICON_STROKE} className="size-3 shrink-0" />
              <span className="truncate">
                {j.place} · {loose(j.far)}
              </span>
            </span>
            <span className="mt-1 block truncate text-crisp-label text-crisp-muted">
              {loose(j.pay)}
            </span>
            <span className="mt-2.5 inline-flex items-center gap-1 text-crisp-label font-medium text-crisp-accent">
              {loose(screen.view)}
              <ArrowUpRight strokeWidth={ICON_STROKE} className="size-3" />
            </span>
          </animated.li>
        );
      })}
    </ul>
  );
};

const Stories = ({ still }: { still: boolean }) => {
  const trail = useArrive(2, still);
  return (
    <ul className="mt-3 grid grid-cols-2 gap-3">
      {trail.map((style, i) => {
        const st = screen.stories[i];
        return (
          <animated.li
            key={st.title}
            style={style}
            className="overflow-hidden rounded-crisp-card border border-crisp-rule"
          >
            <span className={`flex h-24 items-start p-2.5 ${i ? "bg-crisp-band" : "bg-crisp-accent-wash"}`}>
              <span className="flex items-center gap-1.5 rounded-full bg-crisp-surface px-2.5 py-1 text-crisp-label font-medium text-crisp-ink">
                <i className="block size-1.5 rounded-full bg-crisp-highlight" />
                {screen.fresh}
              </span>
            </span>
            <span className="block p-3.5">
              <span className="block text-crisp-label text-crisp-muted">
                {loose(st.why)} · {loose(st.read)}
              </span>
              <span className="mt-1 block text-crisp-small font-medium text-crisp-ink">{loose(st.title)}</span>
            </span>
          </animated.li>
        );
      })}
    </ul>
  );
};

export const CandidateScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const frame = FRAMES[index];
  const cv = frame.cv ?? 0;
  const alerts = frame.nudge === 2;
  const nudge = screen.nudges[frame.nudge];

  /* The last move: scroll the page until its foot, the stories, is in view. */
  const box = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const [scroll, api] = useSpring(() => ({
    y: 0,
    config: { tension: 60, friction: 20 },
  }));
  useEffect(() => {
    const over =
      box.current && page.current
        ? Math.max(0, page.current.offsetHeight - box.current.clientHeight)
        : 0;
    api.start({
      y: frame.scroll ? -over : 0,
      immediate: reduced || !frame.scroll,
    });
  }, [api, frame.scroll, reduced]);

  /* Which of each tile's values shows, and whether that tile is the one being changed. */
  const at = [cv === 2 ? 1 : 0, cv, alerts ? 1 : 0, 0, 0, 0];
  const busy = [
    false,
    cv === 1,
    frame.nudge === 1 && Boolean(frame.press),
    false,
    false,
    false,
  ];

  return (
    <div
      ref={ref}
      role="img"
      aria-label={screen.label}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <div aria-hidden className="flex h-148 flex-col lg:h-crisp-stage-tall">
        {/* The site's own bar: this lives on the client's careers site, in their brand. */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-crisp-rule px-5 py-4 md:px-10">
          <p className="flex min-w-0 items-center gap-3 text-crisp-ui font-medium text-crisp-ink">
            <BrandMark className="size-7 shrink-0" />
            <span className="truncate">{loose(screen.context)}</span>
          </p>
          <p className="flex shrink-0 items-center gap-2 rounded-full bg-crisp-wash py-1 pr-4 pl-1 text-crisp-small font-medium text-crisp-ink">
            <i className="grid size-7 place-items-center rounded-full bg-crisp-ink text-crisp-label text-crisp-ground not-italic">
              {screen.name.slice(0, 1)}
            </i>
            {screen.name}
          </p>
        </div>

        <div ref={box} className="min-h-0 flex-1 overflow-hidden">
          <animated.div
            ref={page}
            style={scroll}
            className="px-5 pt-6 pb-6 md:px-10 md:pt-8 md:pb-10"
          >
            <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
              {loose(screen.hello)}
            </p>

            {/* One nudge at a time: the next useful step, and nothing else. */}
            <p
              className={`mt-5 flex min-h-16 items-center justify-between gap-4 rounded-crisp-card px-4 py-3 text-crisp-ui font-medium ${TINT} ${alerts ? "bg-crisp-band text-crisp-muted" : "bg-crisp-accent-wash text-crisp-ink"}`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <i
                  className={`block size-2 shrink-0 rounded-full bg-crisp-highlight ${TINT} ${alerts ? "opacity-0" : ""}`}
                />
                {loose(nudge.text)}
              </span>
              {nudge.cta ? (
                <span
                  className={`shrink-0 rounded-full px-4 py-2 text-crisp-small text-crisp-action-ink ${TINT} ${frame.press ? "bg-crisp-action-hover" : "bg-crisp-action"}`}
                >
                  {loose(nudge.cta)}
                </span>
              ) : null}
            </p>

            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {screen.tiles.map((t, i) => {
                const Icon = TILE_ICONS[i];
                const done = at[i] === t.values.length - 1;
                return (
                  <li
                    key={t.key}
                    className={`relative overflow-hidden rounded-crisp-card border p-3.5 ${TINT} ${busy[i] ? "border-crisp-accent" : "border-crisp-rule"}`}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <Icon
                        strokeWidth={ICON_STROKE}
                        className={`size-5 shrink-0 ${TINT} ${done ? "text-crisp-accent" : "text-crisp-muted"}`}
                      />
                      <span
                        className={`text-crisp-button leading-crisp-title font-medium tabular-nums ${TINT} ${done ? "text-crisp-ink" : "text-crisp-muted"}`}
                      >
                        {t.values[at[i]] ? (
                          loose(t.values[at[i]])
                        ) : (
                          <ArrowUpRight
                            strokeWidth={ICON_STROKE}
                            className="size-4 text-crisp-muted"
                          />
                        )}
                      </span>
                    </span>
                    <span className="mt-4 block min-h-10 text-crisp-small leading-crisp-body text-crisp-muted">
                      {t.pre}{" "}
                      <b className="font-medium text-crisp-ink">{t.key}</b>{" "}
                      {t.post}
                    </span>
                    {t.bar ? (
                      <i
                        className={`absolute inset-x-0 bottom-0 block h-1 origin-left bg-crisp-accent ${TINT} ${done ? "" : "opacity-25"}`}
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>

            {frame.jobs ? (
              <>
                <p className="mt-6 text-crisp-button font-medium text-crisp-ink">
                  {loose(screen.jobsLabel)}
                </p>
                <Jobs still={reduced} />
              </>
            ) : null}
            {frame.stories ? (
              <>
                <p className="mt-6 text-crisp-button font-medium text-crisp-ink">
                  {loose(screen.storiesLabel)}
                </p>
                <Stories still={reduced} />
              </>
            ) : null}
          </animated.div>
        </div>
      </div>
    </div>
  );
};
