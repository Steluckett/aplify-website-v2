"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";

import { talentProblem } from "@/data/content/crisp-talent";

import { loose, TINT, useTake } from "../use-take";

/**
 * The people you don't hire, as a scene on Home's pattern (Stephen, 17 Dec
 * 2026: the old two columns of steps did not feel like the rest). One job
 * is played twice.
 *
 *   1. Four people apply.
 *   2. Push in: one is hired, three are turned down, one at a time.
 *   3. Without a pool: the three are never contacted again, and next
 *      month's job opens with nobody.
 *   4. With a talent pool: the same three are invited, two join, and next
 *      month's job opens with two people who already fit.
 *
 * The camera, the arrivals and the next job's card are springs; statuses
 * are discrete, on token timing. Every name is invented.
 */

type Frame = {
  /** How many applicants have had their answer. */
  told?: number;
  filled?: boolean;
  mode?: "without" | "with";
  joined?: number;
  next?: boolean;
  close?: boolean;
  blank?: boolean;
  ms: number;
};

const s = talentProblem.scene;
const N = s.people.length;
/** The turned-down applicants who choose to join. Joining is their choice, so not all do. */
const JOIN = [1, 2];
const done = { told: N, filled: true } as const;

const FRAMES: readonly Frame[] = [
  { ms: 1400 },
  { told: 1, close: true, ms: 750 },
  ...Array.from({ length: N - 1 }, (_, i) => ({ told: i + 2, close: true, ms: 420 })),
  { ...done, ms: 1000 },
  { ...done, mode: "without", ms: 1500 },
  { ...done, mode: "without", next: true, ms: 2800 },
  { ...done, mode: "with", joined: 0, ms: 1000 },
  ...JOIN.map((_, i) => ({ ...done, mode: "with" as const, joined: i + 1, close: true, ms: 520 })),
  { ...done, mode: "with", joined: JOIN.length, next: true, ms: 3600 },
  { blank: true, ms: 350 },
];
const STILL = FRAMES.length - 2;

const CHIP = `inline-block rounded-full px-2.5 py-1 text-crisp-label font-medium ${TINT}`;

export const ProblemScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const frame = FRAMES[index];
  const told = frame.told ?? 0;
  const joined = frame.joined ?? 0;

  const camera = useSpring({ scale: frame.close ? 1.35 : 1, immediate: reduced });
  const rows = useSprings(
    N,
    s.people.map((_, i) => ({
      opacity: frame.blank ? 0 : 1,
      y: frame.blank ? 14 : 0,
      delay: frame.blank || reduced ? 0 : i * 90,
      immediate: reduced,
    })),
  );
  const next = useSpring({ v: frame.next ? 1 : 0, immediate: reduced });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={s.label}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <animated.div
        aria-hidden
        className="flex h-160 origin-[0%_46%] flex-col gap-4 p-5 md:p-10 lg:h-crisp-stage-tall"
        style={{ scale: camera.scale }}
      >
        <p className="flex shrink-0 gap-1 self-start rounded-full bg-crisp-band p-1 text-crisp-small font-medium">
          {(["without", "with"] as const).map((m) => (
            <span
              key={m}
              className={`rounded-full px-3.5 py-1.5 ${TINT} ${frame.mode === m ? (m === "with" ? "bg-crisp-outcome text-crisp-ground" : "bg-crisp-ink text-crisp-ground") : "text-crisp-muted"}`}
            >
              {loose(s.modes[m])}
            </span>
          ))}
        </p>

        <p className="flex shrink-0 items-center justify-between gap-4 rounded-crisp-card bg-crisp-ink px-5 py-4 text-crisp-ground">
          <span>
            <span className="block text-crisp-button font-medium">{loose(s.job.title)}</span>
            <span className="block text-crisp-small text-crisp-ground/60">
              {s.job.place} · {loose(s.job.count)}
            </span>
          </span>
          <span
            className={`${CHIP} ${frame.filled ? "bg-crisp-ground text-crisp-ink" : "bg-crisp-ground/15 text-crisp-ground"}`}
          >
            {frame.filled ? s.job.filled : s.job.open}
          </span>
        </p>

        <ul className="min-h-0 flex-1 overflow-hidden">
          {rows.map((style, i) => {
            const p = s.people[i];
            const hired = i === 0;
            const answered = told > i;
            const inPool = frame.mode === "with" && JOIN.indexOf(i) > -1 && JOIN.indexOf(i) < joined;
            const gone = !hired && frame.mode === "without";
            const chip = hired
              ? { text: s.hired, tone: "bg-crisp-ink text-crisp-ground" }
              : inPool
                ? { text: s.joined, tone: "bg-crisp-outcome text-crisp-ground" }
                : frame.mode === "with"
                  ? { text: s.invited, tone: "bg-crisp-outcome-wash text-crisp-outcome" }
                  : gone
                    ? { text: s.lost, tone: "bg-crisp-band text-crisp-muted" }
                    : { text: s.no, tone: "bg-crisp-band text-crisp-muted" };
            return (
              <animated.li
                key={p.name}
                style={style}
                className="flex items-center gap-4 border-b border-crisp-rule py-3 md:py-5"
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full text-crisp-label font-medium ${TINT} ${inPool ? "bg-crisp-outcome-wash text-crisp-outcome" : "bg-crisp-band text-crisp-ink"} ${gone ? "opacity-35" : ""}`}
                >
                  {p.initials}
                </span>
                <span className="min-w-0 md:flex md:items-center md:gap-3">
                  <span className={`block truncate text-crisp-button font-medium text-crisp-ink ${TINT} ${gone ? "opacity-35" : ""}`}>
                    {loose(p.name)}
                  </span>
                  {answered ? (
                    <span className={`${CHIP} mt-1 md:mt-0 ${chip.tone}`}>{loose(chip.text)}</span>
                  ) : (
                    <span className="mt-1 block truncate py-1 text-crisp-label text-crisp-muted md:mt-0">{loose(p.line)}</span>
                  )}
                </span>
              </animated.li>
            );
          })}
        </ul>

        <animated.div
          className={`shrink-0 rounded-crisp-card p-5 ${TINT} ${frame.mode === "with" ? "bg-crisp-outcome-wash" : "bg-crisp-band"}`}
          style={{ opacity: next.v, y: next.v.to((v) => (1 - v) * 24) }}
        >
          <p className="text-crisp-label font-medium text-crisp-muted">{loose(s.next.when)}</p>
          <p className="mt-1 text-crisp-button font-medium text-crisp-ink">
            {loose(s.next.title)} <span className="font-normal text-crisp-muted">· {s.next.place}</span>
          </p>
          <p className="mt-2 flex items-center gap-3">
            {frame.mode === "with" ? (
              <span className="flex shrink-0">
                {JOIN.map((i) => (
                  <i
                    key={i}
                    className="-ml-1.5 grid size-7 place-items-center rounded-full border border-crisp-outcome-wash bg-crisp-outcome text-crisp-label font-medium text-crisp-ground not-italic first:ml-0"
                  >
                    {s.people[i].initials}
                  </i>
                ))}
              </span>
            ) : null}
            <span className={`text-crisp-small font-medium ${frame.mode === "with" ? "text-crisp-outcome" : "text-crisp-ink"}`}>
              {loose(frame.mode === "with" ? s.next.with : s.next.without)}
            </span>
          </p>
        </animated.div>
      </animated.div>
    </div>
  );
};
