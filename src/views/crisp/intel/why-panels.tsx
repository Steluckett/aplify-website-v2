"use client";

import { animated, useReducedMotion } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

import { intelWhy } from "@/data/content/crisp-intel";

import { useArrive } from "../use-arrive";
import { loose } from "../use-take";

/**
 * The two causes, each as a card in the Home overview's manner: the words
 * at the top, and under them a drawing set in a screen with one rounded
 * corner, running off the right edge and the foot of the card.
 *
 *   people  what six recruiters typed for the same three things, arriving
 *           one entry at a time
 *   form    the form an ATS gives them: three boxes, and three things it
 *           has no box for at all
 *
 * Each plays through when it comes on screen and rests on its last frame.
 * (The rows are in place before they are first seen: `useArrive` runs on
 * mount, and the card remounts its drawing as it arrives on screen.)
 * Reduced motion shows both finished.
 */

const CARD = "flex h-full flex-col overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface";
const SCREEN =
  "relative mt-auto ml-6 block h-80 overflow-hidden rounded-tl-crisp-stage border-t border-l border-crisp-rule bg-crisp-band p-5 lg:ml-8 lg:p-7";
const Words = ({ title, text }: { title: string; text: string }) => (
  <div className="p-6 lg:p-8">
    <h3 className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{title}</h3>
    <p className="mt-4 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">{text}</p>
  </div>
);

const People = ({ still }: { still: boolean }) => {
  const { people } = intelWhy;
  const rows = useArrive(people.entries.length, still);
  return (
    <div role="img" aria-label={people.label} className={SCREEN}>
      <p aria-hidden className="text-crisp-small font-medium text-crisp-muted">
        {loose(people.title)}
      </p>
      <ul aria-hidden className="mt-4 flex flex-col gap-2">
        {people.entries.map((e, i) => (
          <animated.li
            key={e.who}
            style={rows[i]}
            className="flex items-center gap-3 rounded-crisp-small border border-crisp-rule bg-crisp-surface px-3 py-2.5 whitespace-nowrap"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-crisp-ink text-crisp-label font-medium text-crisp-ground">
              {e.who}
            </span>
            <span className="w-14 shrink-0 text-crisp-small text-crisp-muted">{loose(e.field)}</span>
            <span className="font-mono text-crisp-small text-crisp-ink">{e.text}</span>
          </animated.li>
        ))}
      </ul>
    </div>
  );
};

const Form = ({ still }: { still: boolean }) => {
  const { form } = intelWhy;
  const rows = useArrive(form.boxes.length + form.missing.length, still);
  return (
    <div role="img" aria-label={form.label} className={SCREEN}>
      <p aria-hidden className="text-crisp-small font-medium text-crisp-muted">
        {loose(form.title)}
      </p>
      <ul aria-hidden className="mt-4 flex flex-col gap-2">
        {form.boxes.map((b, i) => (
          <animated.li key={b.label} style={rows[i]} className="grid grid-cols-12 items-center gap-3">
            <span className="col-span-4 text-crisp-small text-crisp-ink">{loose(b.label)}</span>
            <span className="col-span-8 rounded-crisp-small border border-crisp-rule bg-crisp-surface px-3 py-2.5 font-mono text-crisp-small whitespace-nowrap text-crisp-muted">
              {b.value}
            </span>
          </animated.li>
        ))}
        {form.missing.map((m, i) => (
          <animated.li key={m} style={rows[form.boxes.length + i]} className="grid grid-cols-12 items-center gap-3">
            <span className="col-span-4 text-crisp-small text-crisp-muted">{loose(m)}</span>
            <span className="col-span-8 flex items-center gap-2 rounded-crisp-small border border-dashed border-crisp-muted/40 px-3 py-2.5 text-crisp-small whitespace-nowrap text-crisp-muted">
              {/* The one orange mark: the first thing the form has no box for. */}
              {i === 0 ? <i className="block size-1.5 rounded-full bg-crisp-highlight" /> : null}
              {loose(form.missingNote)}
            </span>
          </animated.li>
        ))}
      </ul>
    </div>
  );
};

/** A card that plays its drawing from the start each time it comes on screen. */
const Cause = ({ cause, which }: { cause: (typeof intelWhy.causes)[number]; which: "people" | "form" }) => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  /* Counts arrivals on screen. It keys the drawing, so each arrival mounts
     it fresh and its rows come in from the first. */
  const [seen, setSeen] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen((n) => n + 1), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={CARD}>
      <Words title={cause.title} text={cause.text} />
      {which === "people" ? <People key={seen} still={reduced} /> : <Form key={seen} still={reduced} />}
    </div>
  );
};

export const WhyPanels = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    <Cause cause={intelWhy.causes[0]} which="people" />
    <Cause cause={intelWhy.causes[1]} which="form" />
  </div>
);
