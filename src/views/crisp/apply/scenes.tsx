"use client";

import { ExternalLink, ListChecks, LockKeyhole, type LucideIcon, Smartphone } from "lucide-react";
import { useState } from "react";

import { applyChanges, applyHero, applyReasons } from "@/data/content/crisp-apply";

import { Segments } from "../ui";
import { JourneyDevice } from "./journey-device";
import { REASON_SCENES } from "./reason-scenes";

/**
 * Aplify Apply's drawn product.
 *
 * `ApplyCompare` is the hero: the ATS way as a long list that fades out
 * before it finishes, beside the Aplify Apply phone, which finishes. Length
 * is the picture.
 *
 * `ReasonTabs` shows the four things that send people away one at a time,
 * each as a single large drawing, never four small ones in a row.
 */
export const ApplyCompare = () => {
  const { ats, aplify } = applyHero.compare;
  const label = "text-crisp-small font-medium";
  return (
    <div className="grid w-full overflow-hidden rounded-t-crisp-card border border-b-0 border-crisp-rule bg-crisp-surface lg:grid-cols-2">
      <div className="flex flex-col p-6 md:p-10">
        <p className={`${label} text-crisp-muted`}>{ats.label}</p>
        <ol className="mt-6 flex flex-col gap-2 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
          {ats.steps.map((s, i) => (
            <li key={s} className="flex items-center gap-4 rounded-crisp-panel bg-crisp-wash px-4 py-3.5 text-crisp-ui text-crisp-muted">
              <span className="w-5 text-crisp-small tabular-nums">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-crisp-ui text-crisp-ink">{ats.foot}</p>
      </div>
      <div className="flex flex-col border-t border-crisp-rule bg-crisp-outcome-wash p-6 md:p-10 lg:border-t-0 lg:border-l">
        <p className={`${label} text-crisp-outcome`}>{aplify.label}</p>
        <div className="mt-6">
          <JourneyDevice />
        </div>
        <p className="mt-6 text-center text-crisp-ui text-crisp-ink">{aplify.foot}</p>
      </div>
    </div>
  );
};

type Kind = (typeof applyReasons.cards)[number]["kind"];

const ICONS: Record<Kind, LucideIcon> = {
  account: LockKeyhole,
  redirect: ExternalLink,
  form: ListChecks,
  phone: Smartphone,
};

export const ReasonTabs = () => {
  const [kind, setKind] = useState<Kind>("account");
  const reason = applyReasons.cards.find((c) => c.kind === kind) ?? applyReasons.cards[0];
  const options = applyReasons.cards.map((c) => ({ id: c.kind, label: c.label, icon: ICONS[c.kind] }));
  const Scene = REASON_SCENES[kind];
  return (
    <div className="flex w-full flex-col items-center gap-10">
      <Segments label={applyReasons.tabsLabel} options={options} value={kind} onChange={setKind} />
      {/* One card the full width of the page: the words left, the reason
          played out right, edge to edge. */}
      <div
        aria-live="polite"
        className="grid w-full overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:grid-cols-12"
      >
        <div className="flex flex-col justify-center p-6 md:p-12 lg:col-span-5">
          <p className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">{reason.title}</p>
          <p className="mt-5 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">{reason.body}</p>
        </div>
        <div
          role="img"
          aria-label={applyReasons.art.label}
          className="border-t border-crisp-rule lg:col-span-7 lg:border-t-0 lg:border-l"
        >
          <Scene key={kind} />
        </div>
      </div>
    </div>
  );
};

/** The "not suitable" page: the question, the answer, and a kind no. */
export const NotSuitable = () => {
  const { scene } = applyChanges;
  return (
    <div className="flex w-full max-w-md flex-col gap-4 rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6 md:p-8">
      <p className="text-crisp-small text-crisp-muted">{scene.context}</p>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-crisp-panel bg-crisp-wash px-4 py-3.5">
        <span className="text-crisp-ui text-crisp-ink">{scene.question}</span>
        <span className="rounded-full bg-crisp-ink px-4 py-1.5 text-crisp-small font-medium text-crisp-ground">
          {scene.answer}
        </span>
      </div>
      <div className="pt-2">
        <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{scene.title}</p>
        <p className="mt-3 text-crisp-ui leading-crisp-body text-crisp-muted">{scene.body}</p>
      </div>
      <p className="border-t border-crisp-rule pt-4 text-crisp-small text-crisp-outcome">{scene.foot}</p>
    </div>
  );
};
