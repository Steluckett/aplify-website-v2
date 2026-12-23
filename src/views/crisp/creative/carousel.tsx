"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { ArrowLeft, ArrowRight, BatteryFull, Ellipsis, Signal, Wifi } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";

import {
  type AdFormat,
  type CarouselCreative,
  creativePage,
  creativeUsps,
  deckName,
} from "@/data/content/crisp-creative";

import { ICON_STROKE } from "../primitives";
import { Ad } from "./ad";
import { DownloadLink, PostCopy, RING, TINT, deckShape, opening } from "./parts";

/**
 * A carousel shown the way people meet one: a sponsored post on a phone,
 * with the cards either side of the one in view showing past the phone's
 * edges, as they would mid-swipe. Laid out after a colleague's client
 * proposal page (Stephen, 23 Dec 2026: "stick as close as you can"): a
 * tinted stage, a phone with a status bar, the account row, the opening of
 * the post, the cards, the dots, the link bar and the home indicator, then
 * the arrows and the count beneath.
 *
 * The cards are one row that slides on a spring (hard rule 1). Drag it with
 * a finger or a mouse, use the arrows, or click a card: a neighbour comes
 * to the middle, the middle one opens large.
 */

const ARROW = `flex size-10 items-center justify-center rounded-full border border-crisp-rule text-crisp-ink hover:border-crisp-ink disabled:text-crisp-rule disabled:hover:border-crisp-rule ${TINT} ${RING}`;
/** A press that moves less than this many pixels is a click, not a drag. */
const DRAG_SLOP = 6;
/** How far past half a card a drag must go to move on, as a share of a card. */
const SNAP = 0.18;

export const CarouselPhone = ({
  c,
  format,
  exported,
  note,
  onOpen,
}: {
  c: CarouselCreative;
  format: AdFormat;
  exported: ReadonlySet<string>;
  note: string;
  onOpen: (slide: number) => void;
}) => {
  const shape = deckShape(format);
  const total = c.slides.length;
  const reduced = Boolean(useReducedMotion());
  const rail = useRef<HTMLOListElement>(null);
  const drag = useRef<{ x: number; from: number; moved: boolean; card: number } | null>(null);
  const [at, setAt] = useState(0);
  const [dragging, setDragging] = useState(false);
  /* How far one card is from the next, in pixels: a card and a gap. Measured, because the phone's width is a token. */
  const [stepPx, setStepPx] = useState(0);
  /* How far the row is being pulled by a drag in progress, in pixels. */
  const [pull, setPull] = useState(0);
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const measure = () => setStepPx(el.clientWidth + Number.parseFloat(getComputedStyle(el).columnGap || "0"));
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  /* Declarative, as the site's own spring components are: the imperative
     `api.start` form does not move values reliably in this project. */
  const spring = useSpring({ x: -at * stepPx + pull, immediate: reduced || dragging });
  const usp = creativeUsps.find((u) => u.id === c.usp);
  const pdf = deckName(c.id, shape, "pdf");
  const zip = deckName(c.id, shape, "zip");

  const go = (i: number) => {
    const next = Math.max(0, Math.min(total - 1, i));
    setAt(next);
  };

  const down = (e: PointerEvent<HTMLOListElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
    drag.current = { x: e.clientX, from: at, moved: false, card: card ? Number(card.dataset.card) : at };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent<HTMLOListElement>) => {
    const d = drag.current;
    if (!d) return;
    const by = e.clientX - d.x;
    if (!d.moved && Math.abs(by) < DRAG_SLOP) return;
    d.moved = true;
    setDragging(true);
    setPull(by);
  };
  const up = (e: PointerEvent<HTMLOListElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    setDragging(false);
    setPull(0);
    if (!d.moved) return d.card === at ? onOpen(at) : go(d.card);
    const by = (e.clientX - d.x) / (rail.current?.clientWidth ?? 1);
    go(d.from + (by < -SNAP ? 1 : by > SNAP ? -1 : 0) * Math.max(1, Math.round(Math.abs(by))));
  };

  return (
    <figure>
      <div className="overflow-hidden rounded-crisp-card bg-crisp-band py-6">
        <div className="mx-auto w-64 rounded-crisp-device border-4 border-crisp-ink bg-crisp-surface">
          <div aria-hidden className="flex items-center justify-between px-5 pt-2.5 pb-1 text-crisp-label font-semibold text-crisp-ink">
            <span>9:41</span>
            <i className="h-4 w-16 rounded-full bg-crisp-ink" />
            <span className="flex items-center gap-1">
              <Signal strokeWidth={2} className="size-3.5" />
              <Wifi strokeWidth={2} className="size-3.5" />
              <BatteryFull strokeWidth={2} className="size-4" />
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 pt-2 pb-1">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-crisp-band">
              <Image src="/aplify-mark-dark.svg" alt="" width={16} height={16} className="size-4" />
            </span>
            <p className="min-w-0 flex-1 text-crisp-label leading-crisp-title text-crisp-muted">
              <span className="block font-semibold text-crisp-ink">Aplify</span>
              {creativePage.sponsored}
            </p>
            <Ellipsis aria-hidden strokeWidth={2} className="size-4 text-crisp-ink" />
          </div>
          <div className="h-12 px-3 pt-1">
            <p className="line-clamp-3 text-crisp-label leading-crisp-title text-crisp-ink">{opening(c.post)}</p>
          </div>
          <animated.ol
            ref={rail}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            style={{ x: spring.x }}
            className={`flex touch-pan-y gap-crisp-gutter select-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
          >
            {c.slides.map((ad, i) => (
              <li
                key={i}
                data-card={i}
                aria-hidden={i !== at}
                className={`w-full shrink-0 ${TINT} ${i === at ? "" : "overflow-hidden rounded-crisp-small ring-1 ring-crisp-rule"}`}
              >
                <Ad ad={ad} usp={c.usp} format={shape} />
              </li>
            ))}
          </animated.ol>
          <div aria-hidden className="flex justify-center gap-1 py-2">
            {c.slides.map((_, i) => (
              <i key={i} className={`size-1.5 rounded-full ${TINT} ${i === at ? "bg-crisp-accent" : "bg-crisp-wash-strong"}`} />
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 bg-crisp-band px-3 py-2">
            <p className="text-crisp-label font-semibold text-crisp-ink">{usp?.name}</p>
            <span className="rounded-crisp-small bg-crisp-wash-strong px-2.5 py-2 text-crisp-label font-semibold text-crisp-ink">{creativePage.learn}</span>
          </div>
          <div aria-hidden className="flex justify-center py-2.5">
            <i className="h-1 w-24 rounded-full bg-crisp-ink" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label={creativePage.previous} className={ARROW}>
          <ArrowLeft aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
        </button>
        <p aria-live="polite" className="text-crisp-ui font-medium text-crisp-ink tabular-nums">
          {at + 1} of {total}
        </p>
        <button type="button" onClick={() => go(at + 1)} disabled={at === total - 1} aria-label={creativePage.next} className={ARROW}>
          <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
        </button>
      </div>

      <figcaption className="mt-6">
        <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{c.title}</p>
        <p className="mt-2 text-crisp-ui leading-crisp-body text-crisp-muted">{c.brief}</p>
        <PostCopy text={c.post} className="mt-5" />
        <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-crisp-small text-crisp-muted">
          <span>{note}</span>
          {exported.has(pdf) ? <DownloadLink file={pdf} label={creativePage.downloadPdf} /> : null}
          {exported.has(zip) ? <DownloadLink file={zip} label={creativePage.downloadJpgs} /> : null}
        </p>
      </figcaption>
    </figure>
  );
};
