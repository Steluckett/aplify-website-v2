"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef } from "react";

import {
  type AdFormat,
  type Creative,
  adFormats,
  creativePage,
  deckName,
  exportName,
  videoName,
} from "@/data/content/crisp-creative";

import { ICON_STROKE } from "../primitives";
import { Ad } from "./ad";
import { DownloadLink, PostCopy, RING, TINT, deckShape } from "./parts";

/**
 * An advert opened large over the page: the advert as big as the window
 * allows, with its words, the copy button and its downloads beside it. A
 * carousel steps through its cards here with the arrows or the arrow keys.
 *
 * A native `<dialog>`, so Escape, focus and the page behind are the
 * browser's job. It arrives on a spring (hard rule 1). The dialog must NOT
 * carry the `crisp` class: that sets a white ground, which would cover the
 * dimmed page. It sits inside the page's own `.crisp` root and inherits the
 * tokens from there.
 */

export interface Opened {
  id: string;
  slide: number;
}

const ROUND = `flex size-10 shrink-0 items-center justify-center rounded-full border border-crisp-rule bg-crisp-surface text-crisp-ink hover:border-crisp-ink disabled:text-crisp-rule disabled:hover:border-crisp-rule ${TINT} ${RING}`;
/** How far the panel rises as it arrives, in pixels. */
const RISE = 16;

export const Lightbox = ({
  c,
  slide,
  format,
  moving,
  exported,
  onSlide,
  onClose,
}: {
  c: Creative | undefined;
  slide: number;
  format: AdFormat;
  moving: boolean;
  exported: ReadonlySet<string>;
  onSlide: (slide: number) => void;
  onClose: () => void;
}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = Boolean(useReducedMotion());
  const arrive = useSpring({ opacity: c ? 1 : 0, y: c ? 0 : RISE, immediate: reduced });

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (c && !el.open) el.showModal();
    if (!c && el.open) el.close();
  }, [c]);

  const deck = c?.type === "carousel" ? c : undefined;
  const shape = deck ? deckShape(format) : format;
  const total = deck?.slides.length ?? 1;
  const ad = c ? (c.type === "carousel" ? c.slides[slide] : c.ad) : undefined;
  const { width, height } = adFormats[shape];

  const keys = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (!deck) return;
    if (e.key === "ArrowRight" && slide < total - 1) onSlide(slide + 1);
    if (e.key === "ArrowLeft" && slide > 0) onSlide(slide - 1);
  };

  const files = c
    ? deck
      ? [
          { file: exportName(c.id, shape, slide, "jpg"), label: creativePage.downloadCard },
          { file: deckName(c.id, shape, "pdf"), label: creativePage.downloadPdf },
          { file: deckName(c.id, shape, "zip"), label: creativePage.downloadJpgs },
        ]
      : [
          { file: exportName(c.id, shape), label: creativePage.download },
          { file: videoName(c.id, shape), label: creativePage.downloadVideo },
        ]
    : [];

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onKeyDown={keys}
      onClick={(e) => (e.target === e.currentTarget ? onClose() : undefined)}
      aria-label={c?.title}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-4 backdrop:bg-crisp-ink/70 md:p-8"
    >
      {c && ad ? (
        <animated.div style={arrive} className="mx-auto flex h-full max-w-crisp flex-col overflow-hidden rounded-crisp-card bg-crisp-surface lg:flex-row">
          {/* The advert fits whatever room it is given, at its own shape. */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center bg-crisp-band p-4 md:p-8">
            <div className="grid h-full w-full place-items-center [container-type:size]">
              <div className="overflow-hidden rounded-crisp-small" style={{ width: `min(100cqw, calc(100cqh * ${width / height}))` }}>
                <Ad key={`${c.id}-${slide}`} ad={ad} usp={c.usp} format={shape} moving={moving} />
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-5 overflow-y-auto p-6 md:p-8 lg:w-md">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{c.title}</h2>
              <button type="button" onClick={onClose} aria-label={creativePage.close} className={ROUND}>
                <X aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
              </button>
            </div>
            <p className="text-crisp-ui leading-crisp-body text-crisp-muted">{c.brief}</p>
            {deck ? (
              <div className="flex items-center justify-between">
                <button type="button" onClick={() => onSlide(slide - 1)} disabled={slide === 0} aria-label={creativePage.previous} className={ROUND}>
                  <ArrowLeft aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
                </button>
                <p aria-live="polite" className="text-crisp-small text-crisp-muted tabular-nums">
                  {creativePage.card(slide + 1, total)}
                </p>
                <button type="button" onClick={() => onSlide(slide + 1)} disabled={slide === total - 1} aria-label={creativePage.next} className={ROUND}>
                  <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
                </button>
              </div>
            ) : null}
            <PostCopy text={c.post} tall />
            <ul className="flex flex-col gap-3 text-crisp-ui">
              {files
                .filter((f) => exported.has(f.file))
                .map((f) => (
                  <li key={f.file}>
                    <DownloadLink file={f.file} label={f.label} />
                  </li>
                ))}
            </ul>
          </div>
        </animated.div>
      ) : null}
    </dialog>
  );
};
