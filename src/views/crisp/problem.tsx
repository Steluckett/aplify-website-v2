import { Inview } from "@/components/animation/springs/in-view";
import { Reveal } from "@/components/ui/reveal";
import { crispCompare, crispProblem } from "@/data/content/crisp";

import { CrispLeak } from "./leak";
import { Band, Container, Eyebrow, Heading, Lead } from "./primitives";
import { CrispRace } from "./race";

/**
 * Which drawing the completion problem carries. Three are built:
 *
 * `cuts`   a route that thins at eight cuts (Stephen, 21 Dec 2026). Live.
 * `chart`  the Brandon Trust line, falling from 85% to 30% (the first one).
 * `leak`   a river of people hitting three walls and piling up (`CrispLeak`).
 *
 * The leak was built on 17 Dec 2026 to move away from SonicJobs, whose own
 * problem section is a single line on a chart. Stephen had it saved as an
 * option and the chart brought back for now. To swap, change this one word.
 */
const DRAWING = "cuts" as "cuts" | "chart" | "leak";

const W = 1200;
const H = 300;
const PAD = 28;
const x = (t: number) => PAD + t * (W - PAD * 2);
const y = (v: number) => H - PAD - (v / 100) * (H - PAD * 2);

/** The Brandon Trust line: a still SVG, revealed left to right by a spring on its clip-path. */
const Chart = () => {
  const { chart } = crispProblem;
  const path = `M${x(0)} ${y(chart.before.value)} C${x(0.38)} ${y(chart.before.value)} ${x(0.55)} ${y(chart.after.value + 2)} ${x(1)} ${y(chart.after.value)}`;
  return (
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
          <circle cx={x(1)} cy={y(chart.after.value)} r={5} fill="var(--crisp-highlight)" />
          <text x={x(0)} y={y(chart.before.value) - 14} fontSize={13} fill="var(--crisp-muted)">
            {chart.before.value}% · {chart.before.label}
          </text>
          <text x={x(1)} y={y(chart.after.value) - 14} fontSize={13} textAnchor="end" fill="var(--crisp-ink)">
            {chart.after.value}% · {chart.after.label}
          </text>
        </svg>
      </Inview>
    </figure>
  );
};

/** How thick the route is at each cut, in rem: it starts at a rope and ends at a thread, and loses most of it early. */
const THICKNESS = [2.75, 2.2, 1.7, 1.3, 0.95, 0.65, 0.4, 0.2] as const;

/** A short upright tick joining a label to the route. */
const Tick = () => <i aria-hidden className="block h-3 w-px bg-crisp-muted/50" />;

/**
 * The cuts: the route a candidate takes, thinning at eight places (Stephen,
 * 21 Dec 2026, from "death by a thousand cuts"). Bare on the grey band, no
 * frame, no figures. It is laid across the page from `md` and down it on a
 * phone, and is drawn once, by a spring on its clip-path, when it comes into
 * view. One orange mark only: the few who are still there at the end.
 */
const Cuts = () => {
  const { cuts } = crispProblem;
  return (
    <figure className="mt-crisp-rhythm-content" role="img" aria-label={cuts.label}>
      <div aria-hidden className="hidden md:block">
        <Inview
          mode="once"
          from={{ clipPath: "inset(0% 100% 0% 0%)" }}
          to={{ clipPath: "inset(0% 0% 0% 0%)" }}
          config={{ tension: 40, friction: 26 }}
        >
          <ol className="flex gap-2">
            {cuts.items.map((label, i) => {
              const up = i % 2 === 0;
              return (
                <li key={label} className="grid min-w-0 flex-1 grid-rows-[4.5rem_3rem_4.5rem]">
                  <span className={`flex flex-col items-center justify-end gap-1.5 text-center ${up ? "" : "invisible"}`}>
                    <span className="text-crisp-small leading-snug text-balance text-crisp-ink">{label}</span>
                    <Tick />
                  </span>
                  <span className="flex items-center">
                    <i className="block w-full rounded-full bg-crisp-accent" style={{ height: `${THICKNESS[i]}rem` }} />
                  </span>
                  <span className={`flex flex-col items-center justify-start gap-1.5 text-center ${up ? "invisible" : ""}`}>
                    <Tick />
                    <span className="text-crisp-small leading-snug text-balance text-crisp-ink">{label}</span>
                  </span>
                </li>
              );
            })}
            <li className="grid w-24 shrink-0 grid-rows-[4.5rem_3rem_4.5rem]">
              <span className="flex flex-col items-center justify-end gap-1.5 text-center">
                <span className="text-crisp-small leading-snug text-crisp-ink">{cuts.end}</span>
                <Tick />
              </span>
              <span className="flex items-center justify-center">
                <i className="block size-3 rounded-full bg-crisp-highlight" />
              </span>
              <span />
            </li>
          </ol>
        </Inview>
      </div>

      <div aria-hidden className="md:hidden">
        <Inview
          mode="once"
          from={{ clipPath: "inset(0% 0% 100% 0%)" }}
          to={{ clipPath: "inset(0% 0% 0% 0%)" }}
          config={{ tension: 40, friction: 26 }}
        >
          <ol className="flex flex-col gap-1.5">
            {cuts.items.map((label, i) => (
              <li key={label} className="flex items-center gap-5">
                <span className="flex w-12 shrink-0 justify-center">
                  <i className="block h-10 rounded-full bg-crisp-accent" style={{ width: `${THICKNESS[i]}rem` }} />
                </span>
                <span className="text-crisp-ui text-crisp-ink">{label}</span>
              </li>
            ))}
            <li className="flex items-center gap-5 pt-1.5">
              <span className="flex w-12 shrink-0 justify-center">
                <i className="block size-3 rounded-full bg-crisp-highlight" />
              </span>
              <span className="text-crisp-ui text-crisp-ink">{cuts.end}</span>
            </li>
          </ol>
        </Inview>
      </div>
    </figure>
  );
};

/** The leak, at the full width of the screen, with the reasons spelt out where the gates have no room for them. */
const Leak = () => (
  <>
    <CrispLeak />
    <Container>
      <ol className="mt-2 flex flex-col gap-1.5 text-crisp-small text-crisp-muted md:hidden">
        {crispProblem.leak.gates.map((g) => (
          <li key={g.label}>
            <span className="font-medium text-crisp-ink">{g.label}.</span> {g.why}.
          </li>
        ))}
      </ol>
    </Container>
  </>
);

/** The completion problem: the statement, then its drawing. On the grey band. */
export const CrispProblem = () => (
  <Band tone="band" label={crispProblem.eyebrow} className="overflow-hidden">
    <Container>
      <Eyebrow>{crispProblem.eyebrow}</Eyebrow>
      <Heading>{crispProblem.heading}</Heading>
      <Lead>{crispProblem.body}</Lead>
      {DRAWING === "cuts" ? <Cuts /> : null}
      {DRAWING === "chart" ? <Chart /> : null}
    </Container>
    {DRAWING === "leak" ? <Leak /> : null}
    <Container>
      <Reveal variant="up">
        <p className="mt-crisp-rhythm-content max-w-crisp-measure-lead text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-muted">
          <span className="inline-block text-balance">{crispProblem.closingMuted}</span>{" "}
          <b className="inline-block font-normal text-balance text-crisp-ink">{crispProblem.closing}</b>
        </p>
      </Reveal>
    </Container>
  </Band>
);

/**
 * "Where it goes wrong": the intro, then the two journeys raced across the
 * full width with nothing boxed in (`CrispRace`), then the statement set
 * large underneath (grey, then the last sentence in ink).
 */
export const CrispCompare = () => (
  <Band id="apply" label={crispCompare.eyebrow}>
    <Container>
      <Eyebrow>{crispCompare.eyebrow}</Eyebrow>
      <Heading>{crispCompare.heading}</Heading>
      <Lead>{crispCompare.lead}</Lead>

      <CrispRace />

      <Reveal variant="up">
        <p className="mt-16 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-muted md:mt-24">
          <span className="inline-block text-balance">{crispCompare.statementMuted}</span>{" "}
          <b className="inline-block font-normal text-balance text-crisp-ink">{crispCompare.statement}</b>
        </p>
      </Reveal>
    </Container>
  </Band>
);
