import { CornerDownRight } from "lucide-react";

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

import { crispCompare } from "@/data/content/crisp";

import { Bullet, CardLabel, Container, Grid, ICON_STROKE } from "../primitives";
import { CrispRace } from "../race";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, Stage, StageHero } from "../stage";
import { HandoffRecord } from "./handoff-record";
import { ApplyProof } from "./proof";
import { NotSuitable, ReasonTabs } from "./scenes";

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
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Stage tone="violet" tall>
            <NotSuitable />
          </Stage>
        </div>
      </Grid>
    </Container>
  </section>
);

/**
 * The form: a form being built, not being filled in. Six fields, one of
 * which only appears after a yes, which is the point: it asks what this job
 * needs and nothing else.
 */
const Form = () => {
  const { builder } = applyForm;
  return (
    <section aria-labelledby={`${applyForm.id}-title`}>
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...applyForm} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
          <div className="col-span-12 lg:order-1 lg:col-span-6">
            <Stage tone="blue" tall>
              <div
                role="img"
                aria-label={builder.label}
                className="w-full max-w-md overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface"
              >
                <p className="flex items-center justify-between gap-4 border-b border-crisp-rule px-6 py-4 text-crisp-small">
                  <span className="font-medium text-crisp-ink">{builder.title}</span>
                  <span className="text-crisp-muted">{builder.job}</span>
                </p>
                <ul className="flex flex-col gap-2 p-4 md:p-5">
                  {builder.fields.map((f) => {
                    const cond = "when" in f;
                    return (
                      <li
                        key={f.name}
                        className={`flex items-center justify-between gap-4 rounded-crisp-small border px-4 py-3 ${cond ? "ml-4 border-crisp-accent bg-crisp-accent-wash md:ml-6" : "border-crisp-rule"}`}
                      >
                        <span className="flex min-w-0 items-start gap-2.5">
                          {cond ? (
                            <CornerDownRight aria-hidden strokeWidth={ICON_STROKE} className="mt-0.5 size-4 shrink-0 text-crisp-accent" />
                          ) : null}
                          <span>
                            <span className="block text-crisp-ui font-medium text-crisp-ink">{f.name.replace(/\u00a0/g, " ")}</span>
                            {cond ? <span className="mt-0.5 block text-crisp-small text-crisp-accent">{f.when}</span> : null}
                          </span>
                        </span>
                        <span className="shrink-0 rounded-full bg-crisp-wash px-2.5 py-1 text-crisp-small text-crisp-muted">
                          {f.kind}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="border-t border-crisp-rule px-6 py-4 text-crisp-small text-crisp-muted">{builder.foot}</p>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

const Lands = () => (
  <section id="ats" aria-labelledby={`${applyAts.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...applyAts} className="col-span-12 lg:col-span-5" />
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Stage tone="blue" tall>
            <div className="w-full max-w-xl">
              <HandoffRecord />
            </div>
          </Stage>
        </div>
      </Grid>
    </Container>
  </section>
);

const Choice = () => (
  <section aria-label={applyChoice.eyebrow} className={`bg-crisp-band ${section}`}>
    <Container>
      <Intro {...applyChoice} center />
      <Reveal variant="rise" className="mx-auto mt-12 max-w-5xl">
        <div className="grid overflow-hidden rounded-crisp-stage bg-crisp-surface md:grid-cols-2">
          {applyChoice.columns.map((col, i) => {
            const good = col.tone === "outcome";
            return (
              <div
                key={col.label}
                className={`p-8 md:p-12 ${i === 0 ? "bg-crisp-outcome-wash" : ""}`}
              >
                <CardLabel tone={good ? "outcome" : "muted"}>{col.label}</CardLabel>
                <ul className="mt-8 flex flex-col gap-5">
                  {col.points.map((p) => (
                    <li
                      key={p}
                      className={`grid grid-cols-[auto_minmax(0,1fr)] gap-4 text-crisp-body leading-crisp-body ${good ? "text-crisp-ink" : "text-crisp-muted"}`}
                    >
                      {good ? (
                        <Bullet tone="outcome" />
                      ) : (
                        <span aria-hidden className="mt-[0.5em] size-crisp-marker shrink-0 bg-crisp-wash-strong" />
                      )}
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Container>
  </section>
);

export const CrispApplyView = () => (
  <CrispShell current={applyMeta.path}>
    {/* The race, moved here from Home (17 Dec 2026), with the line that
        used to close it there. */}
    <StageHero id="apply-hero" layout="center" bare {...applyHero}>
      <CrispRace />
      <Reveal variant="up">
        <p className="mt-16 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-muted md:mt-24">
          <span className="inline-block text-balance">{crispCompare.statementMuted}</span>{" "}
          <b className="inline-block font-normal text-balance text-crisp-ink">{crispCompare.statement}</b>
        </p>
      </Reveal>
    </StageHero>
    <Why />
    <Changes />
    <Form />
    <ApplyProof />
    <Lands />
    <Choice />
    <CloseBand {...applyClose} />
  </CrispShell>
);
