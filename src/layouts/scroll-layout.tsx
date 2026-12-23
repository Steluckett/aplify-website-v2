"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useScroll } from "@/hooks/smooth-scroll/use-scroll";
import { scrollTo } from "@/utils/scroll-to";
import { useShallow } from "zustand/react/shallow";

export const scrollSpeed = { current: 1 };

export function ScrollLayout({ children }: { children: React.ReactNode }) {
  // Server-safe rendering
  return (
    <div className="scroll-layout">
      {/* Static content that can be rendered on server */}
      <div className="scroll-layout-content">{children}</div>

      {/* Client-only functionality */}
      <ScrollController />
    </div>
  );
}

function ScrollController() {
  const isEnableScroll = useScroll((state) => state.isEnableScroll);
  const [hash, setHash] = useState<string>("");
  const [lenis, setLenis] = useScroll(
    useShallow((state) => [state.lenis, state.setLenis]),
  );
  const pathname = usePathname();
  const savedPathname = useRef("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo(0, 0);
    const lenis = new Lenis({
      smoothWheel: true,
      // syncTouch: true,
    });
    (window as typeof window & { lenis: Lenis }).lenis = lenis;
    setLenis(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      // Cancel the loop before destroying Lenis — otherwise it keeps calling
      // `raf` on a destroyed instance after unmount/HMR.
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
    };
  }, [setLenis]);

  useEffect(() => {
    if (isEnableScroll) {
      lenis?.start();
      enableNativeScroll(true);
    } else {
      lenis?.stop();
      enableNativeScroll(false);
    }
  }, [isEnableScroll, lenis]);

  useEffect(() => {
    if (lenis && hash) {
      setTimeout(() => {
        scrollTo(hash, true);
      }, 300);
    }
  }, [lenis, hash]);

  /* Back and Forward: the browser puts the page where it was, and that is
     right. Noted here so the effect below can tell them from a link. */
  const viaHistory = useRef(false);
  useEffect(() => {
    const note = () => {
      viaHistory.current = true;
    };
    window.addEventListener("popstate", note);
    return () => window.removeEventListener("popstate", note);
  }, []);

  /* A new page starts at the top (23 Dec 2026). Lenis keeps a scroll target
     of its own, so a link clicked while the page was still gliding carried
     that target on to the next page, which then opened part-way down or at
     its foot. On a link to a new page Lenis is put at the top at once and
     its glide dropped. Back and Forward keep the browser's restored place,
     with Lenis told where that is; a link with a `#` is left to find its
     section. */
  const firstPath = useRef(true);
  useEffect(() => {
    if (!lenis) return;
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (viaHistory.current) {
      viaHistory.current = false;
      const frame = requestAnimationFrame(() => {
        lenis.resize();
        halt(lenis);
      });
      return () => cancelAnimationFrame(frame);
    }
    if (window.location.hash) {
      /* The browser has gone to the section; only the old glide is dropped. */
      lenis.resize();
      halt(lenis);
      return;
    }
    /* Halt first: that is what drops a glide in progress. `scrollTo` alone
       does nothing when Lenis already believes it is at the target, which
       it does once the browser has put the new page at the top, and the
       old glide then carried on down the new page. */
    lenis.resize();
    halt(lenis);
    lenis.scrollTo(0, { immediate: true, force: true });
  }, [lenis, pathname]);

  useEffect(() => {
    if (savedPathname.current !== pathname) {
      savedPathname.current = pathname;
      if (pathname.includes("#")) {
        const hash = pathname.split("#").pop();
        if (hash) {
          setHash(hash);
        }
      }
    }
  }, [pathname, setHash]);

  return null; // This component doesn't render anything visible
}

/**
 * Drops whatever Lenis is in the middle of and puts it where the page
 * really is. Stopping and starting is its public way to do that; left
 * alone when it is already stopped (a dialog is open), since nothing is
 * moving then and it must stay stopped.
 */
const halt = (lenis: Lenis) => {
  if (lenis.isStopped) return;
  lenis.stop();
  lenis.start();
};

const enableNativeScroll = (value: boolean) => {
  if (typeof document === "undefined") return;
  if (!document) return;
  const html = document.querySelector("html");
  if (!html) return;
  if (!value) {
    html.style.position = "relative";
    html.style.overflow = "hidden";
    html.style.height = "100%";
  } else {
    html.style.removeProperty("position");
    html.style.removeProperty("overflow");
    html.style.removeProperty("height");
  }
};
