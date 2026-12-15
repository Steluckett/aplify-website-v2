import { Inview } from "@/components/animation/springs/in-view";
import { Reveal } from "@/components/ui/reveal";
import { crispCompare, crispProblem } from "@/data/content/crisp";

import {
  Band,
  Bullet,
  CardLabel,
  Container,
  Eyebrow,
  Heading,
  Lead,
  TagRow,
} from "./primitives";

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
        <Heading>{crispProblem.heading}</Heading>
        <Lead>{crispProblem.body}</Lead>

        <figure className="mt-crisp-rhythm-content">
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
                  <stop offset="0" stopColor="var(--crisp-line-start)" />
                  <stop offset="1" stopColor="var(--crisp-line-end)" />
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
              <circle cx={x(1)} cy={y(chart.after.value)} r={5} fill="var(--crisp-outcome)" />
              <text x={x(0)} y={y(chart.before.value) - 14} fontSize={13} fill="var(--crisp-muted)">
                {chart.before.value}% · {chart.before.label}
              </text>
              <text x={x(1)} y={y(chart.after.value) - 14} fontSize={13} textAnchor="end" fill="var(--crisp-outcome)">
                {chart.after.value}% · {chart.after.label}
              </text>
            </svg>
          </Inview>
        </figure>
      </Container>
    </Band>
  );
};

/**
 * One journey as SonicJobs draws its "Ask an LLM / Search the old way"
 * columns: a label above a small product window, with a chrome bar at the
 * top (the page it is on), the steps in the body, and a chrome bar at the
 * foot carrying the verdict.
 */
const Journey = ({
  label,
  window: title,
  steps,
  foot,
  tags,
  good,
}: {
  label: string;
  window: string;
  steps: readonly string[];
  foot: string;
  tags: readonly string[];
  good?: boolean;
}) => (
  <div className="flex h-full flex-col">
    <p className={`mb-6 text-crisp-small font-medium ${good ? "text-crisp-outcome" : "text-crisp-muted"}`}>
      {label}
    </p>
    <div
      className={`flex flex-1 flex-col overflow-hidden rounded-crisp-card border bg-crisp-surface ${good ? "border-crisp-outcome" : "border-crisp-rule"}`}
    >
      <div className="flex min-h-16 items-center gap-3 border-b border-crisp-rule bg-crisp-band px-5 py-3.5">
        <span aria-hidden className="flex gap-1.5">
          <i className="size-2 rounded-full bg-crisp-wash-strong" />
          <i className="size-2 rounded-full bg-crisp-wash-strong" />
          <i className="size-2 rounded-full bg-crisp-wash-strong" />
        </span>
        <span className="text-crisp-small font-medium text-crisp-ink">{title}</span>
      </div>
      <ol className="flex flex-1 flex-col gap-2 p-5 md:p-6">
        {steps.map((st, i) => (
          <li
            key={st}
            className={`flex items-center gap-3 rounded-crisp-panel px-4 py-3 text-crisp-ui ${good ? "bg-crisp-outcome-wash" : "bg-crisp-wash"}`}
          >
            <span className="w-6 text-crisp-label font-semibold tracking-crisp-label text-crisp-muted tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={good ? "text-crisp-ink" : "text-crisp-muted line-through decoration-crisp-rule"}>
              {st}
            </span>
          </li>
        ))}
      </ol>
      <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 border-t border-crisp-rule bg-crisp-band px-5 py-2.5">
        <span className="flex items-center gap-2.5 text-crisp-label text-crisp-ink">
          <Bullet tone={good ? "outcome" : "accent"} />
          {foot}
        </span>
        <TagRow items={tags} tone="outcome" />
      </div>
    </div>
  </div>
);

/** A journey's steps as one line of words with arrows: "Account → Password → …". */
const Flow = ({
  label,
  flow,
  good,
}: {
  label: string;
  flow: readonly string[];
  good?: boolean;
}) => (
  <div className="grid items-center gap-3 px-6 py-6 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] md:gap-5 md:px-8 md:py-7">
    <CardLabel tone={good ? "outcome" : "muted"}>{label}</CardLabel>
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-crisp-card font-medium text-crisp-muted">
      {/* The last two steps share one unbreakable group, so the line can
          never end with one step alone (the no-widow rule). */}
      {[...flow.slice(0, -2).map((f) => [f]), flow.slice(-2)].map((group, gi, all) => (
        <span key={group.join()} className="flex items-center gap-3 whitespace-nowrap">
          {group.map((f, i) => (
            <span key={f} className="flex items-center gap-3">
              <span className={good ? "text-crisp-outcome" : ""}>{f}</span>
              {gi < all.length - 1 || i < group.length - 1 ? <span aria-hidden>→</span> : null}
            </span>
          ))}
        </span>
      ))}
    </p>
  </div>
);

/**
 * "Where it goes wrong", on SonicJobs' "The stakes" structure: the intro,
 * then two columns ruled top and bottom, each a product window, then a boxed
 * panel with the two journeys as one-line flows and the statement set full
 * width underneath (grey, then the last sentence in ink).
 */
export const CrispCompare = () => (
  <Band id="apply" label={crispCompare.eyebrow}>
    <Container>
      <Eyebrow>{crispCompare.eyebrow}</Eyebrow>
      <Heading>{crispCompare.heading}</Heading>
      <Lead>{crispCompare.lead}</Lead>

      <div className="mt-crisp-rhythm-content grid border-y border-crisp-rule md:grid-cols-2">
        <Reveal variant="up" className="py-8 md:border-r md:border-crisp-rule md:pr-8">
          <Journey {...crispCompare.left} />
        </Reveal>
        <Reveal variant="up" delay={70} className="py-8 md:pl-8">
          <Journey {...crispCompare.right} good />
        </Reveal>
      </div>

      <Reveal variant="up">
        <div className="mt-14 overflow-hidden rounded-crisp-card border border-crisp-rule">
          <div className="grid md:grid-cols-2">
            <div className="border-b border-crisp-rule md:border-r md:border-b-0">
              <Flow label={crispCompare.left.label} flow={crispCompare.left.flow} />
            </div>
            <Flow label={crispCompare.right.label} flow={crispCompare.right.flow} good />
          </div>
          <p className="border-t border-crisp-rule bg-crisp-band px-6 pt-10 pb-12 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-muted md:px-10 md:pt-12 md:pb-16">
            <span className="inline-block text-balance">{crispCompare.statementMuted}</span>{" "}
            <b className="inline-block font-normal text-balance text-crisp-ink">{crispCompare.statement}</b>
          </p>
        </div>
      </Reveal>
    </Container>
  </Band>
);
