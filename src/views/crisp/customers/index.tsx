import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";

import { Reveal } from "@/components/ui/reveal";
import {
  customersClose,
  customersHero,
  customersLive,
  customersMeta,
  customersTry,
} from "@/data/content/crisp-customers";

import { Cells } from "../found/parts";
import { Container, Grid, ICON_STROKE, Sentences } from "../primitives";
import { CrispProof } from "../proof";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Intro, StageHero } from "../stage";

/**
 * Customers (`/customers`), built 23 Dec 2026: proof a buyer can go and use.
 *
 *   hero   the invitation, then the four clients' logos as one ruled panel
 *          of links down the page
 *   sites  a full section each, the site's usual shape: words on one side,
 *          the live page rising out of a grey stage on the other, swapping
 *          sides row by row
 *   proof  Home's own proof band (the approved Brandon Trust figures)
 *   try    grey: four things worth doing on a live site, as one ruled panel
 *   close  the two-tone statement
 */
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";

/** The four clients' logos as one ruled panel: the hero's picture, and the way down to each. */
const Logos = () => (
  <nav aria-label={customersLive.jump}>
    <ul className="grid grid-cols-2 overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:grid-cols-4">
      {customersLive.sites.map((s) => (
        <li
          key={s.id}
          className="border-crisp-rule odd:border-r lg:not-last:border-r [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
        >
          <a
            href={`#${s.id}`}
            className={`group flex h-full flex-col justify-between gap-8 p-5 hover:bg-crisp-band focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crisp-action md:p-8 ${tint}`}
          >
            <span className="flex h-12 items-center md:h-14">
              <Image
                src={s.logo}
                alt={s.name}
                width={Math.round(56 * s.ratio)}
                height={56}
                className="max-h-full w-auto max-w-full object-contain object-left"
              />
            </span>
            <span className="flex items-center justify-between gap-3 text-crisp-small text-crisp-muted">
              {s.runs.join(" and ")}
              <ArrowDown
                aria-hidden
                strokeWidth={ICON_STROKE}
                className={`size-4 shrink-0 group-hover:text-crisp-accent ${tint}`}
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

/**
 * One client, one section, laid out like every other section of the site
 * (Stephen, 23 Dec 2026: four cards did not respect the rest of it): the
 * words on five columns, and the live page as the picture, a window rising
 * out of a grey stage and cut off by its foot. The sides swap row by row.
 */
const Site = ({
  site,
  flip,
}: {
  site: (typeof customersLive.sites)[number];
  flip: boolean;
}) => (
  <section
    id={site.id}
    aria-labelledby={`${site.id}-title`}
    className="scroll-mt-crisp-header border-t border-crisp-rule py-16 md:py-24"
  >
    <Container>
      <Grid className="items-center gap-y-12">
        <div
          className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-2 lg:pl-crisp-gutter" : "lg:pr-crisp-gutter"}`}
        >
          <Reveal variant="fade">
            <Image
              src={site.logo}
              alt={site.name}
              width={Math.round(56 * site.ratio)}
              height={56}
              className="h-12 w-auto object-contain md:h-14"
            />
          </Reveal>
          <Reveal variant="up">
            <h2
              id={`${site.id}-title`}
              className="mt-8 max-w-crisp-measure-section text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink"
            >
              <Sentences>{site.heading}</Sentences>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={80}>
            <p className="mt-5 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
              {site.line}
            </p>
          </Reveal>
          <Reveal variant="up" delay={140}>
            <ul className="mt-8 max-w-crisp-measure-copy border-t border-crisp-rule">
              {site.runs.map((r) => (
                <li
                  key={r}
                  className="flex items-center gap-4 border-b border-crisp-rule py-4 text-crisp-ui text-crisp-muted"
                >
                  <Check
                    aria-hidden
                    strokeWidth={2.5}
                    className="size-4.5 shrink-0 text-crisp-accent"
                  />
                  <span>
                    <b className="font-semibold text-crisp-ink">{r},</b> {customersLive.running}
                  </span>
                </li>
              ))}
              {"proof" in site ? (
                <li className="flex items-baseline gap-4 border-b border-crisp-rule py-4 text-crisp-ui leading-crisp-body text-crisp-muted">
                  <span className="shrink-0 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">
                    {site.proof.figure}
                  </span>
                  {site.proof.label}
                </li>
              ) : null}
            </ul>
            <a
              href={site.href}
              target="_blank"
              rel="noopener"
              className={`mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-crisp-rule bg-crisp-surface px-5 text-crisp-button font-medium text-crisp-ink hover:border-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action ${tint}`}
            >
              {customersLive.visit}
              <ArrowUpRight
                aria-hidden
                strokeWidth={ICON_STROKE}
                className="size-4 text-crisp-accent"
              />
              <span className="sr-only">({customersLive.external})</span>
            </a>
          </Reveal>
        </div>

        <Reveal
          variant="rise"
          className={`col-span-12 lg:col-span-7 ${flip ? "lg:order-1" : ""}`}
        >
          {/* The picture is a link too, for anyone who goes straight for it. */}
          <a
            href={site.href}
            target="_blank"
            rel="noopener"
            tabIndex={-1}
            aria-hidden
            className="group block overflow-hidden rounded-crisp-stage bg-crisp-band px-5 pt-5 md:px-12 md:pt-12"
          >
            <span
              className={`block overflow-hidden rounded-t-crisp-card border border-b-0 border-crisp-rule bg-crisp-surface group-hover:border-crisp-accent ${tint}`}
            >
              <span className="flex items-center gap-3 border-b border-crisp-rule px-4 py-3">
                <span className="flex gap-1.5">
                  <i className="size-2 rounded-full bg-crisp-rule" />
                  <i className="size-2 rounded-full bg-crisp-rule" />
                  <i className="size-2 rounded-full bg-crisp-rule" />
                </span>
                <span className="min-w-0 flex-1 truncate rounded-full bg-crisp-band px-3 py-1 text-crisp-small text-crisp-muted">
                  {site.host}
                </span>
              </span>
              <Image
                src={site.shot}
                alt=""
                width={1280}
                height={889}
                sizes="(min-width: 64rem) 45vw, 90vw"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </span>
          </a>
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Try = () => (
  <section
    id={customersTry.id}
    aria-label={customersTry.eyebrow}
    className="bg-crisp-band py-20 md:py-28"
  >
    <Container>
      <Intro
        eyebrow={customersTry.eyebrow}
        heading={customersTry.heading}
        copy={customersTry.copy}
        center
      />
      <Reveal variant="rise" className="mt-14">
        <Cells items={customersTry.items} />
      </Reveal>
    </Container>
  </section>
);

export const CrispCustomersView = () => (
  <CrispShell current={customersMeta.path}>
    <StageHero id="customers-hero" layout="center" bare {...customersHero}>
      <Logos />
    </StageHero>
    {customersLive.sites.map((site, i) => (
      <Site key={site.id} site={site} flip={i % 2 === 1} />
    ))}
    <CrispProof />
    <Try />
    <CloseBand {...customersClose} />
  </CrispShell>
);
