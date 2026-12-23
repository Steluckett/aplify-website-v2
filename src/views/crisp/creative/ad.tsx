"use client";

import { ArrowRight, Search } from "lucide-react";
import Image from "next/image";

import {
  type AdFormat,
  type AdGround,
  type AdSpec,
  type ImageAd,
  type LineAd,
  type ProductAd,
  type SwapAd,
  type UspId,
  adText,
  creativeUsps,
} from "@/data/content/crisp-creative";

import { ICON_STROKE } from "../primitives";
import { BeatProvider, Caret, Rise, useCycle, usePlay } from "./motion";
import { AdScene, SCENE_BEATS, type Tall } from "./scenes";

/**
 * One social advert, drawn from its data (`data/content/crisp-creative`).
 *
 * The same component is the thumbnail in the library and the 1080px export:
 * the advert is a size container and everything in it is in advert units
 * (`crisp.css`, ADS), so it only ever needs a width and a shape. To anything
 * reading the page it is one image with its words as the label.
 *
 * Four drawings:
 *   line      a statement at the foot of the card, the wordmark at the top.
 *             Set-up sentences in the quieter tone, the last in full. It
 *             can carry a search box above it, typing what people really
 *             look for.
 *   product   headline and one line, then a piece of drawn product that runs
 *             off the foot. Beside the copy on a landscape card.
 *   swap      one field of a job: how it arrived, small and in mono, and how
 *             people see it, large. A carousel card.
 *   image     a one-liner with a generated picture: a cut-out in the corner
 *             on a flat ground, a photograph filling the foot, or a
 *             photograph as the whole card with the words on a blurred panel.
 *
 * `moving` plays the advert in: each piece arrives on its own beat
 * (`motion.tsx`), it holds complete, and starts again. Still is the same
 * advert with every beat at once, which is also what gets exported.
 *
 * A story keeps its words clear of the top and bottom of the screen, where
 * Instagram and Facebook put their own controls.
 */

const ASPECT: Record<AdFormat, string> = {
  square: "aspect-square",
  portrait: "aspect-4/5",
  story: "aspect-9/16",
  landscape: "aspect-300/157",
};

/** The card's own margin, and a story's safe areas. */
const PAD: Record<AdFormat, string> = {
  square: "p-18",
  portrait: "p-18",
  story: "px-18 pt-64 pb-84",
  landscape: "p-16",
};

const TONE: Record<AdGround, { bg: string; quiet: string; full: string; logo: "dark" | "light"; caret: boolean; field: string; cta: string }> = {
  white: { bg: "bg-crisp-surface", quiet: "text-crisp-muted", full: "text-crisp-ink", logo: "dark", caret: true, field: "bg-crisp-wash", cta: "bg-crisp-accent text-crisp-action-ink" },
  band: { bg: "bg-crisp-band", quiet: "text-crisp-muted", full: "text-crisp-ink", logo: "dark", caret: true, field: "bg-crisp-surface", cta: "bg-crisp-accent text-crisp-action-ink" },
  azure: {
    bg: "bg-crisp-accent",
    quiet: "text-crisp-action-ink/75",
    full: "text-crisp-action-ink",
    logo: "light",
    caret: false,
    field: "bg-crisp-action-ink/15",
    cta: "bg-crisp-surface text-crisp-ink",
  },
  night: {
    bg: "bg-crisp-night",
    quiet: "text-crisp-action-ink/60",
    full: "text-crisp-action-ink",
    logo: "light",
    caret: true,
    field: "bg-crisp-action-ink/10",
    cta: "bg-crisp-accent text-crisp-action-ink",
  },
};

const TALL: Record<AdFormat, Tall> = { square: 0, landscape: 0, portrait: 1, story: 2 };

const DISPLAY = "leading-crisp-display tracking-crisp-display";
const SUB = "text-ad-sub leading-crisp-title tracking-crisp-title";
/** The sign-off is a size down from a sub-line, so it stays on fewer lines. */
const SIGN = "text-ad-ui leading-crisp-title tracking-crisp-body text-balance";

/**
 * NO WIDOWS (Stephen, 23 Dec 2026: never "it." alone on a last line). Every
 * line of words in an advert passes through this. It ties the last two
 * words together with a non-breaking space, and the last three when the
 * final word is three letters or fewer, so the least a last line can hold
 * is a real pair of words. Headlines are balanced as well.
 */
const tie = (text: string) => {
  const words = text.split(" ");
  const short = (words.at(-1) ?? "").replace(/[^\p{L}\p{N}]/gu, "").length <= 3;
  const keep = short ? 3 : 2;
  if (words.length <= keep) return words.join("\u00a0");
  return `${words.slice(0, -keep).join(" ")} ${words.slice(-keep).join("\u00a0")}`;
};

const Wordmark = ({ tone }: { tone: "dark" | "light" }) => (
  <Image src={`/aplify-${tone}.svg`} alt="" width={96} height={24} unoptimized className="h-11 w-auto self-start" />
);

/** The sentences of a one-liner, each arriving on its own beat from `from`. */
const Lines = ({
  ad,
  from,
  caret,
  wrap = "text-balance",
  gap = 0,
}: {
  ad: LineAd | ImageAd;
  from: number;
  caret: boolean;
  /** Beats left empty between the set-up and the punch line, for pictures that arrive in between. */
  gap?: number;
  /** Balanced by default. A narrow column reads better merely tidy: balancing it makes very short lines. */
  wrap?: "text-balance" | "text-pretty";
}) => {
  const t = TONE[ad.ground];
  const setup = ad.setup ?? [];
  const last = ad.punch.length - 1;
  return (
    <>
      {setup.map((s, i) => (
        <Rise key={s} at={from + i} className={`${wrap} ${t.quiet}`}>
          {tie(s)}
        </Rise>
      ))}
      {ad.punch.map((s, i) => (
        <Rise key={s} at={from + setup.length + gap + i} className={`${wrap} ${t.full}`}>
          {tie(s)}
          {i === last && caret ? <Caret /> : null}
        </Rise>
      ))}
    </>
  );
};
const lineCount = (ad: LineAd | ImageAd) => (ad.setup?.length ?? 0) + ad.punch.length;

/** The sign-off: the product's name, then its endline. */
const Sign = ({ ad, usp, at, className = "" }: { ad: LineAd | ImageAd; usp: UspId; at: number; className?: string }) => {
  const t = TONE[ad.ground];
  const sign = creativeUsps.find((u) => u.id === usp);
  return sign ? (
    <Rise at={at} className={`${SIGN} ${t.quiet} ${className}`}>
      <span className={`font-medium ${t.full}`}>{sign.brand}</span> {tie(sign.endline)}
    </Rise>
  ) : null;
};

/**
 * The call to action: a button drawn in the advert, saying what a click
 * gets you. Not every advert has one (the platforms put their own under an
 * advert), but a button in the picture is something to press.
 */
const Cta = ({ ad, at, className = "" }: { ad: LineAd | ImageAd; at: number; className?: string }) =>
  ad.cta ? (
    <Rise at={at} className={className}>
      <span className={`inline-flex h-22 items-center gap-4 rounded-full px-10 text-ad-ui-lg font-medium whitespace-nowrap ${TONE[ad.ground].cta}`}>
        {ad.cta}
        <ArrowRight strokeWidth={ICON_STROKE} className="size-9" />
      </span>
    </Rise>
  ) : null;
/** How many beats an advert's call to action takes: one, or none. */
const ctaBeats = (ad: LineAd | ImageAd) => (ad.cta ? 1 : 0);

/** How large a one-liner is set, by how much there is of it. */
const lineSize = (ad: LineAd, format: AdFormat) => {
  const length = adText(ad).length;
  /* A landscape card is nearly two squares wide, so it holds more a line. */
  if (format === "landscape") return length <= 120 ? "text-ad-display" : "text-ad-long";
  const roomy = format === "story" || format === "portrait";
  if (length <= 75) return "text-ad-display";
  if (length <= (roomy ? 150 : 110)) return "text-ad-long";
  return roomy ? "text-ad-long" : "text-ad-head";
};

/** The search box over a one-liner, typing one real search after another. */
const SearchBox = ({ ad, at }: { ad: LineAd; at: number }) => {
  const t = TONE[ad.ground];
  const typed = useCycle(ad.search ?? [], at);
  return (
    <Rise at={at} className={`mb-12 flex min-h-24 items-center gap-5 rounded-full px-9 text-ad-ui-lg ${t.field} ${t.full}`}>
      <Search strokeWidth={ICON_STROKE} className={`size-10 shrink-0 ${t.quiet}`} />
      <span className="truncate">{typed}</span>
    </Rise>
  );
};

const Line = ({ ad, usp, format }: { ad: LineAd; usp: UspId; format: AdFormat }) => {
  const t = TONE[ad.ground];
  const from = ad.search ? 2 : 1;
  return (
    <div className={`absolute inset-0 flex flex-col ${PAD[format]} ${t.bg}`}>
      <Wordmark tone={t.logo} />
      <div className="mt-auto">
        {ad.search ? <SearchBox ad={ad} at={1} /> : null}
        <div className={`${lineSize(ad, format)} ${DISPLAY}`}>
          <Lines ad={ad} from={from} caret={t.caret} />
        </div>
        <Cta ad={ad} at={from + lineCount(ad)} className="mt-10" />
        {ad.bare ? null : <Sign ad={ad} usp={usp} at={from + lineCount(ad) + ctaBeats(ad)} className="mt-10" />}
      </div>
    </div>
  );
};

const Product = ({ ad, format }: { ad: ProductAd; format: AdFormat }) => {
  const t = TONE[ad.ground];
  const wide = format === "landscape";
  return (
    <div className={`absolute inset-0 flex ${wide ? "gap-16" : "flex-col"} ${PAD[format]} ${t.bg}`}>
      {/* On a landscape card the copy sits at the foot of its column, as a
          one-liner's does, with the product beside it. */}
      <div className={`flex flex-col ${wide ? "w-5/12 shrink-0" : ""}`}>
        <Wordmark tone={t.logo} />
        <Rise at={1} className={`text-ad-head text-balance ${DISPLAY} ${t.full} ${wide ? "mt-auto" : "mt-12"}`}>
          {tie(ad.headline)}
        </Rise>
        <Rise at={2} className={`mt-6 text-balance ${SUB} ${t.quiet}`}>
          {tie(ad.sub)}
        </Rise>
      </div>
      {/* The drawn product: a white card that runs off the foot. Its
          content grows with the card (`tall`), so it always does. */}
      <Rise at={3} className={`min-h-0 flex-1 ${wide ? "-mb-16" : "mt-12 -mb-84"}`}>
        <div className="h-full overflow-hidden rounded-t-ad-card bg-crisp-surface">
          <AdScene id={ad.scene} tall={TALL[format]} />
        </div>
      </Rise>
    </div>
  );
};

/**
 * A one-liner with a picture (see `ImageAd`). The words sit at the top,
 * under the wordmark, so the picture can have the foot of the card.
 */
/** A card is a third of the page at most in the library, and the whole window when it is exported. */
const SIZES = "(min-width: 80rem) 33vw, 100vw";
const CUTOUT: Record<AdFormat, string> = {
  square: "size-240",
  portrait: "size-270",
  story: "size-270",
  landscape: "size-270",
};

/**
 * Several cut-outs arriving in turn (`fit: "collage"`): the set-up line,
 * then each small piece, then the large one, then the punch line. Where
 * each sits, by shape: the small ones on the left, the large one on the
 * right, under the words (beside them on a landscape card).
 */
const COLLAGE: Record<AdFormat, { main: string; pieces: readonly string[] }> = {
  square: { main: "right-2 bottom-0 size-150", pieces: ["left-12 bottom-10 size-64 -rotate-6", "left-80 bottom-24 size-60 rotate-6"] },
  portrait: { main: "right-2 bottom-0 size-180", pieces: ["left-12 bottom-12 size-80 -rotate-6", "left-20 bottom-104 size-72 rotate-6"] },
  story: { main: "right-0 bottom-84 size-210", pieces: ["left-10 bottom-90 size-76 -rotate-6", "left-16 bottom-176 size-72 rotate-6"] },
  landscape: { main: "right-4 bottom-0 size-200", pieces: ["right-196 bottom-6 size-88 -rotate-6", "right-190 bottom-104 size-80 rotate-6"] },
};

const Collage = ({ ad, usp, format }: { ad: ImageAd; usp: UspId; format: AdFormat }) => {
  const t = TONE[ad.ground];
  const sign = creativeUsps.find((u) => u.id === usp);
  const wide = format === "landscape";
  const setup = ad.setup?.length ?? 0;
  const pieces = ad.image.pieces ?? [];
  const place = COLLAGE[format];
  const pad = wide ? "p-16" : format === "story" ? "px-18 pt-64" : "p-18";
  return (
    <div className={`absolute inset-0 ${t.bg}`}>
      {pieces.map((src, i) => (
        <Rise key={src} at={2 + setup + i} className={`absolute ${place.pieces[i % place.pieces.length]}`}>
          <Image src={src} alt="" fill sizes={SIZES} className="object-contain" />
        </Rise>
      ))}
      <Rise at={2 + setup + pieces.length} className={`absolute ${place.main}`}>
        <Image src={ad.image.src} alt="" fill sizes={SIZES} className="object-contain object-bottom" />
      </Rise>
      <div className={`relative flex flex-col ${pad} ${wide ? "w-1/2" : ""}`}>
        <div className="flex items-center justify-between gap-8">
          <Wordmark tone={t.logo} />
          {sign && !wide ? <span className={`${SUB} font-medium ${t.full}`}>{sign.brand.replace(/\.$/, "")}</span> : null}
        </div>
        <div className={`mt-12 text-ad-head ${DISPLAY}`}>
          <Lines ad={ad} from={2} caret={false} gap={pieces.length + 1} />
        </div>
        <Cta ad={ad} at={3 + lineCount(ad) + pieces.length} className="mt-10" />
      </div>
    </div>
  );
};

/** On a square card with a long line, the cut-out gives the words more room. */
const CUTOUT_SMALL = "size-190";

/** The same on a 4:5 card: a size down, for the pictures marked `small`. */
const CUTOUT_SMALL_PORTRAIT = "size-220";
const cutoutSize = (ad: ImageAd, format: AdFormat, long: boolean) => {
  if (format === "square" && (long || ad.image.small)) return CUTOUT_SMALL;
  if (format === "portrait" && ad.image.small) return CUTOUT_SMALL_PORTRAIT;
  return CUTOUT[format];
};

/**
 * A photograph as the whole card (`fit: "cover"`). The words sit on one
 * frosted panel down the left, over the quiet half of the picture. A story
 * is too narrow for that, so there the panel goes across the top and the
 * picture is set lower, fading up into black behind it. Type is always
 * white, whatever the advert's ground.
 */
const Cover = ({ ad, usp, format }: { ad: ImageAd; usp: UspId; format: AdFormat }) => {
  const story = format === "story";
  const lines = lineCount(ad);
  const over = { ...ad, ground: "night" as const };
  /* The panel is half a card wide, so the words are set a size down to hold a sentence to two lines. */
  const size = story ? "text-ad-head" : "text-ad-question";
  const nudge = ad.image.nudge ?? 0;
  return (
    <div className="absolute inset-0 bg-crisp-night">
      {/* `nudge` slides the picture right by that share of the card, off
          the edge, where the person would otherwise sit under the panel.
          Its left edge fades into the black behind. */}
      <Rise
        at={1}
        className={`absolute bottom-0 ${story ? "inset-x-0 top-1/4" : "top-0"}`}
        style={story ? undefined : { left: `${nudge}%`, right: `-${nudge}%` }}
      >
        <Image
          src={ad.image.src}
          alt=""
          fill
          sizes={SIZES}
          className={`object-cover ${story ? "mask-t-from-80%" : nudge ? "mask-l-from-85%" : ""}`}
          style={{ objectPosition: ad.image.focusIn?.[format] ?? ad.image.focus }}
        />
      </Rise>
      <div className={`relative flex h-full ${story ? "flex-col px-10 pt-56" : "p-10"}`}>
        <div className={`ad-frost flex flex-col rounded-ad-card p-10 ${story ? "" : "w-1/2"}`}>
          <Wordmark tone="light" />
          <div className={`${size} ${DISPLAY} ${story ? "mt-10" : "mt-auto"}`}>
            <Lines ad={over} from={2} caret={false} />
          </div>
          <Cta ad={over} at={2 + lines} className="mt-10" />
          <Sign ad={over} usp={usp} at={2 + lines + ctaBeats(ad)} className="mt-10" />
        </div>
      </div>
    </div>
  );
};

const Picture = ({ ad, usp, format }: { ad: ImageAd; usp: UspId; format: AdFormat }) => {
  const t = TONE[ad.ground];
  const cut = ad.image.fit === "cutout";
  const tall = format === "portrait" || format === "story";
  /* A photograph stands beside the words unless the card is tall; a
     cut-out only does on a landscape card. */
  const beside = format === "landscape" || (!cut && !tall);
  const long = adText(ad).length > 120;
  /* Tall cards have room for the bigger size; a 4:5 card with a long line does not, a story always does. */
  const size = adText(ad).length <= 80 || format === "story" || (tall && !long) ? "text-ad-head" : "text-ad-question";
  const pad = format === "landscape" ? "p-16" : format === "story" ? "px-18 pt-64 pb-12" : "p-18";
  const lines = lineCount(ad);
  const sign = creativeUsps.find((u) => u.id === usp);
  return (
    <div className={`absolute inset-0 flex ${beside ? "" : "flex-col"} ${t.bg}`}>
      <div className={`relative z-10 flex flex-col ${pad} ${beside ? "w-1/2 shrink-0" : ""}`}>
        {/* A cut-out has the foot of the card, so the product's name goes
            up beside the wordmark and there is no line under the words. */}
        <div className="flex items-center justify-between gap-8">
          <Wordmark tone={t.logo} />
          {cut && sign ? <span className={`${SUB} font-medium ${t.full}`}>{sign.brand.replace(/\.$/, "")}</span> : null}
        </div>
        <div className={`mt-12 ${size} ${DISPLAY}`}>
          <Lines ad={ad} from={2} caret={false} />
        </div>
        <Cta ad={ad} at={2 + lines} className="mt-10" />
        {cut ? null : <Sign ad={ad} usp={usp} at={2 + lines + ctaBeats(ad)} className={beside ? "mt-auto" : "mt-8"} />}
      </div>
      {/* The picture arrives first, so the words land on something. */}
      {cut ? (
        <Rise at={1} className={`absolute right-0 bottom-0 ${cutoutSize(ad, format, long)}`}>
          <Image src={ad.image.src} alt="" fill sizes={SIZES} className="object-contain" />
        </Rise>
      ) : (
        <Rise at={1} className="relative min-h-0 flex-1">
          <Image src={ad.image.src} alt="" fill sizes={SIZES} className="object-cover" style={{ objectPosition: ad.image.focus }} />
        </Rise>
      )}
    </div>
  );
};

const Swap = ({ ad, format }: { ad: SwapAd; format: AdFormat }) => (
  <div className={`absolute inset-0 flex flex-col bg-crisp-surface ${PAD[format]}`}>
    <Wordmark tone="dark" />
    <div className="mt-auto">
      <Rise at={1} className="text-ad-sub text-crisp-muted">
        {ad.field}
      </Rise>
      <Rise at={2} className="mt-8 rounded-ad-small bg-crisp-band px-8 py-6 font-mono text-ad-ui-lg break-words text-crisp-muted">
        {ad.raw}
      </Rise>
      <Rise at={4} className={`mt-10 text-ad-display text-balance text-crisp-ink ${DISPLAY}`}>
        {ad.clean}
        <Caret />
      </Rise>
    </div>
  </div>
);

/** How many beats each kind of advert plays through before it holds. */
const beatsOf = (ad: AdSpec) => {
  if (ad.kind === "product") return SCENE_BEATS;
  if (ad.kind === "swap") return 5;
  const pieces = ad.kind === "image" ? (ad.image.pieces?.length ?? 0) + (ad.image.fit === "collage" ? 1 : 0) : 0;
  return lineCount(ad) + ctaBeats(ad) + pieces + (ad.kind === "line" && !ad.search ? 2 : 3);
};

export const Ad = ({
  ad,
  usp,
  format,
  moving = false,
  className = "",
}: {
  ad: AdSpec;
  usp: UspId;
  format: AdFormat;
  /** Plays the advert in, on a loop, while it is on screen. */
  moving?: boolean;
  className?: string;
}) => {
  const { ref, beat } = usePlay(moving, beatsOf(ad));
  return (
    <div
      ref={ref}
      role="img"
      aria-label={adText(ad)}
      /* Which beat it is on, for the video export, which waits for a loop to start. */
      data-beat={moving ? beat : undefined}
      className={`ad relative w-full overflow-hidden text-left ${ASPECT[format]} ${className}`}
    >
      <BeatProvider value={beat}>
        {ad.kind === "line" ? <Line ad={ad} usp={usp} format={format} /> : null}
        {ad.kind === "product" ? <Product ad={ad} format={format} /> : null}
        {ad.kind === "swap" ? <Swap ad={ad} format={format} /> : null}
        {ad.kind === "image" && (ad.image.fit === "cutout" || ad.image.fit === "photo") ? <Picture ad={ad} usp={usp} format={format} /> : null}
        {ad.kind === "image" && ad.image.fit === "collage" ? <Collage ad={ad} usp={usp} format={format} /> : null}
        {ad.kind === "image" && ad.image.fit === "cover" ? <Cover ad={ad} usp={usp} format={format} /> : null}
      </BeatProvider>
    </div>
  );
};
