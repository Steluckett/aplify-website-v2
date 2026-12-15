import type { ElementType, ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { Tags } from "@/types/springs";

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
 * A full-width section: the section padding, and a hairline across its top,
 * as every SonicJobs section after the hero has. `tone="band"` is the grey.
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
    className={`border-t border-crisp-rule py-crisp-section ${tone === "band" ? "bg-crisp-band" : "bg-crisp-ground"} ${className}`}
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
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden
    className={`size-5 transition-[color,translate] duration-[var(--duration-base)] ease-entrance group-hover:translate-x-1 group-hover:text-crisp-accent ${active ? "text-crisp-accent" : "text-crisp-muted"}`}
  >
    <path
      d="M4 10h11.5M11 5.5 15.5 10 11 14.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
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
 * SonicJobs' feature list: a hairline above the list and under every item,
 * a 7px blue square marker, the lead phrase in bold and the rest in grey.
 */
export const FeatureList = ({
  items,
}: {
  items: readonly { lead: string; text: string }[];
}) => (
  <ul className="border-t border-crisp-rule">
    {items.map((it) => (
      <li
        key={it.lead}
        className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-crisp-rule py-4 text-crisp-ui leading-crisp-body text-crisp-muted"
      >
        <Bullet />
        <span>
          <b className="font-semibold text-crisp-ink">{it.lead}</b> {it.text}
        </span>
      </li>
    ))}
  </ul>
);

/**
 * The section heading. Static (no text engine), so it takes the measured
 * 0.96 leading. `muted` is the grey second sentence SonicJobs uses on its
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
        {children}
        {muted ? (
          <>
            {" "}
            <span className="text-crisp-muted">{muted}</span>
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
