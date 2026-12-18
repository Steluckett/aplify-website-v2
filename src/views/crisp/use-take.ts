"use client";

import { useReducedMotion } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

/** How much of the card must be on screen before the scene starts. */
const IN_VIEW = 0.45;

/**
 * The clock every self-playing scene runs on (the pattern Home's scenes
 * set, 17 Dec 2026): a list of frames, each held for its own `ms`, played
 * in order on a loop, only while the card is on screen, and from the top
 * each time it comes into view so nobody joins half way through.
 *
 * Reduced motion gets one frame, `still`: the scene's most complete one.
 * Put `ref` on the scene's root.
 */
export const useTake = (frames: readonly { ms: number }[], still: number) => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setAt(0);
      },
      { threshold: IN_VIEW },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    const t = window.setTimeout(() => setAt((f) => (f + 1) % frames.length), frames[at].ms);
    return () => window.clearTimeout(t);
  }, [reduced, visible, at, frames]);

  return { ref, index: reduced ? still : at, reduced };
};

/**
 * A take in parts that can be picked (Stephen, 18 Dec 2026, first on the
 * Talent pool's Joining card). It plays on a loop like `useTake`. Pick a
 * part and it plays from its first frame, then holds on its last until
 * another is picked or the pointer or focus leaves the card (`leave`).
 * Each frame says which `part` it belongs to. Reduced motion shows the
 * last frame of the picked part, or `still`.
 */
export const usePickTake = (frames: readonly { part: number; ms: number }[], still: number) => {
  const reduced = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState<number | null>(null);
  const last = (part: number) => frames.reduce((found, f, k) => (f.part === part ? k : found), 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) {
          setAt(0);
          setHeld(null);
        }
      },
      { threshold: IN_VIEW },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const end = held === null ? -1 : last(held);
  useEffect(() => {
    if (reduced || !visible || at === end) return;
    const t = window.setTimeout(() => setAt((k) => (k + 1) % frames.length), frames[at].ms);
    return () => window.clearTimeout(t);
  }, [reduced, visible, at, end, frames]);

  return {
    ref,
    index: reduced ? (held === null ? still : end) : at,
    reduced,
    pick: (part: number) => {
      setHeld(part);
      setAt(frames.findIndex((f) => f.part === part));
    },
    leave: () => setHeld(null),
  };
};

/** Discrete state changes inside a scene: colour and opacity, on token timing. */
export const TINT =
  "transition-[opacity,color,background-color,border-color] duration-[var(--duration-base)] ease-entrance";

/** `unwidow` ties a line's last two words together, which a narrow row cannot hold. */
export const loose = (text: string) => text.replace(/ /g, " ");

/** A phrase as it is typed: every prefix, `chunk` characters at a time. */
export const typing = (text: string, chunk = 2) =>
  Array.from({ length: Math.ceil(text.length / chunk) }, (_, i) => text.slice(0, (i + 1) * chunk));
