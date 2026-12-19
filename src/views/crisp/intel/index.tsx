import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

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

import { Container, Grid, ICON_STROKE } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, Spec, StageHero, Statement } from "../stage";
import { FieldsScene } from "./fields-scene";
import { PayScene } from "./pay-scene";
import { PlaceScene } from "./place-scene";
import { TitleScene } from "./title-scene";
import { WordsScene } from "./words-scene";

/**
 * Aplify Intelligence (`/aplify-intelligence`), 19 Dec 2026: the page for
 * what the site had only mentioned in passing. One idea a section, one
 * large drawing each, no two neighbours alike:
 *
 *   hero    one job read down field by field, nine fields, full width
 *   why     a grey band, type only: the two causes, neither anyone's fault
 *   pay     copy left; five ways of typing pay becoming one, right
 *   place   the black scene left: the wrong pin, the right pin, one region;
 *           copy right
 *   title   copy left; a title taken apart into its fields, right
 *   words   a grey band: the description rewritten, left; copy right
 *   guard   the page's one blue panel: words, never facts
 *   run     copy left; how it runs, as a spec sheet, right
 *   base    a grey band: the six things that stand on a clean job, linked
 *   close   the two-tone statement
 */

const Why = () => (
  <section aria-label={intelWhy.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Intro eyebrow={intelWhy.eyebrow} heading={intelWhy.heading} copy={intelWhy.copy} />
      <Grid className="mt-14 gap-y-12">
        {intelWhy.causes.map((c, i) => (
          <Reveal
            key={c.title}
            variant="up"
            delay={i * 80}
            className={`col-span-12 border-t border-crisp-ink pt-8 md:col-span-6 ${i === 1 ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}`}
          >
            <h3 className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{c.title}</h3>
            <p className="mt-4 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">{c.text}</p>
            <ul className="mt-8">
              {c.points.map((point) => (
                <li key={point} className="border-t border-crisp-rule py-3.5 text-crisp-ui text-crisp-ink">
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </Grid>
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
      <Grid className="items-start gap-y-12">
        <Intro eyebrow={intelRun.eyebrow} heading={intelRun.heading} copy={intelRun.copy} className="col-span-12 lg:col-span-5" />
        <Reveal variant="up" delay={80} className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Spec rows={intelRun.rows} />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Base = () => (
  <section aria-label={intelBase.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Intro eyebrow={intelBase.eyebrow} heading={intelBase.heading} copy={intelBase.copy} />
      <ul className="mt-14 grid gap-x-crisp-gutter gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {intelBase.items.map((it, i) => (
          <Reveal key={it.title} tag="li" variant="up" delay={(i % 3) * 80} className="border-t border-crisp-ink pt-6">
            <h3 className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{it.title}</h3>
            <p className="mt-3 max-w-crisp-measure-card text-crisp-ui leading-crisp-body text-crisp-muted">{it.text}</p>
            <Link
              href={it.href}
              className="mt-5 inline-flex items-center gap-2 text-crisp-ui font-medium text-crisp-accent transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
            >
              {it.link}
              <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
            </Link>
          </Reveal>
        ))}
      </ul>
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
