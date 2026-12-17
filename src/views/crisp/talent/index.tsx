import { ArrowDown, Mail, RotateCcw } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
  talentChecks,
  talentClose,
  talentCandidate,
  talentEmail,
  talentHero,
  talentJoin,
  talentMatch,
  talentMeta,
  talentProblem,
  talentRecords,
  talentSearch,
} from "@/data/content/crisp-talent";

import { Container, Grid, ICON_STROKE } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, Spec, Stage, StageHero, Steps } from "../stage";
import { CandidateHome } from "./candidate-home";
import { SearchScene } from "./search-scene";

/**
 * Talent pool (`/talent-pool`), redesigned 15 Dec 2026 to the Job search
 * standard. No proof section and no gradient: no client uses it yet, and
 * nothing here implies one does.
 *
 *   hero     the pool's search, full width: plain words in, people out
 *   problem  copy left: what happens to the people you don't hire; the
 *            same applicants without a pool and with one, right
 *   joining  a grey band: a real sequence, four numbered steps on a line
 *   email    the weekly email on a violet stage left; copy right
 *   match    copy left; a new job and the people in the pool who fit, right
 *   checks   one profile with its score and reasons left; copy right
 *   records  a grey band: the claim left, a spec sheet right
 *   close    the two-tone statement
 */
const section = "py-20 md:py-28";

const CARD = "w-full rounded-crisp-card border border-crisp-rule bg-crisp-surface";

/**
 * The problem: the same applicants, twice. Without a pool the steps end
 * where they began, paying again; with one, the people are still there when
 * the next job opens. No figures: there are none to use yet.
 */
const Problem = () => {
  const { loop } = talentProblem;
  return (
    <section aria-labelledby={`${talentProblem.id}-title`} className="pt-20 md:pt-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...talentProblem} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="grey" tall>
              <div role="img" aria-label={loop.label} className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
                <div className={`${CARD} p-5`}>
                  <p className="text-crisp-small font-medium text-crisp-muted">{loop.without.label}</p>
                  <ol className="mt-4 flex flex-col gap-2">
                    {loop.without.steps.map((s, i) => (
                      <li key={s} className="flex flex-col items-start gap-2 text-crisp-ui text-crisp-muted">
                        {i ? <ArrowDown aria-hidden strokeWidth={ICON_STROKE} className="size-4" /> : null}
                        <span className="w-full rounded-crisp-small bg-crisp-wash px-3 py-2.5">{s}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-4 flex items-center gap-2 text-crisp-small text-crisp-muted">
                    <RotateCcw aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                    {loop.without.again}
                  </p>
                </div>
                <div className={`${CARD} border-crisp-outcome p-5`}>
                  <p className="text-crisp-small font-medium text-crisp-outcome">{loop.with.label}</p>
                  <ol className="mt-4 flex flex-col gap-2">
                    {loop.with.steps.map((s, i) => (
                      <li key={s} className="flex flex-col items-start gap-2 text-crisp-ui font-medium text-crisp-ink">
                        {i ? <ArrowDown aria-hidden strokeWidth={ICON_STROKE} className="size-4 text-crisp-outcome" /> : null}
                        <span className={`w-full rounded-crisp-small px-3 py-2.5 ${i ? "bg-crisp-outcome-wash" : "bg-crisp-wash"}`}>
                          {s}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

/** A new job, and the people already in the pool who fit it. Also on Home. */
export const MatchScene = () => {
  const { scene } = talentMatch;
  return (
    <div role="img" aria-label={scene.label} className="flex w-full max-w-md flex-col items-center">
      <div className="w-full rounded-crisp-card bg-crisp-ink px-6 py-5 text-crisp-ground">
        <p className="text-crisp-small opacity-70">{scene.jobLabel}</p>
        <p className="mt-1 text-crisp-button font-medium">{scene.job}</p>
        <p className="text-crisp-small opacity-70">{scene.place}</p>
      </div>
      <span aria-hidden className="h-6 w-px bg-crisp-accent" />
      <div className={`${CARD} p-5 md:p-6`}>
        <p className="text-crisp-small font-medium text-crisp-accent">{scene.fitLabel}</p>
        <ul className="mt-2">
          {talentSearch.scene.people.map((p) => (
            <li key={p.name} className="border-crisp-rule py-3 not-first:border-t">
              <span className="flex items-center justify-between gap-4">
                <span className="text-crisp-button font-medium text-crisp-ink">{p.name}</span>
                <span className="shrink-0 text-crisp-small text-crisp-muted">{p.place}</span>
              </span>
              <span className="mt-0.5 block text-crisp-small text-crisp-muted">{p.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/** Finding people again: a new job, and the people already in the pool who fit it. */
const Match = () => {
  return (
    <section aria-labelledby={`${talentMatch.id}-title`} className="pb-20 md:pb-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...talentMatch} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="blue" tall>
              <MatchScene />
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

const Join = () => (
  <section id="joining" aria-label={talentJoin.eyebrow} className={`mt-20 bg-crisp-band md:mt-28 ${section}`}>
    <Container>
      <Intro eyebrow={talentJoin.eyebrow} heading={talentJoin.heading} copy={talentJoin.copy} />
      <div className="mt-14">
        <Steps items={talentJoin.steps} />
      </div>
    </Container>
  </section>
);

/** The candidate's half: the dashboard people get for joining. */
const Theirs = () => (
  <section aria-labelledby={`${talentCandidate.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...talentCandidate} className="col-span-12 lg:col-span-5" />
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Stage tone="blue" tall>
            <CandidateHome />
          </Stage>
        </div>
      </Grid>
    </Container>
  </section>
);

const Email = () => {
  const { email } = talentEmail;
  return (
    <section aria-labelledby={`${talentEmail.id}-title`} className={section}>
      <Container>
        <Grid className="items-center gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <Stage tone="violet" tall>
              <div className="w-full max-w-md rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6 md:p-8">
                <p className="flex items-center gap-2.5 text-crisp-small text-crisp-muted">
                  <Mail aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                  {email.from}
                </p>
                <p className="mt-4 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
                  {email.subject}
                </p>
                <ul className="mt-6 flex flex-col">
                  {email.jobs.map((j) => (
                    <li key={j.title} className="flex justify-between gap-4 border-t border-crisp-rule py-3.5">
                      <span className="text-crisp-ui font-medium text-crisp-ink">{j.title}</span>
                      <span className="text-crisp-ui text-crisp-muted">{j.place}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-crisp-rule pt-4 text-crisp-small text-crisp-outcome">{email.foot}</p>
              </div>
            </Stage>
          </div>
          <Brief {...talentEmail} className="col-span-12 lg:col-span-5 lg:col-start-8" />
        </Grid>
      </Container>
    </section>
  );
};

/** One profile, read a second time: a score with its reasons, a timeline, a check. */
const Checks = () => {
  const p = talentChecks.profile;
  const label = "text-crisp-small text-crisp-muted";
  return (
    <section aria-label={talentChecks.eyebrow} className="pb-20 md:pb-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <Intro {...talentChecks} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
          <div className="col-span-12 lg:order-1 lg:col-span-6">
            <Stage tone="blue" tall>
              <div className="w-full max-w-md rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6 md:p-8">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{p.name}</p>
                    <p className="mt-1 text-crisp-ui text-crisp-muted">{p.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-accent tabular-nums">
                      {p.score}
                    </p>
                    <p className={label}>{p.outOf}</p>
                  </div>
                </div>
                <div className="mt-6 border-t border-crisp-rule pt-5">
                  <p className={label}>{p.reasonsLabel}</p>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {p.reasons.map((r) => (
                      <li key={r} className="text-crisp-ui text-crisp-ink">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 border-t border-crisp-rule pt-5">
                  <p className={label}>{p.timelineLabel}</p>
                  <div aria-hidden className="mt-3 grid grid-cols-[3fr_1fr_4fr] gap-1">
                    <span className="h-2 rounded-full bg-crisp-accent" />
                    <span className="h-2 rounded-full border border-dashed border-crisp-outcome" />
                    <span className="h-2 rounded-full bg-crisp-accent" />
                  </div>
                  <p className="mt-2 text-crisp-small text-crisp-outcome">{p.gap}</p>
                </div>
                <div className="mt-5 border-t border-crisp-rule pt-5">
                  <p className={label}>{p.checkLabel}</p>
                  <p className="mt-2 text-crisp-ui text-crisp-ink">{p.check}</p>
                </div>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

const Records = () => (
  <section aria-label={talentRecords.eyebrow} className={`bg-crisp-band ${section}`}>
    <Container>
      <Grid className="items-start gap-y-12">
        <Intro {...talentRecords} className="col-span-12 lg:col-span-5" />
        <Reveal variant="up" delay={80} className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Spec rows={talentRecords.rows} />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

export const CrispTalentView = () => (
  <CrispShell current={talentMeta.path}>
    <StageHero id="talent-hero" layout="center" {...talentHero}>
      <SearchScene />
    </StageHero>
    <Problem />
    <Join />
    <Theirs />
    <Email />
    <Match />
    <Checks />
    <Records />
    <CloseBand {...talentClose} />
  </CrispShell>
);
