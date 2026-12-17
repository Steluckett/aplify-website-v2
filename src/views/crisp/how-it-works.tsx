"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { ArrowRight, MapPin, ScanSearch, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { crispHow } from "@/data/content/crisp";

import { Marks } from "./marks";
import {
  CardArrow,
  CardLabel,
  Container,
  Eyebrow,
  Grid,
  Heading,
  ICON_STROKE,
  LabelIcon,
  Lead,
} from "./primitives";

/** One per tab, in order: get found, job search, Aplify Apply. */
const TAB_ICONS = [ScanSearch, MapPin, Send];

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
        <Lead>{crispHow.standfirst}</Lead>

        {/* SonicJobs' "Measure. Understand. Optimize." structure, to the
            pixel: three progress tracks in their own row (2px, 7px apart),
            then 18px below, a row of square cards ruled underneath and
            split by hairlines. Each card: a caps label, a 38px title 58px
            down, one 14px line, and an arrow 24px in from the bottom-right. */}
        <div aria-hidden className="mt-crisp-rhythm-content grid grid-cols-3 gap-x-1.5">
          {crispHow.tabs.map((t, i) => (
            <span key={t.label} className="block h-0.5 overflow-hidden bg-crisp-wash-strong">
              {i === active ? (
                <animated.span
                  className="block h-full origin-left bg-crisp-accent"
                  style={{
                    transform: reduced ? "scaleX(1)" : p.to((v) => `scaleX(${v})`),
                  }}
                />
              ) : i < active ? (
                <span className="block h-full bg-crisp-accent/30" />
              ) : null}
            </span>
          ))}
        </div>
        <div
          role="tablist"
          aria-label={crispHow.eyebrow}
          className="mt-4.5 grid border-b border-crisp-rule md:grid-cols-3"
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
                className={`group relative flex flex-col p-crisp-card-pad text-left transition-colors duration-[var(--duration-base)] ease-entrance not-last:border-b not-last:border-crisp-rule md:min-h-crisp-card-min md:not-last:border-r md:not-last:border-b-0 ${on ? "bg-crisp-wash" : "hover:bg-crisp-wash"}`}
              >
                {/* Every card's label row is as tall as the marks, so the three
                    titles start on one line whether a card has marks or not. */}
                <span className="flex w-full items-center justify-between gap-4 sm:min-h-10">
                  <span className="flex items-center gap-2">
                    <LabelIcon icon={TAB_ICONS[i]} active={on} />
                    <CardLabel active={on}>
                      {String(i + 1).padStart(2, "0")} · {t.label}
                    </CardLabel>
                  </span>
                  {"sent" in t ? (
                    <span className="hidden sm:block">
                      <Marks names={t.sent.marks} />
                    </span>
                  ) : null}
                </span>
                <span className="mt-crisp-card-title-gap block max-w-crisp-measure-card text-crisp-title leading-crisp-title tracking-crisp-display text-crisp-ink">
                  {t.title}
                </span>
                <span className="mt-3.5 block max-w-crisp-measure-card pr-8 text-crisp-card leading-crisp-body text-crisp-muted">
                  {t.short}
                </span>
                <span className="absolute right-6 bottom-5.5 hidden md:block">
                  <CardArrow active={on} />
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="crisp-tab-panel"
          role="tabpanel"
          aria-labelledby={`crisp-tab-${active}`}
          className="mt-crisp-rhythm-content"
        >
          <Grid className="gap-y-6">
            <div className="col-span-12 lg:col-span-5">
              <Reveal key={`copy-${active}`} variant="fade">
                <p className="text-crisp-body leading-crisp-body text-crisp-muted">
                  {tab.body}
                </p>
                {"sent" in tab ? (
                  <div className="mt-8 border-t border-crisp-rule pt-6">
                    <p className="text-crisp-small font-medium text-crisp-muted">{tab.sent.label}</p>
                    <p className="mt-3 flex flex-wrap items-center gap-3 text-crisp-ui text-crisp-ink">
                      <Marks names={tab.sent.marks} />
                      {tab.sent.and}
                    </p>
                    <Link
                      href={tab.sent.link.href}
                      className="mt-5 inline-flex items-center gap-2 text-crisp-ui font-medium text-crisp-accent transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
                    >
                      {tab.sent.link.label}
                      <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
                    </Link>
                  </div>
                ) : null}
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
              </Reveal>
            </div>
          </Grid>
        </div>
      </Container>
    </section>
  );
};
