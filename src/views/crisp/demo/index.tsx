import { Reveal } from "@/components/ui/reveal";
import { demoClose, demoHero, demoMeta, demoQuestions } from "@/data/content/crisp-demo";

import { DemoButton } from "../demo-button";
import { Container, Grid, Sentences } from "../primitives";
import { CloseBand } from "../sections";
import { CrispShell } from "../shell";
import { EYEBROW, Intro } from "../stage";

/**
 * Book a demo (`/demo`), redesigned 15 Dec 2026. A short page with one job:
 * get the button pressed. Every "Book a demo" opens the existing enquiry
 * flow (`BookDemoOverlay`, mounted by the shell).
 *
 *   hero       the ask on the left; on the right, on a grey stage, what
 *              happens after you press the button, as three numbered steps
 *   questions  a grey band: the intro held on the left, five questions set
 *              large on the right, each with the thing to check
 *   close      the two-tone statement
 */
const Hero = () => (
  <section aria-labelledby="demo-hero" className="py-16 md:py-24">
    <Container>
      <Grid className="items-center gap-y-14">
        <div className="col-span-12 lg:col-span-6">
          <Reveal variant="fade">
            <p className={EYEBROW}>{demoHero.eyebrow}</p>
          </Reveal>
          <Reveal variant="up">
            <h1
              id="demo-hero"
              className="mt-5 text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
            >
              <Sentences>{demoHero.lead}</Sentences>
            </h1>
          </Reveal>
          <Reveal variant="up" delay={100}>
            <p className="mt-8 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
              {demoHero.standfirst}
            </p>
          </Reveal>
          <Reveal variant="up" delay={160}>
            <div className="mt-9">
              <DemoButton>{demoHero.primary}</DemoButton>
            </div>
          </Reveal>
        </div>
        <Reveal variant="rise" delay={120} className="col-span-12 lg:col-span-5 lg:col-start-8">
          <div className="rounded-crisp-stage bg-crisp-band p-6 md:p-10">
            <p className="text-crisp-small font-medium text-crisp-muted">{demoHero.nextLabel}</p>
            <ol className="mt-6 flex flex-col">
              {demoHero.steps.map((s, i) => (
                <li
                  key={s.title}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 pb-8 last:pb-0"
                >
                  <span className="flex flex-col items-center">
                    <span className="flex size-9 items-center justify-center rounded-full bg-crisp-ink text-crisp-small font-medium text-crisp-ground">
                      {i + 1}
                    </span>
                    {i < demoHero.steps.length - 1 ? (
                      <span aria-hidden className="mt-2 w-px flex-1 bg-crisp-rule" />
                    ) : null}
                  </span>
                  <span>
                    <span className="block pt-1 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
                      {s.title}
                    </span>
                    <span className="mt-2 block text-crisp-ui leading-crisp-body text-crisp-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Grid>
    </Container>
  </section>
);

const Questions = () => (
  <section aria-label={demoQuestions.eyebrow} className="bg-crisp-band py-20 md:py-28">
    <Container>
      <Grid className="items-start gap-y-12">
        <Intro {...demoQuestions} className="col-span-12 lg:sticky lg:top-28 lg:col-span-5" />
        <ol className="col-span-12 flex flex-col lg:col-span-6 lg:col-start-7">
          {demoQuestions.items.map((q, i) => (
            <Reveal
              key={q.ask}
              tag="li"
              variant="up"
              delay={i * 60}
              className="border-t border-crisp-rule py-7 last:border-b"
            >
              <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{q.ask}</p>
              <p className="mt-2 text-crisp-body text-crisp-accent">{q.check}</p>
            </Reveal>
          ))}
        </ol>
      </Grid>
    </Container>
  </section>
);

export const CrispDemoView = () => (
  <CrispShell current={demoMeta.path}>
    <Hero />
    <Questions />
    <CloseBand {...demoClose} />
  </CrispShell>
);
