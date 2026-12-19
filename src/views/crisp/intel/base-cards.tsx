"use client";

import { animated, useReducedMotion, useSprings } from "@react-spring/web";
import { ArrowRight, Bus, Check, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { intelBase } from "@/data/content/crisp-intel";

import { ICON_STROKE } from "../primitives";
import { loose } from "../use-take";

/**
 * "Why it matters": six cards in the manner of Home's overview (Stephen, 19
 * Dec 2026: the plain grid was weak). Words at the top; under them a small
 * scene in a screen with one rounded corner, running off the right edge and
 * the foot of the card. Here the cards are white on the grey band, and the
 * screens are grey: the reverse of Home's.
 *
 * A scene is knocked back and resting on its finished frame until its card
 * is hovered or focused, when it plays through once from the start. Where
 * there is no hover (phones), a card is live while it is on screen.
 *
 * One idea a card:
 *   filter  three filters go on and the count falls
 *   travel  three jobs, nearest first, each with its minutes
 *   google  the four labels Google is told, ticked off
 *   ai      a question, and an answer that quotes the advert
 *   feed    one job goes out to three places
 *   people  a search in plain words, and two people with their scores
 *
 * Arrivals are springs; swaps of state are discrete, on token timing.
 * Reduced motion keeps every card on its finished frame.
 */

const tint = "transition-[opacity,filter,color,background-color,border-color] duration-[var(--duration-slow)] ease-entrance";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const PIECE = "rounded-crisp-small border border-crisp-rule bg-crisp-surface";

/** Whether this device has a pointer that can hover. Assumed until the browser says otherwise. */
const useCanHover = () => {
  const [can, setCan] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover)");
    const sync = () => setCan(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return can;
};

/** Steps a small scene through `count` frames once while live; rests on the last. */
const useRun = (live: boolean, count: number, ms = 520) => {
  const reduced = Boolean(useReducedMotion());
  const playing = live && !reduced;
  const last = count - 1;
  const [at, setAt] = useState(playing ? 0 : last);
  useEffect(() => {
    if (!playing || at >= last) return;
    const t = window.setTimeout(() => setAt((f) => f + 1), ms);
    return () => window.clearTimeout(t);
  }, [playing, at, last, ms]);
  return { at, playing };
};

/** `n` things, each shown once the run reaches `from + i`. */
const useShown = (n: number, at: number, from: number, playing: boolean) =>
  useSprings(
    n,
    Array.from({ length: n }, (_, i) => ({
      opacity: at >= from + i ? 1 : 0,
      y: at >= from + i ? 0 : 10,
      immediate: !playing,
    })),
  );

const { minis } = intelBase;
type Run = { live: boolean };

const Filter = ({ live }: Run) => {
  const { chips, from, to } = minis.filter;
  const { at } = useRun(live, chips.length + 1);
  const on = (i: number) => at > i;
  return (
    <>
      <p className="flex flex-wrap gap-2">
        {chips.map((c, i) => (
          <span
            key={c}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-crisp-small font-medium whitespace-nowrap ${tint} ${on(i) ? "bg-crisp-ink text-crisp-ground" : `${PIECE} rounded-full text-crisp-muted`}`}
          >
            {on(i) ? <Check strokeWidth={2} className="size-3.5" /> : null}
            {loose(c)}
          </span>
        ))}
      </p>
      <p className="mt-5 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
        {loose(at >= chips.length ? to : from)}
      </p>
    </>
  );
};

const Travel = ({ live }: Run) => {
  const { rows, head } = minis.travel;
  const { at, playing } = useRun(live, rows.length + 1);
  const shown = useShown(rows.length, at, 1, playing);
  return (
    <>
      <p className="text-crisp-small font-medium text-crisp-muted">{loose(head)}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {rows.map((r, i) => (
          <animated.li key={r.title} style={shown[i]} className={`flex items-center justify-between gap-4 px-3 py-2.5 whitespace-nowrap ${PIECE}`}>
            <span className="text-crisp-small font-medium text-crisp-ink">{loose(r.title)}</span>
            <span className="flex items-center gap-1.5 rounded-full bg-crisp-accent-wash px-2.5 py-1 text-crisp-label font-medium text-crisp-accent">
              <Bus strokeWidth={ICON_STROKE} className="size-3.5" />
              {loose(r.min)}
            </span>
          </animated.li>
        ))}
      </ul>
    </>
  );
};

const Google = ({ live }: Run) => {
  const { labels, head } = minis.google;
  const { at } = useRun(live, labels.length + 1, 420);
  return (
    <>
      <p className="text-crisp-small font-medium text-crisp-muted">{loose(head)}</p>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {labels.map((l, i) => (
          <li key={l} className={`flex items-center gap-2 px-3 py-2.5 text-crisp-small font-medium text-crisp-ink ${PIECE}`}>
            <span className={`flex size-5 items-center justify-center rounded-full ${tint} ${at > i ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-band text-transparent"}`}>
              <Check strokeWidth={2.5} className="size-3" />
            </span>
            {loose(l)}
          </li>
        ))}
      </ul>
    </>
  );
};

const Ai = ({ live }: Run) => {
  const { ask, answer } = minis.ai;
  const { at, playing } = useRun(live, 3, 900);
  const shown = useShown(2, at, 1, playing);
  return (
    <div className="flex flex-col gap-2.5">
      <animated.p style={shown[0]} className="self-end rounded-crisp-small bg-crisp-ink px-3 py-2.5 text-crisp-small text-crisp-ground">
        {loose(ask)}
      </animated.p>
      <animated.p style={shown[1]} className={`flex items-start gap-2 px-3 py-2.5 text-crisp-small text-crisp-ink ${PIECE}`}>
        <Sparkles strokeWidth={ICON_STROKE} className="mt-0.5 size-4 shrink-0 text-crisp-muted" />
        {loose(answer)}
      </animated.p>
    </div>
  );
};

const Feed = ({ live }: Run) => {
  const { job, places } = minis.feed;
  const { at } = useRun(live, places.length + 1);
  return (
    <>
      <p className={`inline-flex px-3 py-2.5 text-crisp-small font-medium whitespace-nowrap text-crisp-ink ${PIECE}`}>{loose(job)}</p>
      <ul className="mt-3 flex flex-col gap-2 border-l border-crisp-rule pl-4">
        {places.map((p, i) => (
          <li key={p} className="flex items-center gap-2.5 text-crisp-small font-medium whitespace-nowrap">
            <ArrowRight strokeWidth={ICON_STROKE} className={`size-4 ${tint} ${at > i ? "text-crisp-accent" : "text-crisp-muted/40"}`} />
            <span className={`rounded-full px-3 py-1.5 ${tint} ${at > i ? "bg-crisp-accent-wash text-crisp-accent" : "bg-crisp-surface text-crisp-muted"}`}>{loose(p)}</span>
          </li>
        ))}
      </ul>
    </>
  );
};

const People = ({ live }: Run) => {
  const { ask, rows } = minis.people;
  const { at, playing } = useRun(live, rows.length + 1, 700);
  const shown = useShown(rows.length, at, 1, playing);
  return (
    <>
      <p className={`flex items-center gap-2 px-3 py-2.5 text-crisp-small whitespace-nowrap text-crisp-ink ${PIECE} rounded-full`}>
        <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
        {loose(ask)}
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {rows.map((r, i) => (
          <animated.li key={r.name} style={shown[i]} className={`flex items-center justify-between gap-4 px-3 py-2.5 whitespace-nowrap ${PIECE}`}>
            <span className="text-crisp-small font-medium text-crisp-ink">{loose(r.name)}</span>
            <span className="flex size-8 items-center justify-center rounded-full border-2 border-crisp-accent text-crisp-label font-medium text-crisp-ink">
              {r.score}
            </span>
          </animated.li>
        ))}
      </ul>
    </>
  );
};

const MINIS = { filter: Filter, travel: Travel, google: Google, ai: Ai, feed: Feed, people: People } as const;

const Card = ({ item, canHover }: { item: (typeof intelBase.items)[number]; canHover: boolean }) => {
  const [over, setOver] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || canHover) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [canHover]);

  const live = canHover ? over : seen;
  const Mini: (props: Run) => ReactNode = MINIS[item.mini];
  return (
    <li ref={ref}>
      <Link
        href={item.href}
        onPointerEnter={() => setOver(true)}
        onPointerLeave={() => setOver(false)}
        onFocus={() => setOver(true)}
        onBlur={() => setOver(false)}
        className={`group flex h-full flex-col overflow-hidden rounded-crisp-card border bg-crisp-surface ${tint} ${ring} ${live ? "border-crisp-accent" : "border-crisp-rule"}`}
      >
        <span className="flex flex-col p-6 lg:p-8">
          <span className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{item.title}</span>
          <span className="mt-3 max-w-crisp-measure-card text-crisp-ui leading-crisp-body text-crisp-muted">{item.text}</span>
          <span className={`mt-5 flex items-center gap-2 text-crisp-ui font-medium ${tint} ${live ? "text-crisp-accent" : "text-crisp-ink"}`}>
            {item.link}
            <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
          </span>
        </span>
        <span
          aria-hidden
          className="relative mt-auto ml-6 block h-52 overflow-hidden rounded-tl-crisp-stage border-t border-l border-crisp-rule bg-crisp-band lg:ml-8"
        >
          <span className={`pointer-events-none absolute inset-0 block p-5 ${tint} ${live ? "opacity-100 grayscale-0" : "opacity-40 grayscale"}`}>
            {/* Mounted fresh as the card goes live or rests, so going live starts at frame one. */}
            <Mini key={live ? "live" : "rest"} live={live} />
          </span>
        </span>
      </Link>
    </li>
  );
};

export const BaseCards = () => {
  const canHover = useCanHover();
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {intelBase.items.map((item) => (
        <Card key={item.title} item={item} canHover={canHover} />
      ))}
    </ul>
  );
};
