"use client";

import { Check, Copy, Download } from "lucide-react";
import { useEffect, useState } from "react";

import { type AdFormat, creativePage } from "@/data/content/crisp-creative";

import { ICON_STROKE } from "../primitives";

/**
 * Small parts the creative library's cards, phone and lightbox share: the
 * download link, and the words to post with an advert, with a button that
 * copies them.
 */

export const RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
export const TINT = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const LINK = `inline-flex items-center gap-1.5 font-medium text-crisp-ink underline decoration-crisp-rule underline-offset-4 hover:decoration-crisp-ink ${TINT} ${RING}`;

/** A carousel is square or 4:5. In the other two shapes it is shown square. */
export const deckShape = (format: AdFormat) => (format === "portrait" ? "portrait" : "square");

export const DownloadLink = ({ file, label }: { file: string; label: string }) => (
  <a href={`/assets/creative/${file}`} download className={LINK}>
    <Download aria-hidden strokeWidth={ICON_STROKE} className="size-4 shrink-0" />
    {label}
  </a>
);

/** How long "Copied" shows before the button goes back, in ms. */
const COPIED_FOR = 1800;

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), COPIED_FOR);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      /* Some browsers and embedded panes refuse the clipboard API. The old
         way still works in most of them: select the words in a field that
         is off screen, and ask for a copy. */
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.className = "sr-only";
      document.body.append(field);
      field.select();
      const done = document.execCommand("copy");
      field.remove();
      if (done) setCopied(true);
    }
  };
  const Icon = copied ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-crisp-rule px-3 text-crisp-small font-medium text-crisp-ink hover:border-crisp-ink ${TINT} ${RING}`}
    >
      <Icon aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
      <span aria-live="polite">{copied ? creativePage.copied : creativePage.copy}</span>
    </button>
  );
};

/**
 * The words to post with an advert, in full, in a box that scrolls. The
 * first paragraph is the opening (what shows above the advert before "see
 * more"), so it is set in ink and the rest in grey. The button copies all
 * of it. `tall` gives the box more room, in the lightbox.
 */
export const PostCopy = ({ text, tall = false, className = "" }: { text: string; tall?: boolean; className?: string }) => {
  const [opening, ...rest] = text.split("\n\n");
  return (
    <div className={`rounded-crisp-panel bg-crisp-band ${className}`}>
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <p className="text-crisp-small font-medium text-crisp-ink">{creativePage.post}</p>
        <CopyButton text={text} />
      </div>
      <div
        tabIndex={0}
        role="group"
        aria-label={creativePage.post}
        className={`mt-3 overflow-y-auto overscroll-contain px-4 pb-4 text-crisp-small leading-crisp-body ${RING} ${tall ? "max-h-80" : "h-40"}`}
      >
        <p className="text-crisp-ink">{opening}</p>
        {rest.map((para) => (
          <p key={para} className="mt-3 text-crisp-muted">
            {para}
          </p>
        ))}
      </div>
    </div>
  );
};

/** The opening of a post: its first paragraph. */
export const opening = (text: string) => text.split("\n\n")[0];
