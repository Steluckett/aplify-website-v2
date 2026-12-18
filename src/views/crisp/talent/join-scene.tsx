"use client";

import { animated, useReducedMotion, useSpring, useSprings } from "@react-spring/web";
import { Check, FileText, Mail, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { talentJoin } from "@/data/content/crisp-talent";

import { ICON_STROKE } from "../primitives";
import { loose, TINT } from "../use-take";

/**
 * Joining, as one wide card on the pattern of Aplify Apply's "why people
 * give up" (Stephen, 18 Dec 2026: four numbered steps on a line felt
 * plonked). The four steps are listed on the left, and the one in play is
 * acted out on the right, as the person joining sees it:
 *
 *   1. the invitation in the thank-you email, and consent recorded
 *   2. a one-time link, tapped, and they are in: no password
 *   3. a CV added and read, and the profile filling in from it
 *   4. the kinds of work they want picked, and how far they will travel
 *
 * It plays through on a loop, only while on screen. Each step is
 * also a button: pick one and it plays, then holds there until another is
 * picked or the pointer leaves the card, when it carries on by itself.
 * Arrivals are springs; presses and picks are discrete, on token timing.
 */

const { steps, scene } = talentJoin;
const FIELDS = scene.cv.fields.length;
const PICKS = scene.wants.picked.length;

type Frame = { step: 0 | 1 | 2 | 3; n: number; ms: number };
const FRAMES: readonly Frame[] = [
  { step: 0, n: 0, ms: 1700 },
  { step: 0, n: 1, ms: 1900 },
  { step: 1, n: 0, ms: 1500 },
  { step: 1, n: 1, ms: 700 },
  { step: 1, n: 2, ms: 1900 },
  { step: 2, n: 0, ms: 1100 },
  ...Array.from({ length: FIELDS }, (_, i) => ({ step: 2 as const, n: i + 1, ms: i === FIELDS - 1 ? 1700 : 480 })),
  { step: 3, n: 0, ms: 900 },
  ...Array.from({ length: PICKS }, (_, i) => ({ step: 3 as const, n: i + 1, ms: 520 })),
  { step: 3, n: PICKS + 1, ms: 1000 },
  { step: 3, n: PICKS + 2, ms: 900 },
  { step: 3, n: PICKS + 3, ms: 3200 },
];
const STILL = FRAMES.length - 1;
/** Where each step starts and ends in the take. */
const FIRST = steps.map((_, i) => FRAMES.findIndex((f) => f.step === i));
const LAST = steps.map((_, i) => FRAMES.reduce((at, f, k) => (f.step === i ? k : at), 0));
/** How much of the card must be on screen before it plays. */
const IN_VIEW = 0.45;

const BUTTON = `inline-flex h-12 items-center gap-2 self-start rounded-full px-6 text-crisp-button font-medium ${TINT}`;
const TITLE = "text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink";
const LABEL = "text-crisp-small font-medium text-crisp-muted";

/** A line that fades up when its turn comes, and holds its place until then. */
const Rise = ({ on, still, className = "", children }: { on: boolean; still: boolean; className?: string; children: ReactNode }) => {
  const style = useSpring({ opacity: on ? 1 : 0, y: on ? 0 : 14, immediate: still });
  return (
    <animated.div style={style} className={className}>
      {children}
    </animated.div>
  );
};

const Invite = ({ n, still }: { n: number; still: boolean }) => (
  <>
    <p className="flex items-center gap-3 text-crisp-ui font-medium text-crisp-ink">
      <i className="grid size-9 place-items-center rounded-full bg-crisp-accent-wash text-crisp-accent">
        <Mail strokeWidth={ICON_STROKE} className="size-4.5" />
      </i>
      {loose(scene.invite.from)}
    </p>
    <p className={`mt-6 ${TITLE}`}>{loose(scene.invite.subject)}</p>
    <p className="mt-3 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">{loose(scene.invite.body)}</p>
    <span className={`mt-7 ${BUTTON} text-crisp-action-ink ${n ? "bg-crisp-action-hover" : "bg-crisp-action"}`}>
      {loose(scene.invite.cta)}
    </span>
    <Rise on={n > 0} still={still} className="mt-5 flex items-center gap-2 text-crisp-small font-medium text-crisp-accent">
      <Check strokeWidth={2.5} className="size-4" />
      {loose(scene.invite.consent)}
    </Rise>
  </>
);

const Link = ({ n, still }: { n: number; still: boolean }) => (
  <>
    <p className={TITLE}>{loose(n === 2 ? scene.link.done : scene.link.title)}</p>
    <p className="mt-3 text-crisp-body leading-crisp-body text-crisp-muted">{loose(n === 2 ? scene.link.note : scene.link.line)}</p>
    <div className={`mt-7 flex items-center justify-between gap-4 rounded-crisp-card p-5 ${TINT} ${n === 2 ? "bg-crisp-accent-wash" : "bg-crisp-band"}`}>
      <span className="flex min-w-0 items-center gap-3 text-crisp-ui font-medium text-crisp-ink">
        <i className={`grid size-9 shrink-0 place-items-center rounded-full ${TINT} ${n === 2 ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-surface text-crisp-muted"}`}>
          {n === 2 ? <Check strokeWidth={2.5} className="size-4" /> : <Mail strokeWidth={ICON_STROKE} className="size-4.5" />}
        </i>
        <span className="truncate">{loose(scene.link.mail)}</span>
      </span>
      <span className={`shrink-0 rounded-full px-4 py-2 text-crisp-small font-medium text-crisp-action-ink ${TINT} ${n ? "bg-crisp-action-hover" : "bg-crisp-action"} ${n === 2 ? "invisible" : ""}`}>
        {loose(scene.link.cta)}
      </span>
    </div>
  </>
);

const Cv = ({ n, still }: { n: number; still: boolean }) => {
  const rows = useSprings(
    FIELDS,
    scene.cv.fields.map((_, i) => ({ opacity: n > i ? 1 : 0, y: n > i ? 0 : 12, immediate: still })),
  );
  return (
    <>
      <p className="flex items-center justify-between gap-4 rounded-crisp-card bg-crisp-band p-4">
        <span className="flex min-w-0 items-center gap-3 text-crisp-ui font-medium text-crisp-ink">
          <FileText strokeWidth={ICON_STROKE} className="size-5 shrink-0 text-crisp-accent" />
          <span className="truncate">{scene.cv.file}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 text-crisp-small font-medium text-crisp-muted">
          <Sparkles strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
          {loose(n >= FIELDS ? scene.cv.read : scene.cv.reading)}
        </span>
      </p>
      <dl className="mt-4">
        {rows.map((style, i) => (
          <animated.div key={scene.cv.fields[i].label} style={style} className="flex items-baseline justify-between gap-6 border-b border-crisp-rule py-3.5">
            <dt className={`shrink-0 ${LABEL}`}>{loose(scene.cv.fields[i].label)}</dt>
            <dd className="truncate text-right text-crisp-ui font-medium text-crisp-ink">{loose(scene.cv.fields[i].value)}</dd>
          </animated.div>
        ))}
      </dl>
      <Rise on={n >= FIELDS} still={still} className="mt-5 text-crisp-small text-crisp-muted">
        {loose(scene.cv.note)}
      </Rise>
    </>
  );
};

const Wants = ({ n, still }: { n: number; still: boolean }) => {
  const far = useSpring({ w: n > PICKS ? 0.45 : 0.1, immediate: still });
  const done = n > PICKS + 1;
  return (
    <>
      <p className={LABEL}>{loose(scene.wants.what)}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {scene.wants.kinds.map((k, i) => {
          const on = scene.wants.picked.indexOf(i as 0 | 1 | 2) > -1 && scene.wants.picked.indexOf(i as 0 | 1 | 2) < n;
          return (
            <li
              key={k}
              className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-crisp-ui font-medium ${TINT} ${on ? "border-crisp-ink bg-crisp-ink text-crisp-ground" : "border-crisp-rule text-crisp-ink"}`}
            >
              {on ? <Check strokeWidth={2.5} className="size-3.5" /> : null}
              {loose(k)}
            </li>
          );
        })}
      </ul>

      <p className={`mt-8 flex items-center justify-between gap-4 ${LABEL}`}>
        {loose(scene.wants.where)}
        <span className={`text-crisp-ui text-crisp-ink ${TINT} ${n > PICKS ? "" : "opacity-0"}`}>{loose(scene.wants.distance)}</span>
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-crisp-band">
        <animated.span className="block h-full origin-left rounded-full bg-crisp-accent" style={{ scaleX: far.w }} />
      </div>

      <span className={`mt-7 ${BUTTON} ${done ? "bg-crisp-accent-wash text-crisp-accent" : "bg-crisp-action text-crisp-action-ink"}`}>
        {done ? <Check strokeWidth={2.5} className="size-4" /> : null}
        {loose(done ? scene.wants.done : scene.wants.save)}
      </span>

      {/* What the choices do: the dashboard only shows jobs that fit them. */}
      <Rise on={n > PICKS + 2} still={still} className="mt-7 rounded-crisp-card bg-crisp-band p-5">
        <p className={LABEL}>{loose(scene.wants.shows.label)}</p>
        <ul className="mt-2">
          {scene.wants.shows.jobs.map((j) => (
            <li key={j.title} className="flex items-baseline justify-between gap-4 border-b border-crisp-rule py-2.5 text-crisp-ui">
              <span className="truncate font-medium text-crisp-ink">{loose(j.title)}</span>
              <span className="shrink-0 text-crisp-small text-crisp-muted">{loose(j.place)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-crisp-small text-crisp-muted">{loose(scene.wants.shows.note)}</p>
      </Rise>
    </>
  );
};

export const JoinScene = () => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [at, setAt] = useState(0);
  /** The step somebody picked: it plays, then holds until they let go. */
  const [held, setHeld] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) {
          setAt(0);
          setHeld(null);
        }
      },
      { threshold: IN_VIEW },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    if (held !== null && at === LAST[held]) return;
    const t = window.setTimeout(() => setAt((k) => (k + 1) % FRAMES.length), FRAMES[at].ms);
    return () => window.clearTimeout(t);
  }, [reduced, visible, at, held]);

  const f = FRAMES[reduced ? (held === null ? STILL : LAST[held]) : at];
  const pick = (i: number) => {
    setHeld(i);
    setAt(FIRST[i]);
  };

  return (
    <div
      ref={ref}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHeld(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHeld(null);
      }}
      className="grid w-full grid-cols-[minmax(0,1fr)] overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:grid-cols-12"
    >
      {/* The four steps: real text, each one a button that plays its step. */}
      <ol className="flex min-w-0 flex-col justify-center gap-1 p-4 md:p-12 lg:col-span-5">
        {steps.map((s, i) => {
          const now = i === f.step;
          return (
            <li key={s.title}>
              <button
                type="button"
                aria-current={now ? "step" : undefined}
                onClick={() => pick(i)}
                className={`grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-x-4 rounded-crisp-card p-4 text-left ${TINT} ${now ? "bg-crisp-band" : "hover:bg-crisp-band"}`}
              >
                <span
                  className={`grid size-8 place-items-center rounded-full text-crisp-small font-medium tabular-nums ${TINT} ${now ? "bg-crisp-ink text-crisp-ground" : i < f.step ? "bg-crisp-accent-wash text-crisp-accent" : "bg-crisp-band text-crisp-muted"}`}
                >
                  {i < f.step ? <Check strokeWidth={2.5} className="size-4" /> : i + 1}
                </span>
                <span>
                  <span className={`block text-crisp-button font-medium ${TINT} ${now ? "text-crisp-ink" : "text-crisp-muted"}`}>{s.title}</span>
                  <span className="mt-1 block text-crisp-ui leading-crisp-body text-crisp-muted">{s.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* The step in play, as the person joining sees it. */}
      <div
        role="img"
        aria-label={scene.label}
        className="flex min-h-128 min-w-0 flex-col justify-center border-t border-crisp-rule p-6 md:p-12 lg:col-span-7 lg:min-h-152 lg:border-t-0 lg:border-l"
      >
        <div aria-hidden className="flex flex-col">
          {f.step === 0 ? <Invite key="invite" n={f.n} still={reduced} /> : null}
          {f.step === 1 ? <Link key="link" n={f.n} still={reduced} /> : null}
          {f.step === 2 ? <Cv key="cv" n={f.n} still={reduced} /> : null}
          {f.step === 3 ? <Wants key="wants" n={f.n} still={reduced} /> : null}
        </div>
      </div>
    </div>
  );
};
