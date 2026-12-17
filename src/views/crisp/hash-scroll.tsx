"use client";

import { useEffect } from "react";

import { useScroll } from "@/hooks/smooth-scroll/use-scroll";

/**
 * Same-page links scroll to their section instead of jumping to it
 * (Stephen, 17 Dec 2026: the "What Aplify does" cards, and the hero's "See
 * how it works"). One listener for the whole CRISP site, so any `#` link
 * gets it without being wired up by hand.
 *
 * The scroll is Lenis's own, the site's smooth scroller, so it is the same
 * motion as scrolling by hand. Lenis stops short by the section's own
 * `scroll-margin-top` itself, which is how sections already clear the
 * sticky header, so no offset is passed. Reduced motion goes straight
 * there. Renders nothing.
 */
export const HashScroll = () => {
  const lenis = useScroll((s) => s.lenis);

  useEffect(() => {
    if (!lenis) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('.crisp a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      lenis.scrollTo(target, { immediate: still });
      /* Keep the address in step, so the link can still be copied and Back works. */
      window.history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
};
