"use client";

import { animated, useSpring } from "@react-spring/web";
import { Check, Mail } from "lucide-react";

import { platformCandidates } from "@/data/content/crisp-platform";

import { ICON_STROKE } from "../primitives";
import { SceneFrame } from "../scene-frame";
import { loose, TINT, useTake } from "../use-take";

/**
 * Candidate emails, as a scene. The card is the email.
 *
 *   1. An application arrives, and its status says so.
 *   2. Push in: the email that status sends writes itself, in the
 *      client's voice.
 *   3. Pull back: the later status changes each send their own.
 */

const { email } = platformCandidates;
const N = email.steps.length;
type Frame = { sent: number; mail?: boolean; body?: boolean; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = [
  { sent: 0, ms: 1100 },
  { sent: 1, mail: true, close: true, ms: 1100 },
  { sent: 1, mail: true, body: true, close: true, ms: 2600 },
  ...Array.from({ length: N - 1 }, (_, i) => ({ sent: i + 2, mail: true, body: true, ms: i === N - 2 ? 3600 : 1000 })),
];
const STILL = FRAMES.length - 1;

export const EmailsScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  const mail = useSpring({ v: f.mail ? 1 : 0, immediate: reduced });
  const body = useSpring({ v: f.body ? 1 : 0, immediate: reduced });
  return (
    <SceneFrame sceneRef={ref} label={email.label} pad="" zoom={f.close ? 1.35 : 1} origin="origin-[0%_26%]" still={reduced}>
      <div className="flex shrink-0 items-center gap-3 border-b border-crisp-rule px-5 py-4 md:px-10">
        <i className="grid size-9 place-items-center rounded-full bg-crisp-accent-wash text-crisp-accent">
          <Mail strokeWidth={ICON_STROKE} className="size-4.5" />
        </i>
        <p className="text-crisp-ui font-medium text-crisp-ink">{loose(email.from)}</p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-5 py-7 md:px-10 md:py-10">
        <animated.p
          className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink"
          style={{ opacity: mail.v, y: mail.v.to((v) => (1 - v) * 14) }}
        >
          {loose(email.subject)}
        </animated.p>
        <animated.p
          className="mt-4 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted"
          style={{ opacity: body.v, y: body.v.to((v) => (1 - v) * 14) }}
        >
          {loose(email.body)}
        </animated.p>

        <div className="mt-auto pt-8">
          <p className="text-crisp-small font-medium text-crisp-muted">{loose(email.stepsLabel)}</p>
          <ol className="mt-2">
            {email.steps.map((s, i) => {
              const on = f.sent > i;
              return (
                <li key={s} className="flex items-center justify-between gap-4 border-t border-crisp-rule py-4">
                  <span className={`text-crisp-button ${TINT} ${on ? "font-medium text-crisp-ink" : "text-crisp-muted"}`}>{loose(s)}</span>
                  <span className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-crisp-small font-medium ${TINT} ${on ? "bg-crisp-outcome text-crisp-ground" : "bg-crisp-band text-crisp-muted opacity-0"}`}>
                    <Check strokeWidth={2.5} className="size-3.5" />
                    {email.sent}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </SceneFrame>
  );
};
