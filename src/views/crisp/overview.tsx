"use client";

import { ArrowDown } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { crispWhat } from "@/data/content/crisp";

import { MINIS } from "./overview-minis";
import { Container, Eyebrow, Heading, ICON_STROKE, Lead } from "./primitives";

/**
 * "What Aplify does": the scene-setter between the completion problem and
 * the five chapters. Its one job is that a visitor knows what Aplify is in
 * five seconds, and that it is the whole journey, not only the application.
 *
 * Second cut (Stephen, 17 Dec 2026): the row of five icon cells was "weak",
 * and not interactive. It is now a bento of five cards, two wide over three
 * (after Farm UI's Bento on 21st.dev), in journey order. Across the top of
 * each card, full width and almost as its background, is a simplified scene
 * of that stage (`overview-minis.tsx`): knocked back and still at rest, at
 * full strength and playing from the start the moment the card is hovered
 * or focused. So the overview previews the page instead of labelling it,
 * and no card needs an icon to say what it is.
 *
 * Where there is no hover (phones), a card is live while it is on screen.
 * Each scene plays through once and stops; it does not loop.
 * Every card is a link down to its chapter. The hover states are discrete,
 * on token timing; the scenes are the springs they always were.
 */

const tint =
  "transition-[opacity,filter,color,border-color] duration-[var(--duration-slow)] ease-entrance";
const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";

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

/** One stage of the journey: its name and a line, over its small scene in an inset screen. */
const Card = ({
  stage,
  index,
  wide,
  canHover,
  children,
}: {
  stage: (typeof crispWhat.stages)[number];
  index: number;
  wide: boolean;
  canHover: boolean;
  /** The card's small scene, told whether the card is live. It fills the screen under the words. */
  children: (live: boolean) => ReactNode;
}) => {
  const [over, setOver] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  /* With no hover, a card goes live when it is on screen, so its scene is
     seen from the start and not played to nobody at page load. */
  useEffect(() => {
    const el = ref.current;
    if (!el || canHover) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [canHover]);

  const live = canHover ? over : seen;
  const picture = (
    <span
      className={`pointer-events-none absolute inset-0 block ${tint} ${live ? "opacity-100 grayscale-0" : "opacity-25 grayscale"}`}
    >
      {children(live)}
    </span>
  );
  /* The words first, at the top, and the scene under them set in a screen
     with one rounded corner, inset from the left and running off the right
     edge and the foot of the card (Stephen, 18 Dec 2026: it brings the words
     up and gives the card room). */
  const scene = (
    <span
      aria-hidden
      className="relative mt-auto ml-6 block h-64 overflow-hidden rounded-tl-crisp-stage border-t border-l border-crisp-rule bg-crisp-surface md:h-72 lg:ml-8"
    >
      {picture}
    </span>
  );
  return (
    <li ref={ref} className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
      <a
        href={stage.href}
        onPointerEnter={() => setOver(true)}
        onPointerLeave={() => setOver(false)}
        onFocus={() => setOver(true)}
        onBlur={() => setOver(false)}
        className={`group flex h-full flex-col overflow-hidden rounded-crisp-card border bg-crisp-surface ${tint} ${ring} ${live ? "border-crisp-accent" : "border-crisp-rule"}`}
      >
        <span className="flex flex-col p-6 lg:p-8">
          <span className="flex items-center justify-between gap-4">
            <span className="text-crisp-small font-medium text-crisp-accent uppercase">
              {stage.label}
            </span>
            <span className="text-crisp-small font-medium text-crisp-muted tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          </span>
          <span className="mt-3 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
            {stage.title}
          </span>
          <span className="mt-3 max-w-crisp-measure-copy text-crisp-ui leading-crisp-body text-crisp-muted">
            {stage.text}
          </span>
        </span>

        {scene}
      </a>
    </li>
  );
};

export const CrispOverview = () => {
  const canHover = useCanHover();
  return (
    <section
      id={crispWhat.id}
      aria-label={crispWhat.eyebrow}
      className="scroll-mt-24 bg-crisp-ground py-crisp-section"
    >
      <Container>
        <Eyebrow>{crispWhat.eyebrow}</Eyebrow>
        <Heading>
          {crispWhat.heading} <span className="lg:block">{crispWhat.headingRest}</span>
        </Heading>
        <Lead>{crispWhat.lead}</Lead>

        {/* Two wide over three: the first two stages get the room, in order. */}
        <ol className="mt-crisp-rhythm-content grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {crispWhat.stages.map((stage, i) => {
            const Mini = MINIS[i];
            return (
              <Card
                key={stage.href}
                stage={stage}
                index={i}
                wide={i < 2}
                canHover={canHover}
              >
                {(live) => <Mini live={live} />}
              </Card>
            );
          })}
        </ol>
      </Container>
    </section>
  );
};
