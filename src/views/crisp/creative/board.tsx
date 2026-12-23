"use client";

import { useState } from "react";

import {
  type AdFormat,
  type Creative,
  type KindId,
  type MotionId,
  type StaticCreative,
  adFormatIds,
  adFormats,
  creativePage,
  creativeUsps,
  exportName,
  videoName,
} from "@/data/content/crisp-creative";

import { Segments } from "../ui";
import { Ad } from "./ad";
import { CarouselPhone } from "./carousel";
import { Lightbox, type Opened } from "./lightbox";
import { DownloadLink, PostCopy, RING } from "./parts";

/**
 * The working part of the creative library: the two controls (which shape,
 * which kind) and the adverts they choose between, a section for each part
 * of Aplify. Changing the shape redraws every advert in it, because an
 * advert is drawn from data and not stored as a picture.
 *
 * Clicking an advert opens it large over the page (`Lightbox`), with its
 * words and its downloads. `exported` is the list of files
 * `scripts/export-creative.mjs` has written; a download is only offered
 * when its file is there.
 */

/** How many adverts sit in a row, by shape: a story is narrow, a landscape wide. */
const COLUMNS: Record<AdFormat, string> = {
  square: "sm:grid-cols-2 xl:grid-cols-3",
  portrait: "sm:grid-cols-2 xl:grid-cols-3",
  story: "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4",
  landscape: "lg:grid-cols-2",
};

const kindOf = (c: Creative): Exclude<KindId, "all"> =>
  c.type === "carousel" ? "carousel" : c.ad.kind === "product" ? "product" : "line";

const kindLine = (c: Creative) => `${creativePage.kindLabel[kindOf(c)]}${c.series ? `, “${c.series}” series` : ""}`;

const Static = ({
  c,
  format,
  moving,
  exported,
  onOpen,
}: {
  c: StaticCreative;
  format: AdFormat;
  moving: boolean;
  exported: ReadonlySet<string>;
  onOpen: () => void;
}) => {
  const file = exportName(c.id, format);
  const video = videoName(c.id, format);
  return (
    <figure>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${creativePage.open}: ${c.title}`}
        className={`block w-full cursor-zoom-in overflow-hidden rounded-crisp-panel border border-crisp-rule ${RING}`}
      >
        <Ad ad={c.ad} usp={c.usp} format={format} moving={moving} />
      </button>
      <figcaption className="mt-4">
        <p className="text-crisp-ui font-medium text-crisp-ink">{c.title}</p>
        <p className="mt-1 text-crisp-small leading-crisp-body text-crisp-muted">{c.brief}</p>
        <PostCopy text={c.post} className="mt-4" />
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-crisp-small text-crisp-muted">
          <span>{kindLine(c)}</span>
          {/* Moving offers the film; still, the picture. */}
          {moving && exported.has(video) ? <DownloadLink file={video} label={creativePage.downloadVideo} /> : null}
          {moving && !exported.has(video) ? <span>{creativePage.videoToCome}</span> : null}
          {!moving && exported.has(file) ? <DownloadLink file={file} label={creativePage.download} /> : null}
        </p>
      </figcaption>
    </figure>
  );
};

export const CreativeBoard = ({ items, exported }: { items: readonly Creative[]; exported: readonly string[] }) => {
  const [format, setFormat] = useState<AdFormat>("square");
  const [kind, setKind] = useState<KindId>("all");
  const [motion, setMotion] = useState<MotionId>("still");
  const [opened, setOpened] = useState<Opened | null>(null);
  /* A story is a reel: it always moves (Stephen, 23 Dec 2026). */
  const moving = motion === "moving" || format === "story";
  const files = new Set(exported);
  const shown = items.filter((c) => kind === "all" || kindOf(c) === kind);
  const open = opened ? items.find((c) => c.id === opened.id) : undefined;

  return (
    <>
      <div className="top-0 z-10 -mx-crisp-margin flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-crisp-rule bg-crisp-veil px-crisp-margin py-4 backdrop-blur md:sticky">
        <Segments
          label={creativePage.shape}
          value={format}
          onChange={setFormat}
          options={adFormatIds.map((id) => ({ id, label: `${adFormats[id].label} ${adFormats[id].ratio}` }))}
        />
        <Segments label={creativePage.show} value={kind} onChange={setKind} options={creativePage.kinds} />
        <Segments label={creativePage.motion} value={moving ? "moving" : "still"} onChange={setMotion} options={creativePage.motions} />
        {format === "story" ? <p className="text-crisp-small text-crisp-muted">{creativePage.storyMoves}</p> : null}
      </div>

      {creativeUsps.map((usp) => {
        const mine = shown.filter((c) => c.usp === usp.id);
        const statics = mine.filter((c) => c.type === "static");
        const decks = mine.filter((c) => c.type === "carousel");
        return (
          <section key={usp.id} id={usp.id} aria-labelledby={`${usp.id}-heading`} className="scroll-mt-28 border-b border-crisp-rule py-14 md:py-20">
            <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 id={`${usp.id}-heading`} className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">
                {usp.name}
              </h2>
              <p className="text-crisp-small text-crisp-muted tabular-nums">{creativePage.count(mine.length)}</p>
            </header>
            <p className="mt-3 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">{usp.note}</p>
            {statics.length ? (
              <div className={`mt-10 grid gap-x-crisp-gutter gap-y-14 ${COLUMNS[format]}`}>
                {statics.map((c) => (
                  <Static key={c.id} c={c} format={format} moving={moving} exported={files} onOpen={() => setOpened({ id: c.id, slide: 0 })} />
                ))}
              </div>
            ) : null}
            {/* Carousels sit two up, each in its own phone. */}
            {decks.length ? (
              <div className="mt-14 grid gap-x-crisp-gutter gap-y-14 lg:grid-cols-2">
                {decks.map((c) => (
                  <CarouselPhone key={c.id} c={c} format={format} exported={files} note={kindLine(c)} onOpen={(slide) => setOpened({ id: c.id, slide })} />
                ))}
              </div>
            ) : null}
            {mine.length ? null : <p className="mt-10 text-crisp-ui text-crisp-muted">{creativePage.none}</p>}
          </section>
        );
      })}

      <Lightbox
        c={open}
        slide={opened?.slide ?? 0}
        format={format}
        moving={moving}
        exported={files}
        onSlide={(slide) => setOpened((o) => (o ? { ...o, slide } : o))}
        onClose={() => setOpened(null)}
      />
    </>
  );
};
