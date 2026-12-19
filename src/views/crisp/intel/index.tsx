import { Check } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
  intelBase,
  intelClose,
  intelGuard,
  intelHero,
  intelMeta,
  intelPay,
  intelPlace,
  intelRun,
  intelTitle,
  intelWhy,
  intelWords,
} from "@/data/content/crisp-intel";

import { Container, Grid } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, StageHero, Statement } from "../stage";
import { BaseCards } from "./base-cards";
import { FieldsScene } from "./fields-scene";
import { PayScene } from "./pay-scene";
import { PlaceScene } from "./place-scene";
import { RunScene } from "./run-scene";
import { TitleScene } from "./title-scene";
import { WhyPanels } from "./why-panels";
import { WordsScene } from "./words-scene";

/**
 * Aplify Intelligence (`/aplify-intelligence`), 19 Dec 2026: the page for
 * what the site had only mentioned in passing. One idea a section, one
 * large drawing each, no two neighbours alike:
 *
 *   hero    one job read down field by field on a moving camera, full width
 *   why     a grey band: the two causes as two cards, each with a drawing
 *   pay     copy left; five ways of typing pay becoming one, right
 *   place   the black scene left: the wrong pin, the right pin, one region;
 *           copy right
 *   title   copy left; a title taken apart into its fields, right
 *   words   a grey band: the description rewritten, left; copy right
 *   guard   the page's one blue panel: words, never facts
 *   run     a week in one job's life, drawn across the full width
 *   base    a grey band: six cards with small scenes, as on Home
 *   close   the two-tone statement
 */

const Why = () => (
  <section aria-label={intelWhy.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Intro eyebrow={intelWhy.eyebrow} heading={intelWhy.heading} copy={intelWhy.copy} />
      <div className="mt-14">
        <WhyPanels />
      </div>
    </Container>
  </section>
);

/** A deeper section: the problem and three points on one side, its drawing on the other. */
const Part = ({
  brief,
  scene,
  flip = false,
  band = false,
}: {
  brief: Parameters<typeof Brief>[0];
  scene: React.ReactNode;
  flip?: boolean;
  band?: boolean;
}) => (
  <section aria-labelledby={`${brief.id}-title`} className={`py-20 md:py-28 ${band ? "bg-crisp-band" : ""}`}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...brief} className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`} />
        <Reveal variant="rise" className={`col-span-12 lg:col-span-6 ${flip ? "lg:order-1" : "lg:col-start-7"}`}>
          {scene}
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Guard = () => (
  <Statement id="intel-guard" {...intelGuard}>
    <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 border-t border-crisp-action-ink/30 pt-10">
      {intelGuard.rules.map((r) => (
        <li key={r} className="flex items-center gap-2.5 text-crisp-body">
          <Check aria-hidden strokeWidth={2} className="size-5" />
          {r}
        </li>
      ))}
    </ul>
  </Statement>
);

const Run = () => (
  <section aria-label={intelRun.eyebrow} className="pb-20 md:pb-28">
    <Container>
      <Intro eyebrow={intelRun.eyebrow} heading={intelRun.heading} copy={intelRun.copy} />
      <Reveal variant="rise" className="mt-14">
        <RunScene />
      </Reveal>
      <ul className="mt-10 grid gap-x-crisp-gutter gap-y-6 md:grid-cols-3">
        {intelRun.points.map((point, i) => (
          <Reveal key={point.lead} tag="li" variant="up" delay={i * 80} className="border-t border-crisp-rule pt-5 text-crisp-ui leading-crisp-body text-crisp-muted">
            <span className="font-medium text-crisp-ink">{point.lead}</span> {point.text}
          </Reveal>
        ))}
      </ul>
    </Container>
  </section>
);

const Base = () => (
  <section aria-label={intelBase.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Intro eyebrow={intelBase.eyebrow} heading={intelBase.heading} copy={intelBase.copy} />
      <div className="mt-14">
        <BaseCards />
      </div>
    </Container>
  </section>
);

export const CrispIntelView = () => (
  <CrispShell current={intelMeta.path}>
    <StageHero id="intel-hero" layout="center" bare {...intelHero}>
      <FieldsScene />
    </StageHero>
    <Why />
    <Part brief={intelPay} scene={<PayScene />} />
    <Part brief={intelPlace} scene={<PlaceScene />} flip />
    <Part brief={intelTitle} scene={<TitleScene />} />
    <Part brief={intelWords} scene={<WordsScene />} flip band />
    <Guard />
    <Run />
    <Base />
    <CloseBand {...intelClose} />
  </CrispShell>
);
