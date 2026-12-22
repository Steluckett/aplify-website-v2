"use client";

import { animated, useSpring, useTransition } from "@react-spring/web";
import { ArrowRight, ArrowUp, Sparkles, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { crispAsk } from "@/data/content/crisp-ask";
import { STARTERS } from "@/data/knowledge/aplify-public";
import { useAskPanel } from "@/hooks/use-ask-panel";
import { useContactModal } from "@/hooks/use-contact-modal";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

import { Container, FeatureList, ICON_STROKE, Sentences } from "../primitives";

import { AskDots } from "./dots";

/**
 * "Ask Aplify": an ask-us-anything search that answers from what Aplify is
 * cleared to say (Stephen, 15 Dec 2026).
 *
 * It opens the way Book a demo does: the whole screen dissolves in on a
 * spring, with a faint blue and violet light behind it, and nothing is
 * framed. A large title, one fully rounded question box that grows when it
 * is clicked into and gains a soft gradient halo, and the questions people
 * often ask laid open underneath.
 *
 * It is a search, not a chat: one question, one composed answer. The answer
 * is set like a section of the site (a headline, a sentence or two, one
 * approved proof as a figure, ruled points, the pages to read next), so it
 * reads as Aplify answering and not as a bot talking.
 */
type Answer = {
  covered: boolean;
  headline: string;
  detail: string;
  points: { lead: string; text: string }[];
  proof: { figure: string; label: string; source: string } | null;
  links: { label: string; href: string }[];
};

type State =
  | { kind: "idle" }
  | { kind: "loading"; question: string }
  | { kind: "answer"; question: string; answer: Answer }
  | { kind: "error"; question: string; message: string };

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
/* The question box's width, resting and in use, in rem. A spring carries it
   between the two (it is layout, so it is not a CSS transition). */
const BOX = { rest: 34, open: 46 };

/** The header's way in: a quiet pill beside Book a demo, and a round icon below `lg`. */
export const AskButton = () => {
  const open = useAskPanel((s) => s.open);
  return (
    <button
      type="button"
      onClick={open}
      className={`inline-flex size-9 shrink-0 items-center justify-center gap-2 rounded-full border border-crisp-rule text-crisp-small font-medium text-crisp-ink hover:border-crisp-ink lg:w-auto lg:px-4 ${tint} ${ring}`}
    >
      <Sparkles aria-hidden strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
      {/* Below `lg` the button is the mark alone, in a circle (Stephen, 19
          Dec 2026); its name stays for screen readers. */}
      <span className="sr-only lg:not-sr-only">{crispAsk.button}</span>
    </button>
  );
};

/**
 * The way in from a page's own copy: the same panel, a fuller button. With
 * `question` it opens the panel and asks that question at once (Home's
 * hero, 22 Dec 2026: one tap for "what does Aplify do?").
 */
export const AskCta = ({ children, question }: { children: string; question?: string }) => {
  const open = useAskPanel((s) => s.open);
  const openWith = useAskPanel((s) => s.openWith);
  return (
    <button
      type="button"
      onClick={() => (question ? openWith(question) : open())}
      className={`inline-flex h-11 items-center gap-2 rounded-full border border-crisp-rule bg-crisp-surface px-5 text-crisp-button font-medium text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`}
    >
      <Sparkles aria-hidden strokeWidth={ICON_STROKE} className="size-4 text-crisp-highlight" />
      {children}
    </button>
  );
};

export const AskPanel = () => {
  const { isOpen, close, pending, taken } = useAskPanel();
  const openDemo = useContactModal((s) => s.open);
  const stopScroll = useScroll((s) => s.stop);
  const startScroll = useScroll((s) => s.start);
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);
  const [state, setState] = useState<State>({ kind: "idle" });

  /* Lock the page behind, and let Esc close, as the demo overlay does. */
  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.style.overflow = "hidden";
    stopScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      startScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, stopScroll, startScroll]);

  /* The screen dissolves in and out rather than banging on. */
  const overlayT = useTransition(isOpen, {
    from: { opacity: 0, y: 16 },
    enter: { opacity: 1, y: 0 },
    leave: { opacity: 0, y: 0 },
    config: { tension: 170, friction: 26 },
  });

  const active = focused || text.length > 0 || state.kind !== "idle";
  const box = useSpring({
    width: active ? BOX.open : BOX.rest,
    halo: active ? 0.3 : 0.1,
    config: { tension: 210, friction: 24 },
  });

  /* A random id for this page load, sent with each question so those asked
     in one sitting can be read as a thread on the insights page. It is not
     stored in the browser and a new one is made on the next page. */
  const sitting = useRef("");

  const ask = async (question: string) => {
    sitting.current ||= crypto.randomUUID();
    const q = question.trim();
    if (q.length < 3 || state.kind === "loading") return;
    setText(q);
    setState({ kind: "loading", question: q });
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question: q, session: sitting.current }),
      });
      const body: { data?: Answer; error?: { message?: string } } = await res.json();
      if (!res.ok || !body.data) {
        setState({ kind: "error", question: q, message: body.error?.message ?? crispAsk.error });
        return;
      }
      setState({ kind: "answer", question: q, answer: body.data });
    } catch {
      setState({ kind: "error", question: q, message: crispAsk.error });
    }
  };

  /* A question handed over with the opening (`openWith`) is asked at once.
     It is taken first, so it is asked once and not again on a later render. */
  useEffect(() => {
    if (!isOpen || !pending) return;
    const question = pending;
    taken();
    void ask(question);
    // `ask` is rebuilt every render; only a new pending question should run this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, pending, taken]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(text);
  };

  const reset = () => {
    setText("");
    setState({ kind: "idle" });
    input.current?.focus();
  };

  const bookDemo = () => {
    close();
    openDemo();
  };

  return overlayT((style, open) =>
    open ? (
      <animated.div
        role="dialog"
        aria-modal="true"
        aria-label={crispAsk.title}
        style={{ opacity: style.opacity }}
        data-lenis-prevent
        className="fixed inset-0 z-50 flex flex-col bg-crisp-ground"
      >
        {/* Three rows: the bar, the question box (pinned), and the part that
            scrolls. A long answer scrolls under the box, which stays put. */}
        <Container className="shrink-0">
          <div className="flex h-crisp-header items-center justify-between">
            <Image src="/aplify-dark.svg" alt="Aplify" width={96} height={24} className="h-6 w-auto" />
            <button
              type="button"
              aria-label={crispAsk.close}
              onClick={close}
              className={`flex size-10 items-center justify-center rounded-full border border-crisp-rule text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`}
            >
              <X aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
            </button>
          </div>

        </Container>

        <animated.div
          style={{ transform: style.y.to((v) => `translateY(${v}px)`) }}
          className={`shrink-0 ${state.kind === "idle" ? "flex basis-1/2 flex-col justify-end" : "pt-4 pb-6 md:pt-8"}`}
        >
          <Container className="flex flex-col items-center">
            {state.kind === "idle" ? (
              <div className="mb-10 flex flex-col items-center text-center md:mb-12">
                <h2 className="text-crisp-head leading-crisp-display font-normal tracking-crisp-display text-crisp-ink">
                  <Sentences>{crispAsk.heading}</Sentences>
                </h2>
                <p className="mt-6 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
                  {crispAsk.sub}
                </p>
              </div>
            ) : null}

            {/* The question box: fully rounded, growing when it is in use,
                with the brand gradient as a soft light behind it. */}
            <animated.form
              onSubmit={onSubmit}
              style={{ maxWidth: box.width.to((w) => `${w}rem`) }}
              className="relative w-full"
            >
              <animated.span
                aria-hidden
                style={{ opacity: box.halo }}
                className="absolute -inset-3 rounded-full bg-crisp-accent blur-2xl"
              />
              <span
                className={`relative flex items-center gap-3 rounded-full border bg-crisp-surface py-2.5 pr-2.5 pl-6 ${tint} ${active ? "border-crisp-accent" : "border-crisp-rule"}`}
              >
                <Sparkles aria-hidden strokeWidth={ICON_STROKE} className="size-5 shrink-0 text-crisp-highlight" />
                <input
                  ref={input}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  maxLength={300}
                  placeholder={crispAsk.placeholder}
                  aria-label={crispAsk.placeholder}
                  className="min-w-0 flex-1 bg-transparent py-2.5 text-crisp-body text-crisp-ink outline-none placeholder:text-crisp-muted"
                />
                <button
                  type="submit"
                  aria-label={crispAsk.submit}
                  disabled={text.trim().length < 3 || state.kind === "loading"}
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-crisp-action text-crisp-action-ink hover:bg-crisp-action-hover disabled:bg-crisp-wash-strong disabled:text-crisp-muted ${tint} ${ring}`}
                >
                  <ArrowUp aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
                </button>
              </span>
            </animated.form>
          </Container>
        </animated.div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <Container className="flex flex-col items-center pb-20">
            <div aria-live="polite" className="w-full max-w-3xl">
              {state.kind === "idle" ? (
                <div className="mt-12 flex flex-col items-center">
                  <p className="text-crisp-small font-medium tracking-crisp-label text-crisp-muted uppercase">
                    {crispAsk.startersLabel}
                  </p>
                  <ul className="mt-5 flex flex-wrap justify-center gap-3">
                    {STARTERS.map((s) => (
                      <li key={s}>
                        <button
                          type="button"
                          onClick={() => void ask(s)}
                          className={`rounded-full border border-crisp-rule bg-crisp-surface px-5 py-3 text-crisp-ui text-crisp-ink hover:border-crisp-accent hover:text-crisp-accent ${tint} ${ring}`}
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                  {/* The way across to the FAQ page: a real page of the
                      same ground, for people who would rather browse. */}
                  <Link
                    href="/faq"
                    onClick={close}
                    className={`mt-8 inline-flex items-center gap-2 text-crisp-ui font-medium text-crisp-accent hover:text-crisp-ink ${tint} ${ring}`}
                  >
                    {crispAsk.browse}
                    <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                  </Link>
                </div>
              ) : null}

              {state.kind === "loading" ? (
                <p role="status" className="mt-12 flex items-center justify-center gap-3 text-crisp-ui text-crisp-muted">
                  <AskDots />
                  {crispAsk.thinking}
                </p>
              ) : null}

              {state.kind === "error" ? (
                <p className="mt-12 text-center text-crisp-body text-crisp-ink">{state.message}</p>
              ) : null}

              {state.kind === "answer" ? (
                <Reveal key={state.question} variant="up" className="mt-8 md:mt-12">
                  <p className="text-crisp-feature leading-crisp-display tracking-crisp-display text-crisp-ink text-balance">
                    {state.answer.headline}
                  </p>
                  <p className="mt-6 max-w-crisp-measure-section text-crisp-body leading-crisp-body text-crisp-muted">
                    {state.answer.detail}
                  </p>

                  {state.answer.proof ? (
                    <figure className="mt-10 border-t border-crisp-rule pt-8">
                      <p className="text-crisp-figure leading-crisp-display tracking-crisp-display text-crisp-outcome tabular-nums">
                        {state.answer.proof.figure}
                      </p>
                      <p className="mt-3 text-crisp-body leading-crisp-body text-crisp-ink">{state.answer.proof.label}</p>
                      <figcaption className="mt-1 text-crisp-small text-crisp-muted">{state.answer.proof.source}</figcaption>
                    </figure>
                  ) : null}

                  {state.answer.points.length ? (
                    <div className="mt-10">
                      <FeatureList items={state.answer.points} />
                    </div>
                  ) : null}

                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={bookDemo}
                      className={`inline-flex h-11 items-center rounded-full bg-crisp-action px-5 text-crisp-button font-medium text-crisp-action-ink hover:bg-crisp-action-hover ${tint} ${ring}`}
                    >
                      {crispAsk.cta}
                    </button>
                    {state.answer.links.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={close}
                        className={`inline-flex h-11 items-center gap-2 rounded-full border border-crisp-rule bg-crisp-surface px-5 text-crisp-button font-medium text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`}
                      >
                        {l.label}
                        <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={reset}
                      className={`inline-flex h-11 items-center px-3 text-crisp-button font-medium text-crisp-muted hover:text-crisp-ink ${tint} ${ring}`}
                    >
                      {crispAsk.again}
                    </button>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </Container>
        </div>
      </animated.div>
    ) : null,
  );
};
