import { ArrowRight, CornerDownLeft, Mail } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
  platformAts,
  platformCandidates,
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
import { Brief, Intro, Spec, Stage, StageHero, Statement, Steps } from "../stage";
import { Chrome } from "../ui";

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

/** The hero: the applications list, as a recruiter sees it. */
const Dashboard = () => {
  const { table } = platformHero;
  const head = "px-5 py-3 text-left text-crisp-small font-medium text-crisp-muted";
  const cell = "px-5 py-4 text-crisp-ui";
  return (
    <div className="w-full overflow-hidden rounded-t-crisp-card border border-b-0 border-crisp-rule bg-crisp-surface">
      <Chrome address={table.address} />
      <table aria-label={table.label} className="w-full border-collapse">
        <thead>
          <tr className="border-b border-crisp-rule">
            <th scope="col" className={head}>{table.columns.person}</th>
            <th scope="col" className={`${head} hidden sm:table-cell`}>{table.columns.job}</th>
            <th scope="col" className={`${head} hidden lg:table-cell`}>{table.columns.source}</th>
            <th scope="col" className={`${head} hidden lg:table-cell`}>{table.columns.distance}</th>
            <th scope="col" className={`${head} text-right`}>{table.columns.status}</th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r.person} className="not-last:border-b not-last:border-crisp-rule">
              <th scope="row" className={`${cell} text-left font-medium text-crisp-ink`}>{r.person}</th>
              <td className={`${cell} hidden text-crisp-ink sm:table-cell`}>{r.job}</td>
              <td className={`${cell} hidden text-crisp-muted lg:table-cell`}>{r.source}</td>
              <td className={`${cell} hidden text-crisp-muted tabular-nums lg:table-cell`}>{r.distance}</td>
              <td className={`${cell} text-right`}>
                <span className="rounded-full bg-crisp-outcome-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-outcome">
                  {r.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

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

const CARD = "w-full rounded-crisp-card border border-crisp-rule bg-crisp-surface";

/** The dashboard, deeper: the four headline figures and one person's timeline. */
const Dash = () => {
  const { glance } = platformDash;
  return (
    <section aria-labelledby={`${platformDash.id}-title`} className="pb-20 md:pb-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...platformDash} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="blue" tall>
              <div role="img" aria-label={glance.label} className="flex w-full max-w-md flex-col gap-4">
                <dl className="grid grid-cols-2 gap-4">
                  {glance.tiles.map((t, i) => (
                    <div key={t.label} className={`${CARD} p-5`}>
                      <dd
                        className={`text-crisp-statement leading-crisp-display tracking-crisp-display tabular-nums ${i === 3 ? "text-crisp-outcome" : "text-crisp-ink"}`}
                      >
                        {t.value}
                      </dd>
                      <dt className="mt-1 text-crisp-small text-crisp-muted">{t.label}</dt>
                    </div>
                  ))}
                </dl>
                <div className={`${CARD} p-5 md:p-6`}>
                  <p className="flex items-center justify-between gap-4">
                    <span className="text-crisp-button font-medium text-crisp-ink">{glance.person}</span>
                    <span className="rounded-full bg-crisp-wash px-2.5 py-1 text-crisp-small text-crisp-muted">
                      {glance.applied}
                    </span>
                  </p>
                  <ol className="mt-3">
                    {glance.timeline.map((e) => (
                      <li
                        key={e.what}
                        className="flex items-center justify-between gap-4 border-crisp-rule py-2.5 text-crisp-ui not-first:border-t"
                      >
                        <span className="text-crisp-ink">{e.what}</span>
                        <span className="shrink-0 text-crisp-small text-crisp-muted">{e.when}</span>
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

/** One candidate email in the client's voice, and the steps that each send one. Also on Home. */
export const EmailCard = () => {
  const { email } = platformCandidates;
  return (
    <div className={`${CARD} max-w-md p-6`}>
      <p className="flex items-center gap-2.5 text-crisp-small text-crisp-muted">
        <Mail aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
        {email.from}
      </p>
      <p className="mt-4 text-crisp-button font-medium text-crisp-ink">{email.subject}</p>
      <p className="mt-2 text-crisp-ui leading-crisp-body text-crisp-muted">{email.body}</p>
      <ol className="mt-5 flex flex-col border-t border-crisp-rule pt-2">
        {email.steps.map((s, i) => (
          <li
            key={s}
            className="flex items-center justify-between gap-4 py-2.5 text-crisp-ui not-last:border-b not-last:border-crisp-rule"
          >
            <span className={i === 0 ? "font-medium text-crisp-ink" : "text-crisp-muted"}>{s}</span>
            <span className={`text-crisp-small ${i === 0 ? "text-crisp-outcome" : "text-crisp-muted"}`}>
              {email.sent}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

/** Candidate emails: one email in the client's voice, and the steps that each send one. */
const Emails = () => {
  return (
    <section aria-labelledby={`${platformEmails.id}-title`} className="pb-20 md:pb-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...platformEmails} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
          <div className="col-span-12 lg:order-1 lg:col-span-6">
            <Stage tone="violet" tall>
              <EmailCard />
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

/** Reporting: where each applicant came from, in channels people recognise. */
const Report = () => {
  const { sources } = platformCandidates;
  return (
    <section aria-labelledby={`${platformReport.id}-title`} className="pb-20 md:pb-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...platformReport} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="blue" tall>
              <div className={`${CARD} max-w-md p-6`}>
                <p className="text-crisp-small font-medium text-crisp-muted">{sources.title}</p>
                <ul className="mt-5 flex flex-col gap-4">
                  {sources.bars.map((b, i) => (
                    <li key={b.label}>
                      <span className="text-crisp-ui text-crisp-ink">{b.label}</span>
                      <span aria-hidden className="mt-1.5 block h-2 rounded-full bg-crisp-wash">
                        <span
                          className={`block h-full rounded-full ${i === 0 ? "bg-crisp-accent" : "bg-crisp-wash-strong"}`}
                          style={{ width: `${b.share}%` }}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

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
    <StageHero id="platform-hero" layout="center" {...platformHero}>
      <Dashboard />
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
