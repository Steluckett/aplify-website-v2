"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { crispHow } from "@/data/content/crisp";

import { Container, Eyebrow, Grid, Heading, Lead } from "./primitives";

/**
 * How it works, as SonicJobs' "Measure. Understand. Optimize." tabs: three
 * tabs in a row, the open one filling a thin progress line, then handing on
 * to the next. Here the line is a spring (a long linear `duration` config),
 * and `onRest` advances the tab. Below the tabs, the open tab's scene: the
 * raw ATS value on the left and what Aplify makes of it on the right.
 *
 * It only runs while the band is on screen. A click picks a tab and restarts
 * its line. Reduced motion turns the autoplay off and shows full lines, since
 * a skipped spring would otherwise rest at once and spin through the tabs.
 */
const TAB_MS = 7000;

export const CrispHowItWorks = () => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0); // bumps to restart the line

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = visible && !reduced;
  // Re-runs from 0 whenever the tab, the restart counter or autoplay changes.
  // With a deps array, useSpring returns [values, api].
  const [{ p }] = useSpring(
    {
      from: { p: 0 },
      to: { p: autoplay ? 1 : 0 },
      reset: true,
      config: { duration: TAB_MS },
      onRest: (r: { finished?: boolean; value: { p: number } }) => {
        if (autoplay && r.finished && r.value.p >= 1) {
          setActive((a) => (a + 1) % crispHow.tabs.length);
          setRun((n) => n + 1);
        }
      },
    },
    [active, run, autoplay],
  );

  const pick = (i: number) => {
    setActive(i);
    setRun((n) => n + 1);
  };

  const tab = crispHow.tabs[active];

  return (
    <section
      ref={ref}
      id="how-it-works"
      aria-labelledby="crisp-how"
      className="bg-crisp-band py-crisp-section"
    >
      <Container>
        <Eyebrow>{crispHow.eyebrow}</Eyebrow>
        <div id="crisp-how">
          <Heading>{crispHow.heading}</Heading>
        </div>
        <Lead className="mt-8">{crispHow.standfirst}</Lead>

        <div
          role="tablist"
          aria-label={crispHow.eyebrow}
          className="mt-14 grid overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface md:mt-20 md:grid-cols-3"
        >
          {crispHow.tabs.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.label}
                role="tab"
                type="button"
                id={`crisp-tab-${i}`}
                aria-selected={on}
                aria-controls="crisp-tab-panel"
                onClick={() => pick(i)}
                className={`relative border-crisp-rule p-6 text-left transition-colors duration-[var(--duration-base)] ease-entrance not-last:border-b md:p-8 md:not-last:border-r md:not-last:border-b-0 ${on ? "bg-crisp-band" : "hover:bg-crisp-wash"}`}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-crisp-wash-strong">
                  {on ? (
                    <animated.span
                      className="block h-full origin-left bg-crisp-accent"
                      style={{
                        transform: reduced
                          ? "scaleX(1)"
                          : p.to((v) => `scaleX(${v})`),
                      }}
                    />
                  ) : null}
                </span>
                <span className={`text-crisp-small font-medium ${on ? "text-crisp-accent" : "text-crisp-muted"}`}>
                  {t.label}
                </span>
                <span className="mt-8 block text-crisp-title leading-crisp-display tracking-crisp-title text-crisp-ink">
                  {t.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="crisp-tab-panel"
          role="tabpanel"
          aria-labelledby={`crisp-tab-${active}`}
          className="mt-4"
        >
          <Grid className="gap-y-6">
            <div className="col-span-12 lg:col-span-5">
              <Reveal key={`copy-${active}`} variant="fade">
                <p className="text-crisp-body leading-crisp-body text-crisp-muted">
                  {tab.body}
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 lg:col-span-7">
              <Reveal key={`rows-${active}`} variant="up">
                <ul className="flex flex-col gap-2 rounded-crisp-card border border-crisp-rule bg-crisp-surface p-3">
                  {tab.rows.map((r) => (
                    <li
                      key={r.raw}
                      className="grid grid-cols-1 items-center gap-2 rounded-crisp-panel bg-crisp-wash px-4 py-3 text-crisp-ui sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-4"
                    >
                      <span className="truncate text-crisp-muted">{r.raw}</span>
                      <span aria-hidden className="hidden text-crisp-muted sm:block">→</span>
                      <span className="font-medium text-crisp-ink">{r.clean}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-crisp-small text-crisp-muted">Illustrative example.</p>
              </Reveal>
            </div>
          </Grid>
        </div>
      </Container>
    </section>
  );
};
