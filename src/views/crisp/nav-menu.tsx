"use client";

import {
  animated,
  to,
  useReducedMotion,
  useSpring,
  useTrail,
  useTransition,
} from "@react-spring/web";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { crispAsk } from "@/data/content/crisp-ask";
import { crispNav } from "@/data/content/crisp";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";
import { useAskPanel } from "@/hooks/use-ask-panel";
import { useContactModal } from "@/hooks/use-contact-modal";

import { Container, ICON_STROKE } from "./primitives";

/**
 * The phone and tablet menu (below `lg`, where the header's links are hidden).
 *
 * The button is two hairlines in a round grey tile; opening it crosses them
 * into a close mark on a spring. The sheet is the page's own white ground
 * dropping from under the header, and the five pages then arrive first to
 * last, set large in the site's heading type with a line on what each is.
 * Book a demo and Ask Aplify close the sheet and open their own overlays.
 *
 * It is a dialog while open: the page behind is locked, Esc closes, and Tab
 * stays between the button and the sheet. The sheet is positioned off the
 * sticky header (`top-full`), not `fixed`: the header's backdrop blur makes
 * it the containing block for fixed children anyway.
 */

const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";

/** How far each hairline sits from the middle at rest, and how far the
 *  sheet's rows rise as they arrive. Motion values, in px. */
const LINE_GAP = 3.5;
const RISE = 18;

const SHEET = { tension: 210, friction: 28 };

/**
 * A folded list that opens to its own height on a spring. The height is
 * measured, never guessed; while folded it is `inert`, so Tab passes over
 * links nobody can see.
 */
const SubPages = ({
  id,
  open,
  reduced,
  children,
}: {
  id: string;
  open: boolean;
  reduced: boolean;
  children: ReactNode;
}) => {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const style = useSpring({
    height: open ? height : 0,
    opacity: open ? 1 : 0,
    immediate: reduced,
    config: { tension: 260, friction: 30 },
  });
  return (
    <animated.div
      id={id}
      inert={!open}
      className="overflow-hidden"
      style={style}
    >
      <div ref={inner}>{children}</div>
    </animated.div>
  );
};

export const NavMenu = ({ current }: { current?: string }) => {
  const [open, setOpen] = useState(false);
  /* A row's own pages (Get found) stay folded until its chevron is tapped
     (Stephen, 23 Dec 2026). They start open only when the visitor is on one
     of them, and fold again each time the sheet closes. */
  const within = crispNav.links.some(
    (l) => "more" in l && l.more.some((m) => m.href === current),
  );
  const [sub, setSub] = useState(within);
  const subId = useId();
  const reduced = useReducedMotion() ?? false;
  const sheetId = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  const openDemo = useContactModal((s) => s.open);
  const openAsk = useAskPanel((s) => s.open);
  const stopScroll = useScroll((s) => s.stop);
  const startScroll = useScroll((s) => s.start);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) setSub(within);
  }, [open, within]);

  /* Lock the page behind, as the demo and Ask overlays do. */
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    stopScroll();
    return () => {
      document.documentElement.style.overflow = "";
      startScroll();
    };
  }, [open, stopScroll, startScroll]);

  /* Esc closes; Tab stays between the button and the sheet. */
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !toggle.current || !sheet.current) return;
      const stops = [
        toggle.current,
        ...sheet.current.querySelectorAll<HTMLElement>("a, button"),
      ];
      const first = stops[0];
      const last = stops[stops.length - 1];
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
  }, [open]);

  /* Turned or widened past the breakpoint with the sheet open: the header's
     own links are back, so the sheet goes. */
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const onChange = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const icon = useSpring({
    t: open ? 1 : 0,
    immediate: reduced,
    config: { tension: 320, friction: 24 },
  });

  const sheetT = useTransition(open, {
    from: { p: 0 },
    enter: { p: 1 },
    leave: { p: 0 },
    immediate: reduced,
    config: SHEET,
  });

  /* The product pages, then pricing, then the two buttons as one last row. */
  const links = [...crispNav.links, ...crispNav.pages, crispNav.pricing];
  const rows = useTrail(links.length + 1, {
    opacity: open ? 1 : 0,
    y: open ? 0 : RISE,
    delay: open ? 90 : 0,
    immediate: reduced,
    config: { tension: 240, friction: 26 },
  });

  const line =
    "absolute left-1/2 top-1/2 block h-px w-4.5 -translate-x-1/2 bg-crisp-ink";

  return (
    <>
      <button
        ref={toggle}
        type="button"
        data-nav-menu
        aria-expanded={open}
        aria-controls={sheetId}
        onClick={() => setOpen((v) => !v)}
        className={`relative inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-crisp-band hover:bg-crisp-wash-strong lg:hidden ${tint} ${ring}`}
      >
        <animated.span
          aria-hidden
          className={line}
          style={{
            transform: icon.t.to(
              (t) =>
                `translateY(${-LINE_GAP * (1 - t)}px) rotate(${45 * t}deg)`,
            ),
          }}
        />
        <animated.span
          aria-hidden
          className={line}
          style={{
            transform: icon.t.to(
              (t) =>
                `translateY(${LINE_GAP * (1 - t)}px) rotate(${-45 * t}deg)`,
            ),
          }}
        />
        <span className="sr-only">
          {open ? crispNav.menu.close : crispNav.menu.open}
        </span>
      </button>

      {sheetT((style, shown) =>
        shown ? (
          <animated.div
            ref={sheet}
            id={sheetId}
            role="dialog"
            aria-modal="true"
            aria-label={crispNav.menu.label}
            data-lenis-prevent
            className="absolute inset-x-0 top-full h-[calc(100dvh-var(--spacing-crisp-header))] overflow-y-auto overscroll-contain bg-crisp-ground lg:hidden"
            style={{
              /* The ground drops from under the header; the rows follow. */
              clipPath: style.p.to((p) => `inset(0 0 ${(1 - p) * 100}% 0)`),
            }}
          >
            <Container className="flex min-h-full flex-col pb-8 pt-2">
              <nav aria-label={crispNav.menu.label}>
                <ul>
                  {links.map((l, i) => {
                    const here = l.href === current;
                    return (
                      <animated.li
                        key={l.href}
                        className="border-b border-crisp-rule"
                        style={{
                          opacity: rows[i].opacity,
                          transform: to(
                            [rows[i].y],
                            (y) => `translate3d(0,${y}px,0)`,
                          ),
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <Link
                            href={l.href}
                            onClick={close}
                            aria-current={here ? "page" : undefined}
                            className={`group flex min-w-0 flex-1 items-center justify-between gap-4 py-4 ${ring}`}
                          >
                            <span>
                              <span
                                className={`block text-crisp-section leading-crisp-title font-normal tracking-crisp-title ${tint} ${here ? "text-crisp-accent" : "text-crisp-ink group-hover:text-crisp-accent"}`}
                              >
                                {l.label}
                              </span>
                              <span className="mt-1.5 block text-crisp-small text-crisp-muted">
                                {l.note}
                              </span>
                            </span>
                            {"more" in l ? null : (
                              <ArrowRight
                                aria-hidden
                                strokeWidth={ICON_STROKE}
                                className={`size-5 shrink-0 text-crisp-muted group-hover:text-crisp-accent ${tint}`}
                              />
                            )}
                          </Link>
                          {/* A page with pages of its own (Get found): its
                              row keeps the link, and this opens the list. */}
                          {"more" in l ? (
                            <button
                              type="button"
                              aria-expanded={sub}
                              aria-controls={subId}
                              aria-label={l.open}
                              onClick={() => setSub((v) => !v)}
                              className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-crisp-band text-crisp-ink hover:bg-crisp-wash-strong ${tint} ${ring}`}
                            >
                              <ChevronDown
                                aria-hidden
                                strokeWidth={ICON_STROKE}
                                className={`size-5 transition-transform duration-[var(--duration-fast)] ease-entrance ${sub ? "rotate-180" : ""}`}
                              />
                            </button>
                          ) : null}
                        </div>
                        {"more" in l ? (
                          <SubPages id={subId} open={sub} reduced={reduced}>
                            <ul className="pb-4">
                              {l.more.map((m) => (
                                <li key={m.href}>
                                  <Link
                                    href={m.href}
                                    onClick={close}
                                    aria-current={
                                      m.href === current ? "page" : undefined
                                    }
                                    className={`group block py-2.5 pl-4 ${ring}`}
                                  >
                                    <span
                                      className={`block text-crisp-body font-medium ${tint} ${m.href === current ? "text-crisp-accent" : "text-crisp-ink group-hover:text-crisp-accent"}`}
                                    >
                                      {m.label}
                                    </span>
                                    <span className="mt-0.5 block text-crisp-small text-crisp-muted">
                                      {m.note}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </SubPages>
                        ) : null}
                      </animated.li>
                    );
                  })}
                </ul>
              </nav>

              <animated.div
                className="mt-auto flex flex-col gap-3 pt-8"
                style={{
                  opacity: rows[links.length].opacity,
                  transform: to(
                    [rows[links.length].y],
                    (y) => `translate3d(0,${y}px,0)`,
                  ),
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    close();
                    openDemo();
                  }}
                  className={`inline-flex h-12 w-full items-center justify-center rounded-full bg-crisp-action text-crisp-button font-medium text-crisp-action-ink hover:bg-crisp-action-hover ${tint} ${ring}`}
                >
                  {crispNav.cta}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    close();
                    openAsk();
                  }}
                  className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-crisp-rule text-crisp-button font-medium text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`}
                >
                  <Sparkles
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-4 text-crisp-highlight"
                  />
                  {crispAsk.button}
                </button>
              </animated.div>
            </Container>
          </animated.div>
        ) : null,
      )}
    </>
  );
};
