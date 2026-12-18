"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { Mail, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { crispPlatformScene as scene } from "@/data/content/crisp";
import { platformCandidates } from "@/data/content/crisp-platform";

import { ICON_STROKE } from "./primitives";

/**
 * Home's Platform scene, on the job search scene's pattern (Stephen,
 * 17 Dec 2026), laid out after the live Applications dashboard: tiles,
 * a search bar, and applications as rows.
 *
 * One take, on a loop:
 *   1. The dashboard. A new application lands at the top and the count
 *      goes up.
 *   2. Push in on it. Its email goes from sending to delivered.
 *   3. Pull back. The email itself slides up, and the steps that each send
 *      one light in turn (received, interview, offer) as the row's status
 *      moves with them.
 *   4. Push in on the search bar. A name is typed.
 *   5. Pull back to the one application it finds.
 *
 * The camera, the row landing and the email card are springs; statuses,
 * chips and typing are discrete state on token timing. It plays only while
 * on screen, and reduced motion gets the email open on the dashboard.
 *
 * Only the layout is the product's. Every name and number is invented.
 */

const { email } = platformCandidates;

type Frame = {
  /** The new application has arrived. */
  landed?: boolean;
  mail?: "sending" | "delivered";
  /** The email card is open, with this many of its steps sent. */
  card?: number;
  /** What is typed in the search box. */
  q?: string;
  found?: boolean;
  close?: "row" | "search";
  ms: number;
};

const TYPED = scene.search.typed;
const FRAMES: readonly Frame[] = [
  { ms: 1000 },
  { landed: true, ms: 1200 },
  { landed: true, mail: "sending", close: "row", ms: 900 },
  { landed: true, mail: "delivered", close: "row", ms: 1100 },
  { landed: true, mail: "delivered", card: 1, ms: 1700 },
  { landed: true, mail: "delivered", card: 2, ms: 1200 },
  { landed: true, mail: "delivered", card: 3, ms: 1500 },
  { landed: true, mail: "delivered", q: "", close: "search", ms: 700 },
  ...TYPED.split("").map((_, i) => ({
    landed: true,
    mail: "delivered" as const,
    q: TYPED.slice(0, i + 1),
    close: "search" as const,
    ms: i === TYPED.length - 1 ? 700 : 260,
  })),
  { landed: true, mail: "delivered", q: TYPED, found: true, ms: 2600 },
];
/** The email open on the dashboard, every step sent: what reduced motion shows. */
const STILL = FRAMES.findIndex((f) => f.card === 3);
/** How far each close-up pushes in: enough to run off the frame, not crowd its edge. */
const CLOSE = { row: 1.55, search: 1.5 } as const;
/** Where each grows from: the left edge, at the height of the thing it is close on. */
const ORIGIN = { row: "origin-[0%_46%]", search: "origin-[0%_34%]" } as const;
/** The origin in force on every frame: the last close-up's, so pulling back never jumps. */
const ORIGINS = FRAMES.map((_, i) => {
  for (let k = i; k >= 0; k--) {
    const c = FRAMES[k].close;
    if (c) return ORIGIN[c];
  }
  return ORIGIN.row;
});

const tint = "transition-[opacity,color,background-color,border-color] duration-[var(--duration-base)] ease-entrance";
/** `unwidow` ties a line's last two words together, which a narrow row cannot hold. */
const loose = (text: string) => text.replace(/ /g, " ");

type Person = { initials: string; name: string; job: string; place: string; source: string; distance: string };

/** One application, as the dashboard lists them. */
const Row = ({
  person,
  status,
  mail,
  fresh,
  hidden,
}: {
  person: Person;
  status: string;
  mail?: "sending" | "delivered";
  fresh?: boolean;
  hidden?: boolean;
}) => (
  <div
    className={`flex items-center gap-3 border-b border-crisp-rule px-4 py-3 ${tint} ${fresh ? "bg-crisp-accent-wash" : ""} ${hidden ? "opacity-0" : "opacity-100"}`}
  >
    <span
      className={`relative grid size-9 shrink-0 place-items-center rounded-full text-crisp-label font-medium ${fresh ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash text-crisp-muted"}`}
    >
      {person.initials}
      {/* New, not yet opened: the scene's one orange mark. */}
      {fresh ? (
        <i className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-crisp-surface bg-crisp-highlight" />
      ) : null}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-crisp-ui font-medium text-crisp-ink">{loose(person.name)}</span>
      <span className="block truncate text-crisp-small text-crisp-muted">
        {loose(person.job)} · {loose(person.place)}
      </span>
      <span className="mt-1 flex items-center gap-1.5">
        {/* On a phone the status sits here: there is no room for a second column. */}
        <span className="rounded-full bg-crisp-accent-wash px-2 py-0.5 text-crisp-label font-medium text-crisp-accent sm:hidden">
          {loose(status)}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-crisp-small px-1.5 py-0.5 text-crisp-label ${tint} ${mail === "delivered" ? "bg-crisp-outcome-wash text-crisp-outcome" : "bg-crisp-wash text-crisp-muted"} ${mail ? "opacity-100" : "opacity-0"}`}
        >
          <Mail strokeWidth={ICON_STROKE} className="size-3" />
          {mail === "delivered" ? scene.mail.delivered : scene.mail.sending}
        </span>
      </span>
    </span>
    <span className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
      <span className="rounded-full bg-crisp-accent-wash px-2.5 py-1 text-crisp-label font-medium text-crisp-accent">
        {loose(status)}
      </span>
      <span className="text-crisp-label text-crisp-muted">
        {loose(person.source)} · {loose(person.distance)}
      </span>
    </span>
  </div>
);

/** How much of the card must be on screen before the scene starts. */
const IN_VIEW = 0.45;
/** The frame a paused scene rests on: its most telling one. */
const POSTER = STILL;

/**
 * `paused` holds the scene on its poster frame until it is let go. Home's
 * overview uses it: the five scenes sit still in its cards and play on hover.
 */
export const HomePlatformScene = ({ paused = false }: { paused?: boolean }) => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [at, setAt] = useState(paused ? POSTER : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        /* From the top each time it comes into view, so nobody joins it half way through. */
        if (e.isIntersecting && !paused) setAt(0);
      },
      { threshold: IN_VIEW },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [paused]);

  useEffect(() => {
    if (reduced || !visible || paused) return;
    const t = window.setTimeout(() => setAt((f) => (f + 1) % FRAMES.length), FRAMES[at].ms);
    return () => window.clearTimeout(t);
  }, [reduced, visible, paused, at]);

  const index = reduced ? STILL : at;
  const frame = FRAMES[index];
  const landed = Boolean(frame.landed);
  const sent = frame.card ?? (frame.q !== undefined ? scene.statuses.length : 0);
  const status = scene.statuses[Math.max(0, Math.min(sent, scene.statuses.length) - 1)];
  const searching = frame.q !== undefined;

  const camera = useSpring({ scale: frame.close ? CLOSE[frame.close] : 1, immediate: reduced });
  const arrive = useSpring({ v: landed ? 1 : 0, immediate: reduced });
  const card = useSpring({ v: frame.card ? 1 : 0, immediate: reduced });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={scene.label}
      className="w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <animated.div
        aria-hidden
        className={`relative flex h-148 flex-col gap-4 p-5 md:gap-5 md:p-10 lg:h-crisp-stage-tall ${ORIGINS[index]}`}
        style={{ scale: camera.scale }}
      >
        <p className="shrink-0 text-crisp-button font-medium text-crisp-ink">
          {scene.title}
        </p>

        <dl className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
          {scene.tiles.map((t, i) => (
            <div
              key={t.label}
              className={`rounded-crisp-panel border border-crisp-rule px-3 py-2.5 ${i > 1 ? "hidden sm:block" : ""}`}
            >
              <dd className="text-crisp-body font-medium text-crisp-ink tabular-nums">
                {t.value + (landed && i < 2 ? 1 : 0)}
              </dd>
              <dt className="mt-0.5 text-crisp-label text-crisp-muted">{loose(t.label)}</dt>
            </div>
          ))}
        </dl>

        <p
          className={`flex h-11 shrink-0 items-center gap-2.5 rounded-full border pr-1.5 pl-4 text-crisp-ui ${tint} ${frame.close === "search" ? "border-crisp-accent" : "border-crisp-rule"}`}
        >
          <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
          <span className={`min-w-0 flex-1 truncate ${frame.q ? "text-crisp-ink" : "text-crisp-muted"}`}>
            {frame.q || loose(scene.search.placeholder)}
            {frame.close === "search" && frame.q ? (
              <i className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-crisp-ink" />
            ) : null}
          </span>
          <span className="shrink-0 rounded-full bg-crisp-action px-3.5 py-1.5 text-crisp-small font-medium text-crisp-action-ink">
            {scene.search.button}
          </span>
        </p>

        <div className="min-h-0 flex-1 overflow-hidden rounded-crisp-panel border border-crisp-rule">
          <p className="border-b border-crisp-rule bg-crisp-band px-4 py-2 text-crisp-label font-medium text-crisp-muted tabular-nums">
            {frame.found
              ? scene.count.one
              : `${scene.tiles[0].value + scene.tiles[2].value + (landed ? 1 : 0)} ${scene.count.all}`}
          </p>
          {/* The new application opens a row for itself at the top. */}
          <animated.div className="grid" style={{ gridTemplateRows: arrive.v.to((v) => `${v}fr`), opacity: arrive.v }}>
            <div className="min-h-0 overflow-hidden">
              <Row person={scene.fresh} status={status} mail={frame.mail} fresh={!searching || frame.found} />
            </div>
          </animated.div>
          {scene.rows.map((r) => (
            <Row key={r.name} person={r} status={r.status} mail="delivered" hidden={frame.found} />
          ))}
        </div>

        {/* The email the candidate gets, and the steps that each send one. */}
        <animated.div
          className="absolute inset-x-4 bottom-4 rounded-crisp-card border border-crisp-rule bg-crisp-surface px-5 pt-3.5 pb-1.5 md:inset-x-10 md:bottom-10"
          style={{ opacity: card.v, y: card.v.to((v) => `${(1 - v) * 30}%`) }}
        >
          <p className="flex items-center gap-2 text-crisp-small text-crisp-muted">
            <Mail strokeWidth={ICON_STROKE} className="size-4" />
            {loose(email.from)}
          </p>
          <p className="mt-3 text-crisp-button font-medium text-crisp-ink">{loose(email.subject)}</p>
          <ol className="mt-3 border-t border-crisp-rule">
            {email.steps.map((s, i) => {
              const on = (frame.card ?? 0) > i;
              return (
                <li
                  key={s}
                  className="flex items-center justify-between gap-4 py-1.5 text-crisp-ui not-last:border-b not-last:border-crisp-rule"
                >
                  <span className={`${tint} ${on ? "font-medium text-crisp-ink" : "text-crisp-muted"}`}>{loose(s)}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-crisp-label font-medium ${tint} ${on ? "bg-crisp-outcome-wash text-crisp-outcome opacity-100" : "opacity-0"}`}
                  >
                    {email.sent}
                  </span>
                </li>
              );
            })}
          </ol>
        </animated.div>
      </animated.div>
    </div>
  );
};
