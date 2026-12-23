import { Reveal } from "@/components/ui/reveal";
import {
  googleAplify,
  googleClose,
  googleFaq,
  googleHero,
  googleMeta,
  googleMissing,
  googleMore,
  googleNeeds,
  googleWhat,
} from "@/data/content/crisp-found-google";

import { CheckScene } from "../found/check-scene";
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
import { SeenScene, Tag } from "../found/seen-scene";
import { Marks } from "../marks";
import { Container, Grid, Sentences } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { Brief, EYEBROW, Intro, StageHero } from "../stage";

/**
 * Google for Jobs (`/get-found/google-for-jobs`), built 23 Dec 2026: the
 * first of Get found's own pages, one per search somebody makes. It teaches
 * before it sells, and the words and the picture swap sides each section:
 *
 *   hero     the claim, then the page's own contents as one ruled panel
 *   what     white: the answer on the left, the plain facts as a sheet right
 *   missing  grey: three listings drawn left, what each one means right
 *   needs    white: what Google asks left, the facts on a job page right
 *   aplify   grey, centred: what Aplify does, as one ruled panel of four
 *   faq      white: the questions people type, each answer in the HTML
 *   more     the rest of Get found, as a ruled panel of links
 *   close    the two-tone statement
 *
 * The drawings are Get found's own, reused.
 */
/**
 * Three listings somebody can go and check, numbered to the notes beside
 * them. Three pieces, so a phone reads intro, picture, notes in that order
 * (the notes are numbered to the picture and used to arrive a screen before
 * it); from `lg` the picture takes the left and spans both rows.
 */
const Missing = () => (
  <section
    id={googleMissing.id}
    aria-labelledby={`${googleMissing.id}-title`}
    className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Grid className="gap-y-10 lg:gap-y-8">
        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-end">
          <Reveal variant="fade">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Marks names={["google"]} />
              <p className={EYEBROW}>{googleMissing.eyebrow}</p>
            </div>
          </Reveal>
          <Reveal variant="up">
            <h2 id={`${googleMissing.id}-title`} className={H2}>
              <Sentences>{googleMissing.heading}</Sentences>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={80}>
            <p className={`mt-5 ${COPY}`}>{googleMissing.copy}</p>
          </Reveal>
        </div>
        <Reveal
          variant="rise"
          className="col-span-12 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
          <SeenScene />
        </Reveal>
        <Reveal
          variant="up"
          delay={120}
          className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-start"
        >
          <ol className="max-w-crisp-measure-copy border-t border-crisp-rule">
            {googleMissing.items.map((it, i) => (
              <li
                key={it.lead}
                className="flex gap-4 border-b border-crisp-rule py-5"
              >
                <Tag n={i + 1} />
                <span className="text-crisp-ui leading-crisp-body text-crisp-muted">
                  <b className="block font-semibold text-crisp-ink">
                    {it.lead}
                  </b>
                  <span className="mt-1 block">{it.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-ink">
            {googleMissing.cost}
          </p>
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Needs = () => (
  <section
    id={googleNeeds.id}
    aria-labelledby={`${googleNeeds.id}-title`}
    className={`py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Grid className="items-center gap-y-12">
        <Brief {...googleNeeds} className="col-span-12 lg:col-span-5" />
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

/**
 * Centred, with the four points as one ruled panel: the two sections above
 * are both words beside a tall card, and a third in a row read as one shape
 * down the page (audit, 23 Dec 2026). The import drawing stays on the SEO
 * page, where keeping jobs current is the subject.
 */
const WithAplify = () => (
  <section
    id={googleAplify.id}
    aria-label={googleAplify.eyebrow}
    className={`bg-crisp-band py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Intro
        eyebrow={googleAplify.eyebrow}
        heading={googleAplify.heading}
        copy={googleAplify.problem}
        center
      />
      <Reveal variant="rise" className="mt-14">
        <Cells items={googleAplify.points} />
      </Reveal>
    </Container>
  </section>
);

export const CrispFoundGoogleView = () => (
  <CrispShell current={googleMeta.path}>
    <StageHero id="google-hero" layout="center" bare {...googleHero}>
      <LinkPanel label={googleHero.jumpLabel} items={googleHero.jumps} down />
    </StageHero>
    <What {...googleWhat} />
    <Missing />
    <Needs />
    <WithAplify />
    <Faq {...googleFaq} />
    <More {...googleMore} />
    <CloseBand {...googleClose} />
  </CrispShell>
);
