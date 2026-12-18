"use client";

import { animated, useSprings } from "@react-spring/web";

import { talentManagers } from "@/data/content/crisp-talent";

import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Who is using the pool, as a scene: a month of one team's usage, each
 * recruiter arriving in turn, busiest first, their time in the pool drawn
 * as a bar. Last, the quietest row is marked: that is who a manager would
 * want to help. Every name and figure is invented.
 */

const { usage } = talentManagers;
const N = usage.rows.length;
const FRAMES: readonly { n: number; flag?: boolean; ms: number }[] = [
  { n: 0, ms: 900 },
  ...Array.from({ length: N }, (_, i) => ({ n: i + 1, ms: 650 })),
  { n: N, ms: 900 },
  { n: N, flag: true, ms: 3800 },
];

const COLS =
  "grid items-center gap-x-3 grid-cols-[minmax(0,1.7fr)_repeat(2,minmax(0,0.7fr))_minmax(0,1.3fr)] sm:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,0.7fr))_minmax(0,1.4fr)]";

export const UsageScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, FRAMES.length - 1);
  const f = FRAMES[index];
  const rows = useSprings(
    N,
    usage.rows.map((r, i) => ({
      opacity: f.n > i ? 1 : 0,
      y: f.n > i ? 0 : 14,
      w: f.n > i ? r.share : 0,
      immediate: reduced,
      config: { tension: 90, friction: 22 },
    })),
  );
  return (
    <SceneFrame sceneRef={ref} label={usage.label} still={reduced} className="justify-center">
      <p className="flex items-baseline justify-between gap-4">
        <span className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(usage.title)}</span>
        <span className="rounded-full bg-crisp-band px-3.5 py-1.5 text-crisp-small font-medium text-crisp-ink">{usage.month}</span>
      </p>

      <p className={`mt-9 border-b border-crisp-rule pb-3 text-crisp-label font-medium text-crisp-muted ${COLS}`}>
        {usage.columns.map((c, i) => (
          <span key={c} className={`${i === 2 ? "max-sm:hidden" : ""} ${i > 0 && i < 4 ? "text-right" : ""}`}>
            {loose(c)}
          </span>
        ))}
      </p>
      <ul>
        {usage.rows.map((r, i) => {
          const flagged = Boolean(f.flag) && i === N - 1;
          return (
            <animated.li key={r.name} style={{ opacity: rows[i].opacity, y: rows[i].y }} className={`border-b border-crisp-rule py-4 text-crisp-ui tabular-nums text-crisp-ink ${COLS}`}>
              <span className="flex min-w-0 items-center gap-3">
                <i className="grid size-8 shrink-0 place-items-center rounded-full bg-crisp-band text-crisp-label font-medium not-italic max-sm:hidden">{r.initials}</i>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{loose(r.name)}</span>
                  <span className={`flex items-center gap-1.5 text-crisp-label text-crisp-muted ${TINT} ${flagged ? "" : "opacity-0"}`}>
                    <i className="block size-1.5 shrink-0 rounded-full bg-crisp-highlight" />
                    <span className="truncate">{loose(usage.flag)}</span>
                  </span>
                </span>
              </span>
              <span className="text-right">{r.profiles}</span>
              <span className="text-right max-sm:hidden">{r.cvs}</span>
              <span className="text-right">{r.notes}</span>
              <span className="pl-3">
                <span className="block text-crisp-small font-medium">{r.time}</span>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-crisp-band">
                  <animated.span className={`block h-full origin-left rounded-full ${i === 0 ? "bg-crisp-accent" : "bg-crisp-ink"}`} style={{ scaleX: rows[i].w }} />
                </span>
              </span>
            </animated.li>
          );
        })}
      </ul>
    </SceneFrame>
  );
};
