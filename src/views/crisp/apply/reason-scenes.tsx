"use client";

import { animated, useSpring, useSprings } from "@react-spring/web";
import { Check, Clock, Globe, HeartHandshake, KeyRound, Lock, MailCheck, X } from "lucide-react";
import type { ReactNode, RefObject } from "react";

import { applyReasons } from "@/data/content/crisp-apply";

import { ICON_STROKE } from "../primitives";
import { Caret } from "../scene-frame";
import { loose, TINT, typing, useTake } from "../use-take";

/**
 * Why people give up: the four things that send people away, each played
 * out as a scene on Home's pattern (Stephen, 18 Dec 2026: the small grey
 * drawings were weak). One is shown at a time, beside its words, in the
 * full-width card under the tabs.
 *
 *   account   an email, a password, a rule it breaks, then "confirm your
 *             email": all before one question about the job
 *   redirect  Apply is pressed and the address, and the branding, change
 *   form      field after field typed out, most of it on the CV, a clock
 *             counting what it costs them, until the tab closes
 *   phone     a form built for a desk, on a phone, scrolled sideways
 *
 * Generic form furniture throughout, never a named product's screen. Forms
 * stay white. The camera and the arrivals are springs.
 */

const { art } = applyReasons;

/** The pane a scene plays in: it fills its side of the card, on one camera. */
const Pane = ({
  paneRef,
  still,
  zoom = 1,
  origin = "origin-[0%_40%]",
  children,
}: {
  paneRef: RefObject<HTMLDivElement | null>;
  still: boolean;
  zoom?: number;
  origin?: string;
  children: ReactNode;
}) => {
  const camera = useSpring({ scale: zoom, immediate: still });
  return (
    <div ref={paneRef} className="h-104 overflow-hidden lg:h-full lg:min-h-136">
      <animated.div className={`flex h-full flex-col justify-center p-6 md:p-12 ${origin}`} style={{ scale: camera.scale }}>
        {children}
      </animated.div>
    </div>
  );
};

const FIELD = `flex h-14 items-center rounded-crisp-panel border px-5 text-crisp-button ${TINT}`;
const LABEL = "text-crisp-small font-medium text-crisp-muted";

/* ---------------------------------------------------------------- account */

const EMAIL = typing(art.typedEmail, 5);
/** How far through the wall: each step is one more thing asked before the job is mentioned. */
type AccountFrame = { email: string; pw: number; again: number; error?: boolean; robot?: boolean; terms?: boolean; sent?: boolean; close?: boolean; ms: number };
const ACCOUNT: readonly AccountFrame[] = [
  { email: "", pw: 0, again: 0, ms: 900 },
  ...EMAIL.map((email, i) => ({ email, pw: 0, again: 0, close: true, ms: i === EMAIL.length - 1 ? 400 : 130 })),
  { email: art.typedEmail, pw: 5, again: 0, close: true, ms: 320 },
  { email: art.typedEmail, pw: 9, again: 0, close: true, ms: 420 },
  { email: art.typedEmail, pw: 9, again: 0, error: true, close: true, ms: 1700 },
  { email: art.typedEmail, pw: 10, again: 5, ms: 380 },
  { email: art.typedEmail, pw: 10, again: 10, ms: 600 },
  { email: art.typedEmail, pw: 10, again: 10, robot: true, ms: 800 },
  { email: art.typedEmail, pw: 10, again: 10, robot: true, terms: true, ms: 800 },
  { email: art.typedEmail, pw: 10, again: 10, robot: true, terms: true, sent: true, ms: 3800 },
];

const Dots = ({ n }: { n: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <i key={i} className="block size-2 rounded-full bg-crisp-ink" />
    ))}
  </>
);

const Tick = ({ on, label }: { on: boolean; label: string }) => (
  <p className={`flex items-center gap-3 text-crisp-ui ${TINT} ${on ? "text-crisp-ink" : "text-crisp-muted"}`}>
    <span className={`grid size-5 shrink-0 place-items-center rounded-sm border ${TINT} ${on ? "border-crisp-ink bg-crisp-ink text-crisp-ground" : "border-crisp-rule text-transparent"}`}>
      <Check strokeWidth={3} className="size-3" />
    </span>
    {loose(label)}
  </p>
);

const Account = () => {
  const { ref, index, reduced } = useTake(ACCOUNT, ACCOUNT.length - 1);
  const f = ACCOUNT[index];
  const sent = useSpring({ v: f.sent ? 1 : 0, immediate: reduced });
  /* Which of the six steps before the first question have been done. */
  const done = [Boolean(f.email === art.typedEmail), f.pw === 10, f.again === 10, Boolean(f.robot), Boolean(f.terms), Boolean(f.sent)];
  /* The four password rules: the symbol is the one it fails first. */
  const met = [f.pw >= 8, f.pw >= 5, f.pw >= 9, f.pw === 10];
  return (
    <Pane paneRef={ref} still={reduced} zoom={f.close ? 1.25 : 1} origin="origin-[0%_30%]">
      <p className="flex items-center gap-2.5 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
        <Lock strokeWidth={ICON_STROKE} className="size-5 text-crisp-muted" />
        {loose(art.create)}
      </p>

      <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          <p className={LABEL}>{loose(art.email)}</p>
          <p className={`mt-1.5 ${FIELD} border-crisp-rule text-crisp-ink`}>
            <span className="truncate">
              {f.email}
              {f.close && f.pw === 0 ? <Caret /> : null}
            </span>
          </p>
          <p className={`mt-4 ${LABEL}`}>{loose(art.password)}</p>
          <p className={`mt-1.5 ${FIELD} gap-1.5 ${f.error ? "border-crisp-ink" : "border-crisp-rule"}`}>
            <Dots n={f.pw} />
            {f.close && f.pw > 0 && !f.error ? <Caret /> : null}
          </p>
          <p className={`mt-4 ${LABEL}`}>{loose(art.again)}</p>
          <p className={`mt-1.5 ${FIELD} gap-1.5 border-crisp-rule`}>
            <Dots n={f.again} />
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <ul className="flex flex-col gap-2">
            {art.rules.map((r, i) => {
              const failed = Boolean(f.error) && i === 3;
              return (
                <li key={r} className={`flex items-center gap-2.5 text-crisp-small ${TINT} ${met[i] || failed ? "font-medium text-crisp-ink" : "text-crisp-muted"}`}>
                  {failed ? (
                    <X strokeWidth={2.5} className="size-4 shrink-0 text-crisp-highlight" />
                  ) : (
                    <Check strokeWidth={2.5} className={`size-4 shrink-0 ${TINT} ${met[i] ? "text-crisp-accent" : "text-crisp-rule"}`} />
                  )}
                  {loose(r)}
                </li>
              );
            })}
          </ul>
          <Tick on={Boolean(f.robot)} label={art.robot} />
          <Tick on={Boolean(f.terms)} label={art.terms} />
        </div>
      </div>

      {/* The count of things asked before the job is mentioned. */}
      <div className="mt-7 border-t border-crisp-rule pt-5">
        <p className={LABEL}>{loose(art.stepsLabel)}</p>
        <ol className="mt-3 flex flex-wrap gap-2">
          {art.steps.map((step, i) => (
            <li
              key={step}
              className={`rounded-full px-3 py-1.5 text-crisp-label font-medium ${TINT} ${done[i] ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-band text-crisp-muted"}`}
            >
              {i + 1}. {loose(step)}
            </li>
          ))}
        </ol>
      </div>

      <animated.p
        className="mt-5 flex items-center gap-2.5 text-crisp-button font-medium text-crisp-ink"
        style={{ opacity: sent.v, y: sent.v.to((v) => (1 - v) * 16) }}
      >
        <MailCheck strokeWidth={ICON_STROKE} className="size-5 shrink-0 text-crisp-accent" />
        {loose(art.confirm)} <span className="font-normal text-crisp-muted">{loose(art.then)}</span>
      </animated.p>
    </Pane>
  );
};

/* --------------------------------------------------------------- redirect */

type RedirectFrame = { there?: boolean; pressed?: boolean; lost?: boolean; close?: boolean; ms: number };
const REDIRECT: readonly RedirectFrame[] = [
  { ms: 1900 },
  { pressed: true, ms: 700 },
  { there: true, close: true, ms: 2000 },
  { there: true, ms: 1400 },
  { there: true, lost: true, ms: 3200 },
];

const Redirect = () => {
  const { ref, index, reduced } = useTake(REDIRECT, REDIRECT.length - 1);
  const f = REDIRECT[index];
  const lost = useSpring({ v: f.lost ? 1 : 0, immediate: reduced });
  return (
    <Pane paneRef={ref} still={reduced} zoom={f.close ? 1.3 : 1} origin="origin-[0%_6%]">
      <p className={`flex h-11 shrink-0 items-center gap-2.5 rounded-full border px-4 font-mono text-crisp-small ${TINT} ${f.there ? "border-crisp-ink text-crisp-ink" : "border-crisp-rule text-crisp-muted"}`}>
        <Lock strokeWidth={ICON_STROKE} className="size-3.5 shrink-0" />
        <span className="truncate">{f.there ? art.to : art.from}</span>
      </p>

      {/* The page under the address: yours, then somebody else's. */}
      <div className="mt-5 flex min-h-0 flex-1 flex-col overflow-hidden rounded-crisp-card border border-crisp-rule">
        {f.there ? (
          <div key="there" className="flex flex-1 flex-col">
            {/* Their header: a different mark, no way back to your site. */}
            <p className="flex shrink-0 items-center justify-between gap-4 bg-crisp-wash-strong px-5 py-3.5 text-crisp-small font-medium text-crisp-muted">
              <span className="flex items-center gap-2.5">
                <KeyRound strokeWidth={ICON_STROKE} className="size-4" />
                {loose(art.other)}
              </span>
              <Globe strokeWidth={ICON_STROKE} className="size-4" />
            </p>
            <div className="flex flex-1 flex-col justify-center p-5 md:px-8">
              <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(art.signin)}</p>
              <p className={`mt-4 ${LABEL}`}>{art.username}</p>
              <i className="mt-1.5 block h-11 rounded-crisp-small border border-crisp-rule" />
              <p className={`mt-3 flex items-center justify-between gap-4 ${LABEL}`}>
                {art.pass}
                <span className="font-normal underline">{loose(art.forgot)}</span>
              </p>
              <i className="mt-1.5 block h-11 rounded-crisp-small border border-crisp-rule" />
              <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="rounded-crisp-small bg-crisp-muted px-5 py-2.5 text-crisp-small font-medium text-crisp-ground">{loose(art.signinCta)}</span>
                <span className="text-crisp-small text-crisp-muted underline">{loose(art.newHere)}</span>
              </p>
            </div>
          </div>
        ) : (
          <div key="here" className="flex flex-1 flex-col">
            {/* Your header: your mark, your name, your menu. */}
            <p className="flex shrink-0 items-center justify-between gap-4 bg-crisp-action px-5 py-3.5 text-crisp-small font-medium text-crisp-action-ink">
              <span className="flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-full bg-crisp-action-ink text-crisp-action">
                  <HeartHandshake strokeWidth={ICON_STROKE} className="size-4" />
                </span>
                {loose(art.site)}
              </span>
              <span className="hidden gap-5 font-normal opacity-80 sm:flex">
                {art.nav.map((n) => (
                  <span key={n}>{loose(n)}</span>
                ))}
              </span>
            </p>
            <div className="flex flex-1 flex-col justify-center p-5 md:px-8">
              <p className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(art.job)}</p>
              <p className="mt-1 text-crisp-ui text-crisp-muted">{loose(art.place)}</p>
              <span className="mt-4 flex flex-col gap-2.5">
                <i className="block h-3 w-full rounded-full bg-crisp-wash" />
                <i className="block h-3 w-4/5 rounded-full bg-crisp-wash" />
              </span>
              <span
                className={`mt-6 inline-flex h-12 items-center self-start rounded-full px-6 text-crisp-button font-medium text-crisp-action-ink ${TINT} ${f.pressed ? "bg-crisp-action-hover" : "bg-crisp-action"}`}
              >
                {loose(art.apply)}
              </span>
            </div>
          </div>
        )}
      </div>

      <animated.p
        className="mt-4 flex shrink-0 items-center gap-2.5 self-start rounded-full bg-crisp-ink px-4 py-2.5 text-crisp-small font-medium text-crisp-ground"
        style={{ opacity: lost.v, y: lost.v.to((v) => (1 - v) * 16) }}
      >
        <X strokeWidth={2.5} className="size-4 text-crisp-highlight" />
        {loose(art.lost)}
      </animated.p>
    </Pane>
  );
};

/* ------------------------------------------------------------------- form */

const SEEN = art.fields.length;
/** The first few fields are typed out, so the time it takes is felt; the rest go by quicker. */
const TYPED_OUT = 4;
type FormFrame = { n: number; text: string; secs: number; closed?: boolean; blank?: boolean; ms: number };

const FORM: readonly FormFrame[] = (() => {
  const frames: FormFrame[] = [];
  let secs = 0;
  art.fields.forEach((field, i) => {
    const n = i + 1;
    if (i < TYPED_OUT) {
      const steps = typing(field.value, 2);
      frames.push({ n, text: "", secs, ms: 450 });
      steps.forEach((text, k) => {
        const last = k === steps.length - 1;
        frames.push({ n, text, secs: secs + Math.round((field.secs * (k + 1)) / steps.length), ms: last ? 500 : 130 });
      });
    } else {
      frames.push({ n, text: "", secs, ms: 260 });
      frames.push({ n, text: field.value, secs: secs + field.secs, ms: i === SEEN - 1 ? 1100 : 420 });
    }
    secs += field.secs;
  });
  frames.push({ n: SEEN, text: art.fields[SEEN - 1].value, secs, closed: true, ms: 3400 });
  frames.push({ n: 0, text: "", secs: 0, blank: true, ms: 400 });
  return frames;
})();

/** Seconds as a clock: 4:05. */
const clock = (secs: number) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

const Form = () => {
  const { ref, index, reduced } = useTake(FORM, FORM.length - 2);
  const f = FORM[index];
  /* A field's bar fills once the field is complete: the one being typed is still empty. */
  const complete = f.closed ? f.n : f.text === art.fields[Math.max(0, f.n - 1)].value ? f.n : f.n - 1;
  const cells = useSprings(
    art.total,
    Array.from({ length: art.total }, (_, i) => ({ fill: i < complete ? 1 : 0, immediate: reduced })),
  );
  const closed = useSpring({ v: f.closed ? 1 : 0, immediate: reduced });
  const now = art.fields[Math.max(0, f.n - 1)];
  /* The two fields just done, above the one being typed: the form scrolling by. */
  const before = art.fields.slice(Math.max(0, f.n - 3), Math.max(0, f.n - 1));
  return (
    <Pane paneRef={ref} still={reduced}>
      <p className="flex items-center justify-between gap-4">
        <span className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">
          {art.field} {Math.max(1, f.n)} {art.of} {art.total}
        </span>
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-crisp-band px-3.5 py-2 text-crisp-small font-medium text-crisp-ink tabular-nums">
          <Clock strokeWidth={ICON_STROKE} className="size-4 text-crisp-muted" />
          {clock(f.secs)} <span className="font-normal text-crisp-muted">{loose(art.soFar)}</span>
        </span>
      </p>

      <div className="mt-6 flex h-36 flex-col justify-end gap-3">
        {before.map((field) => (
          <p key={field.label} className="flex items-center justify-between gap-4 rounded-crisp-panel bg-crisp-band px-5 py-3 text-crisp-small text-crisp-muted">
            <span className="shrink-0">{loose(field.label)}</span>
            <span className="truncate text-crisp-ink">{field.value}</span>
          </p>
        ))}
      </div>

      <p className={`mt-4 flex items-center justify-between gap-4 ${LABEL}`}>
        {loose(now.label)}
        <span className="font-normal">{loose(art.onCv)}</span>
      </p>
      <p className={`mt-1.5 ${FIELD} border-crisp-ink text-crisp-ink`}>
        <span className="truncate">
          {f.text}
          {f.closed ? null : <Caret />}
        </span>
      </p>

      <div className="mt-7 grid grid-cols-10 gap-2">
        {cells.map((style, i) => (
          <span key={i} className="relative h-3 overflow-hidden rounded-full bg-crisp-band">
            <animated.i className="absolute inset-0 block origin-left rounded-full bg-crisp-ink" style={{ scaleX: style.fill }} />
          </span>
        ))}
      </div>

      <animated.p
        className="mt-6 flex items-center gap-2.5 self-start rounded-full bg-crisp-ink px-4 py-2.5 text-crisp-small font-medium text-crisp-ground"
        style={{ opacity: closed.v, y: closed.v.to((v) => (1 - v) * 16) }}
      >
        <X strokeWidth={2.5} className="size-4 text-crisp-highlight" />
        {loose(art.closed)}
      </animated.p>
    </Pane>
  );
};

/* ------------------------------------------------------------------ phone */

type PhoneFrame = { pan: number; gone?: boolean; ms: number };
const PHONE: readonly PhoneFrame[] = [
  { pan: 0, ms: 1500 },
  { pan: 1, ms: 1700 },
  { pan: 0.35, ms: 1300 },
  { pan: 1, ms: 1500 },
  { pan: 1, gone: true, ms: 3200 },
];

/**
 * The top two thirds of a phone, large, rising from the foot of the card
 * like the one in Home's hero. On it, a form laid out for a desk: three
 * columns of small fields, twice as wide as the screen, dragged across to
 * be read.
 */
const Phone = () => {
  const { ref, index, reduced } = useTake(PHONE, PHONE.length - 1);
  const f = PHONE[index];
  /* The form is twice the phone's width: -50% is its far side. */
  const pan = useSpring({ x: f.pan * -50, immediate: reduced, config: { tension: 60, friction: 20 } });
  const gone = useSpring({ v: f.gone ? 1 : 0, immediate: reduced });
  return (
    <div ref={ref} className="relative flex h-104 flex-col items-center overflow-hidden px-6 pt-12 md:px-12 md:pt-16 lg:h-full lg:min-h-136">
      <div className="flex min-h-0 w-full max-w-md flex-1 flex-col rounded-t-crisp-bezel bg-crisp-night px-crisp-bezel pt-crisp-bezel">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-crisp-device bg-crisp-surface">
          <p className="shrink-0 border-b border-crisp-rule px-6 py-4 text-crisp-small font-medium text-crisp-ink">
            {loose(art.formTitle)}
            <span className="mt-0.5 block text-crisp-label font-normal text-crisp-muted">{loose(art.section)}</span>
          </p>
          <animated.div
            className="grid w-[200%] shrink-0 grid-cols-5 content-start gap-x-4 gap-y-6 p-6"
            style={{ x: pan.x.to((v) => `${v}%`) }}
          >
            {art.wide.map((label) => (
              <span key={label} className="flex flex-col gap-1.5">
                <span className="truncate text-crisp-label text-crisp-muted">{loose(label)} *</span>
                <i className="block h-10 rounded-crisp-small border border-crisp-rule" />
              </span>
            ))}
            <span className="col-span-5 mt-2 flex items-center justify-between gap-4">
              <span className="text-crisp-label text-crisp-muted">{loose(art.required)}</span>
              <span className="rounded-crisp-small bg-crisp-wash-strong px-4 py-2.5 text-crisp-label font-medium text-crisp-ink">
                {loose(art.save)}
              </span>
            </span>
          </animated.div>
          {/* The sideways scrollbar: the tell of a page that does not fit. */}
          <div className="mx-6 mt-auto mb-6 h-1.5 shrink-0 overflow-hidden rounded-full bg-crisp-band">
            <animated.i className="block h-full w-1/2 rounded-full bg-crisp-muted" style={{ x: pan.x.to((v) => `${-v * 2}%`) }} />
          </div>
        </div>
      </div>

      <animated.p
        className="absolute bottom-6 left-6 flex items-center gap-2.5 rounded-full bg-crisp-ink px-4 py-2.5 text-crisp-small font-medium text-crisp-ground md:left-12"
        style={{ opacity: gone.v, y: gone.v.to((v) => (1 - v) * 16) }}
      >
        <X strokeWidth={2.5} className="size-4 text-crisp-highlight" />
        {loose(art.gone)}
      </animated.p>
    </div>
  );
};

export const REASON_SCENES = { account: Account, redirect: Redirect, form: Form, phone: Phone } as const;
