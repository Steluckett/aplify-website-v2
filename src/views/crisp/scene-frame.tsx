"use client";

import { animated, useSpring } from "@react-spring/web";
import type { ReactNode, RefObject } from "react";

import { loose, TINT } from "./use-take";

/**
 * The card every inner-page scene is drawn in (the pattern Home's scenes
 * set, 17 Dec 2026): the card IS the screen, edge to edge. A light card has
 * one grey hairline; a dark one, on the navy, has none. The whole drawing
 * sits on one camera: `zoom` above 1 pushes in about `origin`, so what is
 * not the subject bleeds off the card's edge.
 *
 * `size` is the card's height. Scenes are a fixed height so arrivals never
 * move the page; pass an empty string where the drawing sets its own.
 */
export const SceneFrame = ({
  sceneRef,
  label,
  dark = false,
  zoom = 1,
  origin = "origin-[0%_40%]",
  still = false,
  size = "h-148 lg:h-crisp-stage-tall",
  pad = "p-5 md:p-10",
  className = "",
  children,
}: {
  sceneRef: RefObject<HTMLDivElement | null>;
  label: string;
  dark?: boolean;
  zoom?: number;
  origin?: string;
  still?: boolean;
  size?: string;
  pad?: string;
  className?: string;
  children: ReactNode;
}) => {
  const camera = useSpring({ scale: zoom, immediate: still });
  return (
    <div
      ref={sceneRef}
      role="img"
      aria-label={label}
      className={`w-full overflow-hidden rounded-crisp-stage ${dark ? "bg-crisp-night text-crisp-ground" : "border border-crisp-rule bg-crisp-surface"}`}
    >
      <animated.div aria-hidden className={`flex flex-col ${size} ${pad} ${origin} ${className}`} style={{ scale: camera.scale }}>
        {children}
      </animated.div>
    </div>
  );
};

/** A two- or three-way switch drawn inside a scene, showing which state is playing. */
export const Switch = ({
  options,
  at,
  dark = false,
  accent = -1,
}: {
  options: readonly string[];
  /** The option in force; -1 for none yet. */
  at: number;
  dark?: boolean;
  /** An option that is violet, not navy, when in force: the outcome. */
  accent?: number;
}) => (
  <p className={`flex max-w-full shrink-0 gap-1 self-start rounded-full p-1 text-crisp-label font-medium whitespace-nowrap sm:text-crisp-small ${dark ? "bg-crisp-ground/10" : "bg-crisp-band"}`}>
    {options.map((o, i) => (
      <span
        key={o}
        className={`rounded-full px-2.5 py-1.5 sm:px-3.5 ${TINT} ${
          i === at
            ? i === accent
              ? "bg-crisp-outcome text-crisp-ground"
              : dark
                ? "bg-crisp-ground text-crisp-ink"
                : "bg-crisp-ink text-crisp-ground"
            : dark
              ? "text-crisp-ground/60"
              : "text-crisp-muted"
        }`}
      >
        {loose(o)}
      </span>
    ))}
  </p>
);

/** The caret after text that is being typed. */
export const Caret = ({ dark = false }: { dark?: boolean }) => (
  <i className={`ml-0.5 inline-block h-4 w-px translate-y-0.5 ${dark ? "bg-crisp-ground" : "bg-crisp-ink"}`} />
);
