"use client";

import { animated, easings, to as springTo, useSpring, useTransition } from "@react-spring/web";
import { X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

import { Spring } from "@/components/animation/springs/spring";
import { demoNotice } from "@/data/content/crisp-demo-email";
import { crispDemoForm } from "@/data/content/crisp-demo-form";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";
import { useContactModal } from "@/hooks/use-contact-modal";
import { ApiClientError, apiFetch } from "@/lib/api-client";
import { readArrival } from "@/lib/arrival";

import { Container, ICON_STROKE } from "./primitives";
import { EYEBROW } from "./stage";

/**
 * Book a demo, in the CRISP site's own look (Stephen, 15 Dec 2026: "bring
 * that form into line with the style of the rest of the website").
 *
 * The flow, the questions and the motion are the Aurora form's
 * (`views/site/book-demo.tsx`, ADR-0033), which the Aurora site still uses
 * untouched: one question a screen, sliders and chips instead of typing,
 * steps that flow out then in, a drawn tick at the end, all on springs. Only
 * the dress changed: the site's ground with the faint blue and violet light
 * Ask Aplify opens on, Inter at the site's sizes, fully rounded bordered
 * fields with the brand gradient as their halo, blue for action and violet
 * for the outcome (the tick).
 *
 * Submitting posts the answers to `/api/demo`, which emails them through
 * SendGrid (wired 18 Dec 2026). The confirmation shows only once the server
 * says it was sent; a failure stays on the last step with the reason.
 */

const TOTAL_STEPS = 5;

const EMAIL_RE = /^\S+@\S+\.\S+$/;

type Step = "intro" | "name" | "reach" | "volume" | "team" | "agenda" | "done";

const ORDER: Step[] = ["intro", "name", "reach", "volume", "team", "agenda", "done"];

/** Progress per step, 0 to 1. Step 1 already shows a sliver on purpose. */
const fillFor = (step: Step): number => {
  const n = ORDER.indexOf(step);
  if (step === "intro") return 0;
  if (step === "done") return 1;
  return n / (TOTAL_STEPS + 1);
};

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const PRIMARY = `inline-flex h-12 items-center justify-center rounded-full bg-crisp-action px-6 text-crisp-button font-medium text-crisp-action-ink hover:bg-crisp-action-hover ${tint} ${ring}`;
const SECONDARY = `inline-flex h-12 items-center justify-center rounded-full border border-crisp-rule bg-crisp-surface px-6 text-crisp-button font-medium text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`;

/* No focus ring: the halo behind the field is the focus treatment. */
const FIELD = `h-14 w-full sm:h-16 rounded-full border border-crisp-rule bg-crisp-surface px-7 text-crisp-body text-crisp-ink placeholder:text-crisp-muted focus:border-crisp-accent focus:outline-none ${tint}`;

const SLIDER =
  "block h-3 w-full cursor-grab appearance-none rounded-full focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crisp-action active:cursor-grabbing [&::-moz-range-thumb]:size-8 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-crisp-surface [&::-moz-range-thumb]:bg-crisp-action [&::-webkit-slider-thumb]:size-8 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-crisp-surface [&::-webkit-slider-thumb]:bg-crisp-action";

const QUESTION = "text-crisp-feature leading-crisp-display font-normal tracking-crisp-display text-crisp-ink";
const COPY = "max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted";
/** A step's hint runs the width of the step (Stephen, 18 Dec 2026: the
 *  narrow measure turned lines over early and cost screen height). */
const HINT = "text-crisp-body leading-crisp-body text-crisp-muted";

/** One element of a step's cascade: enters from below after `delay` ms. */
const FlowIn = ({ delay, className, children }: { delay: number; className?: string; children: ReactNode }) => (
  <Spring
    delayIn={delay}
    from={{ opacity: 0, transform: "translate3d(0,14px,0)" }}
    to={{ opacity: 1, transform: "translate3d(0,0,0)" }}
    config={{ tension: 210, friction: 26 }}
    className={className}
  >
    {children}
  </Spring>
);

/** A headline set as stacked lines; one line may take the action blue. */
const Lines = ({ lines, accent, className }: { lines: readonly string[]; accent?: number; className: string }) => (
  <h2 className={className}>
    {lines.map((line, i) => (
      <span key={line} className={`block ${i === accent ? "text-crisp-accent" : ""}`}>
        {line}
      </span>
    ))}
  </h2>
);

/**
 * The focus treatment: a soft, breathing halo of the one blue (flat, not a
 * gradient: Stephen, 18 Dec 2026) behind
 * the field, the same light the Ask Aplify box wears. The pulse is a looped,
 * paused spring.
 */
const GlowField = ({ children }: { children: ReactNode }) => {
  const [focused, setFocused] = useState(false);
  const fade = useSpring({ opacity: focused ? 1 : 0, config: { tension: 150, friction: 24 } });
  const pulse = useSpring({
    loop: true,
    pause: !focused,
    from: { p: 0.3 },
    to: [{ p: 0.5 }, { p: 0.3 }],
    config: { duration: 1400, easing: easings.easeInOutSine },
  });
  return (
    <div className="relative" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
      <animated.div
        aria-hidden
        className="pointer-events-none absolute -inset-2 rounded-full bg-crisp-accent blur-xl"
        style={{ opacity: springTo([fade.opacity, pulse.p], (o, p) => o * p) }}
      />
      <div className="relative">{children}</div>
    </div>
  );
};

/** A banded slider: the thumb snaps between labelled bands and the label is the readout. */
const BandSlider = ({
  value,
  onChange,
  bands,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  bands: readonly string[];
  label: string;
}) => {
  const pct = (value / (bands.length - 1)) * 100;
  return (
    <div>
      <p aria-live="polite" className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-accent">
        {bands[value]}
      </p>
      <input
        type="range"
        min={0}
        max={bands.length - 1}
        step={1}
        value={value}
        aria-label={label}
        aria-valuetext={bands[value]}
        onChange={(event) => onChange(Number(event.target.value))}
        className={`${SLIDER} mt-8`}
        style={{
          backgroundImage: "linear-gradient(var(--crisp-accent), var(--crisp-accent))",
          backgroundSize: `${pct}% 100%`,
          backgroundRepeat: "no-repeat",
          backgroundColor: "var(--crisp-wash-strong)",
        }}
      />
    </div>
  );
};

/** The confirmation's tick, drawn in three sprung stages, in the outcome violet. */
const SuccessTick = () => {
  const halo = useSpring({ from: { s: 0.4, o: 0 }, to: { s: 1, o: 1 }, config: { tension: 160, friction: 26 }, delay: 120 });
  const disc = useSpring({ from: { s: 0.2, o: 0 }, to: { s: 1, o: 1 }, config: { tension: 340, friction: 15 }, delay: 320 });
  const TICK = 60;
  const draw = useSpring({ from: { off: TICK }, to: { off: 0 }, config: { tension: 190, friction: 26 }, delay: 560 });
  return (
    <svg viewBox="0 0 120 120" className="mx-auto size-24 sm:size-28" aria-hidden>
      <animated.circle
        cx="60"
        cy="60"
        r="57"
        style={{
          fill: "var(--crisp-outcome)",
          transformOrigin: "60px 60px",
          opacity: halo.o.to((o) => o * 0.14),
          transform: halo.s.to((s) => `scale(${s})`),
        }}
      />
      <animated.circle
        cx="60"
        cy="60"
        r="34"
        style={{
          fill: "var(--crisp-outcome)",
          transformOrigin: "60px 60px",
          opacity: disc.o,
          transform: disc.s.to((s) => `scale(${s})`),
        }}
      />
      <animated.path
        d="M46 61.5l9.5 9.5L74 51"
        fill="none"
        stroke="var(--crisp-action-ink)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={TICK}
        style={{ strokeDashoffset: draw.off }}
      />
    </svg>
  );
};

export interface Enquiry {
  name: string;
  email: string;
  organisation: string;
  hiresBand: number;
  teamBand: number;
  topics: string[];
  ats: string;
  note: string;
}

export const CrispBookDemo = () => {
  const { isOpen, close } = useContactModal();
  const [step, setStep] = useState<Step>("intro");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [hiresBand, setHiresBand] = useState(1);
  const [teamBand, setTeamBand] = useState(1);
  const [topics, setTopics] = useState<string[]>([]);
  const [ats, setAts] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  /** The field people never see; a script that fills everything fills it. */
  const [website, setWebsite] = useState("");

  const overlayRef = useRef<HTMLDivElement>(null);
  const errorId = useId();

  const content = crispDemoForm;
  const stepIndex = ORDER.indexOf(step);

  const go = useCallback((next: Step) => {
    setError(null);
    setStep(next);
  }, []);

  const submit = async () => {
    if (sending) return;
    const enquiry: Enquiry = { name, email, organisation, hiresBand, teamBand, topics, ats, note };
    setError(null);
    setSending(true);
    try {
      await apiFetch<{ sent: boolean }>("/api/demo", {
        method: "POST",
        body: JSON.stringify({
          ...enquiry,
          name: name.trim(),
          email: email.trim(),
          organisation: organisation.trim(),
          website,
          /* Where they came from, noted when they arrived (`lib/arrival`). */
          arrival: readArrival() ?? undefined,
        }),
      });
      go("done");
    } catch (cause) {
      /* A bad answer (400) is ours to explain; the server's own message is
         already written for the visitor. */
      setError(
        cause instanceof ApiClientError && cause.code !== "invalid_input" ? cause.message : content.failed,
      );
    } finally {
      setSending(false);
    }
  };

  const stopScroll = useScroll((s) => s.stop);
  const startScroll = useScroll((s) => s.start);

  /* The overlay stays MOUNTED while closed, so without this a reopen resumed
     wherever the last visit ended — including the confirmation screen.
     Answers are kept deliberately; the journey restarts. */
  useEffect(() => {
    if (isOpen) {
      setStep("intro");
      setError(null);
    }
  }, [isOpen]);

  /* Scroll lock + Lenis halt while open — the cookie modal's own pattern,
     so the page cannot creep under the overlay. */
  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.style.overflow = "hidden";
    stopScroll();
    return () => {
      document.documentElement.style.overflow = "";
      startScroll();
    };
  }, [isOpen, stopScroll, startScroll]);

  /* Esc closes; Tab stays inside — a dialog that leaks focus to the page
     behind it is not a dialog. */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const root = overlayRef.current;
      if (!root) return;
      const focusables = [
        ...root.querySelectorAll<HTMLElement>(
          'button, input:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((el) => !el.hasAttribute("disabled"));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  /* Each step leads with its own field. The delay waits out the previous
     step's exit (exitBeforeEnter) so the target exists before we reach for
     it. */
  useEffect(() => {
    if (!isOpen) return;
    const id = window.setTimeout(() => {
      overlayRef.current
        ?.querySelector<HTMLElement>("[data-autofocus]")
        ?.focus({ preventScroll: true });
    }, 480);
    return () => window.clearTimeout(id);
  }, [isOpen, step]);

  /* The container dissolves in and out rather than banging on. */
  const overlayT = useTransition(isOpen, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
    config: { tension: 170, friction: 26 },
  });

  /* The progress line fills on a spring. */
  const bar = useSpring({ p: fillFor(step), config: { tension: 170, friction: 26 } });

  /* Steps flow out, THEN in. */
  const stepT = useTransition(step, {
    from: { opacity: 0, transform: "translate3d(0,26px,0)" },
    enter: { opacity: 1, transform: "translate3d(0,0,0)" },
    leave: { opacity: 0, transform: "translate3d(0,-18px,0)" },
    exitBeforeEnter: true,
    config: { tension: 220, friction: 27 },
  });

  const firstName = name.trim().split(/\s+/)[0] || name.trim();

  const advance = () => {
    if (step === "name") {
      if (!name.trim()) return setError(content.name.error);
      return go("reach");
    }
    if (step === "reach") {
      if (!EMAIL_RE.test(email.trim()))
        return setError(content.reach.emailError);
      if (!organisation.trim()) return setError(content.reach.orgError);
      return go("volume");
    }
    if (step === "volume") return go("team");
    if (step === "team") return go("agenda");
    if (step === "agenda") return void submit();
  };

  /* From the first question, Back returns to the intro rather than dying. */
  const back = () => {
    if (stepIndex > 0) go(ORDER[stepIndex - 1]);
  };

  const renderStep = (s: Step) => {
    if (s === "intro") {
      return (
        <div className="text-center">
          <FlowIn delay={80}>
            <p className={EYEBROW}>{content.intro.eyebrow}</p>
          </FlowIn>
          <FlowIn delay={180}>
            <Lines
              lines={content.intro.lines}
              accent={1}
              className="mt-6 text-crisp-head leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
            />
          </FlowIn>
          <FlowIn delay={420}>
            <p className={`mx-auto mt-7 ${COPY}`}>
              {content.intro.standfirst}
            </p>
          </FlowIn>
          <FlowIn delay={560}>
            <button
              type="button"
              data-autofocus
              onClick={() => go("name")}
              className={`mt-10 ${PRIMARY}`}
            >
              {content.intro.start}
            </button>
          </FlowIn>
        </div>
      );
    }

    if (s === "done") {
      return (
        <div className="text-center">
          <SuccessTick />
          <FlowIn delay={260}>
            <Lines
              lines={content.done.lines}
              accent={1}
              className="mt-6 text-crisp-head leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
            />
          </FlowIn>
          <FlowIn delay={540}>
            <p className="mx-auto mt-7 max-w-crisp-measure-copy text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
              {content.done.lead}
            </p>
          </FlowIn>
          <FlowIn delay={660}>
            <p className={`mx-auto mt-4 ${COPY}`}>
              {content.done.body.replace("{name}", firstName)}
            </p>
          </FlowIn>
          <FlowIn delay={800} className="mt-10 flex justify-center">
            <button type="button" onClick={close} className={PRIMARY}>
              {content.done.closeLabel}
            </button>
          </FlowIn>
        </div>
      );
    }

    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          advance();
        }}
        noValidate
      >
        <FlowIn delay={120}>
          <Lines lines={content[s].question} className={QUESTION} />
        </FlowIn>

        <FlowIn delay={340}>
          {s === "name" ? (
            <div className="mt-10">
              <GlowField>
                <input
                  type="text"
                  value={name}
                  data-autofocus
                  autoComplete="name"
                  onChange={(event) => setName(event.target.value)}
                  placeholder={content.name.placeholder}
                  aria-label={content.name.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  className={FIELD}
                />
              </GlowField>
            </div>
          ) : s === "reach" ? (
            <div className="mt-10 flex flex-col gap-4">
              <GlowField>
                <input
                  type="email"
                  value={email}
                  data-autofocus
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={content.reach.emailPlaceholder}
                  aria-label={content.reach.emailLabel}
                  aria-invalid={error === content.reach.emailError}
                  aria-describedby={error ? errorId : undefined}
                  className={FIELD}
                />
              </GlowField>
              <GlowField>
                <input
                  type="text"
                  value={organisation}
                  autoComplete="organization"
                  onChange={(event) => setOrganisation(event.target.value)}
                  placeholder={content.reach.orgPlaceholder}
                  aria-label={content.reach.orgLabel}
                  aria-invalid={error === content.reach.orgError}
                  className={FIELD}
                />
              </GlowField>
            </div>
          ) : s === "volume" ? (
            <div className="mt-10">
              <p className={HINT}>{content.volume.hint}</p>
              <div className="mt-8">
                <BandSlider
                  value={hiresBand}
                  onChange={setHiresBand}
                  bands={content.volume.bands}
                  label={content.volume.sliderLabel}
                />
              </div>
            </div>
          ) : s === "team" ? (
            <div className="mt-10">
              <p className={HINT}>{content.team.hint}</p>
              <div className="mt-8">
                <BandSlider
                  value={teamBand}
                  onChange={setTeamBand}
                  bands={content.team.bands}
                  label={content.team.sliderLabel}
                />
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <p className={HINT}>{content.agenda.hint}</p>
              <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
                {content.agenda.topics.map((topic) => {
                  const on = topics.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        setTopics((current) =>
                          on
                            ? current.filter((t) => t !== topic)
                            : [...current, topic],
                        )
                      }
                      className={`rounded-full border px-4 py-2 text-crisp-ui font-medium sm:px-5 sm:py-3 ${tint} ${ring} ${
                        on
                          ? "border-crisp-ink bg-crisp-ink text-crisp-ground"
                          : "border-crisp-rule bg-crisp-surface text-crisp-ink hover:border-crisp-accent hover:text-crisp-accent"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
              {/* The two optional lines share a row from `sm` up. */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-crisp-small text-crisp-muted" htmlFor="bd-ats">
                    {content.agenda.atsLabel}
                  </label>
                  {/* Free text on purpose: a dropdown of ATS vendors would name
                      a dozen, and the site names none. */}
                  <div className="mt-2">
                    <GlowField>
                      <input
                        id="bd-ats"
                        type="text"
                        value={ats}
                        onChange={(event) => setAts(event.target.value)}
                        placeholder={content.agenda.atsPlaceholder}
                        className={FIELD}
                      />
                    </GlowField>
                  </div>
                </div>
                <div>
                  <label className="block text-crisp-small text-crisp-muted" htmlFor="bd-note">
                    {content.agenda.noteLabel}
                  </label>
                  <div className="mt-2">
                    <GlowField>
                      <input
                        id="bd-note"
                        type="text"
                        maxLength={500}
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder={content.agenda.notePlaceholder}
                        className={FIELD}
                      />
                    </GlowField>
                  </div>
                </div>
              </div>
            </div>
          )}
        </FlowIn>

        {s === "agenda" ? (
          <div aria-hidden className="sr-only">
            <label htmlFor="bd-website">Website</label>
            <input
              id="bd-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>
        ) : null}

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="mt-4 text-crisp-ui font-medium text-crisp-outcome"
          >
            {error}
          </p>
        ) : null}

        <FlowIn delay={480}>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={back} className={SECONDARY}>
              {content.nav.back}
            </button>
            <button type="submit" disabled={sending} aria-busy={sending} className={`${PRIMARY} disabled:opacity-60`}>
              {s !== "agenda" ? content.nav.next : sending ? content.sending : content.agenda.submit}
            </button>
          </div>
        </FlowIn>
        {/* What happens to the answers, said where they are sent from. A
            notice, not a tick box: replying to an enquiry needs no consent,
            and a required tick is one more reason to give up on a form. */}
        {s === "agenda" ? (
          <p className="mt-6 text-crisp-small text-crisp-muted">
            {demoNotice.text}{" "}
            <a
              href={demoNotice.link.href}
              target="_blank"
              rel="noopener"
              className="font-medium text-crisp-ink underline decoration-crisp-rule underline-offset-4 transition-colors duration-[var(--duration-fast)] ease-entrance hover:decoration-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
            >
              {demoNotice.link.label}
            </a>
          </p>
        ) : null}
      </form>
    );
  };

  return overlayT((overlayStyle, open) =>
    open ? (
      <animated.div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label={content.ariaLabel}
        data-lenis-prevent
        style={overlayStyle}
        className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-crisp-ground"
      >
        <Container className="relative flex min-h-dvh items-center pt-20 pb-10 md:py-24">
          {/* The bar floats over the top so it does not push the step down:
              progress and its label on the left, the way out on the right. */}
          <div className="absolute inset-x-0 top-0 z-10 flex h-crisp-header items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-1.5 w-36 overflow-hidden rounded-full bg-crisp-wash-strong sm:w-44">
                <animated.div
                  className="h-full origin-left rounded-full bg-crisp-accent"
                  style={{ transform: bar.p.to((p) => `scaleX(${p})`) }}
                />
              </div>
              <p className="flex items-center gap-2 text-crisp-small text-crisp-muted" aria-live="polite">
                {/* Where you are: the screen's one orange mark. */}
                {step === "intro" ? null : <i aria-hidden className="block size-1.5 rounded-full bg-crisp-highlight" />}
                {step === "intro"
                  ? ""
                  : step === "done"
                    ? content.progress.done
                    : content.progress.step.replace("{n}", String(stepIndex)).replace("{total}", String(TOTAL_STEPS))}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={content.close}
              className={`flex size-10 flex-none items-center justify-center rounded-full border border-crisp-rule text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`}
            >
              <X aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
            </button>
          </div>

          {stepT((stepStyle, s) => (
            <animated.div style={stepStyle} className="mx-auto w-full max-w-3xl">
              {renderStep(s)}
            </animated.div>
          ))}
        </Container>
      </animated.div>
    ) : null,
  );
};
