import { Reveal } from "@/components/ui/reveal";
import { applyChanges } from "@/data/content/crisp-apply";

import {
  Band,
  Bullet,
  Container,
  Eyebrow,
  FeatureList,
  Grid,
  Heading,
} from "../primitives";

/**
 * "What changes": the copy and its list on five columns, and on seven the
 * moment the page's headline is about, the "not suitable" page, in the same
 * small product window the Home comparison uses. It is the client's own
 * careers site, so drawing it breaks no rule.
 */
const { scene } = applyChanges;

export const ApplyChanges = () => (
  <Band id="changes" label={applyChanges.eyebrow}>
    <Container>
      <Eyebrow>{applyChanges.eyebrow}</Eyebrow>
      <Heading>{applyChanges.heading}</Heading>
      <Grid className="mt-crisp-rhythm-content items-start gap-y-12">
        <Reveal variant="up" className="col-span-12 lg:col-span-5">
          <FeatureList items={applyChanges.items} />
        </Reveal>
        <Reveal variant="rise" delay={80} className="col-span-12 lg:col-span-6 lg:col-start-7">
          <figure>
            <div className="overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface">
              <div className="flex min-h-16 items-center gap-3 border-b border-crisp-rule bg-crisp-band px-5 py-3.5">
                <span aria-hidden className="flex gap-1.5">
                  <i className="size-2 rounded-full bg-crisp-wash-strong" />
                  <i className="size-2 rounded-full bg-crisp-wash-strong" />
                  <i className="size-2 rounded-full bg-crisp-wash-strong" />
                </span>
                <span className="text-crisp-small font-medium text-crisp-ink">{scene.window}</span>
              </div>
              <div className="flex flex-col gap-4 p-5 md:p-8">
                <p className="text-crisp-small text-crisp-muted">{scene.context}</p>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-crisp-panel bg-crisp-wash px-4 py-3">
                  <span className="text-crisp-ui text-crisp-ink">{scene.question}</span>
                  <span className="rounded-full bg-crisp-ink px-4 py-1.5 text-crisp-small font-medium text-crisp-ground">
                    {scene.answer}
                  </span>
                </div>
                <div className="rounded-crisp-panel border border-crisp-rule p-5 md:p-6">
                  <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
                    {scene.title}
                  </p>
                  <p className="mt-3 max-w-crisp-measure-card text-crisp-ui leading-crisp-body text-crisp-muted">
                    {scene.body}
                  </p>
                </div>
              </div>
              <div className="flex min-h-11 items-center gap-2.5 border-t border-crisp-rule bg-crisp-band px-5 py-2.5 text-crisp-label text-crisp-ink">
                <Bullet tone="outcome" />
                {scene.foot}
              </div>
            </div>
            <figcaption className="mt-3 text-crisp-small text-crisp-muted">{scene.caption}</figcaption>
          </figure>
        </Reveal>
      </Grid>
    </Container>
  </Band>
);
