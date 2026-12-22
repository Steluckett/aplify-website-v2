"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { Check, Plus } from "lucide-react";
import { useState } from "react";

import { pricingPlan } from "@/data/content/crisp-pricing";

import { DemoButton } from "../demo-button";
import { ICON_STROKE } from "../primitives";

/**
 * The price table (22 Dec 2026). The structure is the familiar one, a
 * figure, its terms and a button beside a list of what is included, but
 * Aplify has one plan and one add-on, so it is one table with a switch and
 * not plans in a row. The figure sits on the black, the page's one dark
 * piece; the switch adds the talent pool, the monthly figure runs up to the
 * new total (a spring) and the pool's lines light on the right.
 */

const tint = "transition-[color,background-color,border-color,opacity] duration-[var(--duration-base)] ease-entrance";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const pounds = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

export const PriceTable = () => {
  const [pool, setPool] = useState(false);
  const reduced = Boolean(useReducedMotion());
  const total = pricingPlan.monthly + (pool ? pricingPlan.pool : 0);
  const setup = pricingPlan.setup + (pool ? pricingPlan.poolSetup : 0);
  const { n, s } = useSpring({ n: total, s: setup, immediate: reduced, config: { tension: 170, friction: 26 } });

  return (
    <div className="overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* The figure, on the black. */}
        <div className="flex flex-col bg-crisp-night p-6 text-crisp-ground md:p-10">
          <p className="text-crisp-button font-medium">{pool ? pricingPlan.nameWithPool : pricingPlan.name}</p>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
            {/* The spring is for the eye; the real figure is read out. */}
            <span className="sr-only" aria-live="polite">
              {pounds(total)} {pricingPlan.per}
            </span>
            <animated.span
              aria-hidden
              className="text-crisp-display leading-crisp-display tracking-crisp-display tabular-nums"
            >
              {n.to(pounds)}
            </animated.span>
            <span aria-hidden className="text-crisp-ui text-crisp-ground/60">
              {pricingPlan.per}
            </span>
          </p>

          <dl className="mt-8 border-t border-crisp-ground/15">
            {/* The setup fee moves with the switch too: the pool brings its own. */}
            <div className="flex items-baseline justify-between gap-4 border-b border-crisp-ground/15 py-3.5">
              <dt className="text-crisp-ui text-crisp-ground/60">{pricingPlan.setupLabel}</dt>
              <dd className="text-crisp-button font-medium tabular-nums">
                <span className="sr-only">{pounds(setup)}</span>
                <animated.span aria-hidden>{s.to(pounds)}</animated.span>
              </dd>
            </div>
            {pricingPlan.terms.map((t) => (
              <div key={t.label} className="flex items-baseline justify-between gap-4 border-b border-crisp-ground/15 py-3.5">
                <dt className="text-crisp-ui text-crisp-ground/60">{t.label}</dt>
                <dd className="text-crisp-button font-medium tabular-nums">{t.value}</dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            role="switch"
            aria-checked={pool}
            onClick={() => setPool((v) => !v)}
            className={`mt-6 flex w-full items-center justify-between gap-4 rounded-crisp-card border p-4 text-left ${tint} ${ring} ${pool ? "border-crisp-accent-light bg-crisp-ground/10" : "border-crisp-ground/20 hover:border-crisp-ground/40"}`}
          >
            <span>
              <span className="block text-crisp-button font-medium">{pricingPlan.toggle.label}</span>
              <span className="mt-0.5 block text-crisp-small text-crisp-ground/60">{pricingPlan.toggle.price}</span>
            </span>
            <span
              aria-hidden
              className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 ${tint} ${pool ? "justify-end bg-crisp-accent" : "bg-crisp-ground/25"}`}
            >
              <i className="size-5 rounded-full bg-crisp-ground" />
            </span>
          </button>

          <div className="mt-8 lg:mt-auto lg:pt-10">
            <DemoButton>{pricingPlan.cta}</DemoButton>
          </div>
        </div>

        {/* What is included; the pool's lines wait, greyed, until it is added. */}
        <div className="flex flex-col gap-8 p-6 md:p-10">
          <div>
            <p className="text-crisp-label font-semibold tracking-crisp-label text-crisp-muted uppercase">
              {pricingPlan.includes.label}
            </p>
            <ul className="mt-4">
              {pricingPlan.includes.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-crisp-rule py-3.5 text-crisp-body leading-crisp-body text-crisp-ink"
                >
                  <Check aria-hidden strokeWidth={ICON_STROKE} className="mt-1 size-5 shrink-0 text-crisp-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p
              className={`text-crisp-label font-semibold tracking-crisp-label uppercase ${tint} ${pool ? "text-crisp-accent" : "text-crisp-muted"}`}
            >
              {pricingPlan.poolIncludes.label}
            </p>
            <ul className="mt-4">
              {pricingPlan.poolIncludes.items.map((item) => (
                <li
                  key={item}
                  className={`flex items-start gap-3 border-b border-crisp-rule py-3.5 text-crisp-body leading-crisp-body ${tint} ${pool ? "text-crisp-ink" : "text-crisp-muted"}`}
                >
                  {pool ? (
                    <Check aria-hidden strokeWidth={ICON_STROKE} className="mt-1 size-5 shrink-0 text-crisp-accent" />
                  ) : (
                    <Plus aria-hidden strokeWidth={ICON_STROKE} className="mt-1 size-5 shrink-0 text-crisp-muted" />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="border-t border-crisp-rule bg-crisp-band px-6 py-4 text-crisp-small leading-crisp-body text-crisp-muted md:px-10">
        {pricingPlan.foot}
      </p>
    </div>
  );
};
