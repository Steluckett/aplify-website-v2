import { Reveal } from "@/components/ui/reveal";
import {
  talentAlone,
  talentChecks,
  talentClose,
  talentCompare,
  talentCandidate,
  talentEmail,
  talentHero,
  talentJoin,
  talentManagers,
  talentMatch,
  talentMeta,
  talentPerson,
  talentProblem,
  talentRecords,
} from "@/data/content/crisp-talent";

import { Container, Grid } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, StageHero } from "../stage";
import { HomePoolScene } from "../home-pool";
import { AloneScene } from "./alone-scene";
import { CandidateScene } from "./candidate-home";
import { ChecksScene } from "./checks-scene";
import { CompareScene } from "./compare-scene";
import { EmailScene } from "./email-scene";
import { FocusPull } from "./focus-pull";
import { JoinScene } from "./join-scene";
import { PersonScene } from "./person-scene";
import { PoolScreen } from "./pool-screen";
import { ProblemScene } from "./problem-scene";
import { RecordScene } from "./record-scene";
import { UsageScene } from "./usage-scene";

/**
 * Talent pool (`/talent-pool`), redesigned 15 Dec 2026 to the Job search
 * standard. No proof section and no gradient: no client uses it yet, and
 * nothing here implies one does.
 *
 *   hero     the pool's search, full width: plain words in, people out
 *   problem  copy left: what happens to the people you don't hire; the
 *            same applicants without a pool and with one, right
 *   compare  a typical talent pool against this one, in two halves
 *   joining  a grey band: one wide card, four steps that play and can be picked
 *   email    the weekly email on a violet stage left; copy right
 *   match    copy left; a new job and the people in the pool who fit, right
 *   checks   one profile with its score and reasons left; copy right
 *   managers copy left; a month of the team's usage right
 *   records  a grey band: the claim left, a spec sheet right
 *   alone    the pool on its own beside a site that stays; copy right
 *   close    the two-tone statement
 */
const section = "py-20 md:py-28";

/** The problem: one job played twice, without a talent pool and with one. */
const Problem = () => (
  <section aria-labelledby={`${talentProblem.id}-title`} className="pt-20 md:pt-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...talentProblem} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ProblemScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/**
 * Finding people again, given the page's one full-width picture: the whole
 * talent pool screen, pulled into focus as it arrives. Then what it does,
 * in a row.
 */
const Match = () => (
  <section aria-label={talentMatch.eyebrow} className="pb-20 md:pb-28">
    <Container>
      <Intro eyebrow={talentMatch.eyebrow} heading={talentMatch.heading} copy={talentMatch.problem} center />
      <div className="mt-12 md:mt-16">
        <FocusPull>
          <PoolScreen />
        </FocusPull>
      </div>
      <Reveal variant="up">
        <ul className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {talentMatch.points.map((p) => (
            <li key={p.lead} className="border-t border-crisp-rule pt-5 text-crisp-ui leading-crisp-body text-crisp-muted">
              <b className="font-medium text-crisp-ink">{p.lead}</b> {p.text}
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  </section>
);

/** What makes this pool different: a typical pool against this one. */
const Compare = () => (
  <section aria-label={talentCompare.eyebrow} className="pt-20 md:pt-28">
    <Container>
      <Intro eyebrow={talentCompare.eyebrow} heading={talentCompare.heading} copy={talentCompare.copy} center />
      <Reveal variant="rise" className="mt-12 md:mt-14">
        <CompareScene />
      </Reveal>
    </Container>
  </section>
);

const Join = () => (
  <section id="joining" aria-label={talentJoin.eyebrow} className={`mt-20 bg-crisp-band md:mt-28 ${section}`}>
    <Container>
      <Intro eyebrow={talentJoin.eyebrow} heading={talentJoin.heading} copy={talentJoin.copy} center />
      <Reveal variant="rise" className="mt-14">
        <JoinScene />
      </Reveal>
    </Container>
  </section>
);

/** The candidate's half: the dashboard people get for joining. A placeholder drawing for now. */
const Theirs = () => (
  <section aria-labelledby={`${talentCandidate.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...talentCandidate} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <CandidateScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Email = () => (
  <section aria-labelledby={`${talentEmail.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Reveal variant="rise" className="col-span-12 lg:col-span-6">
          <EmailScene />
        </Reveal>
        <Brief {...talentEmail} className="col-span-12 lg:col-span-5 lg:col-start-8" />
      </Grid>
    </Container>
  </section>
);

/** One person opened: the recruiter's pop-up, with its score, notes and jobs. */
const Person = () => (
  <section aria-label={talentPerson.eyebrow} className="pb-20 md:pb-28">
    <Container>
      <Intro eyebrow={talentPerson.eyebrow} heading={talentPerson.heading} copy={talentPerson.copy} center />
      <Reveal variant="rise" className="mt-12 md:mt-14">
        <PersonScene />
      </Reveal>
    </Container>
  </section>
);

/** One profile, read a second time: a score with its reasons, a timeline, a check. */
const Checks = () => (
  <section aria-label={talentChecks.eyebrow} className="pb-20 md:pb-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Intro {...talentChecks} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
        <Reveal variant="rise" className="col-span-12 lg:order-1 lg:col-span-6">
          <ChecksScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** For managers: who is using the pool, person by person. */
const Managers = () => (
  <section aria-labelledby={`${talentManagers.id}-title`} className="pb-20 md:pb-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...talentManagers} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <UsageScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Records = () => (
  <section aria-labelledby={`${talentRecords.id}-title`} className={`bg-crisp-band ${section}`}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Reveal variant="rise" className="col-span-12 lg:col-span-6">
          <RecordScene />
        </Reveal>
        <Brief {...talentRecords} className="col-span-12 lg:col-span-5 lg:col-start-8" />
      </Grid>
    </Container>
  </section>
);

/** The talent pool sold on its own: the pool beside a site that stays; copy left. */
const Alone = () => (
  <section aria-labelledby={`${talentAlone.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...talentAlone} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <AloneScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

export const CrispTalentView = () => (
  <CrispShell current={talentMeta.path}>
    {/* The recruiter's side, as on Home, but light: a page never leads with a
        dark graphic (Stephen, 18 Dec 2026). Edge to edge, full width. */}
    <StageHero id="talent-hero" layout="center" bare {...talentHero}>
      <Reveal variant="rise">
        <HomePoolScene light />
      </Reveal>
    </StageHero>
    <Problem />
    <Compare />
    <Join />
    <Theirs />
    <Email />
    <Match />
    <Person />
    <Checks />
    <Managers />
    <Records />
    <Alone />
    <CloseBand {...talentClose} />
  </CrispShell>
);
