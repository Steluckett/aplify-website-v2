import { ArrowRight, CornerDownLeft } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
  platformAts,
  platformClose,
  platformDash,
  platformEmails,
  platformHero,
  platformMeta,
  platformQuote,
  platformReport,
  platformSecurity,
  platformStart,
} from "@/data/content/crisp-platform";

import { Container, Grid, ICON_STROKE } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { HomePlatformScene } from "../home-platform";
import { Brief, Intro, Spec, StageHero, Statement, Steps } from "../stage";
import { EmailsScene } from "./emails-scene";
import { GlanceScene } from "./glance-scene";
import { ReportScene } from "./report-scene";

/**
 * Platform (`/platform`), redesigned 15 Dec 2026 to the Job search standard.
 * For recruiters and IT, so it gets calmer as it goes:
 *
 *   hero      the dashboard itself, full width: the applications list
 *   quote     type only: what a recruitment team said about using it
 *   dash      copy left: why an ATS screen isn't a quick look; four figures
 *             and one person's timeline right
 *   ats       the page's gradient: keep your ATS, drawn as a three-node line
 *   emails    an email and its steps left; why silence costs, right
 *   report    copy left: why budget follows habit; where applicants came from right
 *   security  a grey band: the claim on the left, a spec sheet on the right
 *   start     a real sequence, drawn as numbered steps on a line
 *   close     the two-tone statement
 */

/** What a recruitment team said, set large and left alone. */
const Quote = () => (
  <section aria-label={platformQuote.org} className="py-20 md:py-28">
    <Container>
      <Reveal variant="up">
        <figure className="mx-auto max-w-crisp-measure-head text-center">
          <blockquote className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">
            “{platformQuote.quote}”
          </blockquote>
          <figcaption className="mt-8 text-crisp-ui text-crisp-muted">
            {platformQuote.name}, {platformQuote.org}
          </figcaption>
        </figure>
      </Reveal>
    </Container>
  </section>
);

/** Keep your ATS: three nodes on a line, and the return leg into a connected ATS. */
const Ats = () => {
  const { flow } = platformAts;
  const node = "rounded-full border border-crisp-action-ink/40 px-6 py-3 text-crisp-button font-medium";
  const leg = "flex items-center gap-2 text-crisp-small";
  return (
    <Statement id="platform-ats" eyebrow={platformAts.eyebrow} heading={platformAts.heading} copy={platformAts.copy} tight>
      <div className="mt-14 flex w-full max-w-3xl flex-col items-center border-t border-crisp-action-ink/30 pt-12">
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-5">
          <span className={node}>{flow.ats}</span>
          <span className={leg}>
            {flow.jobs}
            <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4 rotate-90 md:rotate-0" />
          </span>
          <span className={`${node} bg-crisp-action-ink text-crisp-action`}>{flow.aplify}</span>
          <span className={leg}>
            {flow.applications}
            <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4 rotate-90 md:rotate-0" />
          </span>
          <span className={node}>{flow.dashboard}</span>
        </div>
        <p className="mt-8 flex items-center gap-2.5 rounded-full border border-crisp-action-ink/50 px-5 py-2.5 text-crisp-small">
          <CornerDownLeft aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
          {platformAts.request}
        </p>
      </div>
    </Statement>
  );
};

/** The dashboard, deeper: the four headline figures and one person's history. */
const Dash = () => (
  <section aria-labelledby={`${platformDash.id}-title`} className="pb-20 md:pb-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...platformDash} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <GlanceScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** Candidate emails: one email in the client's voice, and the steps that each send one. */
const Emails = () => (
  <section aria-labelledby={`${platformEmails.id}-title`} className="pb-20 md:pb-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...platformEmails} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
        <Reveal variant="rise" className="col-span-12 lg:order-1 lg:col-span-6">
          <EmailsScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** Reporting: where each applicant came from, in channels people recognise. */
const Report = () => (
  <section aria-labelledby={`${platformReport.id}-title`} className="pb-20 md:pb-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...platformReport} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ReportScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Security = () => (
  <section id="security" aria-label={platformSecurity.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Grid className="items-start gap-y-12">
        <Intro {...platformSecurity} className="col-span-12 lg:col-span-5" />
        <Reveal variant="up" delay={80} className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Spec rows={platformSecurity.rows} />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Start = () => (
  <section aria-label={platformStart.eyebrow} className="py-20 md:py-28">
    <Container>
      <Intro eyebrow={platformStart.eyebrow} heading={platformStart.heading} />
      <div className="mt-14">
        <Steps items={platformStart.steps} />
      </div>
    </Container>
  </section>
);

export const CrispPlatformView = () => (
  <CrispShell current={platformMeta.path}>
    {/* The dashboard itself, as on Home: one self-playing take, edge to edge. */}
    <StageHero id="platform-hero" layout="center" bare {...platformHero}>
      <Reveal variant="rise">
        <HomePlatformScene />
      </Reveal>
    </StageHero>
    <Quote />
    <Dash />
    <Ats />
    <Emails />
    <Report />
    <Security />
    <Start />
    <CloseBand {...platformClose} />
  </CrispShell>
);
