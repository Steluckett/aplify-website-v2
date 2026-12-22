"use client";

import { animated } from "@react-spring/web";
import { MapPin, Search, X } from "lucide-react";

import { searchProblem } from "@/data/content/crisp-search";

import { ICON_STROKE } from "../primitives";
import { Caret, SceneFrame, Switch } from "../scene-frame";
import { useArrive } from "../use-arrive";
import { loose, typing, useTake } from "../use-take";

/**
 * The first question, as a scene: one search, made twice.
 *
 *   1. On the ATS: a keyword is typed into one box. Three results come
 *      back, all the same job under three titles, and none says how far.
 *   2. With Aplify: a job and a place. The nearest job arrives first, with
 *      the miles and the minutes on each.
 */

const c = searchProblem.compare;
type Frame = { ats: boolean; q: string; place?: boolean; rows?: boolean; foot?: boolean; close?: boolean; ms: number };

const ATS = typing(c.before.query, 3);
const WHAT = typing(c.after.what, 3);

const FRAMES: readonly Frame[] = [
  { ats: true, q: "", ms: 900 },
  ...ATS.map((q, i) => ({ ats: true, q, close: true, ms: i === ATS.length - 1 ? 600 : 160 })),
  { ats: true, q: c.before.query, rows: true, ms: 1900 },
  { ats: true, q: c.before.query, rows: true, foot: true, ms: 2200 },
  { ats: false, q: "", ms: 800 },
  ...WHAT.map((q, i) => ({ ats: false, q, close: true, ms: i === WHAT.length - 1 ? 500 : 160 })),
  { ats: false, q: c.after.what, place: true, close: true, ms: 1000 },
  { ats: false, q: c.after.what, place: true, rows: true, ms: 3800 },
];
const STILL = FRAMES.length - 1;

const BOX = "flex h-12 min-w-0 items-center gap-2.5 rounded-crisp-small bg-crisp-band px-4 text-crisp-ui";

const AtsRows = ({ still }: { still: boolean }) => {
  const trail = useArrive(c.before.rows.length, still);
  return (
    <ul className="mt-4">
      {trail.map((style, i) => (
        <animated.li key={c.before.rows[i]} style={style} className="border-b border-crisp-rule py-4 font-mono text-crisp-ui text-crisp-muted">
          {loose(c.before.rows[i])}
        </animated.li>
      ))}
    </ul>
  );
};

const AplifyRows = ({ still }: { still: boolean }) => {
  const trail = useArrive(c.after.rows.length, still);
  return (
    <ul className="mt-4">
      {trail.map((style, i) => {
        const r = c.after.rows[i];
        return (
          <animated.li key={`${r.title} ${r.place}`} style={style} className="flex items-center justify-between gap-4 border-b border-crisp-rule py-4">
            <span className="min-w-0">
              <span className="block truncate text-crisp-button font-medium text-crisp-ink">{loose(r.title)}</span>
              <span className="mt-0.5 block text-crisp-small text-crisp-muted">
                {r.place} · {loose(r.miles)}
              </span>
            </span>
            <span className="shrink-0 rounded-full bg-crisp-accent-wash px-3.5 py-2 text-crisp-ui font-medium text-crisp-accent tabular-nums">
              {loose(r.min)}
            </span>
          </animated.li>
        );
      })}
    </ul>
  );
};

export const CompareScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  return (
    <SceneFrame sceneRef={ref} label={c.label} zoom={f.close ? 1.4 : 1} origin="origin-[0%_20%]" still={reduced}>
      <Switch options={[c.before.label, c.after.label]} at={f.ats ? 0 : 1} />

      {f.ats ? (
        <div key="ats" className="mt-6">
          <p className={`${BOX} font-mono ${f.q ? "text-crisp-ink" : "text-crisp-muted"}`}>
            <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
            <span className="truncate">
              {f.q}
              {f.close ? <Caret /> : null}
            </span>
          </p>
          {f.rows ? <AtsRows still={reduced} /> : null}
          {f.foot ? (
            <p className="mt-5 flex items-center gap-2 text-crisp-ui font-medium text-crisp-ink">
              <X strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-highlight" />
              {loose(c.before.foot)}
            </p>
          ) : null}
        </div>
      ) : (
        <div key="aplify" className="mt-6">
          <p className="grid gap-2 sm:grid-cols-2">
            <span className={`${BOX} ${f.q ? "text-crisp-ink" : "text-crisp-muted"}`}>
              <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-accent" />
              <span className="truncate">
                {loose(f.q)}
                {f.close && !f.place ? <Caret /> : null}
              </span>
            </span>
            <span className={`${BOX} ${f.place ? "text-crisp-ink" : "text-crisp-muted"}`}>
              <MapPin strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-accent" />
              <span className="truncate">{f.place ? loose(c.after.where) : ""}</span>
            </span>
          </p>
          {f.rows ? (
            <>
              <p className="mt-6 text-crisp-small font-medium text-crisp-accent">{loose(c.after.foot)}</p>
              <AplifyRows still={reduced} />
            </>
          ) : null}
        </div>
      )}
    </SceneFrame>
  );
};
