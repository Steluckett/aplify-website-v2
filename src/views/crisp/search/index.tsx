import { Bus, CarFront, Footprints, MapPin, Search, X } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
  searchBrand,
  searchCampaign,
  searchClose,
  searchClosed,
  searchEvents,
  searchHero,
  searchMeta,
  searchPages,
  searchProblem,
  searchTravel,
  searchViews,
} from "@/data/content/crisp-search";
import { v2Demo } from "@/data/content/crisp-v2";

import { Container, Grid, ICON_STROKE } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, Stage, StageHero, Statement } from "../stage";
import { Chrome } from "../ui";
import { BrandSearch, CampaignFlow, EventTicket, HeroSearch, PageMock, ViewsScene } from "./scenes";

/**
 * Job search (`/job-search`), redesigned 15 Dec 2026 after Stephen's review
 * ("no design consideration... consider every section of every page").
 * Each section says one thing and is composed on its own terms, so no two
 * neighbours share a shape:
 *
 *   hero      the headline, then the search itself, full width, working
 *   problem   copy left: why the ATS's search fails; the same search twice right
 *   travel    the page's one gradient: a centred statement and three figures
 *   views     grey band, the results as list, grid or map left, copy right
 *   campaign  a centred intro over a wide stage; each screen carries its note
 *   pages     grey band, copy left, a page mock with tabs right
 *   closed    a closed job's page left, copy right
 *   events    copy left, a ticket right
 *   brand     centred: one search, a switch between two looks
 *   close     the two-tone statement
 *
 * Problem, views and closed are the deeper sections (`Brief`, 15 Dec 2026):
 * they explain what goes wrong today before saying what Aplify does.
 *
 * Section spacing is the page's own (`py-24` and up); there are no hairlines
 * between sections and one grey band, so the stages do the dividing.
 */
const section = "py-20 md:py-28";

const MODE_ICONS = { car: CarFront, bus: Bus, walk: Footprints } as const;
const CARD = "w-full overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface";

/**
 * The problem: one search, typed twice. On the ATS it is a keyword box that
 * returns one job three times and no distance; with Aplify it is a job and a
 * place, nearest first, with the miles and the minutes.
 */
const Problem = () => {
  const { before, after, label } = searchProblem.compare;
  return (
    <section aria-labelledby={`${searchProblem.id}-title`} className={section}>
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...searchProblem} className="col-span-12 lg:col-span-5" />
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Stage tone="grey" tall>
              <div role="img" aria-label={label} className="flex w-full max-w-md flex-col gap-4">
                <div className={`${CARD} p-5 md:p-6`}>
                  <p className="text-crisp-small font-medium text-crisp-muted">{before.label}</p>
                  <p className="mt-4 flex items-center gap-2.5 rounded-crisp-small bg-crisp-wash px-4 py-2.5 font-mono text-crisp-ui text-crisp-muted">
                    <Search aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                    {before.query}
                  </p>
                  <ul className="mt-3">
                    {before.rows.map((r) => (
                      <li key={r} className="border-crisp-rule py-2.5 font-mono text-crisp-small text-crisp-muted not-first:border-t">
                        {r}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex items-center gap-2 text-crisp-small text-crisp-muted">
                    <X aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                    {before.foot}
                  </p>
                </div>
                <div className={`${CARD} border-crisp-accent p-5 md:p-6`}>
                  <p className="text-crisp-small font-medium text-crisp-accent">{after.label}</p>
                  <p className="mt-4 grid gap-2 text-crisp-ui text-crisp-ink sm:grid-cols-2">
                    <span className="flex items-center gap-2.5 rounded-crisp-small bg-crisp-wash px-4 py-2.5">
                      <Search aria-hidden strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
                      {after.what}
                    </span>
                    <span className="flex items-center gap-2.5 rounded-crisp-small bg-crisp-wash px-4 py-2.5">
                      <MapPin aria-hidden strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
                      {after.where}
                    </span>
                  </p>
                  <ul className="mt-3">
                    {after.rows.map((r) => (
                      <li key={r.title} className="flex items-center justify-between gap-4 border-crisp-rule py-3 not-first:border-t">
                        <span>
                          <span className="block text-crisp-button font-medium text-crisp-ink">{r.title}</span>
                          <span className="mt-0.5 block text-crisp-small text-crisp-muted">
                            {r.place} · {r.miles}
                          </span>
                        </span>
                        <span className="shrink-0 rounded-full bg-crisp-accent-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-accent tabular-nums">
                          {r.min}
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

/** List, grid or map: the switch left, why it matters right. */
const Views = () => (
  <section aria-labelledby={`${searchViews.id}-title`} className={`bg-crisp-band ${section}`}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...searchViews} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
        <Reveal variant="rise" className="col-span-12 flex justify-center lg:order-1 lg:col-span-6">
          <ViewsScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** The job page, and what a closed one does: says so, and offers what is open. */
const Closed = () => {
  const { page } = searchClosed;
  return (
    <section aria-labelledby={`${searchClosed.id}-title`} className={section}>
      <Container>
        <Grid className="items-center gap-y-12">
          <Brief {...searchClosed} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
          <div className="col-span-12 lg:order-1 lg:col-span-6">
            <Stage tone="blue" tall>
              <div role="img" aria-label={page.label} className={`${CARD} max-w-md`}>
                <Chrome address={page.address} />
                <div className="p-6 md:p-8">
                  <p className="w-fit rounded-full bg-crisp-wash-strong px-3 py-1.5 text-crisp-small font-medium text-crisp-ink">
                    {page.status}
                  </p>
                  <p className="mt-4 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-muted">{page.title}</p>
                  <p className="mt-1 text-crisp-ui text-crisp-muted">{page.place}</p>
                  <span className="mt-6 inline-flex h-10 items-center rounded-full bg-crisp-action px-5 text-crisp-small font-medium text-crisp-action-ink">
                    {page.cta}
                  </span>
                  <p className="mt-8 border-t border-crisp-rule pt-5 text-crisp-small font-medium text-crisp-muted">
                    {page.nextLabel}
                  </p>
                  <ul className="mt-2">
                    {page.next.map((n) => (
                      <li key={n.title} className="flex items-center justify-between gap-4 py-2 text-crisp-ui">
                        <span className="font-medium text-crisp-ink">{n.title}</span>
                        <span className="text-crisp-muted">{n.place}</span>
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

/**
 * Travel time: the page's one gradient moment, and its chapter break. The
 * same job's three journeys, in figures, under the statement.
 */
const Travel = () => {
  const job = v2Demo.search.jobs[0];
  return (
    <Statement id="search-travel" {...searchTravel} tight>
      <dl className="mt-14 grid w-full max-w-3xl grid-cols-3 border-t border-crisp-action-ink/30 pt-10">
        {v2Demo.search.modes.map((m) => {
          const Icon = MODE_ICONS[m.id];
          return (
            <div key={m.id} className="flex flex-col items-center">
              <dt className="flex items-center gap-2 text-crisp-ui">
                <Icon aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                {m.label}
              </dt>
              <dd className="mt-3 text-crisp-figure leading-crisp-display tracking-crisp-display tabular-nums">
                {job[m.id]}
                <span className="ml-1 text-crisp-body tracking-crisp-body">{searchTravel.unit}</span>
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-8 text-crisp-small">
        {searchTravel.job}, {searchTravel.from}
      </p>
    </Statement>
  );
};

/**
 * Campaign landing pages: the intro centred over one wide stage. The three
 * screens carry their own notes, so nothing is listed underneath.
 */
const Campaign = () => (
  <section aria-label={searchCampaign.eyebrow} className={section}>
    <Container>
      <Intro {...searchCampaign} center />
      <div className="mt-14">
        <Stage tone="blue" className="md:py-16">
          <CampaignFlow />
        </Stage>
      </div>
    </Container>
  </section>
);

const Pages = () => (
  <section aria-label={searchPages.eyebrow} className={`bg-crisp-band ${section}`}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Intro {...searchPages} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <PageMock />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Events = () => (
  <section aria-label={searchEvents.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Intro {...searchEvents} className="col-span-12 lg:col-span-4" />
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Stage tone="violet">
            <EventTicket />
          </Stage>
        </div>
      </Grid>
    </Container>
  </section>
);

const Brand = () => (
  <section aria-label={searchBrand.eyebrow} className={section}>
    <Container>
      <Stage tone="grey" className="flex-col gap-14 py-16 md:py-24">
        <Intro {...searchBrand} center />
        <BrandSearch />
      </Stage>
    </Container>
  </section>
);

export const CrispSearchView = () => (
  <CrispShell current={searchMeta.path}>
    <StageHero id="search-hero" layout="center" {...searchHero}>
      <HeroSearch />
    </StageHero>
    <Problem />
    <Travel />
    <Views />
    <Campaign />
    <Pages />
    <Closed />
    <Events />
    <Brand />
    <CloseBand {...searchClose} />
  </CrispShell>
);
