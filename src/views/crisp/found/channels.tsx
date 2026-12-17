import { ArrowDown, ArrowRight, Check, CornerDownLeft, Rss, Search, X } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import type { MarkName } from "@/data/content/crisp-found";
import { foundAi, foundBoards, foundGoogle, foundOrganic, foundOut, foundSeen } from "@/data/content/crisp-found";

import { Marks } from "../marks";
import { Container, FeatureList, Grid, ICON_STROKE, Sentences } from "../primitives";
import { Brief, EYEBROW, Stage } from "../stage";
import { Chrome } from "../ui";
import { AskScene } from "./scenes";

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
const H2 = "mt-5 max-w-crisp-measure-section text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink";
const COPY = "max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted";
const CARD = "w-full overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface";
const ANCHOR = "scroll-mt-crisp-header";
/* Table cells are narrow on a phone, so their words must be free to wrap:
   the no-widow tie that suits a headline would push them out of the card. */
const loose = (t: string) => t.replace(/\u00a0/g, " ");

/** A section's label with its platform marks beside it. */
const Label = ({ marks, children }: { marks?: readonly MarkName[]; children: ReactNode }) => (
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
        <li key={ch.href} className="border-crisp-rule odd:border-r lg:not-last:border-r [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0">
          <a
            href={ch.href}
            className="group flex h-full flex-col gap-8 p-4 transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-crisp-accent-wash focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crisp-action md:p-8"
          >
            <span className="flex items-center justify-between">
              {ch.marks.length ? (
                <Marks names={ch.marks} />
              ) : (
                <span className="flex size-10 items-center justify-center rounded-full border border-crisp-rule bg-crisp-surface text-crisp-accent">
                  <Rss aria-hidden strokeWidth={ICON_STROKE} className="size-5" />
                </span>
              )}
              <span className="flex size-9 items-center justify-center rounded-full border border-crisp-rule text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance group-hover:border-crisp-accent group-hover:bg-crisp-accent group-hover:text-crisp-action-ink">
                <ArrowDown aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
              </span>
            </span>
            <span>
              <span className="block text-crisp-body leading-crisp-title font-medium text-crisp-ink md:text-crisp-title md:font-normal md:tracking-crisp-title">
                {ch.label}
              </span>
              <span className="mt-2 block text-crisp-ui leading-crisp-body text-crisp-muted">{ch.line}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

/** Google for Jobs: the facts Google reads, as the ATS leaves them and as Aplify sends them. */
export const Google = () => {
  const { check } = foundGoogle;
  return (
    <section id={foundGoogle.id} aria-labelledby={`${foundGoogle.id}-title`} className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}>
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...foundGoogle} before={<Marks names={foundGoogle.marks} />} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="white" tall className="md:p-8">
            <div className={CARD}>
              <div className="flex items-center gap-3 border-b border-crisp-rule px-6 py-5 md:px-8">
                <Marks names={["google"]} />
                <p className="text-crisp-button font-medium text-crisp-ink">{check.title}</p>
              </div>
              <table className="w-full table-fixed text-left">
                <caption className="sr-only">{check.label}</caption>
                <thead>
                  <tr className="text-crisp-small text-crisp-muted">
                    <td className="w-1/4 py-4 pl-4 md:pl-8" />
                    <th scope="col" className="px-2 py-4 font-medium md:px-3">
                      {check.before}
                    </th>
                    <th scope="col" className="py-4 pr-4 pl-2 font-medium text-crisp-outcome md:pr-8 md:pl-3">
                      {check.after}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {check.rows.map((r) => (
                    <tr key={r.field} className="border-t border-crisp-rule align-top text-crisp-small md:text-crisp-ui">
                      <th scope="row" className="py-4 pl-4 font-normal text-crisp-muted md:pl-8">
                        {loose(r.field)}
                      </th>
                      <td className="px-2 py-4 text-crisp-muted md:px-3">
                        <span className="flex gap-1.5 md:gap-2">
                          <X aria-hidden strokeWidth={ICON_STROKE} className="mt-0.5 size-4 shrink-0" />
                          {loose(r.before)}
                        </span>
                      </td>
                      <td className="py-4 pr-4 pl-2 font-medium text-crisp-ink md:pr-8 md:pl-3">
                        <span className="flex gap-1.5 md:gap-2">
                          <Check aria-hidden strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-crisp-outcome" />
                          {loose(r.after)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="flex items-center gap-2.5 border-t border-crisp-rule bg-crisp-outcome-wash px-6 py-4 text-crisp-small font-medium text-crisp-outcome md:px-8">
                <Check aria-hidden strokeWidth={2} className="size-4" />
                {check.foot}
              </p>
            </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

const LISTING = {
  good: { card: "border-crisp-rule", chip: "bg-crisp-wash text-crisp-ink", title: "text-crisp-ink" },
  weak: { card: "border-crisp-accent", chip: "bg-crisp-wash text-crisp-muted", title: "font-mono text-crisp-muted" },
  dead: { card: "border-crisp-rule", chip: "bg-crisp-wash text-crisp-muted line-through", title: "text-crisp-muted" },
} as const;

/** A numbered tag: ties a listing in the drawing to its explanation beside it. */
const Tag = ({ n }: { n: number }) => (
  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-crisp-ink text-crisp-small font-medium text-crisp-ground">
    {n}
  </span>
);

/**
 * Under Google for Jobs, still on its grey band: what a buyer finds when
 * they search for one of their own jobs. Three listings drawn as a results
 * list, numbered, and the same three numbers beside it saying what each one
 * costs. The problem, made checkable, before the page moves on.
 */
export const GoogleSeen = () => {
  const { results } = foundSeen;
  return (
    <section aria-labelledby={`${foundSeen.id}-title`} className="bg-crisp-band pb-20 md:pb-28">
      <Container>
        <Grid className="items-center gap-y-12">
          <div className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8">
            <Label marks={foundSeen.marks}>{foundSeen.eyebrow}</Label>
            <Reveal variant="up">
              <h2 id={`${foundSeen.id}-title`} className={H2}>
                <Sentences>{foundSeen.heading}</Sentences>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={100}>
              <ol className="mt-8 max-w-crisp-measure-copy border-t border-crisp-rule">
                {foundSeen.items.map((it, i) => (
                  <li key={it.lead} className="flex gap-4 border-b border-crisp-rule py-5">
                    <Tag n={i + 1} />
                    <span className="text-crisp-ui leading-crisp-body text-crisp-muted">
                      <b className="block text-crisp-button font-medium text-crisp-ink">{it.lead}</b>
                      <span className="mt-1 block">{it.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-ink">{foundSeen.cost}</p>
            </Reveal>
          </div>
          <div className="col-span-12 lg:order-1 lg:col-span-6">
            <Stage tone="white" tall className="md:p-8">
              <div role="img" aria-label={results.label} className="w-full">
                <div className="flex items-center gap-3">
                  <Marks names={["google"]} />
                  <span className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full bg-crisp-wash px-4 py-2.5 text-crisp-ui text-crisp-muted">
                    <Search aria-hidden strokeWidth={ICON_STROKE} className="size-4 shrink-0" />
                    <span className="truncate">{results.query}</span>
                  </span>
                </div>
                <p className="mt-6 text-crisp-small font-medium text-crisp-muted">{results.title}</p>
                <ul className="mt-3 flex flex-col gap-3">
                  {results.listings.map((l, i) => {
                    const look = LISTING[l.state];
                    return (
                      <li key={`${l.title}-${l.via}`} className={`flex gap-4 rounded-crisp-panel border bg-crisp-surface p-4 md:p-5 ${look.card}`}>
                        <Tag n={i + 1} />
                        <span className="min-w-0 flex-1">
                          <span className={`block text-crisp-button font-medium ${look.title}`}>{l.title}</span>
                          <span className="mt-1 flex flex-wrap items-center gap-x-2 text-crisp-small text-crisp-muted">
                            {l.who}
                            <span aria-hidden>·</span>
                            <span className={l.state === "weak" ? "font-medium text-crisp-accent" : ""}>{l.via}</span>
                          </span>
                          <span className="mt-3 flex flex-wrap gap-2">
                            {l.chips.map((c) => (
                              <span key={c} className={`rounded-full px-2.5 py-1 text-crisp-small ${look.chip}`}>
                                {c}
                              </span>
                            ))}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

const STATE = {
  Added: "bg-crisp-accent-wash text-crisp-accent",
  Current: "bg-crisp-wash text-crisp-muted",
  Removed: "bg-crisp-wash text-crisp-muted line-through",
} as const;

/** Organic search: the job's own page on the client's site, and the sitemap that lists it. */
export const Organic = () => {
  const { page } = foundOrganic;
  return (
    <section id={foundOrganic.id} aria-labelledby={`${foundOrganic.id}-title`} className={`py-20 md:py-28 ${ANCHOR}`}>
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...foundOrganic} before={<Marks names={foundOrganic.marks} />} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="blue" tall>
              <div role="img" aria-label={page.label} className="flex w-full max-w-lg flex-col gap-4">
                <div className={CARD}>
                  <Chrome address={page.address} />
                  <div className="p-6 md:p-8">
                    <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{page.title}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {page.facts.map((f) => (
                        <li key={f} className="rounded-full bg-crisp-wash px-3 py-1.5 text-crisp-small text-crisp-ink">
                          {f}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex h-10 items-center rounded-full bg-crisp-action px-5 text-crisp-small font-medium text-crisp-action-ink">
                      {page.apply}
                    </span>
                  </div>
                </div>
                <div className={`${CARD} px-6 py-5 md:px-8`}>
                  <p className="text-crisp-small font-medium text-crisp-muted">{page.mapTitle}</p>
                  <ul className="mt-3">
                    {page.map.map((m) => (
                      <li
                        key={m.path}
                        className="flex items-center justify-between gap-4 border-crisp-rule py-2.5 not-first:border-t"
                      >
                        <span className={`truncate font-mono text-crisp-small ${m.state === "Removed" ? "text-crisp-muted line-through" : "text-crisp-ink"}`}>
                          {m.path}
                        </span>
                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-crisp-small font-medium ${STATE[m.state]}`}>
                          {m.state}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};

/** AI search: two routes to a job and what changed between them, then what an assistant can read. */
export const Ai = () => {
  return (
    <section id={foundAi.id} aria-labelledby={`${foundAi.id}-title`} className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}>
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
          </Reveal>
        </div>

        <Reveal variant="rise" className="mt-12">
          <div className="overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface">
            <ul className="grid border-b border-crisp-rule lg:grid-cols-2">
              {foundAi.routes.map((r) => (
                <li
                  key={r.label}
                  className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-crisp-rule p-6 not-last:border-b md:p-10 lg:not-last:border-r lg:not-last:border-b-0"
                >
                  <span className="flex items-center gap-3">
                    <Marks names={r.marks} />
                    <span className="text-crisp-button font-medium text-crisp-ink">{r.label}</span>
                  </span>
                  <ol className="flex items-center gap-3 text-crisp-button text-crisp-ink">
                    {r.steps.map((s, i) => (
                      <li key={s} className="flex items-center gap-3">
                        {i ? <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4 text-crisp-muted" /> : null}
                        {s}
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ul>
            <p className="max-w-crisp-measure-head p-6 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-muted md:p-10 md:py-14">
              {foundAi.statement} <span className="text-crisp-ink">{foundAi.statementAccent}</span>
            </p>
          </div>
        </Reveal>

        <Grid className="mt-12 items-center gap-y-12 md:mt-16">
          <Reveal variant="up" className="col-span-12 lg:col-span-5">
            <FeatureList items={foundAi.points} />
          </Reveal>
          <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
            <AskScene />
          </Reveal>
        </Grid>
      </Container>
    </section>
  );
};

/** Job boards: one clean list, a separate feed for each board, every apply back to the client. */
export const Boards = () => {
  const { feed } = foundBoards;
  return (
    <section id={foundBoards.id} aria-labelledby={`${foundBoards.id}-title`} className={`py-20 md:py-28 ${ANCHOR}`}>
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...foundBoards} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
          <div className="col-span-12 lg:order-1 lg:col-span-6">
            <Stage tone="violet" tall>
              <div role="img" aria-label={feed.label} className="flex w-full max-w-lg flex-col items-center">
                <div className="w-full rounded-crisp-card bg-crisp-ink px-6 py-5 text-crisp-ground">
                  <p className="text-crisp-button font-medium">{feed.source}</p>
                  <p className="mt-1 text-crisp-small opacity-70">{feed.count}</p>
                </div>
                <span aria-hidden className="h-6 w-px bg-crisp-outcome" />
                <ul className={CARD}>
                  {feed.boards.map((b) => (
                    <li key={b} className="flex items-center justify-between gap-4 border-crisp-rule px-6 py-4 not-first:border-t">
                      <span className="flex items-center gap-3 text-crisp-button font-medium text-crisp-ink">
                        <span className="flex size-9 items-center justify-center rounded-crisp-small bg-crisp-outcome-wash text-crisp-outcome">
                          <Rss aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                        </span>
                        {b}
                      </span>
                      <span className="flex items-center gap-1.5 text-crisp-small text-crisp-muted">
                        <Check aria-hidden strokeWidth={2} className="size-4 text-crisp-outcome" />
                        {feed.state}
                      </span>
                    </li>
                  ))}
                </ul>
                <span aria-hidden className="h-6 w-px bg-crisp-outcome" />
                <p className="flex w-full items-center gap-2.5 rounded-crisp-card border border-crisp-outcome bg-crisp-surface px-6 py-4 text-crisp-ui font-medium text-crisp-ink">
                  <CornerDownLeft aria-hidden strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-outcome" />
                  {feed.back}
                </p>
              </div>
            </Stage>
          </div>
        </Grid>
      </Container>
    </section>
  );
};
