"use client";

import {
  animated,
  to,
  useReducedMotion,
  useTrail,
  useTransition,
} from "@react-spring/web";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import type { MarkName } from "@/data/content/crisp-found";

import { Marks } from "./marks";
import { Container, ICON_STROKE } from "./primitives";

/**
 * The header's "Product" item (23 Dec 2026). It began the same day as a
 * panel for Get found alone; Stephen liked how that worked, so the six
 * product pages now fold into it and the bar has room for Customers and
 * Guides. A button with a chevron opens a panel under the bar, and a mouse
 * resting on it opens it too. The panel is the phone menu's sheet at desktop
 * scale: the page's white ground dropping from under the header, the pages
 * set large with a line on what each is, arriving first to last. Under them,
 * one row for the pages Get found has of its own, each with its platforms'
 * marks.
 *
 * It is a disclosure, not a dialog: the page is not locked, Esc and a click
 * outside close it, and Tab runs on through the panel's links. Like the
 * phone sheet it hangs off the sticky header (`top-full`), which is the
 * containing block because of its backdrop blur.
 */

type Page = {
  readonly label: string;
  readonly href: string;
  readonly note: string;
};
type Deep = Page & { readonly marks: readonly MarkName[] };

const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
/** How long a mouse may be off the button and the panel before it closes. */
const LEAVE_MS = 160;
const RISE = 14;

export const NavDrop = ({
  label,
  pages,
  deepLabel,
  deep,
  current,
}: {
  label: string;
  pages: readonly Page[];
  deepLabel: string;
  deep: readonly Deep[];
  current?: string;
}) => {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion() ?? false;
  const panelId = useId();
  const root = useRef<HTMLLIElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const byHover = useRef(false);
  const pathname = usePathname();

  const here = [...pages, ...deep].some((p) => p.href === current);

  const stay = useCallback(() => window.clearTimeout(timer.current), []);
  const enter = useCallback(() => {
    stay();
    setOpen((v) => {
      if (!v) byHover.current = true;
      return true;
    });
  }, [stay]);
  const leave = useCallback(() => {
    stay();
    timer.current = window.setTimeout(() => setOpen(false), LEAVE_MS);
  }, [stay]);
  /* A mouse has already opened it by the time it clicks: that click keeps
     it open, and only the next one closes. Keys and touch just toggle. */
  const press = useCallback(() => {
    if (byHover.current) {
      byHover.current = false;
      setOpen(true);
      return;
    }
    setOpen((v) => !v);
  }, []);

  /* A new page: the panel has done its job. */
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => stay, [stay]);
  useEffect(() => {
    if (!open) byHover.current = false;
  }, [open]);

  /* Esc closes and hands focus back; a press anywhere else closes. */
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (panel.current?.contains(document.activeElement))
        button.current?.focus();
    };
    const onDown = (event: PointerEvent) => {
      const at = event.target as Node;
      if (root.current?.contains(at) || panel.current?.contains(at)) return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const sheet = useTransition(open, {
    from: { p: 0 },
    enter: { p: 1 },
    leave: { p: 0 },
    immediate: reduced,
    config: { tension: 260, friction: 30 },
  });
  const cells = useTrail(pages.length + 1, {
    opacity: open ? 1 : 0,
    y: open ? 0 : RISE,
    delay: open ? 60 : 0,
    immediate: reduced,
    config: { tension: 280, friction: 26 },
  });
  const cell = (i: number) => ({
    opacity: cells[i].opacity,
    transform: to([cells[i].y], (y) => `translate3d(0,${y}px,0)`),
  });

  return (
    <li
      ref={root}
      onPointerEnter={(e) => e.pointerType === "mouse" && enter()}
      onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={press}
        className={`flex items-center gap-1.5 text-crisp-small font-medium hover:text-crisp-ink aria-expanded:text-crisp-ink ${here ? "text-crisp-ink" : "text-crisp-muted"} ${tint} ${ring}`}
      >
        {label}
        <ChevronDown
          aria-hidden
          strokeWidth={ICON_STROKE}
          className={`size-3.5 transition-transform duration-[var(--duration-fast)] ease-entrance ${open ? "rotate-180" : ""}`}
        />
      </button>

      {sheet((style, shown) =>
        shown ? (
          <animated.div
            ref={panel}
            id={panelId}
            onPointerEnter={(e) => e.pointerType === "mouse" && enter()}
            onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
            className="absolute inset-x-0 top-full border-b border-crisp-rule bg-crisp-ground"
            style={{
              clipPath: style.p.to((p) => `inset(0 0 ${(1 - p) * 100}% 0)`),
            }}
          >
            <Container className="pt-4 pb-8">
              <ul className="grid grid-cols-3 border-t border-crisp-rule">
                {pages.map((it, i) => (
                  <animated.li
                    key={it.href}
                    style={cell(i)}
                    className="border-b border-crisp-rule not-nth-[3n]:border-r"
                  >
                    <Link
                      href={it.href}
                      onClick={() => setOpen(false)}
                      aria-current={it.href === current ? "page" : undefined}
                      className={`group flex h-full flex-col gap-6 p-6 ${ring}`}
                    >
                      <span className="flex items-start justify-between gap-4">
                        <span
                          className={`block text-crisp-title leading-crisp-title tracking-crisp-title group-hover:text-crisp-accent ${it.href === current ? "text-crisp-accent" : "text-crisp-ink"} ${tint}`}
                        >
                          {it.label}
                        </span>
                        <ArrowRight
                          aria-hidden
                          strokeWidth={ICON_STROKE}
                          className={`mt-2 size-5 shrink-0 text-crisp-muted group-hover:text-crisp-accent ${tint}`}
                        />
                      </span>
                      <span className="mt-auto block text-crisp-small leading-crisp-body text-crisp-muted">
                        {it.note}
                      </span>
                    </Link>
                  </animated.li>
                ))}
              </ul>

              {/* Get found's own pages, one row, each with its platforms' marks. */}
              <animated.div
                style={cell(pages.length)}
                className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-5"
              >
                <p className="text-crisp-small text-crisp-muted">{deepLabel}</p>
                <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                  {deep.map((d) => (
                    <li key={d.href}>
                      <Link
                        href={d.href}
                        onClick={() => setOpen(false)}
                        aria-current={d.href === current ? "page" : undefined}
                        title={d.note}
                        className={`group flex items-center gap-3 text-crisp-button font-medium hover:text-crisp-accent ${d.href === current ? "text-crisp-accent" : "text-crisp-ink"} ${tint} ${ring}`}
                      >
                        <Marks names={d.marks} />
                        {d.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </animated.div>
            </Container>
          </animated.div>
        ) : null,
      )}
    </li>
  );
};
