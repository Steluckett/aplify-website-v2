import { Reveal } from "@/components/ui/reveal";
import { applyProof } from "@/data/content/crisp-apply";

import { CountUp } from "../count-up";
import { CardLabel, Container, Grid } from "../primitives";

/**
 * Proof: this page's ONE gradient moment, the same deep sweep the Home proof
 * band uses, with the two figures running to their values once. The 30%
 * counts down from 85%, which is what happened.
 *
 * Under it, on plain ground so it can't be mistaken for the client result,
 * the Bible's cost example: the same 300 people, two forms, drawn as how
 * many of them finish.
 */
const { cost } = applyProof;

export const ApplyProof = () => (
  <section
    id="proof"
    aria-labelledby="apply-proof"
    className="bg-crisp-band py-crisp-section"
  >
    <Container>
      <Reveal variant="rise">
        <div className="overflow-hidden rounded-crisp-card bg-[image:var(--crisp-sweep-deep)] px-6 py-14 text-crisp-action-ink md:px-14 md:py-20">
          <p className="text-crisp-small font-medium uppercase">{applyProof.eyebrow}</p>
          <h2
            id="apply-proof"
            className="mt-crisp-rhythm-eyebrow max-w-crisp-measure-head text-crisp-feature leading-crisp-display font-normal tracking-crisp-display"
          >
            {applyProof.heading}
          </h2>
          <Grid className="mt-crisp-rhythm-content gap-y-10">
            <dl className="col-span-12 grid grid-cols-2 gap-6 md:col-span-5">
              <div className="border-t border-crisp-action-ink/30 pt-4">
                <dt className="text-crisp-small">{applyProof.label}</dt>
                <dd className="mt-2 text-crisp-figure leading-crisp-display tracking-crisp-display">
                  <CountUp value={applyProof.after} from={applyProof.before} suffix="%" />
                </dd>
                <dd className="text-crisp-small">from {applyProof.before}%</dd>
              </div>
              <div className="border-t border-crisp-action-ink/30 pt-4">
                <dt className="text-crisp-small">{applyProof.second.label}</dt>
                <dd className="mt-2 text-crisp-figure leading-crisp-display tracking-crisp-display">
                  <CountUp value={applyProof.second.value} suffix="%" />
                </dd>
              </div>
            </dl>
            <figure className="col-span-12 md:col-span-6 md:col-start-7">
              <blockquote className="text-crisp-body leading-crisp-body">
                “{applyProof.quote.quote}”
              </blockquote>
              <figcaption className="mt-5 text-crisp-small">
                {applyProof.quote.name}, {applyProof.quote.org}
              </figcaption>
            </figure>
          </Grid>
        </div>
      </Reveal>

      <Reveal variant="up">
        <div className="mt-4 rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6 md:p-10">
          <Grid className="items-end gap-y-8">
            <div className="col-span-12 lg:col-span-4">
              <CardLabel>{cost.label}</CardLabel>
              <p className="mt-6 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
                {cost.setup}
              </p>
            </div>
            <ul className="col-span-12 flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
              {cost.rows.map((r) => {
                const good = r.tone === "outcome";
                return (
                  <li key={r.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <span className={`text-crisp-ui font-medium ${good ? "text-crisp-outcome" : "text-crisp-ink"}`}>
                        {r.name}
                      </span>
                      <span className="text-crisp-ui text-crisp-muted">
                        <b className="font-medium text-crisp-ink">
                          {r.finish} of {cost.people}
                        </b>{" "}
                        {cost.finishLabel} ·{" "}
                        <b className="font-medium text-crisp-ink">{r.cost}</b> {cost.costLabel}
                      </span>
                    </div>
                    <div aria-hidden className="mt-3 h-2 bg-crisp-wash-strong">
                      <span
                        className={`block h-full ${good ? "bg-crisp-outcome" : "bg-crisp-muted"}`}
                        style={{ width: `${(r.finish / cost.people) * 100}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Grid>
          <p className="mt-8 border-t border-crisp-rule pt-4 text-crisp-small text-crisp-muted">
            {cost.note}
          </p>
        </div>
      </Reveal>
    </Container>
  </section>
);
