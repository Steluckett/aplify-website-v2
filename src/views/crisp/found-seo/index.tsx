import { Reveal } from "@/components/ui/reveal";
import {
  seoClose,
  seoCurrent,
  seoFaq,
  seoHero,
  seoMeta,
  seoMore,
  seoNeeds,
  seoWhat,
  seoWhy,
} from "@/data/content/crisp-found-seo";

import { ImportScene } from "../found/import-scene";
import { OrganicScene } from "../found/organic-scene";
import { ANCHOR, Cells, Faq, LinkPanel, More, What } from "../found/parts";
import { Marks } from "../marks";
import { Container, Grid } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, Intro, StageHero } from "../stage";

/**
 * SEO for your jobs (`/get-found/seo-for-jobs`), built 23 Dec 2026 on the
 * Google for Jobs page's pattern:
 *
 *   hero     the claim, then the page's contents as one ruled panel
 *   what     white: the answer left, the plain facts as a sheet right
 *   why      grey, centred: four things an ATS job page does, as ONE white
 *            panel split by hairlines (no drawing: the reasons are the point)
 *   needs    white: what a job page needs left, the page and its sitemap right
 *   current  grey: last night's import left (drawn light), how it stays
 *            current right
 *   faq, more, close
 */
const Why = () => (
  <section
    id={seoWhy.id}
    aria-label={seoWhy.eyebrow}
    className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Intro
        eyebrow={seoWhy.eyebrow}
        heading={seoWhy.heading}
        copy={seoWhy.copy}
        center
      />
      <Reveal variant="rise" className="mt-14">
        <Cells items={seoWhy.items} />
      </Reveal>
    </Container>
  </section>
);

const Needs = () => (
  <section
    id={seoNeeds.id}
    aria-labelledby={`${seoNeeds.id}-title`}
    className={`py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief
          {...seoNeeds}
          before={<Marks names={["google", "bing", "yahoo", "duckduckgo"]} />}
          className="col-span-12 lg:col-span-5"
        />
        <Reveal
          variant="rise"
          className="col-span-12 lg:col-span-6 lg:col-start-7"
        >
          <OrganicScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Current = () => (
  <section
    id={seoCurrent.id}
    aria-labelledby={`${seoCurrent.id}-title`}
    className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief
          {...seoCurrent}
          className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8"
        />
        {/* Drawn light here: the job page scene above is the page's one
            black piece, and two in a row read as a wall on a phone. */}
        <Reveal variant="rise" className="crisp-scene-light col-span-12 lg:order-1 lg:col-span-6">
          <ImportScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

export const CrispFoundSeoView = () => (
  <CrispShell current={seoMeta.path}>
    <StageHero id="seo-hero" layout="center" bare {...seoHero}>
      <LinkPanel label={seoHero.jumpLabel} items={seoHero.jumps} down />
    </StageHero>
    <What {...seoWhat} />
    <Why />
    <Needs />
    <Current />
    <Faq {...seoFaq} />
    <More {...seoMore} />
    <CloseBand {...seoClose} />
  </CrispShell>
);
