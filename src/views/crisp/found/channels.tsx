import { ArrowDown, ArrowRight, Rss } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { MarkName } from "@/data/content/crisp-found";
import {
  foundAi,
  foundBoards,
  foundGoogle,
  foundOrganic,
  foundOut,
} from "@/data/content/crisp-found";

import { Marks } from "../marks";
import { Container, Grid, ICON_STROKE, Sentences } from "../primitives";
import { Brief, EYEBROW } from "../stage";
import { BoardsScene } from "./boards-scene";
import { CheckScene } from "./check-scene";
import { OrganicScene } from "./organic-scene";
import { RoutesScene } from "./routes-scene";

/**
 * Where the clean job goes: an index, then a full section each for Google
 * for Jobs, organic search, AI search and the job boards (Stephen, 15 Dec
 * 2026: they have the depth, give them the space; show the platforms' marks;
 * explain the problem before the fix).
 *
 * Each section says why the job is not found today, then what Aplify does,
 * then shows it in one drawing. The four are laid out differently so the run
 * does not read as one block pasted four times:
 *
 *   Google     grey band, copy left, the facts Google reads as a table right
 *   organic    white, the job page and its sitemap left, copy right
 *   AI search  grey band, centred: two routes and a statement, then the proof
 *   boards     white, copy left, one list fanning out to a feed per board
 */
const H2 =
  "mt-5 max-w-crisp-measure-section text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink";
const COPY =
  "max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted";
const ANCHOR = "scroll-mt-crisp-header";
/* Table cells are narrow on a phone, so their words must be free to wrap:
   the no-widow tie that suits a headline would push them out of the card. */
const loose = (t: string) => t.replace(/\u00a0/g, " ");

/** A section's label with its platform marks beside it. */
const Label = ({
  marks,
  children,
}: {
  marks?: readonly MarkName[];
  children: ReactNode;
}) => (
  <Reveal variant="fade">
    <div className="flex items-center gap-3">
      {marks ? <Marks names={marks} /> : null}
      <p className={EYEBROW}>{children}</p>
    </div>
  </Reveal>
);

/**
 * The four ways in, as one white panel of quick links, ruled into four (it
 * was grey; white reads cleaner under the headline, Stephen, 15 Dec 2026). It is the hero's own
 * picture (Stephen, 15 Dec 2026): where the jobs go is the page's subject,
 * so it is the first thing shown, and each cell jumps to its section.
 */
export const ChannelStrip = () => (
  <nav aria-label={foundOut.eyebrow}>
    <ul className="grid grid-cols-2 overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:grid-cols-4">
      {foundOut.channels.map((ch) => (
        <li
          key={ch.href}
          className="border-crisp-rule odd:border-r lg:not-last:border-r [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
        >
          <a
            href={ch.href}
            className="group flex h-full flex-col gap-8 p-4 transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-crisp-accent-wash focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crisp-action md:p-8"
          >
            <span className="flex items-center justify-between">
              {ch.marks.length ? (
                <Marks names={ch.marks} />
              ) : (
                <span className="flex size-10 items-center justify-center rounded-full border border-crisp-rule bg-crisp-surface text-crisp-accent">
                  <Rss
                    aria-hidden
                    strokeWidth={ICON_STROKE}
                    className="size-5"
                  />
                </span>
              )}
              <span className="flex size-9 items-center justify-center rounded-full border border-crisp-rule text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance group-hover:border-crisp-accent group-hover:bg-crisp-accent group-hover:text-crisp-action-ink">
                <ArrowDown
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-4"
                />
              </span>
            </span>
            <span>
              <span className="block text-crisp-body leading-crisp-title font-medium text-crisp-ink md:text-crisp-title md:font-normal md:tracking-crisp-title">
                {ch.label}
              </span>
              <span className="mt-2 block text-crisp-ui leading-crisp-body text-crisp-muted">
                {ch.line}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

/** Through to a section's own page. */
const MoreLink = ({ label, href }: { label: string; href: string }) => (
  <Link
    href={href}
    className="mt-6 inline-flex items-center gap-2 text-crisp-button font-medium text-crisp-accent transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
  >
    {label}
    <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
  </Link>
);

/**
 * A section cut to a summary (23 Dec 2026): the label and marks, the
 * heading, one paragraph and the way through to the section's own page,
 * where the problem and the fix are told in full.
 */
const Summary = ({
  id,
  eyebrow,
  marks,
  heading,
  summary,
  more,
  className = "",
}: {
  id: string;
  eyebrow: string;
  marks: readonly MarkName[];
  heading: string;
  summary: string;
  more: { readonly label: string; readonly href: string };
  className?: string;
}) => (
  <div className={className}>
    <Label marks={marks}>{eyebrow}</Label>
    <Reveal variant="up">
      <h2 id={`${id}-title`} className={H2}>
        <Sentences>{heading}</Sentences>
      </h2>
    </Reveal>
    <Reveal variant="up" delay={80}>
      <p className={`mt-5 ${COPY}`}>{summary}</p>
      <MoreLink {...more} />
    </Reveal>
  </div>
);

/** Google for Jobs: the facts Google reads, as the ATS leaves them and as Aplify sends them. */
export const Google = () => {
  return (
    <section
      id={foundGoogle.id}
      aria-labelledby={`${foundGoogle.id}-title`}
      className={`py-20 md:py-28 ${ANCHOR}`}
    >
      <Container>
        <Grid className="items-center gap-y-12">
          <Summary {...foundGoogle} className="col-span-12 lg:col-span-5" />
          <Reveal
            variant="rise"
            className="col-span-12 lg:col-span-6 lg:col-start-7"
          >
            <CheckScene />
          </Reveal>
        </Grid>
      </Container>
    </section>
  );
};

/** Organic search: the job's own page on the client's site, and the sitemap that lists it. */
export const Organic = () => {
  return (
    <section
      id={foundOrganic.id}
      aria-labelledby={`${foundOrganic.id}-title`}
      className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
    >
      <Container>
        <Grid className="items-center gap-y-12">
          <Summary
            {...foundOrganic}
            className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8"
          />
          <Reveal
            variant="rise"
            className="col-span-12 lg:order-1 lg:col-span-6"
          >
            <OrganicScene />
          </Reveal>
        </Grid>
      </Container>
    </section>
  );
};

/** AI search: two routes to a job and what changed between them, then what an assistant can read. */
export const Ai = () => {
  return (
    <section
      id={foundAi.id}
      aria-labelledby={`${foundAi.id}-title`}
      className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
    >
      <Container>
        <div className="mx-auto flex flex-col items-center text-center">
          <Label marks={foundAi.marks}>{foundAi.eyebrow}</Label>
          <Reveal variant="up">
            <h2 id={`${foundAi.id}-title`} className={H2}>
              <Sentences>{foundAi.heading}</Sentences>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={80}>
            <p className={`mt-5 ${COPY}`}>{foundAi.problem}</p>
            <MoreLink {...foundAi.more} />
          </Reveal>
        </div>

        {/* The difference between the two kinds of search, and the line it
            leads to. Laid out as our own split (Stephen, 22 Dec 2026): the
            two routes drawn as steps on the left and the line on the right in
            one colour (the rows above and below it are words left, picture
            right, so this one is turned round), so the shorter route is seen, not read. It
            was one tall box with a two-tone statement under a row of text,
            which was SonicJobs' arrangement. */}
        <Grid className="mt-12 items-center gap-y-10 md:mt-16">
          <Reveal
            variant="up"
            className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8"
          >
            <p className="text-crisp-statement leading-crisp-display tracking-crisp-display text-balance text-crisp-ink">
              {foundAi.statement} {foundAi.statementAccent}
            </p>
          </Reveal>
          <Reveal
            variant="rise"
            className="col-span-12 lg:order-1 lg:col-span-6"
          >
            <RoutesScene />
          </Reveal>
        </Grid>
      </Container>
    </section>
  );
};

/** Job boards: one clean list, a separate feed for each board, every apply back to the client. */
export const Boards = () => {
  return (
    <section
      id={foundBoards.id}
      aria-labelledby={`${foundBoards.id}-title`}
      className={`py-20 md:py-28 ${ANCHOR}`}
    >
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...foundBoards} className="col-span-12 lg:col-span-5" />
          <Reveal
            variant="rise"
            className="col-span-12 lg:col-span-6 lg:col-start-7"
          >
            <BoardsScene />
          </Reveal>
        </Grid>
      </Container>
    </section>
  );
};
