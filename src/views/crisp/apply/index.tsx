import { FileText, MailCheck, Megaphone, MousePointerClick, Search } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
  applyAts,
  applyChanges,
  applyChoice,
  applyClose,
  applyForm,
  applyHero,
  applyMeta,
  applyReasons,
} from "@/data/content/crisp-apply";

import { Marks } from "../marks";
import { Container, Grid, ICON_STROKE } from "../primitives";
import { CrispRace } from "../race";
import { LiveOn } from "../customers/live-on";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, StageHero } from "../stage";
import { BuilderScene } from "./builder-scene";
import { LandsScene } from "./lands-scene";
import { ApplyProof } from "./proof";
import { QuestionsScene } from "./questions-scene";
import { ReasonTabs } from "./scenes";

/**
 * Aplify Apply (`/aplify-apply`), redesigned 15 Dec 2026 to the Job search
 * standard. The money page, told as an argument:
 *
 *   hero     the two ways to apply, side by side: a list that never ends,
 *            and a phone that finishes
 *   why      a grey band: four reasons people leave, one at a time, each
 *            with one large drawing
 *   changes  copy left; the kind "not suitable" page on a violet stage right
 *   form     a form being built on a blue stage left; copy right
 *   proof    the page's gradient: Brandon Trust, then the cost example
 *   lands    copy left; the application's record on a blue stage right
 *   choice   a grey band: with it and without it, in one card
 *   close    the two-tone statement
 */
const section = "py-20 md:py-28";

const Why = () => (
  <section aria-label={applyReasons.eyebrow} className={`mt-20 bg-crisp-band md:mt-28 ${section}`}>
    <Container>
      <Intro eyebrow={applyReasons.eyebrow} heading={applyReasons.heading} copy={applyReasons.copy} center />
      <Reveal variant="rise" className="mt-12">
        <ReasonTabs />
      </Reveal>
    </Container>
  </section>
);

const Changes = () => (
  <section id="changes" aria-labelledby={`${applyChanges.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...applyChanges} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <QuestionsScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** The form: a form being built, not being filled in. */
const Form = () => (
  <section aria-labelledby={`${applyForm.id}-title`}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...applyForm} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
        <Reveal variant="rise" className="col-span-12 lg:order-1 lg:col-span-6">
          <BuilderScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Lands = () => (
  <section id="ats" aria-labelledby={`${applyAts.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...applyAts} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <LandsScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const CHOICE_ICONS = { page: FileText, found: Search, apply: MousePointerClick, source: Megaphone, touch: MailCheck } as const;

/**
 * Your choice: what turning Aplify Apply on brings, and what stays as it is
 * without it. Not two matching columns of bullets: the "with" side is the
 * black card and carries the weight (each point its own icon, lead and
 * line, and the marks of the places a job's page is read), the "without"
 * side is a quiet outlined card of four plain facts.
 */
const Choice = () => (
  <section aria-label={applyChoice.eyebrow} className={section}>
    <Container>
      <Intro eyebrow={applyChoice.eyebrow} heading={applyChoice.heading} copy={applyChoice.copy} center />
      <Reveal variant="rise" className="mt-14">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-crisp-stage bg-crisp-night p-6 text-crisp-ground md:p-12 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <p className="text-crisp-title leading-crisp-title tracking-crisp-title">{applyChoice.with.label}</p>
              <p className="flex items-center gap-3 text-crisp-small text-crisp-ground/60">
                <Marks names={applyChoice.marks} dark />
                {applyChoice.marksLine}
              </p>
            </div>
            <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {applyChoice.with.points.map((p) => {
                const Icon = CHOICE_ICONS[p.icon];
                return (
                  <li key={p.lead} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="grid size-10 place-items-center rounded-full bg-crisp-ground/10 text-crisp-accent-light">
                      <Icon aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
                    </span>
                    <span>
                      <span className="block text-crisp-button font-medium">{p.lead}</span>
                      <span className="mt-1 block text-crisp-ui leading-crisp-body text-crisp-ground/60">{p.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-crisp-stage border border-crisp-rule bg-crisp-surface p-6 md:p-12 lg:col-span-4">
            <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-muted">
              {applyChoice.without.label}
            </p>
            <ul className="mt-10">
              {applyChoice.without.points.map((p) => (
                <li
                  key={p}
                  className="border-t border-crisp-rule py-4 text-crisp-ui leading-crisp-body text-crisp-muted last:border-b"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Container>
  </section>
);

export const CrispApplyView = () => (
  <CrispShell current={applyMeta.path}>
    {/* The race, moved here from Home (17 Dec 2026). The line that used to
        close it is out for now (Stephen, 18 Dec 2026: it floated). */}
    <StageHero id="apply-hero" layout="center" bare {...applyHero}>
      <CrispRace />
    </StageHero>
    <Why />
    <Changes />
    <Form />
    <ApplyProof />
    <Lands />
    <Choice />
    {/* The clients running it today, with links out to their live pages. */}
    <LiveOn part="apply" />
    <CloseBand {...applyClose} />
  </CrispShell>
);
