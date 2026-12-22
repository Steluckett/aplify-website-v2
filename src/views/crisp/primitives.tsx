import { ArrowRight, type LucideIcon } from "lucide-react";
import { Fragment } from "react";
import type { ElementType, ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { Tags } from "@/types/springs";

import { pointIcon } from "./point-icons";

/**
 * The CRISP page's shared parts. Every section builds from these, so the page
 * has one container, one label, one heading treatment and one lead, the way
 * SonicJobs does: big light type, grey running copy, lots of air.
 */

/**
 * SonicJobs' container: the full width less a 24px margin each side (16px on
 * phones), capped at 1376px. It fills the screen up to 1424px wide.
 */
export const Container = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={`mx-auto w-[calc(100%-2*var(--spacing-crisp-margin))] max-w-crisp ${className}`}
  >
    {children}
  </div>
);

/** The 12-column grid every two-part layout sits on. */
export const Grid = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={`grid grid-cols-12 gap-x-crisp-gutter ${className}`}>
    {children}
  </div>
);

/**
 * The hairline across the top of a section, only where two white sections
 * meet. A grey section carries none, and neither does a white one that
 * follows a grey one: the change of ground already divides them (Stephen,
 * 15 Dec 2026: "we don't need them").
 */
export const SECTION_RULE =
  "border-t border-crisp-rule [.bg-crisp-band+&]:border-t-0";

/**
 * A full-width section: the section padding, and `SECTION_RULE` when it is
 * white. `tone="band"` is the grey.
 */
export const Band = ({
  id,
  children,
  tone = "ground",
  className = "",
  label,
}: {
  id?: string;
  children: ReactNode;
  tone?: "ground" | "band";
  className?: string;
  /** Names the landmark for assistive tech. */
  label?: string;
}) => (
  <section
    id={id}
    aria-label={label}
    className={`py-crisp-section ${tone === "band" ? "bg-crisp-band" : `bg-crisp-ground ${SECTION_RULE}`} ${className}`}
  >
    {children}
  </section>
);

/**
 * The small label above a section heading: caps, 13px, weight 500, normal
 * tracking, grey, as SonicJobs sets "THE SHIFT". Never in the hero (it has
 * none there).
 */
export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <Reveal variant="fade">
    <p className="mb-crisp-rhythm-eyebrow text-crisp-small font-medium tracking-crisp-caps text-crisp-muted uppercase">
      {children}
    </p>
  </Reveal>
);

/**
 * A card's label: caps, 12px, weight 600, +0.06em ("01 · GET FOUND").
 * `active` turns it blue, as on the open tab.
 */
export const CardLabel = ({
  children,
  active = false,
  tone,
}: {
  children: ReactNode;
  active?: boolean;
  /** Overrides `active`: "outcome" sets it in violet. */
  tone?: "accent" | "outcome" | "muted";
}) => {
  const t = tone ?? (active ? "accent" : "muted");
  const colour = {
    accent: "text-crisp-accent",
    outcome: "text-crisp-outcome",
    muted: "text-crisp-muted",
  }[t];
  return (
    <span
      className={`block text-crisp-label font-semibold tracking-crisp-label uppercase transition-colors duration-[var(--duration-base)] ease-entrance ${colour}`}
    >
      {children}
    </span>
  );
};

/**
 * The small arrow SonicJobs pins to the bottom-right of its cards. Blue when
 * the card is active or hovered (the parent carries `group`), grey
 * otherwise, nudging right on hover: a small decorative nudge, which
 * ADR-0014 allows as a CSS transition.
 */
export const CardArrow = ({ active = false }: { active?: boolean }) => (
  <ArrowRight
    aria-hidden
    strokeWidth={ICON_STROKE}
    className={`size-5 transition-[color,translate] duration-[var(--duration-base)] ease-entrance group-hover:translate-x-1 group-hover:text-crisp-accent ${active ? "text-crisp-accent" : "text-crisp-muted"}`}
  />
);

/**
 * ICONS (Stephen, 15 Dec 2026: "we're missing icons, they will add a lot").
 * One set, lucide, at one stroke. Two uses only:
 *   `CardIcon`   a 40px tile at the top of a plain card, blue on a blue wash
 *                (violet for an outcome), the card's one spot of colour.
 *   `LabelIcon`  16px, inline before a card's caps label, where the card
 *                already carries a drawing or is a tab. It takes the label's
 *                colour.
 * Icons name the card's subject. They are never decoration on their own.
 */
export const ICON_STROKE = 1.5;

export const CardIcon = ({
  icon: Icon,
  tone = "accent",
}: {
  icon: LucideIcon;
  tone?: "accent" | "outcome";
}) => (
  <span
    aria-hidden
    className={`flex size-10 items-center justify-center rounded-crisp-panel ${tone === "outcome" ? "bg-crisp-outcome-wash text-crisp-outcome" : "bg-crisp-accent-wash text-crisp-accent"}`}
  >
    <Icon strokeWidth={ICON_STROKE} className="size-5" />
  </span>
);

export const LabelIcon = ({
  icon: Icon,
  active = false,
}: {
  icon: LucideIcon;
  active?: boolean;
}) => (
  <Icon
    aria-hidden
    strokeWidth={ICON_STROKE}
    className={`size-4 shrink-0 transition-colors duration-[var(--duration-base)] ease-entrance ${active ? "text-crisp-accent" : "text-crisp-muted"}`}
  />
);

/** Small pills in a wrapping row. `tone="outcome"` sets them on a violet wash. */
export const TagRow = ({
  items,
  tone = "neutral",
}: {
  items: readonly string[];
  tone?: "neutral" | "outcome";
}) =>
  items.length ? (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className={`rounded-full px-2.5 py-1 text-crisp-label font-medium ${tone === "outcome" ? "bg-crisp-outcome-wash text-crisp-outcome" : "bg-crisp-wash text-crisp-ink"}`}
        >
          {t}
        </li>
      ))}
    </ul>
  ) : null;

/**
 * The feature list: a hairline above the list and under every item, the
 * lead phrase in bold and the rest in grey. Each point is marked with a
 * small icon of its own subject, 18px, in the copy grey (not the blue:
 * there is enough of it). It replaced SonicJobs' 7px blue square, which
 * tied the site back to theirs and repeated (Stephen, 22 Dec 2026). The
 * icons are looked up by the point's lead in `point-icons.ts`.
 */
export const FeatureList = ({
  items,
}: {
  items: readonly { lead: string; text: string }[];
}) => (
  <ul className="border-t border-crisp-rule">
    {items.map((it) => {
      const Icon = pointIcon(it.lead);
      return (
        <li
          key={it.lead}
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-crisp-rule py-4 text-crisp-ui leading-crisp-body text-crisp-muted"
        >
          <Icon aria-hidden strokeWidth={ICON_STROKE} className="mt-[0.2em] size-4.5 shrink-0 text-crisp-muted" />
          <span>
            <b className="font-semibold text-crisp-ink">{it.lead}</b> {it.text}
          </span>
        </li>
      );
    })}
  </ul>
);

/**
 * Keeps each sentence of a headline together (Stephen, 15 Dec 2026: no
 * single word left at the end of a line to start the next sentence). Every
 * sentence is an inline-block, so one that doesn't fit beside the last
 * starts a new line whole, and only wraps inside itself when it is longer
 * than the line, where its lines are balanced. Headlines then stack the way they are read:
 * "Candidates don't compare ATSs." / "They compare experiences."
 */
export const Sentences = ({ children }: { children: string }) => {
  const parts = children.split(/(?<=[.?!]) +/);
  // A single sentence has nothing to keep together: it wraps as the heading does.
  if (parts.length < 2) return <>{children}</>;
  return (
    <>
      {parts.map((s, i) => (
        <Fragment key={s}>
          {i > 0 ? " " : null}
          {/* Balanced, and without the no-widow tie: on a narrow screen the
              tie ("compare experiences") could strand the first word
              ("They") on a line of its own. Balance prevents both. */}
          <span className="inline-block text-balance">{s.replace(/\u00a0/g, " ")}</span>
        </Fragment>
      ))}
    </>
  );
};

/**
 * The section heading. Static (no text engine), so it takes the measured
 * display leading (1.02). `muted` is the grey second sentence SonicJobs uses on its
 * closing statements.
 *
 * WIDTH (Stephen, 15 Dec 2026: "we're restricting headline widths a lot. We
 * don't need to."). A section head runs to 1120 of the 1376 container, as
 * SonicJobs' do; display and statement sizes run the full width. Don't pass
 * a narrower max-width at the call site.
 */
export const Heading = ({
  children,
  muted,
  tag = "h2",
  size = "head",
  className = "",
}: {
  children: ReactNode;
  muted?: ReactNode;
  tag?: Tags;
  size?: "display" | "head" | "feature" | "statement";
  className?: string;
}) => {
  const Tag = tag as ElementType;
  const sizes = {
    display: "text-crisp-display",
    head: "text-crisp-head max-w-crisp-measure-head",
    feature: "text-crisp-feature",
    statement: "text-crisp-statement",
  } as const;
  return (
    <Reveal variant="up">
      <Tag
        className={`${sizes[size]} leading-crisp-display font-normal tracking-crisp-display text-crisp-ink ${className}`}
      >
        {typeof children === "string" ? <Sentences>{children}</Sentences> : children}
        {muted ? (
          <>
            {" "}
            {/* A grey line that is its own sentence holds together; one that
                finishes the ink sentence ("…and never finish it?") flows on. */}
            <span
              className={`text-crisp-muted ${typeof children === "string" && /[.?!]$/.test(children) ? "inline-block" : ""}`}
            >
              {muted}
            </span>
          </>
        ) : null}
      </Tag>
    </Reveal>
  );
};

/** The lead under a heading: 16-19px grey, to 760px, 28px below the head. */
export const Lead = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <Reveal variant="up" delay={80}>
    <p
      className={`mt-crisp-rhythm-lead max-w-crisp-measure-lead text-crisp-body leading-crisp-body text-crisp-muted ${className}`}
    >
      {children}
    </p>
  </Reveal>
);

/** The square list marker: 7px, square corners. Blue, or violet for outcomes. */
export const Bullet = ({
  tone = "accent",
}: {
  tone?: "accent" | "outcome";
}) => (
  <span
    aria-hidden
    className={`mt-[0.5em] size-crisp-marker shrink-0 ${tone === "outcome" ? "bg-crisp-outcome" : "bg-crisp-accent"}`}
  />
);
