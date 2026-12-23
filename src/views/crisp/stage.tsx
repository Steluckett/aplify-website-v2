import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";

import { DemoButton } from "./demo-button";
import { pointIcon } from "./point-icons";
import { Container, FeatureList, ICON_STROKE, Sentences } from "./primitives";

/**
 * The inner pages' two building blocks (Stephen, 15 Dec 2026: every section
 * clear, nothing cluttered, no one pattern pasted down the page).
 *
 * `Intro` is how a section speaks: a small label, ONE heading at 30 to 48px
 * and at most one sentence. No lists, no second paragraph.
 *
 * `Stage` is where a section shows: one tinted panel with one piece of drawn
 * product on it, large. A section is an Intro and a Stage, or an Intro and
 * type, and each section on a page composes them differently (full width,
 * copy left, copy right, centred), so no two neighbours look alike.
 */
export const Intro = ({
  eyebrow,
  heading,
  copy,
  center = false,
  className = "",
}: {
  eyebrow: string;
  heading: string;
  copy?: string;
  center?: boolean;
  className?: string;
}) => (
  <div
    className={`${center ? "mx-auto flex flex-col items-center text-center" : ""} ${className}`}
  >
    <Reveal variant="fade">
      <p className={EYEBROW}>{eyebrow}</p>
    </Reveal>
    <Reveal variant="up">
      <h2 className="mt-5 max-w-crisp-measure-section text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink">
        <Sentences>{heading}</Sentences>
      </h2>
    </Reveal>
    {copy ? (
      <Reveal variant="up" delay={80}>
        <p className="mt-5 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
          {copy}
        </p>
      </Reveal>
    ) : null}
  </div>
);

/**
 * How a DEEPER section speaks (Get found's channels first, then Job search,
 * 15 Dec 2026): where the fix means nothing until the problem is understood,
 * the section says the problem first. A label, the heading, a short
 * paragraph on what goes wrong today, then three ruled points for what
 * Aplify does. Longer than `Intro` on purpose; use it only where a reader
 * needs the problem explained. `before` sits beside the label (platform
 * marks, on Get found). The heading's id is `${id}-title`.
 */
export const Brief = ({
  id,
  eyebrow,
  heading,
  problem,
  points,
  before,
  className = "",
}: {
  id: string;
  eyebrow: string;
  heading: string;
  problem: string;
  points: readonly { readonly lead: string; readonly text: string }[];
  before?: ReactNode;
  className?: string;
}) => (
  <div className={className}>
    <Reveal variant="fade">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {before}
        <p className={EYEBROW}>{eyebrow}</p>
      </div>
    </Reveal>
    <Reveal variant="up">
      <h2
        id={`${id}-title`}
        className="mt-5 max-w-crisp-measure-section text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink"
      >
        <Sentences>{heading}</Sentences>
      </h2>
    </Reveal>
    <Reveal variant="up" delay={80}>
      <p className="mt-5 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
        {problem}
      </p>
    </Reveal>
    <Reveal variant="up" delay={140}>
      <div className="mt-8 max-w-crisp-measure-copy">
        <FeatureList items={points} />
      </div>
    </Reveal>
  </div>
);

/**
 * The small label over a heading: caps, 13px, weight 500, in the action
 * blue. Caps were settled on 15 Dec 2026 ("section eyebrows are caps") and
 * the inner pages had drifted to sentence case; this is the one place it is
 * set for them.
 */
export const EYEBROW =
  "text-crisp-small font-medium tracking-crisp-label text-crisp-accent uppercase";

const TONES = {
  grey: "bg-crisp-band",
  /* For a stage that sits ON the grey band. */
  white: "bg-crisp-surface",
  blue: "bg-crisp-accent-wash",
  violet: "bg-crisp-outcome-wash",
} as const;

export const Stage = ({
  children,
  tone = "grey",
  tall = false,
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof TONES;
  /** Beside a `Brief`: near square from `lg`, so the copy is never the taller of the two. */
  tall?: boolean;
  className?: string;
}) => (
  <Reveal variant="rise">
    <div
      className={`flex min-h-crisp-stage items-center justify-center overflow-hidden rounded-crisp-stage p-6 md:p-12 ${tall ? "lg:min-h-crisp-stage-tall" : ""} ${TONES[tone]} ${className}`}
    >
      {children}
    </div>
  </Reveal>
);

/**
 * A card that IS its drawing (Home's scenes, 17 Dec 2026): no grey stage
 * round a smaller frame. The drawing fills the card to its padding and is
 * as tall as a tall stage, so it stands above the copy beside it. A light
 * card has one grey hairline; a dark one, on the navy, has none.
 */
export const SceneCard = ({
  children,
  dark = false,
  flush = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  /** No padding: the drawing has bars of its own that run to the card's edge. */
  flush?: boolean;
  className?: string;
}) => (
  <Reveal variant="rise">
    <div
      className={`flex flex-col justify-center overflow-hidden rounded-crisp-stage lg:min-h-crisp-stage-tall ${flush ? "" : "p-6 md:p-10"} ${dark ? "bg-crisp-night text-crisp-ground" : "border border-crisp-rule bg-crisp-surface"} ${className}`}
    >
      {children}
    </div>
  </Reveal>
);

/**
 * A page's hero. Two layouts:
 *
 * `center` (the secondary-page style, set on Get found, 15 Dec 2026): the
 * label, headline, sentence and button stacked and centred, with room to
 * breathe, filling most of the first screen. The product follows on its grey
 * stage, complete, starting above the fold and running past it, so the
 * message is read first and a short scroll shows the rest. The button sits
 * under the copy, well clear of the one in the header. The section has no
 * bottom padding of its own: the next section brings the gap, so the two
 * are one section-space apart and not two.
 *
 * `left` (the first inner-page style, still on the pages not yet moved
 * over): headline left, button right of the sentence, and the product rising
 * out of a stage that the bottom of the hero cuts off.
 */
export const StageHero = ({
  id,
  eyebrow,
  lead,
  accent,
  standfirst,
  primary,
  layout = "left",
  bare = false,
  children,
}: {
  id: string;
  eyebrow: string;
  lead: string;
  accent?: string;
  standfirst: string;
  primary: string;
  layout?: "left" | "center";
  /** Centre layout only: the children are not a drawing on a grey stage but
      a panel of their own (Get found's four ways in), so no stage is drawn. */
  bare?: boolean;
  children: ReactNode;
}) => {
  const headline = (
    <>
      <Sentences>{lead}</Sentences>
      {/* The space is for readers that ignore the line break: without it a
          crawler reads "start" and "with" as one word. */}
      {accent ? (
        <>
          {" "}
          <span className="block text-crisp-accent">{accent}</span>
        </>
      ) : null}
    </>
  );
  const h1 =
    "max-w-crisp-measure-head text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink";

  if (layout === "center") {
    return (
      <section aria-labelledby={id}>
        <Container>
          <div className="flex min-h-crisp-hero-copy flex-col items-center justify-center py-16 text-center md:py-20">
            <Reveal variant="fade">
              <p className={EYEBROW}>{eyebrow}</p>
            </Reveal>
            <Reveal variant="up">
              <h1 id={id} className={`mt-6 ${h1}`}>
                {headline}
              </h1>
            </Reveal>
            <Reveal variant="up" delay={100}>
              <p className="mt-8 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
                {standfirst}
              </p>
            </Reveal>
            <Reveal variant="up" delay={160}>
              <div className="mt-9">
                <DemoButton>{primary}</DemoButton>
              </div>
            </Reveal>
          </div>
          {/* The scenes are drawn open at the foot, for the cut-off stage of
              the `left` layout. Here the stage is whole, so the scene gets
              its bottom edge and corners back. */}
          <Reveal variant="rise" delay={120}>
            {bare ? (
              <div className="pb-20 md:pb-28">{children}</div>
            ) : (
              <div className="rounded-crisp-stage bg-crisp-band p-4 md:p-12 [&>*]:rounded-b-crisp-card [&>*]:border-b">
                {children}
              </div>
            )}
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby={id} className="overflow-hidden pt-16 md:pt-24">
      <Container>
        <Reveal variant="fade">
          <p className={EYEBROW}>{eyebrow}</p>
        </Reveal>
        <Reveal variant="up">
          <h1 id={id} className={`mt-5 ${h1}`}>
            {headline}
          </h1>
        </Reveal>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal variant="up" delay={100}>
            <p className="max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
              {standfirst}
            </p>
          </Reveal>
          <Reveal variant="up" delay={160}>
            <DemoButton>{primary}</DemoButton>
          </Reveal>
        </div>
        <Reveal variant="rise" delay={120}>
          <div className="mt-14 rounded-t-crisp-stage bg-crisp-band px-4 pt-4 md:px-12 md:pt-12">
            {children}
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

/**
 * A page's one gradient moment, and its chapter break: a statement, centred
 * in white on the blue-into-violet panel, with whatever proves it underneath.
 * One per page, never two.
 */
export const Statement = ({
  id,
  eyebrow,
  heading,
  copy,
  tight = false,
  children,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  copy?: string;
  /** The section above already ends on a full space: bring none of our own. */
  tight?: boolean;
  children?: ReactNode;
}) => (
  <section
    aria-labelledby={id}
    className={tight ? "pb-20 md:pb-28" : "py-20 md:py-28"}
  >
    <Container>
      <Reveal variant="rise">
        <div className="flex flex-col items-center rounded-crisp-stage bg-crisp-accent px-6 py-16 text-center text-crisp-action-ink md:px-14 md:py-24">
          <p className="text-crisp-small font-medium tracking-crisp-label uppercase">
            {eyebrow}
          </p>
          <h2
            id={id}
            className="mt-5 max-w-crisp-measure-head text-crisp-feature leading-crisp-display font-normal tracking-crisp-display"
          >
            <Sentences>{heading}</Sentences>
          </h2>
          {copy ? (
            <p className="mt-6 max-w-crisp-measure-copy text-crisp-body leading-crisp-body">
              {copy}
            </p>
          ) : null}
          {children}
        </div>
      </Reveal>
    </Container>
  </section>
);

/**
 * A real sequence, drawn as one: numbered points on a line, each with a
 * title and a sentence. Only for steps that happen in this order.
 */
export const Steps = ({
  items,
}: {
  items: readonly { readonly title: string; readonly text: string }[];
}) => (
  <ol className="grid gap-y-10 md:grid-flow-col md:auto-cols-fr">
    {items.map((it, i) => (
      <Reveal
        key={it.title}
        tag="li"
        variant="up"
        delay={i * 80}
        className="relative md:pr-10"
      >
        <div className="flex items-center gap-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-crisp-ink text-crisp-small font-medium text-crisp-ground">
            {i + 1}
          </span>
          {i < items.length - 1 ? (
            <span
              aria-hidden
              className="hidden h-px flex-1 bg-crisp-rule md:block"
            />
          ) : null}
        </div>
        <p className="mt-6 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
          {it.title}
        </p>
        <p className="mt-3 max-w-crisp-measure-card text-crisp-ui leading-crisp-body text-crisp-muted">
          {it.text}
        </p>
      </Reveal>
    ))}
  </ol>
);

/**
 * A spec sheet: facts as label and value, in one calm card. For security and
 * records, where a reader is checking things off, not being sold to.
 * Each label has its own icon (Stephen, 23 Dec 2026: the plain two-column
 * table was the weakest thing on the site), looked up by the label in
 * `point-icons.ts`, in a small grey tile so the rows have a left edge to
 * scan down. The value is set a size up, in ink.
 */
export const Spec = ({
  rows,
}: {
  rows: readonly { readonly label: string; readonly value: string }[];
}) => (
  <dl className="overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface">
    {rows.map((r) => {
      const Icon = pointIcon(r.label);
      return (
        <div
          key={r.label}
          className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-1 px-5 py-4 not-last:border-b not-last:border-crisp-rule sm:grid-cols-[auto_minmax(0,2fr)_minmax(0,3fr)] sm:gap-x-5 md:px-6"
        >
          <span
            aria-hidden
            className="row-span-2 flex size-10 items-center justify-center self-start rounded-full bg-crisp-band text-crisp-muted sm:row-span-1 sm:self-center"
          >
            <Icon strokeWidth={ICON_STROKE} className="size-4.5" />
          </span>
          <dt className="text-crisp-ui text-crisp-muted">{r.label}</dt>
          <dd className="col-start-2 text-crisp-body leading-crisp-title font-medium text-crisp-ink sm:col-start-3">
            {r.value}
          </dd>
        </div>
      );
    })}
  </dl>
);
