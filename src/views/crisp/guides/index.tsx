import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { Guide, GuideBlock } from "@/data/content/crisp-guides";
import {
  guideBySlug,
  guideChrome,
  guides,
  guidesIntro,
  guidesMeta,
} from "@/data/content/crisp-guides";

import { AskCta } from "../ask";
import { DemoButton } from "../demo-button";
import { Container, Grid, ICON_STROKE, Sentences } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { EYEBROW } from "../stage";
import { Checklist } from "./checklist";
import { Contents } from "./contents";

/**
 * The guides (`/guides` and `/guides/[slug]`), built 23 Dec 2026. An article
 * is set for reading: one column of text at a comfortable measure, its
 * contents beside it on a wide screen, and one working part, the checklist.
 * Each carries the picture and the line of the advert on the same subject
 * (`/creative`), so a guide looks like the same company as the advert that
 * led to it. No dates are shown (Stephen).
 */
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const loose = (t: string) => t.replace(/\u00a0/g, " ");

/** `[words](/path)` in a guide's text becomes a link to another page. */
const Rich = ({ children }: { children: string }) => {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/[^)]*)\)/g;
  let last = 0;
  for (const m of children.matchAll(pattern)) {
    if (m.index > last) parts.push(children.slice(last, m.index));
    parts.push(
      <Link
        key={m.index}
        href={m[2]}
        className={`font-medium text-crisp-accent underline decoration-crisp-rule underline-offset-4 hover:decoration-crisp-accent ${tint} ${ring}`}
      >
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  parts.push(children.slice(last));
  return <>{parts}</>;
};

/**
 * The advert's picture on one of the adverts' grounds. Grey, the blue and
 * the black are mixed across the guides, and the cut-out sits left, centre
 * or right along the foot, so six in a row do not look like one picture
 * six times. On the blue and the black the words turn white.
 * `hero` is the big one at the top of a guide: it fills its half of the
 * box and carries the advert's own line.
 */
const GROUND = {
  band: {
    bg: "bg-crisp-band",
    setup: "text-crisp-muted",
    punch: "text-crisp-ink",
  },
  azure: {
    bg: "bg-crisp-accent",
    setup: "text-crisp-action-ink/75",
    punch: "text-crisp-action-ink",
  },
  night: {
    bg: "bg-crisp-night",
    setup: "text-crisp-ground/70",
    punch: "text-crisp-ground",
  },
} as const;
const PLACE = {
  right: "right-0",
  centre: "left-1/2 -translate-x-1/2",
  left: "left-0 -scale-x-100",
} as const;

/*
 * On a card the picture is cropped into, not set down in a corner (Stephen,
 * 23 Dec 2026: they were floating in their boxes). It fills the card's
 * width, is enlarged from its foot so it runs out of the top and the sides,
 * and is slid across so its subject, which is drawn in the right of the
 * artwork, sits in the middle. A `left` one is turned to face the other way.
 */
const CROP = {
  right: "origin-bottom scale-125 -translate-x-[9%]",
  centre: "origin-bottom scale-125 -translate-x-[9%]",
  left: "origin-bottom scale-y-125 -scale-x-125 translate-x-[9%]",
  /* Full width, no enlargement: only the empty top of the artwork is cut. */
  tall: "-translate-x-[6%] origin-bottom scale-105",
  /* As `tall`, slid further: the man in the river stands far to the right. */
  far: "-translate-x-[22%] origin-bottom scale-105",
} as const;

const Art = ({
  guide,
  hero = false,
  inset = false,
}: {
  guide: Guide;
  hero?: boolean;
  /** Inside a padded white card: a smaller corner, so the two sit true. */
  inset?: boolean;
}) => {
  const look = GROUND[guide.art.ground];
  return (
    <div
      className={`relative overflow-hidden ${look.bg} ${hero ? "flex aspect-square h-full w-full flex-col lg:aspect-auto lg:min-h-crisp-stage" : `aspect-[4/3] ${inset ? "rounded-crisp-card" : "rounded-crisp-stage"}`}`}
    >
      {hero ? (
        <p
          aria-hidden
          className={`relative z-10 max-w-crisp-measure-copy p-6 text-crisp-title leading-crisp-title tracking-crisp-title text-balance md:p-10 ${look.setup}`}
        >
          {loose(guide.line.setup)}{" "}
          <span className={look.punch}>{loose(guide.line.punch)}</span>
        </p>
      ) : null}
      {hero ? (
        /* The picture has the room under the line and no more (Stephen,
           24 Dec 2026: on a wide screen the man's head ran over the words).
           Each artwork is empty across its top (`head`), so it stands that
           much taller than the room and its subject still clears the line. */
        <div className="relative min-h-0 flex-1">
          <Image
            src={guide.art.src}
            alt=""
            width={1100}
            height={1100}
            sizes="(min-width: 64rem) 50vw, 100vw"
            priority
            style={{ height: `${100 / (1 - guide.art.head)}%` }}
            className={`absolute bottom-0 object-contain ${guide.art.big ? "w-4/5 lg:w-11/12" : "w-3/5 lg:w-2/3"} ${PLACE[guide.art.place]} ${guide.art.place === "centre" ? "object-bottom" : "object-bottom-right"}`}
          />
        </div>
      ) : (
        <Image
          src={guide.art.src}
          alt=""
          width={1100}
          height={1100}
          sizes="(min-width: 64rem) 33vw, 90vw"
          className={`absolute inset-0 size-full object-cover object-bottom ${guide.art.far ? CROP.far : guide.art.tall ? CROP.tall : CROP[guide.art.place]}`}
        />
      )}
    </div>
  );
};

const Block = ({ block }: { block: GuideBlock }) => {
  switch (block.kind) {
    case "p":
      return (
        <p>
          <Rich>{block.text}</Rich>
        </p>
      );
    case "list":
      return (
        <ul className="flex flex-col gap-3">
          {block.items.map((it) => (
            <li key={it} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <span
                aria-hidden
                className="mt-[0.6em] size-1.5 rounded-full bg-crisp-accent"
              />
              <span>
                <Rich>{it}</Rich>
              </span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="border-t border-crisp-rule">
          {block.items.map((it) => (
            <li key={it.lead} className="border-b border-crisp-rule py-4">
              <b className="block font-medium text-crisp-ink">{it.lead}</b>
              <span className="mt-1 block">{it.text}</span>
            </li>
          ))}
        </ol>
      );
    case "swap":
      return (
        <div className="overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface text-crisp-ui">
          <div
            aria-hidden
            className="grid grid-cols-2 border-b border-crisp-rule text-crisp-small font-medium max-sm:hidden"
          >
            <p className="bg-crisp-band px-5 py-3 text-crisp-muted">
              {loose(block.from)}
            </p>
            <p className="px-5 py-3 text-crisp-ink">{loose(block.to)}</p>
          </div>
          <ul>
            {block.rows.map((r) => (
              <li
                key={r.from}
                className="grid not-last:border-b not-last:border-crisp-rule sm:grid-cols-2"
              >
                <p className="bg-crisp-band px-5 py-3.5 text-crisp-muted">
                  <span className="text-crisp-label font-medium max-sm:mb-1 max-sm:block sm:sr-only">
                    {loose(block.from)}
                    <span className="sr-only">: </span>
                  </span>
                  {loose(r.from)}
                </p>
                <p className="px-5 py-3.5 font-medium text-crisp-ink">
                  <span className="text-crisp-label font-medium text-crisp-muted max-sm:mb-1 max-sm:block sm:sr-only">
                    {loose(block.to)}
                    <span className="sr-only">: </span>
                  </span>
                  {loose(r.to)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      );
    case "note":
      return (
        <p className="border-l-2 border-crisp-accent pl-5 text-crisp-ui leading-crisp-body text-crisp-ink">
          {block.text}
        </p>
      );
  }
};

/** One guide as a card: its picture, what it is about, its title. */
const Card = ({
  guide,
  wide = false,
  inset = false,
}: {
  guide: Guide;
  wide?: boolean;
  inset?: boolean;
}) => (
  <Link
    href={`${guidesMeta.path}/${guide.slug}`}
    className={`group flex h-full flex-col gap-5 ${wide ? "md:flex-row md:items-center md:gap-10" : ""} ${ring}`}
  >
    <div className={wide ? "md:w-1/2" : ""}>
      <Art guide={guide} inset={inset} />
    </div>
    {/* The link is pinned to the card's foot, so a row of cards ends level
        whatever the length of each title. */}
    <div className={`flex flex-1 flex-col ${wide ? "md:w-1/2" : ""}`}>
      <p className="text-crisp-small text-crisp-muted">
        {guide.topic} · {guide.minutes} {guidesIntro.read}
      </p>
      <h2
        className={`mt-3 leading-crisp-title tracking-crisp-title text-balance text-crisp-ink group-hover:text-crisp-accent ${wide ? "text-crisp-section" : "text-crisp-title"} ${tint}`}
      >
        {guide.title}
      </h2>
      <p className="mt-3 max-w-crisp-measure-copy text-crisp-ui leading-crisp-body text-crisp-muted">
        {guide.card}
      </p>
      <p
        className={`mt-auto inline-flex items-center gap-2 pt-4 text-crisp-button font-medium text-crisp-accent`}
      >
        {guidesIntro.open}
        <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
      </p>
    </div>
  </Link>
);

export const CrispGuidesView = () => {
  const [first, ...rest] = guides;
  return (
    <CrispShell current={guidesMeta.path}>
      <section
        aria-labelledby="guides-title"
        className="pt-16 pb-12 md:pt-24 md:pb-16"
      >
        <Container>
          <Reveal variant="fade">
            <p className={EYEBROW}>{guidesIntro.eyebrow}</p>
          </Reveal>
          <Reveal variant="up">
            <h1
              id="guides-title"
              className="mt-6 max-w-crisp-measure-head text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
            >
              <Sentences>{guidesIntro.lead}</Sentences>{" "}
              <span className="block text-crisp-accent">
                {guidesIntro.accent}
              </span>
            </h1>
          </Reveal>
          <Reveal variant="up" delay={100}>
            <p className="mt-8 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
              {guidesIntro.standfirst}
            </p>
          </Reveal>
        </Container>
      </section>
      <section aria-label={guidesIntro.listLabel} className="pb-20 md:pb-28">
        <Container>
          <Reveal variant="rise">
            <div className="border-t border-crisp-rule pt-10 md:pt-14">
              <Card guide={first} wide />
            </div>
          </Reveal>
          <ul className="mt-14 grid gap-x-crisp-gutter gap-y-14 border-t border-crisp-rule pt-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((g) => (
              <li key={g.slug}>
                <Card guide={g} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CloseBand {...guideChrome.close} />
    </CrispShell>
  );
};

export const CrispGuideView = ({ guide }: { guide: Guide }) => {
  const related = guide.related
    .map((slug) => guideBySlug(slug))
    .filter((g): g is Guide => Boolean(g));
  const contents = [
    ...guide.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: "checklist", label: guide.check.heading },
  ];
  return (
    <CrispShell current={guidesMeta.path}>
      <article>
        <header className="pt-10 pb-12 md:pt-14 md:pb-16">
          <Container>
            <Link
              href={guidesMeta.path}
              className={`inline-flex min-h-11 items-center gap-2 text-crisp-small font-medium text-crisp-muted hover:text-crisp-ink ${tint} ${ring}`}
            >
              <ArrowLeft
                aria-hidden
                strokeWidth={ICON_STROKE}
                className="size-4"
              />
              {guideChrome.back}
            </Link>
            {/* One bordered box holds the whole hero (Stephen, 23 Dec 2026):
                the words on the left, and the advert on the right, running to
                the box's own edge and as tall as the words need. */}
            <div className="mt-6 grid overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:grid-cols-2">
              <div className="flex flex-col justify-center p-6 md:p-10 lg:p-14">
                <p className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-crisp-accent-wash px-3 py-1 text-crisp-small font-medium text-crisp-accent">
                    {guide.topic}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-crisp-band px-3 py-1 text-crisp-small font-medium text-crisp-ink">
                    <Clock
                      aria-hidden
                      strokeWidth={ICON_STROKE}
                      className="size-4 text-crisp-muted"
                    />
                    {guide.minutes} {guidesIntro.read}
                  </span>
                </p>
                <h1 className="mt-6 text-crisp-head leading-crisp-display font-normal tracking-crisp-display text-balance text-crisp-ink">
                  {guide.title}
                </h1>
                <p className="mt-6 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
                  {guide.standfirst}
                </p>
              </div>
              <div className="border-t border-crisp-rule lg:border-t-0 lg:border-l">
                <Art guide={guide} hero />
              </div>
            </div>
          </Container>
        </header>

        <Container>
          <Grid className="gap-y-10 border-t border-crisp-rule pt-12 pb-20 md:pt-16 md:pb-28">
            <aside className="col-span-12 hidden lg:col-span-3 lg:block">
              <div className="sticky top-24">
                <Contents items={contents} />
              </div>
            </aside>

            <div className="col-span-12 lg:col-span-7 lg:col-start-5">
              <div className="flex max-w-crisp-measure-lead flex-col gap-14">
                {guide.sections.map((s) => (
                  <section
                    key={s.id}
                    id={s.id}
                    aria-labelledby={`${s.id}-title`}
                    className="scroll-mt-24"
                  >
                    <h2
                      id={`${s.id}-title`}
                      className="text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-balance text-crisp-ink"
                    >
                      {s.heading}
                    </h2>
                    <div className="mt-6 flex flex-col gap-5 text-crisp-body leading-crisp-body text-crisp-muted">
                      {s.blocks.map((b, i) => (
                        <Block key={`${s.id}-${i}`} block={b} />
                      ))}
                    </div>
                  </section>
                ))}

                <div id="checklist" className="scroll-mt-24">
                  <Checklist {...guide.check} />
                </div>

                <section
                  aria-labelledby="guide-aplify"
                  className="rounded-crisp-stage bg-crisp-band p-6 md:p-8"
                >
                  <h2
                    id="guide-aplify"
                    className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink"
                  >
                    {guideChrome.aplify}
                  </h2>
                  <p className="mt-4 text-crisp-body leading-crisp-body text-crisp-muted">
                    {guide.aplify.text}
                  </p>
                  <ul className="mt-4 flex flex-col">
                    {guide.aplify.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className={`inline-flex min-h-11 items-center gap-2 text-crisp-button font-medium text-crisp-accent hover:text-crisp-action-hover ${tint} ${ring}`}
                        >
                          {l.label}
                          <ArrowRight
                            aria-hidden
                            strokeWidth={ICON_STROKE}
                            className="size-4"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-crisp-rule pt-6">
                    <DemoButton>{guideChrome.close.cta}</DemoButton>
                    <AskCta question={guide.ask}>{guideChrome.ask}</AskCta>
                  </div>
                </section>
              </div>
            </div>
          </Grid>
        </Container>
      </article>

      {related.length ? (
        <section
          aria-labelledby="guide-related"
          className="bg-crisp-band py-20 md:py-28"
        >
          <Container>
            <h2
              id="guide-related"
              className="text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink"
            >
              {guideChrome.related}
            </h2>
            <ul className="mt-12 grid gap-x-crisp-gutter gap-y-12 sm:grid-cols-2">
              {related.map((g) => (
                <li
                  key={g.slug}
                  className="rounded-crisp-stage bg-crisp-surface p-5 md:p-6"
                >
                  <Card guide={g} inset />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
      <CloseBand {...guideChrome.close} />
    </CrispShell>
  );
};
