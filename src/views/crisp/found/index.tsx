import { Check } from "lucide-react";

import { foundClean, foundClose, foundGuard, foundHero, foundImport, foundMeta } from "@/data/content/crisp-found";

import { Container, Grid } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Intro, Stage, StageHero, Statement } from "../stage";
import { Ai, Boards, ChannelStrip, Google, GoogleSeen, Organic } from "./channels";
import { CleanUp } from "./scenes";

/**
 * Get found (`/get-found`), redesigned 15 Dec 2026 to the Job search
 * standard: one idea a section, one large piece of drawn product, no two
 * neighbours alike. The page follows a job's own journey:
 *
 *   hero     the headline, then the four places a job goes as one panel of
 *            quick links with the platforms' marks (15 Dec 2026: where the
 *            jobs go comes first)
 *   google, organic, AI search, boards
 *            a full section each (`channels.tsx`): the problem, the fix,
 *            one tall drawing, the platform's own mark beside the label
 *   clean    a grey band: one job, before and after, full width
 *   guard    the page's gradient: what Aplify Intelligence will never do
 *   import   copy left, last night's import in three figures right
 *   close    the two-tone statement
 */
const Guard = () => (
  <Statement id="found-guard" {...foundGuard}>
    <ul className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 border-t border-crisp-action-ink/30 pt-10">
      {foundGuard.rules.map((r) => (
        <li key={r} className="flex items-center gap-2.5 text-crisp-body">
          <Check aria-hidden strokeWidth={2} className="size-5" />
          {r}
        </li>
      ))}
    </ul>
  </Statement>
);

const Import = () => {
  const { report } = foundImport;
  return (
    <section aria-label={foundImport.eyebrow} className="pb-20 md:pb-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <Intro {...foundImport} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="blue">
              <div className="w-full max-w-md rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6 md:p-8">
                <p className="text-crisp-small font-medium text-crisp-muted">{report.title}</p>
                <dl className="mt-6 grid grid-cols-3 gap-6">
                  {report.rows.map((r, i) => (
                    <div key={r.label}>
                      <dd
                        className={`text-crisp-statement leading-crisp-display tracking-crisp-display tabular-nums ${i === 2 ? "text-crisp-outcome" : "text-crisp-ink"}`}
                      >
                        {r.value}
                      </dd>
                      <dt className="mt-1 text-crisp-ui text-crisp-muted">{r.label}</dt>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 border-t border-crisp-rule pt-5 text-crisp-ui leading-crisp-body text-crisp-ink">
                  {report.foot}
                </p>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

/** The clean-up, shown whole: one job as the ATS sent it and as it reads after. */
const Clean = () => (
  <section aria-label={foundClean.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Intro {...foundClean} center />
      <div className="mt-12 rounded-crisp-stage bg-crisp-surface p-4 md:p-12 [&>*]:rounded-b-crisp-card [&>*]:border-b">
        <CleanUp />
      </div>
    </Container>
  </section>
);

export const CrispFoundView = () => (
  <CrispShell current={foundMeta.path}>
    <StageHero id="found-hero" layout="center" bare {...foundHero}>
      <ChannelStrip />
    </StageHero>
    <Google />
    <GoogleSeen />
    <Organic />
    <Ai />
    <Boards />
    <Clean />
    <Guard />
    <Import />
    <CloseBand {...foundClose} />
  </CrispShell>
);
