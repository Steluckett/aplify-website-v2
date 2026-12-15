import { Reveal } from "@/components/ui/reveal";
import { applyHero } from "@/data/content/crisp-apply";

import { DemoButton, GhostLink } from "../demo-button";
import { Container, Eyebrow, Grid, Sentences } from "../primitives";

/**
 * The Aplify Apply hero: the headline alone, full width, as on Home. The
 * phone (`JourneyDevice`) is out of every hero for now (Stephen,
 * 15 Dec 2026) and kept in the folder. Unlike Home it
 * carries an eyebrow: on a product page the label says which product this
 * is. The last two words take the action blue, as the typed word does on
 * Home.
 */
export const ApplyHero = () => (
  <section aria-labelledby="apply-hero" className="py-crisp-section">
    <Container>
      <Grid className="items-center gap-y-14">
        <div className="col-span-12">
          <Eyebrow>{applyHero.eyebrow}</Eyebrow>
          <Reveal variant="up">
            <h1
              id="apply-hero"
              className="text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
            >
              <Sentences>{applyHero.lead}</Sentences>{" "}
              {/* Always on its own line: all three sentences on one line ran
                  the full width and looked odd (Stephen, 15 Dec 2026). */}
              <span className="block text-crisp-accent">{applyHero.accent}</span>
            </h1>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="mt-crisp-rhythm-lead max-w-crisp-measure-lead text-crisp-body leading-crisp-body text-crisp-muted">
              {applyHero.standfirst}
            </p>
          </Reveal>
          <Reveal variant="up" delay={200}>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton>{applyHero.primary}</DemoButton>
              <GhostLink href={applyHero.secondaryHref}>
                {applyHero.secondary}
              </GhostLink>
            </div>
          </Reveal>
        </div>
      </Grid>
    </Container>
  </section>
);
