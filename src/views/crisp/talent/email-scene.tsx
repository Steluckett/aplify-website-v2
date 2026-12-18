"use client";

import { animated, useSpring } from "@react-spring/web";
import { Mail } from "lucide-react";

import { talentEmail } from "@/data/content/crisp-talent";

import { ICON_STROKE } from "../primitives";
import { useArrive } from "../use-arrive";
import { loose, useTake } from "../use-take";

/**
 * The job alert, as a scene on Home's pattern. The card is the email.
 *
 *   1. The first alert opens: three new jobs near them arrive, nearest
 *      things first, each with its travel time and pay.
 *   2. Push in on the jobs: what each is, how far, what it pays.
 *   3. The next alert replaces it: two different jobs. Never the
 *      same job twice.
 *
 * The camera and the arrivals are springs. Everything in it is invented.
 */

type Frame = { week: 0 | 1; jobs?: boolean; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { week: 0, ms: 1000 },
  { week: 0, jobs: true, ms: 2200 },
  { week: 0, jobs: true, close: true, ms: 2200 },
  { week: 0, jobs: true, ms: 900 },
  { week: 1, ms: 900 },
  { week: 1, jobs: true, ms: 3600 },
];
const STILL = FRAMES.length - 1;

const { email } = talentEmail;
type Job = (typeof email.weeks)[number]["jobs"][number];

const Jobs = ({ jobs, still }: { jobs: readonly Job[]; still: boolean }) => {
  const trail = useArrive(jobs.length, still);
  return (
    <ul className="mt-6 flex flex-col gap-3">
      {trail.map((style, i) => {
        const j = jobs[i];
        return (
          <animated.li key={j.title} style={style} className="flex items-center justify-between gap-4 rounded-crisp-card bg-crisp-band p-4 md:p-5">
            <span className="min-w-0">
              <span className="block truncate text-crisp-button font-medium text-crisp-ink">{loose(j.title)}</span>
              <span className="block text-crisp-small text-crisp-muted">
                {j.place} · {loose(j.pay)}
              </span>
            </span>
            <span className="shrink-0 rounded-full bg-crisp-action px-4 py-2 text-crisp-small font-medium text-crisp-ground">
              {loose(email.view)}
            </span>
          </animated.li>
        );
      })}
    </ul>
  );
};

export const EmailScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const frame = FRAMES[index];
  const week = email.weeks[frame.week];
  const camera = useSpring({ scale: frame.close ? 1.5 : 1, immediate: reduced });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={email.label}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <animated.div
        aria-hidden
        className="flex h-148 origin-[0%_58%] flex-col lg:h-crisp-stage-tall"
        style={{ scale: camera.scale }}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-crisp-rule px-5 py-4 md:px-10">
          <p className="flex items-center gap-3">
            <i className="grid size-9 place-items-center rounded-full bg-crisp-accent-wash text-crisp-accent">
              <Mail strokeWidth={ICON_STROKE} className="size-4.5" />
            </i>
            <span>
              <span className="block text-crisp-ui font-medium text-crisp-ink">{loose(email.from)}</span>
              <span className="block text-crisp-small text-crisp-muted">{loose(email.to)}</span>
            </span>
          </p>
          <p className="flex items-center gap-2 text-crisp-small text-crisp-muted tabular-nums">
            {/* Unread: the scene's one orange mark. */}
            <i className="block size-2 rounded-full bg-crisp-highlight" />
            {loose(week.when)}
          </p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col px-5 pt-7 pb-6 md:px-10 md:pt-10 md:pb-8">
          <Letter key={frame.week} week={frame.week} jobs={Boolean(frame.jobs)} still={reduced} />
          <p className="mt-auto border-t border-crisp-rule pt-5 text-crisp-small text-crisp-outcome">{loose(email.foot)}</p>
        </div>
      </animated.div>
    </div>
  );
};

/** One Monday's email. Mounted fresh each week, so it and its jobs arrive. */
const Letter = ({ week, jobs, still }: { week: 0 | 1; jobs: boolean; still: boolean }) => {
  const w = email.weeks[week];
  const [style] = useArrive(1, still);
  return (
    <animated.div style={style}>
      <p className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(w.subject)}</p>
      <p className="mt-5 text-crisp-ui leading-crisp-body text-crisp-muted">
        <span className="block text-crisp-ink">{loose(email.hello)}</span>
        {loose(w.intro)}
      </p>
      {jobs ? <Jobs jobs={w.jobs} still={still} /> : null}
    </animated.div>
  );
};
