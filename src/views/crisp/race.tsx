"use client";

import { animated, useSpring } from "@react-spring/web";
import { Check, FileText, Globe, Mail } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { crispCompare } from "@/data/content/crisp";

import { ICON_STROKE, TagRow } from "./primitives";
import { useLoopStep } from "./use-loop-step";

/**
 * The race: "Candidates don't compare ATSs. They compare experiences.",
 * shown as a motion graphic (Stephen, 17 Dec 2026). Two candidates tap
 * Apply at the same moment.
 *
 * Third cut. The first two drew each journey whole, as a line seen from
 * above, and read as a diagram ("weak", then "cheap" and "messy"). This one
 * is zoomed in: each lane is a window that follows its candidate, one stop
 * in focus at a time, large, with the next sliding in from the right and
 * the last sliding out to the left. You travel the journey instead of
 * looking at a map of it.
 *
 * So the ATS window keeps moving (account, password, an email to wait on,
 * a different web address, twenty fields) and then runs on into nothing:
 * they have left. The Aplify window moves three times and comes to rest on
 * a tick, while the other is still waiting on its email.
 *
 * The frame is the site's own: white, one grey hairline, no gradient (that
 * is kept for the callouts further down Home). Frames step on
 * `useLoopStep`; the pan is a spring. Reduced motion gets the telling
 * still: the ATS waiting on its email, Aplify done.
 */

const { left, right } = crispCompare;

/** Where each window is on every frame: 0 is the Apply button, then the stops in order. */
/* The long form is held for two frames: it is the last thing the ATS asks,
   and it was gone before it could be read. */
const ATS_POS = [0, 1, 2, 3, 3, 4, 5, 5, 6, 6];
const APPLY_POS = [0, 1, 2, 3, 4, 4, 4, 4, 4, 4];
const FRAMES = ATS_POS.length;
/* 2s a stop (Stephen, 22 Dec 2026: at 1.1s the card had moved on before
   its line could be read; the slide between stops takes about half a second
   of each). */
const FRAME_MS = 2000;
/** The frame reduced motion shows: Aplify done, the ATS still on its email. */
const STILL = 4;
/** Past its last stop, the ATS window has nothing left to show. */
const ATS_GONE = left.stops.length + 1;
const APPLY_DONE = right.stops.length + 1;

const tint = "transition-[opacity,color,background-color,border-color] duration-[var(--duration-slow)] ease-entrance";

/** An animated style that also carries a plain number on a custom property. */
type VarStyle = ComponentProps<typeof animated.div>["style"];

/** A line of stand-in text. */
const Bar = ({ className = "" }: { className?: string }) => (
  <i className={`block h-2 rounded-full bg-current ${className}`} />
);
/** An empty form field. */
const Field = ({ children }: { children?: ReactNode }) => (
  <span className="flex h-9 items-center gap-1.5 rounded-crisp-small border border-current/40 px-3">{children}</span>
);

/** The job advert both candidates start from, with its Apply button. */
const StartBody = ({ good }: { good?: boolean }) => (
  <>
    <Bar className="w-2/3 opacity-60" />
    <Bar className="w-2/5 opacity-30" />
    <span
      className={`mt-2 self-start rounded-full px-6 py-2.5 text-crisp-button font-medium text-crisp-action-ink ${good ? "bg-crisp-action" : "bg-crisp-muted"}`}
    >
      {crispCompare.apply}
    </span>
  </>
);

/** The twenty fields, scrolling for as long as the candidate is stuck on them. */
const LongForm = ({ on }: { on: boolean }) => {
  const { y } = useSpring({ y: on ? -42 : 0, config: { duration: FRAME_MS * 1.6 } });
  return (
    <span className="block h-full overflow-hidden">
      <animated.span className="grid grid-cols-2 gap-2" style={{ y: y.to((v) => `${v}%`) }}>
        {Array.from({ length: 20 }, (_, f) => (
          <i key={f} className="h-6 rounded-crisp-small border border-current/40" />
        ))}
      </animated.span>
    </span>
  );
};

/** What the ATS puts in the way, one stop at a time. */
const AtsBody = ({ i, on }: { i: number; on: boolean }) =>
  [
    <>
      <Bar className="w-1/3 opacity-50" />
      <Field />
      <Field />
    </>,
    <>
      <Bar className="w-2/5 opacity-50" />
      <Field>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((d) => (
          <i key={d} className="size-2 rounded-full bg-current" />
        ))}
      </Field>
      <span className="flex gap-1.5">
        <Bar className="w-10" />
        <Bar className="w-10 opacity-30" />
        <Bar className="w-10 opacity-30" />
      </span>
    </>,
    <>
      <span className="flex items-center gap-4">
        <span className="relative">
          <Mail className="size-10" strokeWidth={ICON_STROKE} />
          <i className="absolute -top-1 -right-1 size-3 rounded-full bg-crisp-ink" />
        </span>
        <span className="flex flex-1 flex-col gap-2">
          <Bar className="w-full" />
          <Bar className="w-2/3 opacity-50" />
        </span>
      </span>
      <Bar className="w-full opacity-30" />
      <Bar className="w-4/5 opacity-30" />
    </>,
    <>
      <span className="flex h-9 items-center gap-2 rounded-full border border-current/40 px-3 text-crisp-ink">
        <Globe className="size-4 shrink-0" strokeWidth={ICON_STROKE} />
        <span className="truncate text-crisp-small">{on ? left.address.after : left.address.before}</span>
      </span>
      <Bar className="w-3/4 opacity-50" />
      <Bar className="w-1/2 opacity-30" />
    </>,
    <LongForm key="form" on={on} />,
  ][i];

/** What Aplify Apply asks instead. */
const ApplyBody = ({ i, on }: { i: number; on: boolean }) =>
  [
    <>
      <Bar className="w-4/5 opacity-25" />
      <span className="flex gap-2 text-crisp-ui font-medium">
        <span
          className={`rounded-full px-6 py-2 ${tint} ${on ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash"}`}
        >
          {right.yes}
        </span>
        <span className="rounded-full bg-crisp-wash px-6 py-2">{right.no}</span>
      </span>
    </>,
    <>
      <span className="flex h-9 items-center rounded-crisp-small bg-crisp-wash px-3">
        <Bar className="w-1/2 opacity-40" />
      </span>
      <span className="flex h-9 items-center rounded-crisp-small bg-crisp-wash px-3">
        <Bar className="w-2/3 opacity-40" />
      </span>
    </>,
    <span key="cv" className="flex items-center gap-4">
      <FileText className="size-11 shrink-0 text-crisp-accent" strokeWidth={ICON_STROKE} />
      <span className="flex flex-1 flex-col gap-2">
        <Bar className="w-full opacity-40" />
        <Bar className="w-1/2 opacity-25" />
      </span>
      <Check className={`size-5 shrink-0 text-crisp-accent ${tint} ${on ? "" : "opacity-0"}`} strokeWidth={ICON_STROKE} />
    </span>,
    <span key="done" className="grid place-items-center">
      <span className="grid size-16 place-items-center rounded-full bg-crisp-outcome text-crisp-action-ink">
        <Check className="size-8" strokeWidth={ICON_STROKE} />
      </span>
    </span>,
  ][i];

/** One stop: a card in focus or out of it, with its name underneath. */
const Stop = ({
  label,
  focus,
  good,
  done,
  children,
}: {
  label: string;
  focus: boolean;
  good?: boolean;
  done?: boolean;
  children: ReactNode;
}) => (
  <div className={`relative w-crisp-race-tile shrink-0 ${tint} ${focus ? "opacity-100" : "opacity-30"}`}>
    <span
      className={`flex h-48 flex-col justify-center gap-3 rounded-crisp-card border p-6 ${tint} ${
        done
          ? "border-crisp-outcome bg-crisp-outcome-wash"
          : good
            ? `bg-crisp-surface text-crisp-ink ${focus ? "border-crisp-accent" : "border-crisp-rule"}`
            : `bg-crisp-band text-crisp-muted ${focus ? "border-crisp-muted" : "border-crisp-rule"}`
      }`}
    >
      {children}
    </span>
    <p
      className={`absolute top-full left-0 mt-4 w-full text-crisp-body leading-crisp-body ${done ? "font-medium text-crisp-outcome" : "text-crisp-ink"}`}
    >
      {label}
    </p>
  </div>
);

/** The path between two stops: travelled, still ahead, or broken. */
const Path = ({ travelled, broken }: { travelled?: boolean; broken?: boolean }) => (
  <i
    className={`w-crisp-race-gap shrink-0 border-t-2 ${tint} ${broken ? "border-dashed" : ""} ${travelled ? "border-crisp-accent" : "border-crisp-rule"}`}
  />
);

/** A lane: its name and count on the left, and the window that follows the candidate. */
const Lane = ({
  title,
  pos,
  total,
  good,
  verdict,
  dim,
  children,
}: {
  title: string;
  pos: number;
  total: number;
  good?: boolean;
  verdict: ReactNode;
  dim?: boolean;
  children: ReactNode;
}) => {
  const { pan } = useSpring({ pan: pos, config: { mass: 1, tension: 120, friction: 22 } });
  const n = Math.min(pos, total);
  const finished = good && pos > total;

  return (
    <div className="grid lg:grid-cols-12">
      <div className="p-6 md:p-10 lg:col-span-4 xl:col-span-3">
        <p className="text-crisp-title leading-crisp-display tracking-crisp-display text-crisp-ink">{title}</p>
        <p className="mt-6 text-crisp-small font-medium text-crisp-muted uppercase">{crispCompare.step}</p>
        <p className="mt-1 text-crisp-section leading-crisp-display tracking-crisp-display text-crisp-muted tabular-nums">
          <span className={`${tint} ${finished ? "text-crisp-outcome" : good ? "text-crisp-accent" : "text-crisp-ink"}`}>
            {n}
          </span>{" "}
          {crispCompare.of} {total}
        </p>
        {verdict}
      </div>

      <div className="relative h-80 overflow-hidden lg:col-span-8 xl:col-span-9">
        {/* The pan is a plain number on a custom property, and the class
            turns it into a distance: react-spring would try to animate the
            numbers inside a calc() string itself. */}
        <animated.div
          className={`absolute top-8 left-1/2 -ml-[calc(var(--spacing-crisp-race-tile)/2)] flex translate-x-[calc(var(--pan)*(var(--spacing-crisp-race-tile)_+_var(--spacing-crisp-race-gap))*-1)] items-center ${tint} ${dim ? "opacity-40" : ""}`}
          style={{ "--pan": pan } as VarStyle}
        >
          {children}
        </animated.div>
        <i className="absolute inset-y-0 left-0 w-16 bg-linear-to-r from-crisp-surface to-transparent md:w-28" />
        <i className="absolute inset-y-0 right-0 w-16 bg-linear-to-l from-crisp-surface to-transparent md:w-28" />
      </div>
    </div>
  );
};

export const CrispRace = () => {
  const { ref, step } = useLoopStep({ frames: FRAMES, ms: FRAME_MS, still: STILL });

  const atsPos = ATS_POS[step];
  const applyPos = APPLY_POS[step];
  const gone = atsPos >= ATS_GONE;
  const done = applyPos >= APPLY_DONE;
  const verdict = useSpring({ left: gone ? 1 : 0, right: done ? 1 : 0 });

  return (
    <div
      ref={ref}
      className="mt-crisp-rhythm-content overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface"
    >
      <p className="sr-only">
        {left.label}: {left.stops.join(", ")}. {left.foot} {right.label}: {right.stops.join(", ")}. {right.done}.{" "}
        {right.foot}
      </p>

      <div aria-hidden>
        <Lane
          title={left.label}
          pos={atsPos}
          total={left.stops.length}
          dim={gone}
          verdict={
            <animated.p
              className="mt-6 min-h-14 text-crisp-body leading-crisp-body font-medium text-crisp-ink"
              style={{ opacity: verdict.left }}
            >
              {left.foot}
            </animated.p>
          }
        >
          <Stop label={crispCompare.start} focus={atsPos === 0}>
            <StartBody />
          </Stop>
          {left.stops.map((label, i) => (
            <div key={label} className="flex items-center">
              <Path broken={i === left.leavesAt} />
              <Stop label={label} focus={atsPos === i + 1}>
                <AtsBody i={i} on={atsPos >= i + 1} />
              </Stop>
            </div>
          ))}
        </Lane>

        <div className="border-t border-crisp-rule">
          <Lane
            title={right.label}
            pos={applyPos}
            total={right.stops.length}
            good
            verdict={
              <animated.div className="mt-6 min-h-14" style={{ opacity: verdict.right }}>
                <p className="text-crisp-ui text-crisp-ink">{right.foot}</p>
                <div className="mt-4">
                  <TagRow items={right.tags} tone="outcome" />
                </div>
              </animated.div>
            }
          >
            <Stop label={crispCompare.start} focus={applyPos === 0} good>
              <StartBody good />
            </Stop>
            {[...right.stops, right.done].map((label, i) => (
              <div key={label} className="flex items-center">
                <Path travelled={applyPos >= i + 1} />
                <Stop label={label} focus={applyPos === i + 1} good done={i === right.stops.length}>
                  <ApplyBody i={i} on={applyPos >= i + 1} />
                </Stop>
              </div>
            ))}
          </Lane>
        </div>
      </div>
    </div>
  );
};
