import { Bus, CarFront, Footprints } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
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
import { LiveOn } from "../customers/live-on";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { HomeSearchScene } from "../home-search";
import { Brief, Intro, StageHero, Statement } from "../stage";
import { CampaignScene } from "./campaign-scene";
import { ClosedScene } from "./closed-scene";
import { CompareScene } from "./compare-scene";
import { EventScene } from "./event-scene";
import { PagesScene } from "./pages-scene";
import { ViewsScene } from "./views-scene";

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

/** The problem: one search made twice, on the ATS and with Aplify. */
const Problem = () => (
  <section aria-labelledby={`${searchProblem.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...searchProblem} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <CompareScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** List, grid or map: the same jobs each way left, why it matters right. */
const Views = () => (
  <section aria-labelledby={`${searchViews.id}-title`} className={`bg-crisp-band ${section}`}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...searchViews} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
        <Reveal variant="rise" className="col-span-12 lg:order-1 lg:col-span-6">
          <ViewsScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/** The job page, and what a closed one does: says so, and offers what is open. */
const Closed = () => (
  <section aria-labelledby={`${searchClosed.id}-title`} className={section}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...searchClosed} className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8" />
        <Reveal variant="rise" className="col-span-12 lg:order-1 lg:col-span-6">
          <ClosedScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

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

/** Campaign landing pages: the intro centred over one wide scene. */
const Campaign = () => (
  <section aria-label={searchCampaign.eyebrow} className={section}>
    <Container>
      <Intro {...searchCampaign} center />
      <Reveal variant="rise" className="mt-14">
        <CampaignScene />
      </Reveal>
    </Container>
  </section>
);

const Pages = () => (
  <section aria-label={searchPages.eyebrow} className={`bg-crisp-band ${section}`}>
    <Container>
      <Grid className="items-center gap-y-12">
        <Intro {...searchPages} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <PagesScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Events = () => (
  <section aria-label={searchEvents.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Grid className="items-center gap-y-12">
        <Intro {...searchEvents} className="col-span-12 lg:col-span-5" />
        <Reveal variant="rise" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <EventScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

export const CrispSearchView = () => (
  <CrispShell current={searchMeta.path}>
    {/* The search itself, as on Home: one self-playing take, edge to edge. */}
    <StageHero id="search-hero" layout="center" bare {...searchHero}>
      <Reveal variant="rise">
        <HomeSearchScene />
      </Reveal>
    </StageHero>
    <Problem />
    <Travel />
    <Views />
    <Campaign />
    <Pages />
    <Closed />
    <Events />
    {/* The clients running it today, with links out to their live pages. */}
    <LiveOn part="search" />
    <CloseBand {...searchClose} />
  </CrispShell>
);
