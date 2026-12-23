"use client";

import { useEffect, useState } from "react";

import { guideChrome } from "@/data/content/crisp-guides";

/**
 * "In this guide": the article's sections as links, with the one being read
 * marked. It follows the page as it scrolls (the section nearest the top of
 * the window wins), which is a discrete state, so the mark changes on token
 * timing. Shown beside the article on wide screens only.
 */
export const Contents = ({
  items,
}: {
  items: readonly { readonly id: string; readonly label: string }[];
}) => {
  const [at, setAt] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setAt(seen[0].target.id);
      },
      /* A band across the upper part of the window: whatever heading is in
         it is the one being read. */
      { rootMargin: "-15% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    /* Back at the top no heading is in the band, so the mark would stay on
       whichever was read last. The first item is the right answer there. */
    const top = () => {
      if (window.scrollY < 200) setAt(items[0]?.id);
    };
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, [items]);

  return (
    <nav aria-label={guideChrome.contents}>
      <p className="text-crisp-small font-medium text-crisp-ink">
        {guideChrome.contents}
      </p>
      <ol className="mt-4 flex flex-col border-l border-crisp-rule">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={at === it.id ? "location" : undefined}
              className="-ml-px block border-l border-transparent py-1.5 pl-4 text-crisp-small leading-crisp-body text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action aria-[current=location]:border-crisp-accent aria-[current=location]:text-crisp-ink"
            >
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};
