import { Reveal } from "@/components/ui/reveal";
import {
  aiAplify,
  aiClose,
  aiDiffers,
  aiFaq,
  aiHero,
  aiMeta,
  aiMore,
  aiReads,
  aiWhat,
} from "@/data/content/crisp-found-ai";

import { CleanScene } from "../found/clean-scene";
import {
  ANCHOR,
  Cells,
  COPY,
  Faq,
  H2,
  LinkPanel,
  More,
  What,
} from "../found/parts";
import { RoutesScene } from "../found/routes-scene";
import { AskScene } from "../found/scenes";
import { Marks } from "../marks";
import { Container, Grid, Sentences } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, EYEBROW, Intro, StageHero } from "../stage";

/**
 * AI search (`/get-found/ai-search`), built 23 Dec 2026 on the Google for
 * Jobs page's pattern: teach, then sell, and no two neighbours alike.
 *
 *   hero     the question, then the page's contents as one ruled panel
 *   what     white: what GEO means left, the plain facts as a sheet right
 *   differs  grey: the two routes drawn left, the one line that matters right
 *   reads    white: what an assistant needs left, a question being answered right
 *   aplify   grey, centred: one job before and after, full width, then the points
 *   faq, more, close
 */
const Differs = () => (
  <section
    id={aiDiffers.id}
    aria-labelledby={`${aiDiffers.id}-title`}
    className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Grid className="items-center gap-y-12">
        <div className="col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8">
          <Reveal variant="fade">
            <div className="flex items-center gap-3">
              <Marks names={["openai", "gemini", "perplexity"]} />
              <p className={EYEBROW}>{aiDiffers.eyebrow}</p>
            </div>
          </Reveal>
          <Reveal variant="up">
            <h2 id={`${aiDiffers.id}-title`} className={H2}>
              <Sentences>{aiDiffers.heading}</Sentences>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={80}>
            <p className={`mt-5 ${COPY}`}>{aiDiffers.copy}</p>
            <p className="mt-8 max-w-crisp-measure-copy border-t border-crisp-rule pt-8 text-crisp-title leading-crisp-title tracking-crisp-title text-balance text-crisp-ink">
              {aiDiffers.statement}
            </p>
          </Reveal>
        </div>
        <Reveal variant="rise" className="col-span-12 lg:order-1 lg:col-span-6">
          <RoutesScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Reads = () => (
  <section
    id={aiReads.id}
    aria-labelledby={`${aiReads.id}-title`}
    className={`py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...aiReads} className="col-span-12 lg:col-span-5" />
        <Reveal
          variant="rise"
          className="col-span-12 lg:col-span-6 lg:col-start-7"
        >
          <AskScene />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const WithAplify = () => (
  <section
    id={aiAplify.id}
    aria-label={aiAplify.eyebrow}
    className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Intro
        eyebrow={aiAplify.eyebrow}
        heading={aiAplify.heading}
        copy={aiAplify.copy}
        center
      />
      <Reveal variant="rise" className="mt-14">
        <CleanScene />
      </Reveal>
      <Reveal variant="rise" className="mt-6">
        <Cells items={aiAplify.points} />
      </Reveal>
    </Container>
  </section>
);

export const CrispFoundAiView = () => (
  <CrispShell current={aiMeta.path}>
    <StageHero id="ai-hero" layout="center" bare {...aiHero}>
      <LinkPanel label={aiHero.jumpLabel} items={aiHero.jumps} down />
    </StageHero>
    <What {...aiWhat} />
    <Differs />
    <Reads />
    <WithAplify />
    <Faq {...aiFaq} />
    <More {...aiMore} />
    <CloseBand {...aiClose} />
  </CrispShell>
);
