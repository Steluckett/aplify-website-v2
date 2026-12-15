import type { ElementType, ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { Tags } from "@/types/springs";

/**
 * The CRISP page's shared parts. Every section builds from these, so the page
 * has one container, one label, one heading treatment and one lead, the way
 * SonicJobs does: big light type, grey running copy, lots of air.
 */

/** The 1376px container with the fluid side margin. */
export const Container = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={`mx-auto w-full max-w-[calc(var(--container-crisp)+2*var(--spacing-crisp-margin))] px-crisp-margin ${className}`}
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

/** A full-width band with the section padding. `tone="band"` is the grey. */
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
    className={`py-crisp-section ${tone === "band" ? "bg-crisp-band" : "bg-crisp-ground"} ${className}`}
  >
    {children}
  </section>
);

/** The small label above a heading. Sentence case, no tracking. */
export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <Reveal variant="fade">
    <p className="mb-5 text-crisp-small font-medium text-crisp-muted">
      {children}
    </p>
  </Reveal>
);

/**
 * The section heading. Static (no text engine), so it takes the measured
 * 0.96 leading. `muted` is the grey second sentence SonicJobs uses on its
 * closing statements.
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
  size?: "display" | "head" | "statement";
  className?: string;
}) => {
  const Tag = tag as ElementType;
  const sizes = {
    display: "text-crisp-display",
    head: "text-crisp-head",
    statement: "text-crisp-statement",
  } as const;
  return (
    <Reveal variant="up">
      <Tag
        className={`${sizes[size]} leading-crisp-display font-normal tracking-crisp-display text-balance text-crisp-ink ${className}`}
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

/** Running copy beside or under a heading: large, grey, short lines. */
export const Lead = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <Reveal variant="up" delay={80}>
    <p
      className={`max-w-[38rem] text-crisp-body leading-crisp-body text-crisp-muted ${className}`}
    >
      {children}
    </p>
  </Reveal>
);

/** The blue square bullet SonicJobs uses in its feature lists. */
export const Bullet = () => (
  <span
    aria-hidden
    className="mt-[0.55em] size-1.5 shrink-0 rounded-xs bg-crisp-accent"
  />
);
