"use client";

import { animated, useReducedMotion, useSpring, useTransition } from "@react-spring/web";
import { ArrowDown, X } from "lucide-react";
import { useEffect, useState } from "react";

import { crispHero } from "@/data/content/crisp";

import { ICON_STROKE } from "../primitives";

/**
 * Home's first-visit nudge (Stephen, 22 Dec 2026). A moment after the page
 * has loaded, a small rounded box rises in over the "Aplify in a nutshell"
 * button: one line asking whether the visitor has time to read a website,
 * and an arrow bobbing down at the button, which answers that in one
 * screen.
 *
 * A MESSAGE, NOT A POP-UP. The first cut blurred the whole screen, header
 * included. That is the kind of thing search engines mark a page down for
 * on a phone, and it stands between a visitor and the page. This is a box
 * the size of a note: it softens only what is directly behind it, the page
 * stays readable and usable around it, it has its own close button, and it
 * leaves by itself after a few seconds if nobody touches it.
 *
 * It shows once per browser (remembered in `localStorage`). Set it inside
 * the `relative` wrapper round the button: it sits above the button's left
 * edge. Arrival and the arrow's bob are springs; reduced motion gets the
 * box with no bob.
 */

const SEEN_KEY = "aplify-nutshell-seen";
/** How long after the page is ready before it appears, in ms. */
const WAIT_MS = 1600;
/** How long it stays if nobody touches it, in ms. */
const STAY_MS = 9000;

export const NutshellNudge = () => {
  const reduced = Boolean(useReducedMotion());
  const [open, setOpen] = useState(false);
  /* While the pointer is on it, or it has focus, it does not leave. */
  const [held, setHeld] = useState(false);

  /* Once per browser, a moment after load. */
  useEffect(() => {
    let seen = true;
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* Storage is blocked: skip it, so it cannot show on every visit. */
    }
    if (seen) return;
    const t = window.setTimeout(() => {
      try {
        window.localStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* as above */
      }
      setOpen(true);
    }, WAIT_MS);
    return () => window.clearTimeout(t);
  }, []);

  /* Leaves by itself, unless someone is on it. */
  useEffect(() => {
    if (!open || held) return;
    const t = window.setTimeout(() => setOpen(false), STAY_MS);
    return () => window.clearTimeout(t);
  }, [open, held]);

  const box = useTransition(open, {
    from: { opacity: 0, y: 14, scale: 0.96 },
    enter: { opacity: 1, y: 0, scale: 1 },
    leave: { opacity: 0, y: 6, scale: 0.98 },
    immediate: reduced,
    config: { tension: 190, friction: 22 },
  });

  /* The arrow's bob: a soft spring, there and back, for as long as it is up. */
  const bob = useSpring({
    from: { y: -4 },
    to: { y: 6 },
    loop: { reverse: true },
    pause: !open || reduced,
    config: { tension: 110, friction: 12 },
  });

  const { nudge } = crispHero.ask;

  return box((style, shown) =>
    shown ? (
      <animated.div
        role="status"
        style={style}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        className="absolute bottom-full left-0 z-30 mb-3 w-[min(21rem,calc(100vw-2*var(--spacing-crisp-margin)))] origin-bottom-left rounded-crisp-card border border-crisp-rule bg-crisp-surface/70 p-5 pr-12 backdrop-blur-md"
      >
        <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-balance text-crisp-ink">{nudge.line}</p>
        <p className="mt-2 text-crisp-small leading-crisp-body text-crisp-muted">{nudge.sub}</p>
        <animated.span aria-hidden style={bob} className="mt-3 block text-crisp-accent">
          <ArrowDown strokeWidth={ICON_STROKE} className="size-7" />
        </animated.span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-crisp-wash hover:text-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
        >
          <X aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
          <span className="sr-only">{nudge.close}</span>
        </button>
      </animated.div>
    ) : null,
  );
};
