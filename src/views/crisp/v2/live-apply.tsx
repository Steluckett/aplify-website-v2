"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Bus,
  CarFront,
  Check,
  Clock,
  FileCheck2,
  Footprints,
  HeartHandshake,
  MapPin,
  Pointer,
  RotateCcw,
  Upload,
  User,
  X,
} from "lucide-react";
import { useEffect, useId, useState } from "react";

import { v2Demo } from "@/data/content/crisp-v2";

import { ICON_STROKE } from "../primitives";

/**
 * The live demo in the v2 hero: Aplify in miniature, on the top half of a
 * large phone, that the visitor actually taps through.
 *
 *   search     three jobs, nearest first; switch how you travel and the
 *              order changes. Tap a job to open it.
 *   job        the job's own page: where and how far, the hours, the pay
 *              up front, a short summary, and Apply now
 *   questions  three yes/no questions (a "no" shows the kind "not suitable"
 *              page)
 *   details    an optional first name
 *   cv         a sample CV
 *   done       how long it took, from the first tap
 *
 * It opens on the job search, not the form, so the hero shows both halves
 * of the product (Stephen, 15 Dec 2026). Nothing scrolls. Each screen fills
 * the phone's height with its controls at the foot; the job description
 * takes the height left over and fades out when there isn't room for it
 * all.
 *
 * Nothing leaves the browser. It is not a `<form>`, nothing is posted, no
 * file picker opens, and the state lives in this component only. The demo
 * says so on the first screen and the last.
 *
 * Every change is a discrete state swap on token timing (ADR-0014); there
 * is no looping motion here, because the visitor drives it.
 */
type Step =
  "search" | "job" | "questions" | "details" | "cv" | "done" | "unsuitable";
type Mode = (typeof v2Demo.search.modes)[number]["id"];

const RAIL: Record<Step, number> = {
  search: 0,
  job: 1,
  questions: 2,
  unsuitable: 2,
  details: 3,
  cv: 4,
  done: 5,
};

/** How you travel, as the little icon the other graphics use for it. */
const MODE_ICON = { car: CarFront, bus: Bus, walk: Footprints } as const;

const tint = "transition-colors duration-[var(--duration-base)] ease-entrance";
const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
/* Big targets: the demo is the hero's focus, so its buttons are the largest
   on the page (56px tall). The step's main action is the action blue. */
const primary = `flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-crisp-action text-crisp-button font-medium text-crisp-action-ink ${tint} hover:bg-crisp-action-hover ${ring}`;
const choice = `flex h-14 items-center justify-center gap-2 rounded-full bg-crisp-wash text-crisp-button font-medium text-crisp-ink ${tint} hover:bg-crisp-action hover:text-crisp-action-ink ${ring}`;
/* The phone speaks at statement size (35 to 56px): one thing at a time, big. */
/* A screen fills the phone; `foot` pushes its controls to the bottom. It
   goes on a wrapper, never on the button: its padding inside a fixed-height
   button pushed the label off centre (fixed 18 Dec 2026). */
const screen = "flex min-h-0 flex-1 flex-col";
const foot = "mt-auto pt-6";
const big =
  "text-crisp-statement leading-crisp-title tracking-crisp-display text-crisp-ink";

/** The wall clock, read only from tap handlers and the ticking effect. */
const clock = () => Date.now();

export const LiveApply = () => {
  const nameId = useId();
  const [step, setStep] = useState<Step>("search");
  const [mode, setMode] = useState<Mode>("car");
  const [picked, setPicked] = useState(0);
  const [question, setQuestion] = useState(0);
  const [name, setName] = useState("");
  const [cv, setCv] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);

  const running = startedAt > 0 && step !== "done";
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setNow(clock()), 250);
    return () => window.clearInterval(t);
  }, [running]);

  const seconds = startedAt
    ? Math.max(1, Math.round((now - startedAt) / 1000))
    : 0;

  /** The clock starts on the visitor's first tap, wherever that is. */
  const touch = () => {
    if (startedAt) return;
    const t = clock();
    setStartedAt(t);
    setNow(t);
  };
  const travel = (m: Mode) => {
    touch();
    setMode(m);
  };
  const open = (title: string) => {
    touch();
    setPicked(v2Demo.search.jobs.findIndex((j) => j.title === title));
    setStep("job");
  };
  const apply = () => {
    setQuestion(0);
    setCv(false);
    setStep("questions");
  };
  const answer = (yes: boolean) => {
    if (!yes) return setStep("unsuitable");
    if (question < v2Demo.questions.length - 1)
      return setQuestion(question + 1);
    setStep("details");
  };
  const finish = () => {
    setNow(clock());
    setStep("done");
  };
  const restart = () => {
    setStartedAt(0);
    setName("");
    setMode("car");
    setStep("search");
  };

  const rail = RAIL[step];
  const done = step === "done";
  const jobs = [...v2Demo.search.jobs].sort((a, b) => a[mode] - b[mode]);
  const job = v2Demo.search.jobs[picked];

  /* The pointing finger beside "Try me" bobs until the first tap: a looping
     spring, not a keyframe (rule 1). It stops for good once the visitor has
     touched the demo, and never starts under reduced motion. */
  const reduced = useReducedMotion();
  const idle = startedAt === 0 && !reduced;
  const { y } = useSpring({
    from: { y: 0 },
    to: idle ? [{ y: 5 }, { y: 0 }] : { y: 0 },
    loop: idle,
    config: { tension: 170, friction: 12 },
  });

  return (
    /* The top half of a phone: a dark frame with rounded top corners and a
       flat foot, so it rises from the bottom edge of the hero. */
    <div
      role="group"
      aria-label={v2Demo.label}
      className="flex h-crisp-phone w-full flex-col rounded-t-crisp-bezel bg-crisp-night px-crisp-bezel pt-crisp-bezel xl:h-full"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-5 rounded-t-crisp-device bg-crisp-surface px-6 pt-5 pb-8 md:px-8">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-crisp-small font-medium text-crisp-ink">
            <animated.span
              aria-hidden
              style={{ y }}
              className="flex text-crisp-highlight"
            >
              <Pointer
                strokeWidth={ICON_STROKE}
                className="size-5 rotate-180"
              />
            </animated.span>
            {v2Demo.status}
          </p>
          <p
            aria-hidden
            className={`text-crisp-small font-medium tabular-nums ${startedAt > 0 ? "text-crisp-ink" : "text-crisp-muted"}`}
          >
            0:{String(Math.min(seconds, 59)).padStart(2, "0")}
          </p>
        </div>

        {/* Six bars and one line naming the step: six labels in a row
            don't fit a phone. */}
        <div>
          <div aria-hidden className="grid grid-cols-6 gap-1.5">
            {v2Demo.steps.map((s, i) => (
              <span
                key={s}
                className={`block h-0.5 ${tint} ${i > rail ? "bg-crisp-wash-strong" : done ? "bg-crisp-outcome" : "bg-crisp-accent"}`}
              />
            ))}
          </div>
          <p className="mt-2 text-crisp-label font-medium text-crisp-muted">
            {v2Demo.stepWord} {rail + 1} {v2Demo.of} {v2Demo.steps.length} ·{" "}
            <span className="text-crisp-ink">{v2Demo.steps[rail]}</span>
          </p>
        </div>

        {/* Each screen fills the phone's height: what it says sits at the
            top, and what you tap sits at the foot, where a thumb is
            (Stephen, 15 Dec 2026: "use available height"). */}
        <div aria-live="polite" className="flex min-h-0 flex-1 flex-col pt-2">
          {step === "search" ? (
            <div className={screen}>
              <p className={big}>{v2Demo.search.title}</p>
              <div
                role="group"
                aria-label={v2Demo.search.modesLabel}
                className="mt-5 grid grid-cols-3 gap-1 rounded-full bg-crisp-wash p-1"
              >
                {v2Demo.search.modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={mode === m.id}
                    onClick={() => travel(m.id)}
                    className={`flex h-10 items-center justify-center gap-1.5 rounded-full text-crisp-small font-medium ${tint} ${ring} ${mode === m.id ? "bg-crisp-ink text-crisp-ground" : "text-crisp-ink hover:bg-crisp-wash-strong"}`}
                  >
                    {(() => {
                      const Icon = MODE_ICON[m.id];
                      return (
                        <Icon
                          aria-hidden
                          strokeWidth={ICON_STROKE}
                          className="size-4"
                        />
                      );
                    })()}
                    {m.label}
                  </button>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-crisp-label text-crisp-muted">
                <MapPin
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-3.5 text-crisp-accent"
                />
                {v2Demo.search.from}
              </p>
              <ol className="mt-2 flex flex-col gap-2">
                {jobs.map((j) => (
                  <li key={j.title}>
                    <button
                      type="button"
                      onClick={() => open(j.title)}
                      aria-label={`${v2Demo.search.pick} ${j.title}, ${j.place}, ${j[mode]} ${v2Demo.search.min}`}
                      className={`group flex w-full items-center gap-3 rounded-crisp-panel border border-crisp-rule px-4 py-3 text-left ${tint} hover:border-crisp-action hover:bg-crisp-accent-wash ${ring}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-crisp-ui leading-snug font-medium text-crisp-ink">
                          {j.title}
                        </span>
                        <span className="block text-crisp-small text-crisp-muted">
                          {j.place} · {j.pay}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-crisp-accent-wash px-2.5 py-1 text-crisp-small font-medium text-crisp-accent tabular-nums">
                        {(() => {
                          const Icon = MODE_ICON[mode];
                          return (
                            <Icon
                              aria-hidden
                              strokeWidth={ICON_STROKE}
                              className="size-3.5"
                            />
                          );
                        })()}
                        {j[mode]} {v2Demo.search.min}
                      </span>
                      <ArrowRight
                        aria-hidden
                        strokeWidth={ICON_STROKE}
                        className={`size-5 shrink-0 text-crisp-muted ${tint} group-hover:text-crisp-accent`}
                      />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {step === "job" ? (
            <div className={screen}>
              {/* Without the no-widow tie: at this size "warehouse operative" is
                  wider than the phone and has to be free to break. */}
              <p className={big}>{job.title.replace(/\u00a0/g, " ")}</p>
              <ul className="mt-4 flex flex-col gap-2 text-crisp-ui text-crisp-ink">
                <li className="flex items-center gap-2.5">
                  <MapPin
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-4 shrink-0 text-crisp-muted"
                  />
                  {job.place} · {job[mode]} {v2Demo.search.min}{" "}
                  {v2Demo.job.by[mode]}
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-4 shrink-0 text-crisp-muted"
                  />
                  {job.hours}
                </li>
              </ul>
              <p className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-crisp-outcome-wash px-4 py-2 text-crisp-ui font-medium text-crisp-outcome">
                <Banknote
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-4"
                />
                {job.pay}
              </p>
              {/* The description takes whatever height is left and fades out
                  at its foot when the screen is too short for all of it. Its
                  own bottom padding is as deep as the fade, so when it all
                  fits, nothing is faded. */}
              <div className="mt-4 min-h-0 flex-1 overflow-hidden pb-10 [mask-image:linear-gradient(to_bottom,black_calc(100%-2.5rem),transparent)]">
                <p className="text-crisp-ui leading-crisp-body text-crisp-muted">
                  {job.summary}
                </p>
                {(
                  [
                    [v2Demo.job.dutiesTitle, job.duties],
                    [v2Demo.job.offerTitle, job.offer],
                  ] as const
                ).map(([title, items]) => (
                  <div key={title} className="mt-5">
                    <p className="text-crisp-ui font-medium text-crisp-ink">
                      {title}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {items.map((it) => (
                        <li
                          key={it}
                          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-crisp-ui leading-snug text-crisp-muted"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.5em] size-1 rounded-full bg-crisp-muted"
                          />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="flex flex-col pt-2">
                <button type="button" onClick={apply} className={primary}>
                  {v2Demo.job.apply}
                  <ArrowRight
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-4"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setStep("search")}
                  className={`mt-2 flex h-10 items-center justify-center gap-2 self-center rounded-full px-4 text-crisp-small font-medium text-crisp-muted ${tint} hover:text-crisp-ink ${ring}`}
                >
                  <ArrowLeft
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-4"
                  />
                  {v2Demo.job.back}
                </button>
              </div>
            </div>
          ) : null}

          {step === "questions" ? (
            <div className={screen}>
              <p className="flex items-center gap-2.5 text-crisp-label font-medium text-crisp-muted">
                <span aria-hidden className="flex gap-1">
                  {v2Demo.questions.map((q, i) => (
                    <i
                      key={q}
                      className={`block size-1.5 rounded-full ${tint} ${i <= question ? "bg-crisp-accent" : "bg-crisp-wash-strong"}`}
                    />
                  ))}
                </span>
                {question + 1} {v2Demo.of} {v2Demo.questions.length}
              </p>
              <p className={`mt-3 ${big}`}>{v2Demo.questions[question]}</p>
              <div className={`${foot} grid grid-cols-2 gap-3`}>
                <button
                  type="button"
                  onClick={() => answer(true)}
                  className={choice}
                >
                  <Check aria-hidden strokeWidth={2} className="size-4" />
                  {v2Demo.yes}
                </button>
                <button
                  type="button"
                  onClick={() => answer(false)}
                  className={choice}
                >
                  <X aria-hidden strokeWidth={2} className="size-4" />
                  {v2Demo.no}
                </button>
              </div>
            </div>
          ) : null}

          {step === "unsuitable" ? (
            <div className={screen}>
              <div className="flex flex-col gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-crisp-accent-wash text-crisp-accent">
                  <HeartHandshake
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-5"
                  />
                </span>
                <p className={big}>{v2Demo.unsuitable.title}</p>
                <p className="text-crisp-ui leading-crisp-body text-crisp-muted">
                  {v2Demo.unsuitable.body}
                </p>
                <p className="text-crisp-label text-crisp-outcome">
                  {v2Demo.unsuitable.note}
                </p>
              </div>
              <div className={foot}>
                <button type="button" onClick={apply} className={primary}>
                  <RotateCcw
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-4"
                  />
                  {v2Demo.unsuitable.again}
                </button>
              </div>
            </div>
          ) : null}

          {step === "details" ? (
            <div className={screen}>
              <p className={big}>{v2Demo.details.title}</p>
              <div className="mt-6">
                <label
                  htmlFor={nameId}
                  className="text-crisp-label font-medium text-crisp-muted"
                >
                  {v2Demo.details.nameLabel}
                </label>
                <span className="relative mt-1.5 block">
                  <User
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-crisp-muted"
                  />
                  <input
                    id={nameId}
                    type="text"
                    autoComplete="off"
                    maxLength={24}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && setStep("cv")}
                    placeholder={v2Demo.details.namePlaceholder}
                    className={`w-full rounded-crisp-panel border border-crisp-rule bg-crisp-surface py-3.5 pr-4 pl-11 text-crisp-button text-crisp-ink placeholder:text-crisp-muted focus-visible:border-crisp-action ${ring}`}
                  />
                </span>
                <p className="mt-2 text-crisp-label text-crisp-muted">
                  {v2Demo.details.hint}
                </p>
              </div>
              <div className={foot}>
                <button
                  type="button"
                  onClick={() => setStep("cv")}
                  className={primary}
                >
                  {v2Demo.details.next}
                  <ArrowRight
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-4"
                  />
                </button>
              </div>
            </div>
          ) : null}

          {step === "cv" ? (
            <div className={screen}>
              <p className={big}>{v2Demo.cv.title}</p>
              {/* The drop zone takes the height between the title and the button. */}
              <button
                type="button"
                onClick={() => setCv(true)}
                aria-pressed={cv}
                className={`mt-6 flex min-h-32 flex-1 flex-col items-center justify-center gap-2 rounded-crisp-panel border px-4 py-6 text-center ${tint} ${ring} ${cv ? "border-crisp-accent bg-crisp-accent-wash" : "border-dashed border-crisp-rule hover:border-crisp-ink"}`}
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-full ${tint} ${cv ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash text-crisp-muted"}`}
                >
                  {cv ? (
                    <FileCheck2
                      aria-hidden
                      strokeWidth={ICON_STROKE}
                      className="size-5"
                    />
                  ) : (
                    <Upload
                      aria-hidden
                      strokeWidth={ICON_STROKE}
                      className="size-5"
                    />
                  )}
                </span>
                <span className="text-crisp-ui font-medium text-crisp-ink">
                  {cv ? v2Demo.cv.file : v2Demo.cv.add}
                </span>
                <span className="text-crisp-label text-crisp-muted">
                  {cv ? v2Demo.cv.added : v2Demo.cv.hint}
                </span>
              </button>
              <button
                type="button"
                onClick={finish}
                className={`mt-6 ${primary}`}
              >
                {v2Demo.cv.send}
                <ArrowRight
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-4"
                />
              </button>
            </div>
          ) : null}

          {done ? (
            <div className={screen}>
              <div className="flex flex-1 flex-col items-center justify-center gap-3 py-6 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-crisp-outcome text-crisp-action-ink">
                  <Check aria-hidden strokeWidth={2} className="size-6" />
                </span>
                <p className={big}>
                  {name.trim()
                    ? `${v2Demo.done.titleNamed} ${name.trim()}.`
                    : v2Demo.done.title}
                </p>
                <p className="text-crisp-ui text-crisp-ink">
                  {v2Demo.done.took}{" "}
                  <b className="font-medium text-crisp-outcome tabular-nums">
                    {seconds}{" "}
                    {seconds === 1 ? v2Demo.done.second : v2Demo.done.seconds}
                  </b>
                  .
                </p>
                <p className="text-crisp-small text-crisp-muted">
                  {v2Demo.done.points}
                </p>
              </div>
              <button
                type="button"
                onClick={restart}
                className={`flex h-14 shrink-0 items-center justify-center gap-2 rounded-full border border-crisp-rule text-crisp-button font-medium text-crisp-ink ${tint} hover:border-crisp-ink ${ring}`}
              >
                <RotateCcw
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-4"
                />
                {v2Demo.done.again}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
