import { Reveal } from "@/components/ui/reveal";
import { applyAts, applyChoice, applyClose } from "@/data/content/crisp-apply";

import { DemoButton } from "../demo-button";
import {
  Band,
  Bullet,
  CardLabel,
  Container,
  Eyebrow,
  FeatureList,
  Grid,
  Heading,
  Lead,
  SECTION_RULE,
} from "../primitives";
import { HandoffRecord } from "./handoff-record";

/** "Into your ATS": the record on seven columns, the copy on five. */
export const ApplyAts = () => (
  <Band id="ats" label={applyAts.eyebrow}>
    <Container>
      <Eyebrow>{applyAts.eyebrow}</Eyebrow>
      <Heading>{applyAts.heading}</Heading>
      <Lead>{applyAts.lead}</Lead>
      <Grid className="mt-crisp-rhythm-content items-start gap-y-12">
        <Reveal variant="rise" className="col-span-12 lg:col-span-7">
          <HandoffRecord />
        </Reveal>
        <Reveal variant="up" delay={80} className="col-span-12 lg:col-span-4 lg:col-start-9">
          <FeatureList items={applyAts.items} />
        </Reveal>
      </Grid>
    </Container>
  </Band>
);

/**
 * "Your choice": with Aplify Apply and without it, two plain columns ruled
 * top and bottom, as the Home comparison is. Violet marks the side Aplify
 * changes.
 */
export const ApplyChoice = () => (
  <Band tone="band" label={applyChoice.eyebrow}>
    <Container>
      <Eyebrow>{applyChoice.eyebrow}</Eyebrow>
      <Heading>{applyChoice.heading}</Heading>
      <Lead>{applyChoice.lead}</Lead>
      <div className="mt-crisp-rhythm-content grid border-y border-crisp-rule md:grid-cols-2">
        {applyChoice.columns.map((col, i) => {
          const good = col.tone === "outcome";
          return (
            <Reveal
              key={col.label}
              variant="up"
              delay={i * 70}
              className={`py-8 ${i === 0 ? "border-b border-crisp-rule md:border-r md:border-b-0 md:pr-8" : "md:pl-8"}`}
            >
              <CardLabel tone={good ? "outcome" : "muted"}>{col.label}</CardLabel>
              <ul className="mt-6 flex flex-col gap-4">
                {col.points.map((p) => (
                  <li
                    key={p}
                    className={`grid grid-cols-[auto_minmax(0,1fr)] gap-4 text-crisp-body leading-crisp-body ${good ? "text-crisp-ink" : "text-crisp-muted"}`}
                  >
                    {good ? (
                      <Bullet tone="outcome" />
                    ) : (
                      <span aria-hidden className="mt-[0.5em] size-crisp-marker shrink-0 bg-crisp-wash-strong" />
                    )}
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Container>
  </Band>
);

/** The close: the two-tone statement, ink then grey, and one button. */
export const ApplyClose = () => (
  <section aria-label="Book a demo" className={`py-crisp-section ${SECTION_RULE}`}>
    <Container>
      <Heading size="display" muted={applyClose.muted}>
        {applyClose.line}
      </Heading>
      <Reveal variant="up" delay={120}>
        <div className="mt-10">
          <DemoButton>{applyClose.cta}</DemoButton>
        </div>
      </Reveal>
    </Container>
  </section>
);
