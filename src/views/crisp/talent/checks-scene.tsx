"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { Check, FileText } from "lucide-react";

import { talentChecks } from "@/data/content/crisp-talent";

import { ICON_STROKE } from "../primitives";
import { loose, useTake } from "../use-take";

/**
 * Profile checks, as a dark scene: one CV read a second time.
 *
 *   1. The career history draws itself to scale, job by job.
 *   2. The gap between two jobs is marked, and bank work takes a lane of
 *      its own beneath.
 *   3. The CV is checked against the profile, line by line: what matches,
 *      what differs, and what the profile is missing.
 *
 * Everything that moves is a spring. The person is invented. The score
 * and its working are shown on the pop-up above, not here.
 */

const p = talentChecks.profile;
const JOBS = p.jobs.length;
const CHECKS = p.checks.length;
const SPAN = p.to - p.from;
/** A stretch of years as a share of the axis. */
const at = (start: number, end: number) => ({ left: `${((start - p.from) / SPAN) * 100}%`, width: `${((end - start) / SPAN) * 100}%` });

/* Steps, in order: each job, the gap, the bank lane, then each check. */
const GAP = JOBS + 1;
const BANK = JOBS + 2;
const FRAMES: readonly { step: number; ms: number }[] = [
  { step: 0, ms: 1000 },
  ...Array.from({ length: JOBS }, (_, i) => ({ step: i + 1, ms: 700 })),
  { step: GAP, ms: 1300 },
  { step: BANK, ms: 1100 },
  ...Array.from({ length: CHECKS }, (_, i) => ({ step: BANK + i + 1, ms: i === CHECKS - 1 ? 3800 : 650 })),
];

const LABEL = "text-crisp-small text-crisp-ground/60";

export const ChecksScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, FRAMES.length - 1);
  const { step } = FRAMES[index];
  const grow = { tension: 70, friction: 22 };
  const jobs = useSprings(
    JOBS,
    p.jobs.map((_, i) => ({ w: step > i ? 1 : 0, opacity: step > i ? 1 : 0, immediate: reduced, config: grow })),
  );
  const gap = useSpring({ opacity: step >= GAP ? 1 : 0, y: step >= GAP ? 0 : 8, immediate: reduced });
  const bank = useSpring({ w: step >= BANK ? 1 : 0, opacity: step >= BANK ? 1 : 0, immediate: reduced, config: grow });
  const checks = useSprings(
    CHECKS,
    p.checks.map((_, i) => ({ opacity: step > BANK + i ? 1 : 0, y: step > BANK + i ? 0 : 12, immediate: reduced })),
  );

  return (
    <div ref={ref} role="img" aria-label={p.label} className="w-full overflow-hidden rounded-crisp-stage bg-crisp-night text-crisp-ground">
      <div aria-hidden className="flex min-h-148 flex-col justify-center p-6 md:p-10 lg:h-crisp-stage-tall">
        <p className="flex items-center justify-between gap-4">
          <span className="min-w-0">
            <span className="block truncate text-crisp-section leading-crisp-title tracking-crisp-title">{loose(p.name)}</span>
            <span className="mt-1 block text-crisp-ui text-crisp-ground/60">{loose(p.role)}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2 rounded-full bg-crisp-night-raised px-3.5 py-2 text-crisp-small font-medium">
            <FileText strokeWidth={ICON_STROKE} className="size-4 text-crisp-accent-light" />
            {loose(p.read)}
          </span>
        </p>

        <div className="mt-8 border-t border-crisp-ground/15 pt-6">
          <p className={LABEL}>{loose(p.timelineLabel)}</p>
          {/* The jobs, to scale, with the gap between them marked. */}
          <div className="relative mt-9 h-3">
            {p.jobs.map((j, i) => (
              <animated.span
                key={j.title}
                className="absolute inset-y-0 origin-left rounded-full bg-crisp-accent-light"
                style={{ ...at(j.start, j.end), scaleX: jobs[i].w }}
              />
            ))}
            <animated.span className="absolute -inset-y-1 rounded-full border border-dashed border-crisp-highlight" style={{ ...at(p.gap.start, p.gap.end), opacity: gap.opacity }} />
            <animated.span className="absolute bottom-full mb-2.5 -translate-x-1/2 text-crisp-label font-medium whitespace-nowrap" style={{ left: at(p.gap.start, p.gap.end).left, opacity: gap.opacity, y: gap.y }}>
              {loose(p.gap.label)}
            </animated.span>
          </div>
          <div className="relative mt-2 h-10">
            {p.jobs.map((j, i) => (
              <animated.span key={j.title} className="absolute top-0 truncate pr-2 text-crisp-label text-crisp-ground/80" style={{ ...at(j.start, j.end), opacity: jobs[i].opacity }}>
                {loose(j.title)}
              </animated.span>
            ))}
          </div>
          {/* Bank work, in a lane of its own. */}
          <div className="relative h-3">
            <animated.span className="absolute inset-y-0 origin-left rounded-full bg-crisp-ground/35" style={{ ...at(p.bank.start, p.bank.end), scaleX: bank.w }} />
            <animated.span className="absolute top-full mt-2 text-crisp-label whitespace-nowrap text-crisp-ground/60" style={{ left: at(p.bank.start, p.bank.end).left, opacity: bank.opacity }}>
              {loose(p.bank.title)}
            </animated.span>
          </div>
          <p className="mt-10 flex justify-between border-t border-crisp-ground/15 pt-2 text-crisp-label text-crisp-ground/50 tabular-nums">
            {p.ticks.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
        </div>

        <div className="mt-8 border-t border-crisp-ground/15 pt-6">
          <p className={LABEL}>{loose(p.checkLabel)}</p>
          <ul className="mt-2">
            {p.checks.map((c, i) => (
              <animated.li key={c.item} style={checks[i]} className="flex items-center justify-between gap-4 border-b border-crisp-ground/10 py-3 text-crisp-ui">
                {loose(c.item)}
                <span className={`flex shrink-0 items-center gap-2 text-crisp-small font-medium ${c.kind === "ok" ? "text-crisp-ground/60" : ""}`}>
                  {c.kind === "ok" ? <Check strokeWidth={2.5} className="size-3.5" /> : null}
                  {c.kind === "differs" ? <i className="block size-2 rounded-full bg-crisp-highlight" /> : null}
                  {c.kind === "missing" ? <i className="block size-2 rounded-full border border-crisp-ground" /> : null}
                  {loose(c.result)}
                </span>
              </animated.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
