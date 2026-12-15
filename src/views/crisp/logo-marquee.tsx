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
 * It pauses on hover and while off screen. Reduced motion shows one still,
 * wrapping row instead. Edges fade out with a mask so logos slide in and out
 * rather than being cut. Like theirs, it runs the width of the container.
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
  const [hover, setHover] = useState(false);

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

  const [{ x }, api] = useSpring(
    () => ({
      from: { x: 0 },
      to: { x: -width },
      loop: true,
      config: { duration: width ? (width / PX_PER_SECOND) * 1000 : 1 },
      pause: true,
    }),
    [width],
  );

  useEffect(() => {
    if (reduced || !width) return;
    if (visible && !hover) api.resume();
    else api.pause();
  }, [api, reduced, visible, hover, width]);

  return (
    <section aria-label={crispLogos.label} className="pb-crisp-section">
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
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
        >
          <animated.div ref={row} className="flex w-max" style={{ x }}>
            <Row />
            <Row hidden />
          </animated.div>
        </div>
        </Container>
      )}
    </section>
  );
};
