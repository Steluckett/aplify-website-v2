"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { Sparkles } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { crispHero } from "@/data/content/crisp";
import { useAskPanel } from "@/hooks/use-ask-panel";

import { ICON_STROKE } from "../primitives";

/**
 * Home's "Aplify in a nutshell" button, and its first-visit nudge (Stephen,
 * 23 Dec 2026). The button opens Ask Aplify and asks the overview question.
 *
 * THE NUDGE IS THE BUTTON ITSELF. A moment after a first visit loads, the
 * button widens to say a few more words ("Short on time?") ahead of its
 * label, and a soft ring pulses out from it. After a few seconds it closes
 * back to its plain self. Nothing is laid over the page.
 *
 * Two earlier cuts were dropped: a full-screen blur (an interstitial, which
 * search engines mark a page down for) and a small frosted box above the
 * button (it sat on the hero's paragraph).
 *
 * It nudges once per browser (remembered in `localStorage`) and stays open
 * while the pointer or focus is on it. The widening and the ring are
 * springs; reduced motion gets neither, only the plain button.
 */

const SEEN_KEY = "aplify-nutshell-seen";
/** How long after the page is ready before it nudges, in ms. */
const WAIT_MS = 1600;
/** How long the nudge lasts if nobody touches it, in ms. */
const STAY_MS = 9000;

const tint = "transition-colors duration-[var(--duration-base)] ease-entrance";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";

export const NutshellButton = () => {
  const reduced = Boolean(useReducedMotion());
  const openWith = useAskPanel((s) => s.openWith);
  const { label, question, nudge } = crispHero.ask;

  const [nudging, setNudging] = useState(false);
  /* While the pointer is on it, or it has focus, the nudge does not close. */
  const [held, setHeld] = useState(false);
  /* The width of the extra words, measured, so the spring has a number to open to. */
  const extra = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    if (extra.current) setWidth(extra.current.scrollWidth);
  }, []);

  /* Once per browser, a moment after load. */
  useEffect(() => {
    if (reduced) return;
    let seen = true;
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* Storage is blocked: skip it, so it cannot nudge on every visit. */
    }
    if (seen) return;
    const t = window.setTimeout(() => {
      try {
        window.localStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* as above */
      }
      setNudging(true);
    }, WAIT_MS);
    return () => window.clearTimeout(t);
  }, [reduced]);

  /* Closes by itself, unless someone is on it. */
  useEffect(() => {
    if (!nudging || held) return;
    const t = window.setTimeout(() => setNudging(false), STAY_MS);
    return () => window.clearTimeout(t);
  }, [nudging, held]);

  const open = useSpring({
    w: nudging ? width : 0,
    o: nudging ? 1 : 0,
    config: { tension: 170, friction: 24 },
  });

  /* The ring: out from the button and away, again and again, while it nudges. */
  const pulse = useSpring({
    from: { grow: 0, opacity: 0.55 },
    to: { grow: 10, opacity: 0 },
    loop: true,
    pause: !nudging,
    config: { tension: 30, friction: 14 },
  });

  return (
    <span className="relative inline-flex">
      {nudging ? (
        <animated.span
          aria-hidden
          /* Grows by the same distance on every side, so the ring stays a pill. */
          style={{ inset: pulse.grow.to((g) => `${-g}px`), opacity: pulse.opacity }}
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-crisp-accent"
        />
      ) : null}
      <button
        type="button"
        onClick={() => {
          setNudging(false);
          openWith(question);
        }}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        className={`relative inline-flex h-11 items-center gap-2 rounded-full border bg-crisp-surface px-5 text-crisp-button font-medium text-crisp-ink hover:border-crisp-ink ${tint} ${ring} ${nudging ? "border-crisp-accent" : "border-crisp-rule"}`}
      >
        <Sparkles aria-hidden strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-highlight" />
        {/* The extra words: out of sight at rest, opened by the spring. Decoration for the eye; the label is the button's name. */}
        <animated.span aria-hidden style={{ width: open.w, opacity: open.o }} className="-mr-2 overflow-hidden whitespace-nowrap text-crisp-muted">
          <span ref={extra} className="inline-block pr-2">
            {nudge.line}
          </span>
        </animated.span>
        <span className="whitespace-nowrap">{label}</span>
      </button>
    </span>
  );
};
