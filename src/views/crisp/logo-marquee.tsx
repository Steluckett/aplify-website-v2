"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { crispLogos } from "@/data/content/crisp";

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
/** Logos are sized by AREA, not height, so a stacked lockup (Caring Homes)
 *  and a wide one (Voyage Care) carry the same visual weight. */
const LOGO_AREA = 6400;
const LOGO_MAX_H = 56;
const logoHeight = (ratio: number) =>
  Math.min(LOGO_MAX_H, Math.round(Math.sqrt(LOGO_AREA / ratio)));

const Row = ({ hidden = false }: { hidden?: boolean }) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24">
    {crispLogos.logos.map((l) => (
      <li key={l.name} className="shrink-0 opacity-60 grayscale">
        <Image
          src={l.src}
          alt={hidden ? "" : l.name}
          width={Math.round(logoHeight(l.ratio) * l.ratio)}
          height={logoHeight(l.ratio)}
          style={{ height: logoHeight(l.ratio) }}
          className="w-auto"
        />
      </li>
    ))}
  </ul>
);

export const CrispLogoMarquee = () => {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);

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
    if (reduced || !width || !visible) return;
    const mine = ++run.current;
    const lap = (from: number) => {
      api.start({
        from: { x: from },
        to: { x: -width },
        config: { duration: ((width + from) / PX_PER_SECOND) * 1000 },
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
  }, [api, x, reduced, visible, width]);

  return (
    <div role="group" aria-label={crispLogos.label} className="pb-10 md:pb-14">
      <Container>
        <p className="mb-8 text-crisp-label font-semibold tracking-crisp-label-wide text-crisp-muted uppercase">
          {crispLogos.label}
        </p>
      </Container>
      {reduced ? (
        <Container>
          <div className="flex flex-wrap gap-y-8">
            <Row />
          </div>
        </Container>
      ) : (
        <Container>
        <div
          ref={wrap}
          className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
        >
          <animated.div ref={row} className="flex w-max" style={{ x }}>
            <Row />
            <Row hidden />
          </animated.div>
        </div>
        </Container>
      )}
    </div>
  );
};
