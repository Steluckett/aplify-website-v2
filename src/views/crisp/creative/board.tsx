"use client";

import { useState } from "react";

import {
  type AdFormat,
  type AudienceId,
  type MessageId,
  type UspId,
  creativeAudiences,
  creativeMessages,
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

import { Ad } from "./ad";
import { CarouselPhone } from "./carousel";
import { Lightbox, type Opened } from "./lightbox";
import { DownloadLink, PostCopy, RING, TINT } from "./parts";
import { Picker } from "./picker";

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
  c.type === "carousel"
    ? "carousel"
    : c.ad.kind === "product"
      ? "product"
      : "line";

const list = (words: readonly string[]) =>
  words.length > 1
    ? `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`
    : (words[0] ?? "");
/** "For recruiters and HR leaders: get more applications." */
const fitLine = (c: Creative) => {
  const who = list(
    creativeAudiences
      .filter((a) => c.audience.includes(a.id))
      .map((a) => a.short),
  );
  const what = list(
    creativeMessages
      .filter((m) => c.message.includes(m.id))
      .map((m) => m.short),
  );
  return `${creativePage.forLine} ${who}: ${what}.`;
};

const kindLine = (c: Creative) =>
  `${creativePage.kindLabel[kindOf(c)]}${c.series ? `, “${c.series}” series` : ""}`;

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
        <p className="mt-1 text-crisp-small leading-crisp-body text-crisp-muted">
          {c.brief}
        </p>
        <p className="mt-1 text-crisp-small leading-crisp-body text-crisp-ink">
          {fitLine(c)}
        </p>
        <PostCopy text={c.post} className="mt-4" />
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-crisp-small text-crisp-muted">
          <span>{kindLine(c)}</span>
          {/* Moving offers the film; still, the picture. */}
          {moving && exported.has(video) ? (
            <DownloadLink file={video} label={creativePage.downloadVideo} />
          ) : null}
          {moving && !exported.has(video) ? (
            <span>{creativePage.videoToCome}</span>
          ) : null}
          {!moving && exported.has(file) ? (
            <DownloadLink file={file} label={creativePage.download} />
          ) : null}
        </p>
      </figcaption>
    </figure>
  );
};

/**
 * One filter: its name, then the choices as plain words. The chosen one sits
 * on a soft tint, so three filters in a row read as one quiet line and not
 * three black blocks (Stephen, 24 Dec 2026).
 */
const Choice = <T extends string>({
  label,
  options,
  value,
  onChange,
  note,
}: {
  label: string;
  options: readonly {
    readonly id: T;
    readonly label: string;
    readonly hint?: string;
  }[];
  value: T;
  onChange: (id: T) => void;
  note?: string;
}) => (
  <div
    role="group"
    aria-label={label}
    className="flex max-w-full min-w-0 items-center gap-2 sm:gap-3"
  >
    <span aria-hidden className="text-crisp-small text-crisp-muted">
      {label}
    </span>
    <div className="flex min-w-0 items-center gap-0.5 overflow-x-auto sm:gap-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`flex h-8 items-center gap-1.5 rounded-full px-2 text-crisp-ui font-medium whitespace-nowrap sm:px-3 ${TINT} ${RING} ${value === o.id ? "bg-crisp-wash-strong text-crisp-ink" : "text-crisp-muted hover:text-crisp-ink"}`}
        >
          {o.label}
          {o.hint ? (
            <span className="hidden text-crisp-small font-normal tabular-nums opacity-70 sm:inline">
              {o.hint}
            </span>
          ) : null}
        </button>
      ))}
    </div>
    {note ? (
      <span className="text-crisp-small text-crisp-muted">{note}</span>
    ) : null}
  </div>
);

export const CreativeBoard = ({
  items,
  exported,
}: {
  items: readonly Creative[];
  exported: readonly string[];
}) => {
  const [format, setFormat] = useState<AdFormat>("square");
  const [kind, setKind] = useState<KindId>("all");
  const [motion, setMotion] = useState<MotionId>("still");
  const [opened, setOpened] = useState<Opened | null>(null);
  /* A story is a reel: it always moves (Stephen, 23 Dec 2026). */
  const moving = motion === "moving" || format === "story";
  const files = new Set(exported);
  /* The brief: nothing ticked in a list means no limit from it. */
  const [parts, setParts] = useState<UspId[]>([]);
  const [who, setWho] = useState<AudienceId[]>([]);
  const [say, setSay] = useState<MessageId[]>([]);
  const fits = (c: Creative, p = parts, w = who, s = say) =>
    (p.length === 0 || p.includes(c.usp)) &&
    (w.length === 0 || c.audience.some((a) => w.includes(a))) &&
    (s.length === 0 || c.message.some((m) => s.includes(m)));
  const shown = items.filter(
    (c) => fits(c) && (kind === "all" || kindOf(c) === kind),
  );
  const briefed = parts.length + who.length + say.length > 0;
  /* Each list counts what it would leave, given the other two. */
  const count = (test: (c: Creative) => boolean) => items.filter(test).length;
  const clear = () => {
    setParts([]);
    setWho([]);
    setSay([]);
  };
  const open = opened ? items.find((c) => c.id === opened.id) : undefined;

  return (
    <>
      <div className="top-0 z-10 -mx-crisp-margin border-y border-crisp-rule bg-crisp-veil px-crisp-margin backdrop-blur md:sticky">
        {/* The brief, as a sentence: what to post about, who for, to say what. */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-4 text-crisp-body text-crisp-ink">
          <span>{creativePage.brief.about}</span>
          <Picker
            label={creativePage.parts}
            none={creativePage.anyPart}
            value={parts}
            onChange={setParts}
            options={creativeUsps.map((u) => ({
              id: u.id,
              label: u.name,
              note: u.note,
              count: count((c) => fits(c, [u.id])),
            }))}
          />
          <span>{creativePage.brief.who}</span>
          <Picker
            label={creativePage.audience}
            none={creativePage.anyone}
            value={who}
            onChange={setWho}
            options={creativeAudiences.map((x) => ({
              id: x.id,
              label: x.label,
              note: x.note,
              count: count((c) => fits(c, parts, [x.id])),
            }))}
          />
          <span>{creativePage.brief.say}</span>
          <Picker
            label={creativePage.message}
            none={creativePage.anything}
            value={say}
            onChange={setSay}
            options={creativeMessages.map((x) => ({
              id: x.id,
              label: x.label,
              count: count((c) => fits(c, parts, who, [x.id])),
            }))}
          />
          <p className="ml-auto flex items-center gap-4 text-crisp-small text-crisp-muted tabular-nums">
            <span aria-live="polite">
              {creativePage.showing(shown.length, items.length)}
            </span>
            {briefed ? (
              <button
                type="button"
                onClick={clear}
                className={`font-medium text-crisp-ink underline decoration-crisp-rule underline-offset-4 hover:decoration-crisp-ink ${TINT} ${RING}`}
              >
                {creativePage.clear}
              </button>
            ) : null}
          </p>
        </div>
        {/* How to look at them. */}
        <div className="flex flex-wrap items-center gap-x-10 gap-y-2 border-t border-crisp-rule py-2">
          <Choice
            label={creativePage.shape}
            value={format}
            onChange={setFormat}
            options={adFormatIds.map((id) => ({
              id,
              label: adFormats[id].label,
              hint: adFormats[id].ratio,
            }))}
          />
          <Choice
            label={creativePage.show}
            value={kind}
            onChange={setKind}
            options={creativePage.kinds}
          />
          <Choice
            label={creativePage.motion}
            value={moving ? "moving" : "still"}
            onChange={setMotion}
            options={creativePage.motions}
            note={format === "story" ? creativePage.storyMoves : undefined}
          />
        </div>
      </div>

      {shown.length ? null : (
        <p className="py-20 text-crisp-body text-crisp-muted">
          {creativePage.nothing}
        </p>
      )}

      {creativeUsps.map((usp) => {
        const mine = shown.filter((c) => c.usp === usp.id);
        const statics = mine.filter((c) => c.type === "static");
        const decks = mine.filter((c) => c.type === "carousel");
        /* A part with nothing that fits steps aside. */
        if (!mine.length) return null;
        return (
          <section
            key={usp.id}
            id={usp.id}
            aria-labelledby={`${usp.id}-heading`}
            className="scroll-mt-28 border-b border-crisp-rule py-14 md:py-20"
          >
            <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2
                id={`${usp.id}-heading`}
                className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink"
              >
                {usp.name}
              </h2>
              <p className="text-crisp-small text-crisp-muted tabular-nums">
                {creativePage.count(mine.length)}
              </p>
            </header>
            <p className="mt-3 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
              {usp.note}
            </p>
            {statics.length ? (
              <div
                className={`mt-10 grid gap-x-crisp-gutter gap-y-14 ${COLUMNS[format]}`}
              >
                {statics.map((c) => (
                  <Static
                    key={c.id}
                    c={c}
                    format={format}
                    moving={moving}
                    exported={files}
                    onOpen={() => setOpened({ id: c.id, slide: 0 })}
                  />
                ))}
              </div>
            ) : null}
            {/* Carousels sit two up, each in its own phone. */}
            {decks.length ? (
              <div className="mt-14 grid gap-x-crisp-gutter gap-y-14 lg:grid-cols-2">
                {decks.map((c) => (
                  <CarouselPhone
                    key={c.id}
                    c={c}
                    format={format}
                    exported={files}
                    note={`${kindLine(c)}. ${fitLine(c)}`}
                    onOpen={(slide) => setOpened({ id: c.id, slide })}
                  />
                ))}
              </div>
            ) : null}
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
