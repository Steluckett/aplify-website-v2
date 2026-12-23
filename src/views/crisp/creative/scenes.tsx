"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { CarFront, Check, MapPin, Search, Sparkles, X } from "lucide-react";
import type { ReactNode } from "react";

import { crispFoundScene, crispHero, crispPoolScene, crispProof } from "@/data/content/crisp";
import type { SceneId } from "@/data/content/crisp-creative";
import { foundHero } from "@/data/content/crisp-found";
import { intelHero } from "@/data/content/crisp-intel";

import { BrandMark } from "../brand-mark";
import { ICON_STROKE } from "../primitives";
import { TINT } from "../use-take";
import { Grow, Rise, Typed, useBeat } from "./motion";

/**
 * The drawn product inside a product advert: one large piece of the site's
 * own UI. Each is the idea of its Home scene at its simplest, drawn big
 * enough to read in a feed, so nothing here is smaller than `text-ad-ui-sm`.
 *
 * Everything is in advert units (see `crisp.css`, ADS): spacing utilities
 * are artboard pixels over four, type is `text-ad-*`. A scene fills the
 * card it is given and is cut off by the advert's foot, the way the small
 * scenes run off their cards on Home.
 *
 * A scene is also its own animation. Each piece names the beat it arrives
 * on (`motion.tsx`), counted from `FIRST`, the beat after the advert's
 * headline, line and card have arrived. Still, every piece is in place.
 *
 * The people, jobs and figures are the site's own invented ones, read from
 * the same content files, so an advert never disagrees with the page.
 */

/**
 * How much card there is to fill: 0 on a square or landscape advert, 1 on a
 * 4:5 portrait, 2 on a story. A taller card shows more of the same thing
 * (more results, more fields), never the same amount with a gap under it.
 */
export type Tall = 0 | 1 | 2;
interface SceneProps {
  tall: Tall;
}

/** The first beat a scene may use, and the most any scene runs to. */
export const FIRST = 4;
export const SCENE_BEATS = 24;

const loose = (text: string) => text.replace(/\u00a0/g, " ");
const RULE = "border-crisp-rule";
const ICON = "size-9 shrink-0";

const Pill = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex items-center gap-3 rounded-full px-7 py-3 text-ad-ui whitespace-nowrap ${className}`}>{children}</span>
);

/* ── Get found: one of your jobs, in a search result ───────────────────── */

const [fTitle, fPay, fPlace] = foundHero.clean.pairs;

const Found = ({ tall }: SceneProps) => (
  <div className="p-10">
    <p className="flex min-h-22 items-center gap-4 rounded-full bg-crisp-wash px-8 py-5 text-ad-ui-lg text-crisp-ink">
      <Search strokeWidth={ICON_STROKE} className={`${ICON} text-crisp-muted`} />
      <Typed at={FIRST} text={loose(crispFoundScene.search.query)} />
    </p>
    <Rise at={FIRST + 3}>
      <p className="mt-9 text-ad-ui text-crisp-muted">
        {crispFoundScene.search.heading} {loose(crispFoundScene.search.near)}
      </p>
    </Rise>
    <Rise at={FIRST + 4} className={`mt-5 rounded-ad-small border-ad ${RULE} p-8`}>
      <div className="flex items-center gap-6">
        <BrandMark className="size-18 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-ad-ui-lg font-medium text-crisp-ink">{loose(fTitle.clean)}</p>
          <p className="text-ad-ui-sm text-crisp-muted">{crispFoundScene.site}</p>
        </div>
        <Pill className="bg-crisp-accent font-medium text-crisp-action-ink">{crispFoundScene.apply}</Pill>
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        <Pill className="bg-crisp-wash text-crisp-ink">{loose(fPay.clean)}</Pill>
        <Pill className="bg-crisp-wash text-crisp-ink">
          <i className="size-3 rounded-full bg-crisp-highlight" />
          {loose(fPlace.clean)}
        </Pill>
      </div>
    </Rise>
    {Array.from({ length: 2 + tall * 2 }, (_, i) => (
      <Rise key={i} at={FIRST + 5 + i} className="mt-5 flex items-center gap-6 rounded-ad-small bg-crisp-wash p-8">
        <i className="size-18 shrink-0 rounded-ad-small bg-crisp-wash-strong" />
        <span className="flex flex-1 flex-col gap-4">
          <i className="h-5 w-2/3 rounded-full bg-crisp-wash-strong" />
          <i className="h-5 w-1/3 rounded-full bg-crisp-wash-strong" />
        </span>
      </Rise>
    ))}
  </div>
);

/* ── Job search: nearest first, a travel time on every job ─────────────── */

const SEARCH_ROWS = [
  { title: "Night warehouse operative", meta: "£13.40 an hour, Holbeck", time: "6 min" },
  { title: "Support worker", meta: "£13.10 an hour, Headingley", time: "14 min" },
  { title: "Customer service adviser", meta: "£25,500 a year, city centre", time: "18 min" },
  { title: "Care assistant", meta: "£12.60 an hour, Bramley", time: "22 min" },
  { title: "Kitchen assistant", meta: "£12.80 an hour, Burley", time: "27 min" },
  { title: "Delivery driver", meta: "£13.75 an hour, Pudsey", time: "29 min" },
  { title: "Healthcare assistant", meta: "£12.90 an hour, Wakefield", time: "34 min" },
  { title: "Senior carer, nights", meta: "£14.20 an hour, Bradford", time: "38 min" },
  { title: "Team leader", meta: "£27,000 a year, Castleford", time: "41 min" },
] as const;

const SearchScene = ({ tall }: SceneProps) => (
  <div>
    <div className={`flex items-center gap-4 border-b-ad ${RULE} p-10`}>
      <p className="flex min-h-22 min-w-0 flex-1 items-center gap-4 rounded-full bg-crisp-wash px-8 py-5 text-ad-ui-lg text-crisp-ink">
        <MapPin strokeWidth={ICON_STROKE} className={`${ICON} text-crisp-muted`} />
        <span className="truncate">
          <Typed at={FIRST} text="Holbeck, Leeds" />
        </span>
      </p>
      <Pill className="bg-crisp-ink py-5 font-medium text-crisp-surface">
        <CarFront strokeWidth={ICON_STROKE} className="size-8" />
        By car
      </Pill>
    </div>
    <ul>
      {SEARCH_ROWS.slice(0, 5 + tall * 2).map((r, i) => (
        <li key={r.title} className={`border-b-ad ${RULE}`}>
          <Rise at={FIRST + 2 + i} className="flex items-center gap-6 px-10 py-7">
            <div className="min-w-0 flex-1">
              <p className="truncate text-ad-ui-lg font-medium text-crisp-ink">{r.title}</p>
              <p className="truncate text-ad-ui text-crisp-muted">{r.meta}</p>
            </div>
            <Pill className={i === 0 ? "bg-crisp-accent font-medium text-crisp-action-ink" : "bg-crisp-wash text-crisp-ink"}>{r.time}</Pill>
          </Rise>
        </li>
      ))}
    </ul>
  </div>
);

/* ── Aplify Apply: one question, two big buttons ───────────────────────── */

const [asked, current, next] = crispHero.device.questions;
const ANSWER = `flex h-28 items-center justify-center gap-4 rounded-ad-small border-ad text-ad-ui-lg font-medium ${TINT}`;

const Apply = ({ tall }: SceneProps) => {
  /* The answer is chosen a beat after the buttons arrive, and the bar fills. */
  const chosen = useBeat() >= FIRST + 4;
  return (
    <div className="p-12">
      <p className="flex items-center justify-between text-ad-ui text-crisp-muted">
        <span>Night warehouse operative</span>
        <span>2 of 3</span>
      </p>
      <div className="mt-6 flex gap-2">
        <i className="h-2 flex-1 rounded-ad-bar bg-crisp-accent" />
        <i className={`h-2 flex-1 rounded-ad-bar ${TINT} ${chosen ? "bg-crisp-accent" : "bg-crisp-wash-strong"}`} />
        <i className="h-2 flex-1 rounded-ad-bar bg-crisp-wash-strong" />
      </div>
      {/* A taller card also shows the question already answered, above. */}
      {tall ? (
        <p className={`mt-10 flex items-center justify-between gap-6 border-b-ad ${RULE} pb-10 text-ad-ui-lg text-crisp-muted`}>
          <span>{loose(asked.q)}</span>
          <span className="flex items-center gap-3 font-medium text-crisp-ink">
            <Check strokeWidth={ICON_STROKE} className={`${ICON} text-crisp-accent`} />
            {asked.a}
          </span>
        </p>
      ) : null}
      <Rise at={FIRST + 1}>
        <p className="mt-12 text-ad-question leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(current.q)}</p>
      </Rise>
      <Rise at={FIRST + 2} className={`mt-10 grid gap-5 ${tall === 2 ? "" : "grid-cols-2"}`}>
        <span className={`${ANSWER} ${chosen ? "border-crisp-accent bg-crisp-accent text-crisp-action-ink" : `${RULE} text-crisp-ink`}`}>
          <Check strokeWidth={ICON_STROKE} className={`${ICON} ${TINT} ${chosen ? "" : "opacity-0"}`} />
          Yes
        </span>
        <span className={`${ANSWER} ${RULE} text-crisp-ink`}>No</span>
      </Rise>
      <Rise at={FIRST + 6}>
        <p className={`mt-12 border-t-ad ${RULE} pt-10 text-ad-ui text-crisp-muted`}>Next</p>
        <p className="mt-3 text-ad-ui-lg text-crisp-muted">{loose(next.q)}</p>
      </Rise>
      {tall === 2 ? (
        <Rise at={FIRST + 7}>
          <p className={`mt-10 border-t-ad ${RULE} pt-10 text-ad-ui text-crisp-muted`}>Then</p>
          <p className="mt-3 text-ad-ui-lg text-crisp-muted">{loose(crispHero.device.last)}</p>
        </Rise>
      ) : null}
    </div>
  );
};

/* ── The Brandon Trust result: two bars on one baseline ────────────────── */

const PROOF = [
  { figure: crispProof.figureBefore, label: "ATS form", value: 85, fill: "bg-crisp-ink/20" },
  { figure: crispProof.figureAfter, label: "Aplify Apply", value: 30, fill: "bg-crisp-highlight" },
] as const;
const CHART: Record<Tall, string> = { 0: "h-96", 1: "h-144", 2: "h-184" };

const Proof = ({ tall }: SceneProps) => (
  <div className="p-12">
    <p className="text-ad-ui text-crisp-muted">{loose(crispProof.label)}</p>
    <div className="mt-6 flex gap-8">
      {PROOF.map((b, i) => (
        <Rise key={b.label} at={FIRST + 1 + i * 3} className="flex-1">
          <p className="text-ad-question leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">{b.figure}</p>
        </Rise>
      ))}
    </div>
    <div className={`mt-4 flex items-end gap-8 border-b-ad ${RULE} ${CHART[tall]}`}>
      {PROOF.map((b, i) => (
        <div key={b.label} className="flex h-full flex-1 items-end">
          <Grow at={FIRST + 1 + i * 3} to={(b.value / PROOF[0].value) * 100} along="height" className={`block w-full rounded-t-ad-bar ${b.fill}`} />
        </div>
      ))}
    </div>
    <div className="mt-5 flex gap-8">
      {PROOF.map((b) => (
        <p key={b.label} className="flex-1 text-ad-ui text-crisp-ink">
          {b.label}
        </p>
      ))}
    </div>
  </div>
);

/* ── Platform: where this month's applications came from ───────────────── */

const SOURCES = [
  { label: "Google for Jobs", n: 82 },
  { label: "Careers site", n: 51 },
  { label: "Facebook", n: 38 },
  { label: "ChatGPT", n: 24 },
  { label: "Job boards", n: 19 },
  { label: "Talent pool", n: 14 },
  { label: "Instagram", n: 11 },
  { label: "Bing", n: 8 },
  { label: "Email", n: 6 },
] as const;
const WIDEST = SOURCES[0].n;

const Platform = ({ tall }: SceneProps) => {
  /* The total is of the rows shown, so the card always adds up. */
  const rows = SOURCES.slice(0, 5 + tall * 2);
  const total = rows.reduce((sum, r) => sum + r.n, 0);
  return (
    <div className="p-12">
      <div className="flex items-end justify-between gap-6">
        <p className="text-ad-ui text-crisp-muted">Applications this month, by where they came from</p>
        <p className="text-ad-question leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">{total}</p>
      </div>
      <ul className="mt-10 flex flex-col gap-7">
        {rows.map((s, i) => (
          <li key={s.label}>
            <Rise at={FIRST + 1 + i}>
              <p className="flex justify-between text-ad-ui text-crisp-ink">
                <span>{s.label}</span>
                <span className="tabular-nums">{s.n}</span>
              </p>
            </Rise>
            <Grow
              at={FIRST + 1 + i}
              to={(s.n / WIDEST) * 100}
              along="width"
              className={`mt-3 block h-6 rounded-ad-bar ${i === 0 ? "bg-crisp-accent" : "bg-crisp-wash-strong"}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ── Talent pool: one person, a score, and the reasons for it ──────────── */

const person = crispPoolScene.found[0];
const parts = crispPoolScene.profile.parts;
const others = crispPoolScene.found.slice(1);
/** The score ring, in its own 100-unit box. */
const RING = { r: 44, around: 2 * Math.PI * 44 };

/** The ring draws round to the score on its beat. */
const Score = ({ at, score }: { at: number; score: number }) => {
  const beat = useBeat();
  const reduced = Boolean(useReducedMotion());
  const on = beat >= at;
  const s = useSpring({ part: on ? score / 100 : 0, immediate: !Number.isFinite(beat) || reduced || !on });
  return (
    <span className="relative flex size-28 shrink-0 items-center justify-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r={RING.r} fill="none" strokeWidth="7" className="stroke-crisp-wash-strong" />
        <animated.circle
          cx="50"
          cy="50"
          r={RING.r}
          fill="none"
          strokeWidth="7"
          strokeDasharray={s.part.to((v) => `${v * RING.around} ${RING.around}`)}
          className="stroke-crisp-accent"
        />
      </svg>
      <span className="text-ad-ui-lg font-medium text-crisp-ink tabular-nums">{score}</span>
    </span>
  );
};

const Talent = ({ tall }: SceneProps) => (
  <div>
    <div className={`flex items-center gap-6 border-b-ad ${RULE} p-10`}>
      <span className="flex size-22 shrink-0 items-center justify-center rounded-full bg-crisp-wash-strong text-ad-ui-lg font-medium text-crisp-ink">
        {person.initials}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-ad-ui-lg font-medium text-crisp-ink">{person.name}</p>
        <p className="truncate text-ad-ui text-crisp-muted">{loose(person.line)}</p>
      </div>
      <Score at={FIRST + 1} score={person.score} />
    </div>
    <ul>
      {parts.map((p, i) => (
        <li key={p.label} className={`border-b-ad ${RULE}`}>
          <Rise at={FIRST + 2 + i} className="flex items-center gap-6 px-10 py-6">
            <div className="min-w-0 flex-1">
              <p className="text-ad-ui font-medium text-crisp-ink">{loose(p.label)}</p>
              <p className="truncate text-ad-ui-sm text-crisp-muted">{loose(p.why)}</p>
            </div>
            <p className="text-ad-ui text-crisp-ink tabular-nums">
              {p.got}
              <span className="text-crisp-muted"> / {p.of}</span>
            </p>
          </Rise>
        </li>
      ))}
      {/* A taller card goes on to the next people who fit. */}
      {others.slice(0, tall).map((o, i) => (
        <li key={o.name} className={`border-b-ad ${RULE}`}>
          <Rise at={FIRST + 2 + parts.length + i} className="flex items-center gap-6 p-10">
            <span className="flex size-22 shrink-0 items-center justify-center rounded-full bg-crisp-wash-strong text-ad-ui-lg font-medium text-crisp-ink">
              {o.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-ad-ui-lg font-medium text-crisp-ink">{o.name}</p>
              <p className="truncate text-ad-ui text-crisp-muted">{loose(o.line)}</p>
            </div>
            <span className="text-ad-ui-lg font-medium text-crisp-ink tabular-nums">{o.score}</span>
          </Rise>
        </li>
      ))}
    </ul>
  </div>
);

/* ── Aplify Intelligence: one job, as it arrived and as people see it ──── */

const Intel = ({ tall }: SceneProps) => (
  <div>
    <p className={`flex items-center gap-4 border-b-ad ${RULE} px-10 py-8 text-ad-ui font-medium text-crisp-accent`}>
      <Sparkles strokeWidth={ICON_STROKE} className="size-8" />
      Tidied by Aplify Intelligence
    </p>
    <ul>
      {intelHero.fields.slice(0, 3 + tall * 2).map((f, i) => (
        <li key={f.field} className={`border-b-ad ${RULE} px-10 py-7`}>
          {/* What arrived shows first; what people see lands a beat later. */}
          <Rise at={FIRST + i * 2}>
            <p className="truncate font-mono text-ad-ui-sm text-crisp-muted">{loose(f.raw)}</p>
          </Rise>
          <Rise at={FIRST + 1 + i * 2}>
            <p className="mt-2 truncate text-ad-question leading-crisp-title tracking-crisp-title text-crisp-ink">{loose(f.clean)}</p>
          </Rise>
        </li>
      ))}
    </ul>
  </div>
);

/* ── Get found: an AI assistant that cannot read your jobs ─────────────── */

/**
 * "Computer says no" (Stephen, 23 Dec 2026). Somebody asks an AI assistant
 * for work near them and it comes back empty, with the one orange mark in
 * the advert: a cross. It shows what happens when a job cannot be read,
 * and promises nothing about what an assistant will say when it can.
 */
const ASKS = [
  { q: loose(crispFoundScene.assistant.question), a: "I couldn’t find any.", why: "The listings I can see have no pay, no place and a reference number for a title." },
  { q: "What about care jobs in Headingley?", a: "Nothing I can read, sorry.", why: "Try a job board?" },
  { q: "Anything I can get to by bus?", a: "I can’t tell where they are.", why: "The locations are site codes." },
] as const;

const Assistant = ({ tall }: SceneProps) => (
  <div>
    <p className={`flex items-center gap-4 border-b-ad ${RULE} px-10 py-8 text-ad-ui font-medium text-crisp-ink`}>
      <Sparkles strokeWidth={ICON_STROKE} className="size-8 text-crisp-muted" />
      {loose(crispFoundScene.assistant.name)}
    </p>
    <div className="flex flex-col gap-8 p-10">
      {ASKS.slice(0, 1 + tall).map((x, i) => (
        <div key={x.q} className="flex flex-col gap-8">
          <p className="ml-auto max-w-5/6 rounded-ad-card bg-crisp-wash px-8 py-6 text-ad-ui-lg text-crisp-ink">
            <Typed at={FIRST + i * 7} text={x.q} />
          </p>
          <Rise at={FIRST + 4 + i * 7} className="flex items-start gap-6">
            <span className="flex size-18 shrink-0 items-center justify-center rounded-full bg-crisp-highlight text-crisp-action-ink">
              <X strokeWidth={2.5} className="size-10" />
            </span>
            <div className="min-w-0">
              <p className="text-ad-question leading-crisp-title tracking-crisp-title text-crisp-ink">{x.a}</p>
              <p className="mt-3 text-ad-ui text-crisp-muted">{x.why}</p>
            </div>
          </Rise>
        </div>
      ))}
    </div>
  </div>
);

const SCENES: Record<SceneId, (props: SceneProps) => ReactNode> = {
  assistant: Assistant,
  found: Found,
  search: SearchScene,
  apply: Apply,
  proof: Proof,
  platform: Platform,
  talent: Talent,
  intel: Intel,
};

export const AdScene = ({ id, tall }: { id: SceneId; tall: Tall }) => {
  const Scene = SCENES[id];
  return <Scene tall={tall} />;
};
