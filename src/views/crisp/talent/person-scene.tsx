"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { Download, Mail, Phone, Sparkles, Users } from "lucide-react";

import { talentPerson } from "@/data/content/crisp-talent";

import { ICON_STROKE } from "../primitives";
import { Caret } from "../scene-frame";
import { loose, TINT, typing, usePickTake } from "../use-take";

/**
 * One person opened, as one wide card: the recruiter's pop-up, edge to
 * edge. It plays through its three tabs, and each tab can be picked, when
 * it plays and then holds (as on Joining).
 *
 *   Overview  the score ring fills while its seven parts fill beside it
 *   Notes     a note is typed and added above an earlier one
 *   Jobs      what they applied for, then the live jobs that fit, nearest first
 *
 * Laid out after the product's pop-up. Everything in it is invented.
 */

const { card } = talentPerson;
const PARTS = card.overview.parts.length;
const TYPED = typing(loose(card.notes.typed), 3);
const FIT = card.jobs.fit.length;

type Frame = { part: number; n: number; ms: number };
const FRAMES: readonly Frame[] = [
  { part: 0, n: 0, ms: 900 },
  ...Array.from({ length: PARTS }, (_, i) => ({ part: 0, n: i + 1, ms: i === PARTS - 1 ? 2800 : 300 })),
  { part: 1, n: 0, ms: 900 },
  ...TYPED.map((_, i) => ({ part: 1, n: i + 1, ms: 80 })),
  { part: 1, n: TYPED.length + 1, ms: 600 },
  { part: 1, n: TYPED.length + 2, ms: 2800 },
  { part: 2, n: 0, ms: 800 },
  ...Array.from({ length: FIT + 1 }, (_, i) => ({ part: 2, n: i + 1, ms: i === FIT ? 3200 : 600 })),
];
const STILL = FRAMES.findIndex((f) => f.part === 1) - 1;

const PANEL = "rounded-crisp-card bg-crisp-band p-5 md:p-7";
const SMALL = "text-crisp-small text-crisp-muted";
const RING = 2 * Math.PI * 34;

const Overview = ({ n, still }: { n: number; still: boolean }) => {
  const { overview } = card;
  const got = overview.parts.slice(0, n).reduce((sum, p) => sum + p.got, 0);
  const ring = useSpring({ v: got, immediate: still, config: { tension: 80, friction: 24 } });
  const bars = useSprings(
    PARTS,
    overview.parts.map((p, i) => ({ w: n > i ? p.got / p.of : 0, immediate: still, config: { tension: 90, friction: 22 } })),
  );
  return (
    <div className={`grid gap-8 lg:grid-cols-12 ${PANEL}`}>
      <div className="flex items-center gap-5 lg:col-span-5">
        <span className="relative grid size-24 shrink-0 place-items-center">
          <svg viewBox="0 0 80 80" className="absolute inset-0 size-full -rotate-90">
            <circle cx="40" cy="40" r="34" fill="none" strokeWidth="6" className="stroke-crisp-rule" />
            <animated.circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={ring.v.to((v) => RING * (1 - v / 100))}
              className="stroke-crisp-accent"
            />
          </svg>
          <animated.span className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">
            {ring.v.to((v) => Math.round(v))}
          </animated.span>
        </span>
        <span>
          <span className="block text-crisp-button font-medium text-crisp-ink">{loose(overview.title)}</span>
          <span className={`mt-1 block leading-crisp-body ${SMALL}`}>{loose(overview.text)}</span>
        </span>
      </div>
      <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-7">
        {overview.parts.map((p, i) => (
          <li key={p.label}>
            <span className="flex items-baseline justify-between gap-3 text-crisp-ui">
              <span className="flex items-center gap-1.5 font-medium text-crisp-ink">
                {loose(p.label)}
                {p.read ? <Sparkles strokeWidth={ICON_STROKE} className="size-3.5 text-crisp-accent" /> : null}
              </span>
              <span className={`tabular-nums ${SMALL} ${TINT} ${n > i ? "" : "opacity-0"}`}>
                {p.got} / {p.of}
              </span>
            </span>
            <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-crisp-rule">
              <animated.span className="block h-full origin-left rounded-full bg-crisp-accent" style={{ scaleX: bars[i].w }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Note = ({ by, when, text }: { by: string; when: string; text: string }) => (
  <div className="border-t border-crisp-rule pt-3">
    <span className="block text-crisp-ui leading-crisp-body text-crisp-ink">{loose(text)}</span>
    <span className={`mt-1 block ${SMALL}`}>
      {by} · {when}
    </span>
  </div>
);

const Notes = ({ n, still }: { n: number; still: boolean }) => {
  const { notes } = card;
  const added = n > TYPED.length + 1;
  const typed = added ? "" : TYPED[Math.min(n, TYPED.length) - 1] ?? "";
  const mine = useSpring({ opacity: added ? 1 : 0, y: added ? 0 : -10, immediate: still });
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className={`lg:col-span-7 ${PANEL}`}>
        <p className="text-crisp-button font-medium text-crisp-ink">{notes.title}</p>
        <p className="mt-3 min-h-20 rounded-crisp-small border border-crisp-rule bg-crisp-surface p-3.5 text-crisp-ui leading-crisp-body text-crisp-ink">
          {typed ? (
            <>
              {typed}
              <Caret />
            </>
          ) : (
            <span className="text-crisp-muted">{loose(notes.placeholder)}</span>
          )}
        </p>
        <p className={`mt-3 flex items-center justify-between gap-3 ${SMALL}`}>
          {loose(notes.team)}
          <span
            className={`shrink-0 rounded-full px-4 py-2 font-medium text-crisp-action-ink ${TINT} ${n === TYPED.length + 1 ? "bg-crisp-action-hover" : "bg-crisp-action"} ${typed ? "" : "opacity-40"}`}
          >
            {loose(notes.add)}
          </span>
        </p>
        <div className="mt-4 flex flex-col gap-3">
          <animated.div style={mine}>
            <Note by={notes.mine.by} when={notes.mine.when} text={notes.typed} />
          </animated.div>
          <Note {...notes.earlier} />
        </div>
      </div>
      <div className={`lg:col-span-5 ${PANEL}`}>
        <p className="text-crisp-button font-medium text-crisp-ink">{notes.statusTitle}</p>
        <dl className="mt-3 grid grid-cols-2 gap-3">
          {notes.status.map((st) => (
            <div key={st.label} className="rounded-crisp-small bg-crisp-surface p-3.5">
              <dt className={SMALL}>{loose(st.label)}</dt>
              <dd className="mt-1 text-crisp-ui font-medium text-crisp-accent">{st.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-3 flex flex-col gap-3">
          {notes.switches.map((sw) => (
            <li key={sw.label} className="flex items-center justify-between gap-4 rounded-crisp-small bg-crisp-surface p-3.5">
              <span>
                <span className="block text-crisp-ui font-medium text-crisp-ink">{loose(sw.label)}</span>
                <span className={`block ${SMALL}`}>{loose(sw.text)}</span>
              </span>
              <i className="flex h-6 w-10 shrink-0 items-center rounded-full bg-crisp-rule p-0.5">
                <i className="block size-5 rounded-full bg-crisp-surface" />
              </i>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Jobs = ({ n, still }: { n: number; still: boolean }) => {
  const { jobs } = card;
  const rows = useSprings(
    FIT + 1,
    Array.from({ length: FIT + 1 }, (_, i) => ({ opacity: n > i ? 1 : 0, y: n > i ? 0 : 12, immediate: still })),
  );
  const ROW = "flex items-center justify-between gap-4 border-t border-crisp-rule py-3.5 text-crisp-ui";
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className={`lg:col-span-5 ${PANEL}`}>
        <p className="text-crisp-button font-medium text-crisp-ink">{loose(jobs.appliedTitle)}</p>
        <ul className="mt-3">
          {jobs.applied.map((j) => (
            <animated.li key={j.title} style={rows[0]} className={ROW}>
              <span className="min-w-0">
                <span className="block truncate font-medium text-crisp-ink">{loose(j.title)}</span>
                <span className={`block ${SMALL}`}>
                  {j.place} · {j.when}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-crisp-surface px-3 py-1 text-crisp-small font-medium text-crisp-ink">{j.stage}</span>
            </animated.li>
          ))}
        </ul>
      </div>
      <div className={`lg:col-span-7 ${PANEL}`}>
        <p className="text-crisp-button font-medium text-crisp-ink">{loose(jobs.fitTitle)}</p>
        <p className={`mt-1 ${SMALL}`}>{loose(jobs.fitNote)}</p>
        <ul className="mt-3">
          {jobs.fit.map((j, i) => (
            <animated.li key={j.title} style={rows[i + 1]} className={ROW}>
              <span className="min-w-0">
                <span className="block truncate font-medium text-crisp-ink">{loose(j.title)}</span>
                <span className={`block ${SMALL}`}>{j.place}</span>
              </span>
              <span className="shrink-0 font-medium text-crisp-accent tabular-nums">{loose(j.far)}</span>
            </animated.li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ICONS = [Mail, Phone, Download] as const;
const CHIP = "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-crisp-small font-medium";

export const PersonScene = () => {
  const { ref, index, reduced, pick, leave } = usePickTake(FRAMES, STILL);
  const f = FRAMES[index];
  return (
    <div
      ref={ref}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") leave();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) leave();
      }}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface p-5 md:p-10"
    >
      <div role="img" aria-label={card.label}>
        <div aria-hidden>
          <p className="inline-block rounded-full bg-crisp-accent-wash px-3 py-1 text-crisp-label font-medium text-crisp-accent">{loose(card.badge)}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <p className="flex items-center gap-4">
              <i className="grid size-14 shrink-0 place-items-center rounded-full bg-crisp-band text-crisp-button font-medium text-crisp-ink not-italic">{card.initials}</i>
              <span>
                <span className="block text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(card.name)}</span>
                <span className={`mt-1 block ${SMALL}`}>{loose(card.meta)}</span>
              </span>
            </p>
            <p className="flex flex-wrap gap-2">
              {card.actions.map((a, i) => {
                const Icon = ICONS[i];
                return (
                  <span key={a} className={`${CHIP} bg-crisp-band text-crisp-ink`}>
                    <Icon strokeWidth={ICON_STROKE} className="size-4" />
                    {a}
                  </span>
                );
              })}
              <span className={`${CHIP} bg-crisp-action text-crisp-action-ink`}>
                <Users strokeWidth={ICON_STROKE} className="size-4" />
                {loose(card.similar)}
              </span>
            </p>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 rounded-crisp-card border border-crisp-rule p-5 lg:grid-cols-4">
            {card.strip.map((c, i) => (
              <div key={c.label}>
                <dt className={SMALL}>{loose(c.label)}</dt>
                <dd className="mt-1 flex items-center gap-2 text-crisp-button font-medium text-crisp-ink">
                  {i === 3 ? <i className="block size-2 rounded-full bg-crisp-highlight" /> : null}
                  {loose(c.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div role="tablist" aria-label={card.name} className="mt-6 flex gap-1 border-b border-crisp-rule">
        {card.tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={f.part === i}
            onClick={() => pick(i)}
            className={`-mb-px cursor-pointer border-b-2 px-4 py-3 text-crisp-ui font-medium ${TINT} ${f.part === i ? "border-crisp-accent text-crisp-ink" : "border-transparent text-crisp-muted hover:text-crisp-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div aria-hidden className="mt-5 min-h-136 lg:min-h-88">
        {f.part === 0 ? <Overview key="overview" n={f.n} still={reduced} /> : null}
        {f.part === 1 ? <Notes key="notes" n={f.n} still={reduced} /> : null}
        {f.part === 2 ? <Jobs key="jobs" n={f.n} still={reduced} /> : null}
      </div>
    </div>
  );
};
