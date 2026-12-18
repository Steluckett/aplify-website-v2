"use client";

import type { ReactNode } from "react";

import { Inview } from "@/components/animation/springs/in-view";

/**
 * A full-width screen coming up out of a blur as it scrolls into view, like
 * a screenshot being pulled into focus (Stephen, 17 Dec 2026). One spring,
 * once: it sharpens, fades up and settles to size together.
 */
export const FocusPull = ({ children }: { children: ReactNode }) => (
  <Inview
    mode="once"
    from={{ opacity: 0, filter: "blur(18px)", scale: 0.97 }}
    to={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
    config={{ tension: 50, friction: 22 }}
  >
    {children}
  </Inview>
);
