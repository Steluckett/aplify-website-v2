"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";

import { crispAtsLogos, crispLogos } from "@/data/content/crisp";

import { Container } from "./primitives";

/**
 * The client logos as a slow, endless carousel, after SonicJobs' marquee
 * (theirs loops in about 83 seconds). The row is rendered twice side by
 * side and a spring slides the pair left by exactly one row's width, then
 * loops, so the seam never shows. It is a linear `duration` spring rather
 * than a CSS keyframe (rule 1).
 *
 * It stops while off screen and picks up where it was on return. Reduced motion shows one still,
 * wrapping row instead. Edges fade out with a mask so logos slide in and out
 * rather than being cut. Like theirs, it runs the width of the container.
 * It sits at the foot of the Home hero, which fills the screen.
 */
const PX_PER_SECOND = 40;
/** The ATS row is longer and is there to be skimmed, so it moves faster. */
const ATS_SPEED = 75;
/** Logos are sized by AREA, not height, so a stacked lockup (Caring Homes)
 *  and a wide one (Voyage Care) carry the same visual weight. */
const LOGO_AREA = 6400;
const LOGO_MAX_H = 56;
const logoHeight = (ratio: number) =>
  Math.min(LOGO_MAX_H, Math.round(Math.sqrt(LOGO_AREA / ratio)));

interface Logo {
  readonly name: string;
  readonly src: string;
  readonly ratio: number;
  /** An optical nudge, as a share of the logo's height (down is positive):
      for a lockup whose name does not sit in the middle of its own box,
      such as one with an arc over it or a line under it. */
  readonly shift?: number;
}

const Row = ({ logos, colour, hidden = false }: { logos: readonly Logo[]; colour: boolean; hidden?: boolean }) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24">
    {logos.map((l) => (
      <li key={l.name} className={`shrink-0 ${colour ? "" : "opacity-60 grayscale"}`}>
        <Image
          src={l.src}
          alt={hidden ? "" : l.name}
          width={Math.round(logoHeight(l.ratio) * l.ratio)}
          height={logoHeight(l.ratio)}
          draggable={false}
          style={{ height: logoHeight(l.ratio), translate: l.shift ? `0 ${l.shift * 100}%` : undefined }}
          className="w-auto select-none"
        />
      </li>
    ))}
  </ul>
);

/**
 * `colour` shows the logos as their owners draw them; without it they are
 * greyed back, as the client logos in the hero are. `className` is the
 * spacing round the whole strip.
 */
const Marquee = ({
  label,
  logos,
  colour = false,
  speed = PX_PER_SECOND,
  grab = false,
  className = "pb-10 md:pb-14",
}: {
  label: string;
  logos: readonly Logo[];
  colour?: boolean;
  /** Pixels a second. */
  speed?: number;
  /** The row can be picked up: dragged with a mouse, swiped with a finger. It carries on from where it is let go. */
  grab?: boolean;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const hold = useRef<{ id: number; startX: number; from: number } | null>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.scrollWidth / 2));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [{ x }, api] = useSpring(() => ({ x: 0 }));
  /** Bumped whenever the loop is stopped or restarted, so a finished lap from
   *  an older run cannot start another one. */
  const run = useRef(0);

  /* The loop is one lap at a time, each started by hand: slide from where
     the row is to one row's width, then jump back to zero and go again.

     It used to pause and resume a looping spring, and stopped for good
     after the row had been scrolled off screen and back (Stephen, 16 Dec
     2026: "why does it stop scrolling?"): a paused looping spring did not
     pick its lap back up. Now leaving the screen STOPS the lap, and coming
     back starts a new one from the same place, so there is nothing to
     resume. It no longer pauses on hover either: on a phone a tap counted
     as a hover that never ended. */
  useEffect(() => {
    if (reduced || !width || !visible || held) return;
    const mine = ++run.current;
    const lap = (from: number) => {
      api.start({
        from: { x: from },
        to: { x: -width },
        config: { duration: ((width + from) / speed) * 1000 },
        onRest: (r) => {
          if (r.finished && run.current === mine) lap(0);
        },
      });
    };
    lap(x.get() % width || 0);
    return () => {
      run.current += 1;
      api.stop();
    };
  }, [api, x, reduced, visible, width, held, speed]);

  /* Picking the row up. Holding it stops the lap (the effect above); the
     row then follows the pointer, wrapped to one row's width so there is
     always a logo under the hand in either direction. Letting go starts a
     new lap from wherever it was left. `touch-pan-y` keeps a vertical swipe
     scrolling the page. */
  const wrapX = (v: number) => {
    const m = v % width;
    return m > 0 ? m - width : m;
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!grab || !width) return;
    hold.current = { id: e.pointerId, startX: e.clientX, from: x.get() };
    setHeld(true);
    /* Capture keeps the drag alive when the pointer leaves the row. A
       browser may refuse it; the drag still works inside the row. */
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* nothing to do */
    }
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const h = hold.current;
    if (!h || h.id !== e.pointerId) return;
    api.set({ x: wrapX(h.from + e.clientX - h.startX) });
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    if (hold.current?.id !== e.pointerId) return;
    hold.current = null;
    setHeld(false);
  };

  return (
    <div role="group" aria-label={label} className={className}>
      <Container>
        <p className="mb-8 text-crisp-label font-semibold tracking-crisp-label-wide text-crisp-muted uppercase">
          {label}
        </p>
      </Container>
      {reduced ? (
        <Container>
          <div className="flex flex-wrap gap-y-8">
            <Row logos={logos} colour={colour} />
          </div>
        </Container>
      ) : (
        <Container>
        <div
          ref={wrap}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] ${grab ? `touch-pan-y py-3 select-none ${held ? "cursor-grabbing" : "cursor-grab"}` : ""}`}
        >
          <animated.div ref={row} className="flex w-max" style={{ x }}>
            <Row logos={logos} colour={colour} />
            <Row logos={logos} colour={colour} hidden />
          </animated.div>
        </div>
        </Container>
      )}
    </div>
  );
};

/** The client logos at the foot of the Home hero, greyed back. */
export const CrispLogoMarquee = () => <Marquee label={crispLogos.label} logos={crispLogos.logos} />;

/** The ATSs whose job feed Aplify reads, in their own colours, under "Nothing replaced". */
export const CrispAtsMarquee = () => (
  <Marquee label={crispAtsLogos.label} logos={crispAtsLogos.logos} colour grab speed={ATS_SPEED} className="mt-crisp-rhythm-content" />
);
