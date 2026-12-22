import { ArrowRight, ArrowRightLeft, Inbox, Palette, PanelsTopLeft, Rss, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { crispAts, crispClose, crispProof, crispStart } from "@/data/content/crisp";

import { DemoButton } from "./demo-button";
import { CrispAtsMarquee } from "./logo-marquee";
import {
  Band,
  CardArrow,
  CardIcon,
  CardLabel,
  Container,
  Eyebrow,
  Grid,
  Heading,
  ICON_STROKE,
  LabelIcon,
  SECTION_RULE,
  Sentences,
} from "./primitives";

/**
 * Proof. The page's ONE gradient moment: Aplify blue into violet as the
 * band's ground, on stops where white type clears AA everywhere. Figures and quotes are the
 * approved ones from V2_HANDOVER §5, always worded "application drop-off
 * rate" so the 85 → 30 can't be read as a completion rate.
 */
export const CrispProof = () => (
  <section id="proof" aria-labelledby="crisp-proof" className={`py-crisp-section ${SECTION_RULE}`}>
    <Container>
      <Reveal variant="rise">
        <div className="overflow-hidden rounded-crisp-card bg-crisp-accent px-6 py-14 text-crisp-action-ink md:px-14 md:py-20">
          <p className="text-crisp-small font-medium uppercase">{crispProof.eyebrow}</p>
          <h2
            id="crisp-proof"
            className="mt-crisp-rhythm-eyebrow max-w-crisp-measure-head text-crisp-head leading-crisp-display font-normal tracking-crisp-display"
          >
            <Sentences>{crispProof.heading}</Sentences>
          </h2>
          <Grid className="mt-crisp-rhythm-content gap-y-10">
            <dl className="col-span-12 grid grid-cols-2 gap-6 md:col-span-5">
              <div className="border-t border-crisp-action-ink/30 pt-4">
                <dt className="text-crisp-small">{crispProof.label}</dt>
                <dd className="mt-2 text-crisp-figure leading-crisp-display tracking-crisp-display">
                  {crispProof.figureAfter}
                </dd>
                <dd className="text-crisp-small">from {crispProof.figureBefore}</dd>
              </div>
              <div className="border-t border-crisp-action-ink/30 pt-4">
                <dt className="text-crisp-small">{crispProof.second.label}</dt>
                <dd className="mt-2 text-crisp-figure leading-crisp-display tracking-crisp-display">
                  {crispProof.second.figure}
                </dd>
              </div>
            </dl>
            <figure className="col-span-12 md:col-span-6 md:col-start-7">
              <blockquote className="text-crisp-body leading-crisp-body">
                “{crispProof.quote.quote}”
              </blockquote>
              <figcaption className="mt-5 text-crisp-small">
                {crispProof.quote.name}, {crispProof.quote.org}
              </figcaption>
            </figure>
          </Grid>
        </div>
      </Reveal>
    </Container>
  </section>
);

/** One per card, in the content's order: applications, careers site, data. */
const ATS_ICONS = [Inbox, PanelsTopLeft, ShieldCheck];

/** Works with what you run: three cards on a 4/4/4 split. */
export const CrispAts = () => (
  <Band id="ats" label={crispAts.eyebrow}>
    <Container>
      <Eyebrow>{crispAts.eyebrow}</Eyebrow>
      <Heading>{crispAts.heading}</Heading>
      <Grid className="mt-crisp-rhythm-content gap-y-4">
        {crispAts.cards.map((c, i) => (
          <Reveal key={c.title} variant="up" delay={i * 80} className="col-span-12 md:col-span-4">
            {/* The arrow is SonicJobs' card detail. It becomes a real link
                when the product pages exist; until then it is decoration. */}
            <article className="group relative flex h-full min-h-72 flex-col rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6 transition-colors duration-[var(--duration-base)] ease-entrance hover:border-crisp-ink/20 md:p-8">
              <CardIcon icon={ATS_ICONS[i]} />
              <div className="mt-8">
                <CardLabel>{c.label}</CardLabel>
              </div>
              <h3 className="mt-3 text-crisp-title leading-crisp-title tracking-crisp-display text-crisp-ink">
                {c.title}
              </h3>
              <p className="mt-4 pr-8 text-crisp-small leading-crisp-body text-crisp-muted">{c.body}</p>
              <span className="absolute right-6 bottom-6 md:right-8 md:bottom-8">
                <CardArrow />
              </span>
            </article>
          </Reveal>
        ))}
      </Grid>
    </Container>
    {/* The ATSs whose job feed Aplify reads. It replaced the dashboard quote
        that sat here (Stephen, 22 Dec 2026). */}
    <CrispAtsMarquee />
  </Band>
);

/** One per step, in order: the feed, the mapping, the brand, the site. */
const START_ICONS = [Rss, ArrowRightLeft, Palette, PanelsTopLeft];

/**
 * Getting started, as ONE white panel split into four by hairlines, the way
 * the tab cards are (22 Dec 2026). It replaced four numbered dots on a line
 * (an unconsidered timeline), then a version with a drawing in each box,
 * which read as bitty: the drawings were all different heights, and a blue
 * wash for Aplify's boxes clashed with the grey band. Now nothing is drawn.
 * The headline is carried by one line along the panel's top edge: grey over
 * the client's single column, blue over Aplify's three. The price is the
 * panel's own foot, so the section is one object and uses no black.
 */
export const CrispStart = () => {
  const { you, us, price, link } = crispStart;
  const cells = [{ ...you, label: you.label, ours: false }, ...us.items.map((it) => ({ ...it, label: us.label, ours: true }))];
  return (
    <Band id="getting-started" tone="band" label={crispStart.eyebrow}>
      <Container>
        <Eyebrow>{crispStart.eyebrow}</Eyebrow>
        <Heading>{crispStart.heading}</Heading>

        <Reveal variant="rise">
          <div className="mt-crisp-rhythm-content overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface">
            <ol className="grid md:grid-cols-2 lg:grid-cols-4">
              {cells.map((c, i) => (
                <li
                  key={c.title}
                  className={`flex flex-col border-t-2 p-crisp-card-pad not-last:border-b not-last:border-b-crisp-rule md:min-h-crisp-card-min lg:border-b-0 lg:not-last:border-r lg:not-last:border-r-crisp-rule ${c.ours ? "border-t-crisp-accent" : "border-t-crisp-wash-strong"}`}
                >
                  <span className="flex items-center gap-2">
                    <LabelIcon icon={START_ICONS[i]} active={c.ours} />
                    <CardLabel active={c.ours}>{c.label}</CardLabel>
                  </span>
                  <h3 className="mt-crisp-card-title-gap text-crisp-title leading-crisp-title tracking-crisp-display text-crisp-ink">
                    {c.title}
                  </h3>
                  <p className="mt-3.5 max-w-crisp-measure-card text-crisp-card leading-crisp-body text-crisp-muted">{c.text}</p>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-crisp-rule p-crisp-card-pad">
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-ink tabular-nums">
                  {price.figure}
                </span>
                <span className="text-crisp-body text-crisp-ink">{price.per}</span>
                <span className="text-crisp-body text-crisp-muted md:ml-6">{price.terms}</span>
              </p>
              <Link
                href={link.href}
                className="inline-flex items-center gap-2 text-crisp-button font-medium text-crisp-accent transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
              >
                {link.label}
                <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </Band>
  );
};

/** The close: SonicJobs' two-tone statement, ink then grey, one button. */
export const CrispClose = () => (
  <section aria-label="Book a demo" className={`py-crisp-section ${SECTION_RULE}`}>
    <Container>
      <Heading size="display" muted={crispClose.muted}>
        {crispClose.line}
      </Heading>
      <Reveal variant="up" delay={120}>
        <div className="mt-10">
          <DemoButton>{crispClose.cta}</DemoButton>
        </div>
      </Reveal>
    </Container>
  </section>
);
