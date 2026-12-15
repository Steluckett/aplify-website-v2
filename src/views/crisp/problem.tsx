import Image from "next/image";

import { Inview } from "@/components/animation/springs/in-view";
import { Reveal } from "@/components/ui/reveal";
import { crispCompare, crispLogos, crispProblem } from "@/data/content/crisp";

import {
  Band,
  Bullet,
  CardLabel,
  Container,
  Eyebrow,
  Grid,
  Heading,
  Lead,
  TagRow,
} from "./primitives";

/** Cleared client logos only (V2_HANDOVER §5), in greyscale, one quiet row. */
export const CrispLogos = () => (
  <section aria-label={crispLogos.label} className="pb-crisp-section">
    <Container>
      <Reveal variant="fade">
        <p className="mb-8 text-crisp-label font-semibold tracking-crisp-label-wide text-crisp-muted uppercase">
          {crispLogos.label}
        </p>
      </Reveal>
      <Reveal variant="fade" delay={100}>
        <ul className="flex flex-wrap items-center gap-x-14 gap-y-8">
          {crispLogos.logos.map((l) => (
            <li key={l.name} className="opacity-70 grayscale">
              <Image
                src={l.src}
                alt={l.name}
                width={Math.round(36 * l.ratio)}
                height={36}
                className="h-9 w-auto"
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  </section>
);

/**
 * The completion problem, with the Brandon Trust line drawn across it. The
 * chart is a still SVG revealed left to right by a spring on its clip-path,
 * which is how SonicJobs' usage chart draws itself, done the springs way.
 */
const W = 1200;
const H = 300;
const PAD = 28;
const x = (t: number) => PAD + t * (W - PAD * 2);
const y = (v: number) => H - PAD - (v / 100) * (H - PAD * 2);

export const CrispProblem = () => {
  const { chart } = crispProblem;
  const path = `M${x(0)} ${y(chart.before.value)} C${x(0.38)} ${y(chart.before.value)} ${x(0.55)} ${y(chart.after.value + 2)} ${x(1)} ${y(chart.after.value)}`;
  return (
    <Band tone="band" label={crispProblem.eyebrow}>
      <Container>
        <Eyebrow>{crispProblem.eyebrow}</Eyebrow>
        <Heading className="max-w-[18ch]">{crispProblem.heading}</Heading>
        <Lead className="mt-8">{crispProblem.body}</Lead>

        <figure className="mt-16 md:mt-24">
          <Reveal variant="fade">
            <figcaption className="mb-6 flex flex-wrap items-baseline justify-between gap-3 text-crisp-small text-crisp-muted">
              <span className="font-medium text-crisp-ink">{chart.title}</span>
              <span>{chart.note}</span>
            </figcaption>
          </Reveal>
          <Inview
            mode="once"
            from={{ clipPath: "inset(0% 100% 0% 0%)" }}
            to={{ clipPath: "inset(0% 0% 0% 0%)" }}
            config={{ tension: 40, friction: 26 }}
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label={`Application drop-off rate: ${chart.before.value}% on the ${chart.before.label}, ${chart.after.value}% with ${chart.after.label}`}
            >
              <defs>
                <linearGradient id="crisp-line" x1="0" x2="1">
                  <stop offset="0" stopColor="var(--raw-color-sky)" />
                  <stop offset="0.55" stopColor="var(--raw-color-blue)" />
                  <stop offset="1" stopColor="var(--raw-color-violet)" />
                </linearGradient>
              </defs>
              {[0, 50, 100].map((v) => (
                <line
                  key={v}
                  x1={PAD}
                  x2={W - PAD}
                  y1={y(v)}
                  y2={y(v)}
                  stroke="var(--crisp-rule)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <path d={path} fill="none" stroke="url(#crisp-line)" strokeWidth={3} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <circle cx={x(0)} cy={y(chart.before.value)} r={5} fill="var(--crisp-muted)" />
              <circle cx={x(1)} cy={y(chart.after.value)} r={5} fill="var(--raw-color-violet)" />
              <text x={x(0)} y={y(chart.before.value) - 14} fontSize={13} fill="var(--crisp-muted)">
                {chart.before.value}% · {chart.before.label}
              </text>
              <text x={x(1)} y={y(chart.after.value) - 14} fontSize={13} textAnchor="end" fill="var(--crisp-ink)">
                {chart.after.value}% · {chart.after.label}
              </text>
            </svg>
          </Inview>
        </figure>
      </Container>
    </Band>
  );
};

/** The two journeys side by side, then the closing line in a panel. */
const Journey = ({
  label,
  steps,
  foot,
  tags,
  good,
}: {
  label: string;
  steps: readonly string[];
  foot: string;
  tags: readonly string[];
  good?: boolean;
}) => (
  <div
    className={`flex h-full flex-col rounded-crisp-card border p-6 md:p-8 ${good ? "border-crisp-accent bg-crisp-accent-wash" : "border-crisp-rule bg-crisp-surface"}`}
  >
    <CardLabel active={good}>{label}</CardLabel>
    <ol className="mt-6 flex flex-col gap-2">
      {steps.map((s, i) => (
        <li
          key={s}
          className="flex items-center gap-3 rounded-crisp-panel bg-crisp-wash px-4 py-3 text-crisp-ui"
        >
          <span className="w-6 text-crisp-label font-semibold tracking-crisp-label text-crisp-muted tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className={good ? "text-crisp-ink" : "text-crisp-muted line-through decoration-crisp-rule"}>
            {s}
          </span>
        </li>
      ))}
    </ol>
    <div className="mt-auto flex flex-col gap-4 pt-8">
      <p className="flex gap-3 text-crisp-ui text-crisp-ink">
        <Bullet />
        {foot}
      </p>
      <TagRow items={tags} />
    </div>
  </div>
);

export const CrispCompare = () => (
  <Band id="apply" label={crispCompare.eyebrow}>
    <Container>
      <Eyebrow>{crispCompare.eyebrow}</Eyebrow>
      <Heading className="max-w-[16ch]">{crispCompare.heading}</Heading>
      <Grid className="mt-14 gap-y-4 md:mt-20">
        <Reveal variant="up" className="col-span-12 md:col-span-6">
          <Journey {...crispCompare.left} />
        </Reveal>
        <Reveal variant="up" delay={90} className="col-span-12 md:col-span-6">
          <Journey {...crispCompare.right} good />
        </Reveal>
      </Grid>
      <Reveal variant="up">
        <div className="mt-4 rounded-crisp-card bg-crisp-band px-6 py-12 md:px-12 md:py-20">
          <p className="max-w-[24ch] text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-muted">
            {crispCompare.statementMuted}{" "}
            <span className="text-crisp-ink">{crispCompare.statement}</span>
          </p>
        </div>
      </Reveal>
    </Container>
  </Band>
);
