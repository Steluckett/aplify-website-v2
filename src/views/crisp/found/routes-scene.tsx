"use client";

import { ArrowRight, Link2, MessageCircle, Search } from "lucide-react";

import type { MarkName } from "@/data/content/crisp-found";
import { foundAi } from "@/data/content/crisp-found";

import { Marks } from "../marks";
import { ICON_STROKE } from "../primitives";
import { Caret, SceneFrame } from "../scene-frame";
import { loose, TINT, typing, useTake } from "../use-take";

/**
 * Traditional search against AI search, as one tall self-playing take
 * (rebuilt 23 Dec 2026: the two rows of pills were shallower than the words
 * beside them, and a picture must be deeper than its text). The top half is
 * a search: the words are typed, a page of links arrives, and one of them
 * has to be picked. The bottom half is an assistant: one question, one
 * answer, with the job in it. Each half keeps its row of steps, which light
 * up as the take reaches them, so the shorter route is still seen.
 *
 * Aplify's own drawing with the platforms' marks on it, not a copy of
 * anyone's screen. Reduced motion shows the finished take.
 */

const { scene, routes } = foundAi;
const [classic, assistant] = routes;

type Frame = { q: string; at: number; ms: number };
const TYPED = typing(scene.query, 4);

/* `at`: 0 nothing yet, 1 searching, 2 results, 3 a link picked, 4 the
   question asked, 5 the answer. */
const FRAMES: readonly Frame[] = [
  { q: "", at: 0, ms: 700 },
  ...TYPED.map((q, i) => ({ q, at: 1, ms: i === TYPED.length - 1 ? 500 : 130 })),
  { q: scene.query, at: 2, ms: 1500 },
  { q: scene.query, at: 3, ms: 1700 },
  { q: scene.query, at: 4, ms: 1300 },
  { q: scene.query, at: 5, ms: 5200 },
];
const STILL = FRAMES.length - 1;

/** A route's steps as pills: the one being played is filled, those done are in ink. */
const Steps = ({ steps, done, accent = false }: { steps: readonly string[]; done: number; accent?: boolean }) => (
  <ol className="flex flex-wrap items-center gap-1.5">
    {steps.map((s, i) => {
      const now = i === done - 1;
      const past = i < done - 1;
      return (
        <li key={s} className="flex items-center gap-1.5">
          {i ? <ArrowRight strokeWidth={ICON_STROKE} className={`size-3.5 ${past || now ? "text-crisp-muted" : "text-crisp-rule"} ${TINT}`} /> : null}
          <span
            className={`flex h-8 items-center rounded-full border px-3 text-crisp-small font-medium ${TINT} ${
              now
                ? accent
                  ? "border-crisp-accent bg-crisp-accent text-crisp-action-ink"
                  : "border-crisp-ink bg-crisp-surface text-crisp-ink"
                : past
                  ? "border-crisp-rule text-crisp-ink"
                  : "border-crisp-rule text-crisp-muted"
            }`}
          >
            {s}
          </span>
        </li>
      );
    })}
  </ol>
);

const Head = ({ marks, label, children }: { marks: readonly MarkName[]; label: string; children: React.ReactNode }) => (
  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
    <p className="flex items-center gap-3 text-crisp-button font-medium text-crisp-ink">
      <Marks names={marks} />
      {label}
    </p>
    {children}
  </div>
);

export const RoutesScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const show = (from: number) => (f.at >= from ? "opacity-100" : "opacity-0");
  return (
    <SceneFrame sceneRef={ref} label={scene.label} still={reduced} pad="" size="" className="divide-y divide-crisp-rule">
      {/* Traditional search: a page of links, and a choice to make. Every
          part holds its place from the start (hidden, not absent), so the
          card can set its own height on a phone without the page moving. */}
      <div className="flex flex-col p-5 md:p-8">
        <Head marks={classic.marks} label={classic.label}>
          <Steps steps={classic.steps} done={Math.min(f.at, 3)} />
        </Head>
        <p className="mt-5 flex h-11 items-center gap-3 rounded-full bg-crisp-band px-4 text-crisp-ui text-crisp-ink">
          <Search strokeWidth={ICON_STROKE} className="size-4 shrink-0 text-crisp-muted" />
          <span className="truncate">
            {f.q}
            {f.at === 1 ? <Caret /> : null}
          </span>
        </p>
        <ul className={`mt-3 flex flex-col ${TINT} ${show(2)}`}>
          {scene.results.map((r) => {
            const picked = r.yours && f.at >= 3;
            return (
              <li
                key={r.title}
                className={`-mx-3 flex items-center justify-between gap-4 rounded-crisp-panel px-3 py-2.5 ${TINT} ${picked ? "bg-crisp-accent-wash" : ""}`}
              >
                <span className="min-w-0">
                  <span className={`block truncate text-crisp-ui font-medium ${TINT} ${picked ? "text-crisp-accent" : "text-crisp-ink"}`}>
                    {loose(r.title)}
                  </span>
                  <span className="block truncate text-crisp-small text-crisp-muted">{loose(r.site)}</span>
                </span>
                <span className={`shrink-0 text-crisp-small font-medium text-crisp-accent ${TINT} ${picked ? "opacity-100" : "opacity-0"}`}>
                  {loose(scene.picked)}
                </span>
              </li>
            );
          })}
        </ul>
        <p className={`pt-3 text-crisp-small text-crisp-muted ${TINT} ${show(2)}`}>{loose(scene.more)}</p>
      </div>

      {/* AI search: one question, one answer. */}
      <div className="flex flex-1 flex-col p-5 md:p-8">
        <Head marks={assistant.marks} label={assistant.label}>
          <Steps steps={assistant.steps} done={Math.max(f.at - 3, 0)} accent />
        </Head>
        <p className={`mt-5 ml-10 self-end rounded-crisp-card rounded-br-crisp-small bg-crisp-band px-4 py-3 text-crisp-ui text-crisp-ink ${TINT} ${show(4)}`}>
          {loose(scene.question)}
        </p>
        <div className={`mt-4 flex gap-3 ${TINT} ${show(5)}`}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-crisp-accent-wash text-crisp-accent">
            <MessageCircle strokeWidth={ICON_STROKE} className="size-4" />
          </span>
          <div className="min-w-0 flex-1 rounded-crisp-panel border border-crisp-rule p-4">
            <p className="text-crisp-body leading-crisp-title font-medium text-crisp-ink">{loose(scene.answer.title)}</p>
            <p className="mt-1 text-crisp-small text-crisp-muted">{loose(scene.answer.facts)}</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-crisp-accent-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-accent">
              <Link2 strokeWidth={ICON_STROKE} className="size-4" />
              {scene.answer.source}
            </p>
          </div>
        </div>
        <p className={`pt-4 text-crisp-small text-crisp-muted ${TINT} ${show(5)}`}>{loose(scene.note)}</p>
      </div>
    </SceneFrame>
  );
};
