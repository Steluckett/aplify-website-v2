import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import {
  pricingClose,
  pricingHero,
  pricingMeta,
  pricingOverview,
  pricingPlan,
  pricingSite,
  pricingSmall,
  pricingSteps,
} from "@/data/content/crisp-pricing";

import { AskCta } from "../ask";
import { DemoButton } from "../demo-button";
import { CardLabel, Container, Grid, ICON_STROKE, Sentences } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { EYEBROW, Intro, Spec } from "../stage";
import { StepDrawing } from "./art";
import { PriceTable } from "./price-table";
import { SiteChooser } from "./site-chooser";

/**
 * Pricing and getting started (`/pricing`), first pass 22 Dec 2026.
 *
 *   hero    the secondary pages' centred hero, type only
 *   beats   the page in three linked beats: choose, we set up, off you go
 *   plan    the price table (`price-table.tsx`): the figure on black, a
 *           switch that adds the talent pool, and what is included
 *   steps   who does what, either side of one numbered line, each step
 *           with a small drawing of the thing itself (`art.tsx`)
 *   site    a grey band: the one step that varies, as a three-way switch
 *           with a drawing for each answer
 *   small   what people ask next, as a spec sheet, and the way to Ask Aplify
 *   close   the two-tone statement
 */

const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";

/** The secondary pages' hero: label, headline, sentence and button, centred. No drawing: the page is the price list. */
const Hero = () => (
  <section aria-labelledby="pricing-hero">
    <Container>
      <div className="flex flex-col items-center pt-20 pb-14 text-center md:pt-28 md:pb-20">
        <Reveal variant="fade">
          <p className={EYEBROW}>{pricingHero.eyebrow}</p>
        </Reveal>
        <Reveal variant="up">
          <h1
            id="pricing-hero"
            className="mt-6 max-w-crisp-measure-head text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
          >
            <Sentences>{pricingHero.lead}</Sentences>{" "}
            <span className="block text-crisp-accent">{pricingHero.accent}</span>
          </h1>
        </Reveal>
        <Reveal variant="up" delay={100}>
          <p className="mt-8 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
            {pricingHero.standfirst}
          </p>
        </Reveal>
        <Reveal variant="up" delay={160}>
          <div className="mt-9">
            <DemoButton>{pricingHero.primary}</DemoButton>
          </div>
        </Reveal>
      </div>
    </Container>
  </section>
);

/**
 * The page in three beats, each a way down to its section: Home's tab
 * cards (a caps label, a title, one line, an arrow), ruled above and
 * below and split by hairlines.
 */
const Overview = () => (
  <nav aria-label={pricingOverview.label}>
    <Container>
      <Reveal variant="up">
        <ol className="grid border-y border-crisp-rule md:grid-cols-3">
          {pricingOverview.beats.map((b, i) => (
            <li key={b.href} className="not-last:border-b not-last:border-crisp-rule md:not-last:border-r md:not-last:border-b-0">
              <a
                href={b.href}
                className={`group relative flex h-full flex-col p-crisp-card-pad hover:bg-crisp-wash ${tint} ${ring}`}
              >
                <CardLabel>
                  {String(i + 1).padStart(2, "0")} · {b.label}
                </CardLabel>
                <span className="mt-8 block text-crisp-title leading-crisp-title tracking-crisp-display text-crisp-ink md:mt-12">
                  {b.title}
                </span>
                <span className="mt-3 block max-w-crisp-measure-card pr-8 text-crisp-card leading-crisp-body text-crisp-muted">
                  {b.text}
                </span>
                <ArrowDown
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="absolute right-6 bottom-6 size-5 text-crisp-muted transition-[color,translate] duration-[var(--duration-base)] ease-entrance group-hover:translate-y-1 group-hover:text-crisp-accent"
                />
              </a>
            </li>
          ))}
        </ol>
      </Reveal>
    </Container>
  </nav>
);

/** The price: one table with a switch for the talent pool. */
const Plan = () => (
  <section id="pricing" aria-label={pricingPlan.eyebrow} className="scroll-mt-24 py-20 md:py-28">
    <Container>
      <Intro eyebrow={pricingPlan.eyebrow} heading={pricingPlan.heading} copy={pricingPlan.copy} center />
      <Reveal variant="rise" delay={80}>
        <div className="mx-auto mt-12 max-w-crisp-measure-head">
          <PriceTable />
        </div>
      </Reveal>
    </Container>
  </section>
);

/** Above `md` the step's words sit on its owner's side of the line: the client's left, Aplify's right. */
const LEFT = { you: true, either: true, us: false } as const;

/**
 * Who does what. One numbered line down the middle. A step's words sit on
 * its owner's side (the client's on the left, Aplify's on the right) and a
 * small drawing of the thing itself sits opposite, on a panel that says
 * whose it is again: grey for the client's, the blue wash for Aplify's.
 * So the weight of blue down the page is the point. On a phone the line
 * moves to the left edge and each step stacks: words, then drawing.
 */
const Lanes = () => (
  <ol>
    {pricingSteps.steps.map((s, i) => {
      const left = LEFT[s.who];
      const ours = s.who === "us";
      const last = i === pricingSteps.steps.length - 1;
      return (
        <li
          key={s.title}
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-x-12"
        >
          <div className="row-span-2 flex flex-col items-center self-stretch md:col-start-2 md:row-span-1 md:row-start-1">
            <span aria-hidden className={`hidden w-px flex-1 md:block ${i === 0 ? "" : "bg-crisp-rule"}`} />
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-full text-crisp-small font-medium tabular-nums ${ours ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-ink text-crisp-ground"}`}
            >
              {i + 1}
            </span>
            <span aria-hidden className={`w-px flex-1 ${last ? "" : "bg-crisp-rule"}`} />
          </div>

          <Reveal
            variant="up"
            className={`col-start-2 pt-1 pb-5 md:row-start-1 md:py-8 ${left ? "md:col-start-1 md:flex md:flex-col md:items-end md:text-right" : "md:col-start-3"}`}
          >
            <p
              className={`text-crisp-label font-semibold tracking-crisp-label uppercase ${ours ? "text-crisp-accent" : "text-crisp-muted"}`}
            >
              {pricingSteps.who[s.who]}
            </p>
            <h3 className="mt-2 text-crisp-title leading-crisp-title font-normal tracking-crisp-title text-crisp-ink">
              {s.title}
            </h3>
            <p className="mt-3 max-w-crisp-measure-card text-crisp-ui leading-crisp-body text-crisp-muted">{s.text}</p>
          </Reveal>

          <Reveal
            variant="rise"
            delay={80}
            className={`col-start-2 pb-12 md:row-start-1 md:py-4 ${left ? "md:col-start-3" : "md:col-start-1"}`}
          >
            <div
              aria-hidden
              className={`flex min-h-52 items-center justify-center rounded-crisp-stage p-6 md:min-h-60 md:p-10 ${ours ? "bg-crisp-accent-wash" : "bg-crisp-band"}`}
            >
              <div className="w-full max-w-80">
                <StepDrawing art={s.art} />
              </div>
            </div>
          </Reveal>
        </li>
      );
    })}
  </ol>
);

const Steps = () => (
  <section id="getting-started" aria-label={pricingSteps.eyebrow} className="scroll-mt-24 border-t border-crisp-rule py-20 md:py-28">
    <Container>
      {/* The page's main chapter, so its heading is a size up from `Intro`'s
          (feature, not section): at section size it sat too close to the
          step titles under it and read as small (Stephen, 22 Dec 2026). */}
      <div className="mx-auto flex flex-col items-center text-center">
        <Reveal variant="fade">
          <p className={EYEBROW}>{pricingSteps.eyebrow}</p>
        </Reveal>
        <Reveal variant="up">
          <h2 className="mt-5 text-crisp-feature leading-crisp-display font-normal tracking-crisp-display text-crisp-ink">
            <Sentences>{pricingSteps.heading}</Sentences>
          </h2>
        </Reveal>
        <Reveal variant="up" delay={80}>
          <p className="mt-6 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
            {pricingSteps.copy}
          </p>
        </Reveal>
      </div>
      <div className="mx-auto mt-16 max-w-crisp-measure-head md:mt-20">
        <Lanes />
      </div>
    </Container>
  </section>
);

/** The one step that varies: the question centred, the switch and its answer on one white stage. */
const Site = () => (
  <section aria-label={pricingSite.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Intro eyebrow={pricingSite.eyebrow} heading={pricingSite.heading} copy={pricingSite.copy} center />
      <Reveal variant="rise" delay={80}>
        <div className="mt-12">
          <SiteChooser />
        </div>
      </Reveal>
    </Container>
  </section>
);

const Small = () => (
  <section id="good-to-know" aria-label={pricingSmall.eyebrow} className="scroll-mt-24 py-20 md:py-28">
    <Container>
      <Grid className="items-start gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <Intro eyebrow={pricingSmall.eyebrow} heading={pricingSmall.heading} copy={pricingSmall.copy} />
          <Reveal variant="up" delay={120}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <AskCta>{pricingSmall.ask}</AskCta>
              <Link
                href={pricingSmall.faq.href}
                className={`inline-flex items-center gap-1.5 text-crisp-ui font-medium text-crisp-accent hover:text-crisp-ink ${tint} ${ring}`}
              >
                {pricingSmall.faq.label}
                <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal variant="up" delay={80} className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Spec rows={pricingSmall.rows} />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

export const CrispPricingView = () => (
  <CrispShell current={pricingMeta.path}>
    <Hero />
    <Overview />
    <Plan />
    <Steps />
    <Site />
    <Small />
    <CloseBand {...pricingClose} />
  </CrispShell>
);
