"use client";

import { ExternalLink, ListChecks, LockKeyhole, type LucideIcon, Smartphone } from "lucide-react";
import { type ReactNode, useState } from "react";

import { applyChanges, applyHero, applyReasons } from "@/data/content/crisp-apply";

import { Segments } from "../ui";
import { JourneyDevice } from "./journey-device";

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

const { art } = applyReasons;
type Kind = (typeof applyReasons.cards)[number]["kind"];

const Field = ({ children }: { children: string }) => (
  <span className="block rounded-crisp-panel border border-crisp-rule bg-crisp-surface px-5 py-4 text-crisp-button text-crisp-muted">
    {children}
  </span>
);

/* One large drawing per reason: generic form furniture, never a named
   product's screen (V2_HANDOVER §6.4). */
const ART: Record<Kind, ReactNode> = {
  account: (
    <div className="flex w-full flex-col gap-3">
      <Field>{art.email}</Field>
      <Field>{art.password}</Field>
      <span className="text-crisp-ui text-crisp-muted">{art.rule}</span>
    </div>
  ),
  redirect: (
    <div className="flex w-full flex-col gap-3">
      <span className="block truncate rounded-full bg-crisp-surface px-5 py-4 text-crisp-button text-crisp-muted line-through decoration-crisp-rule">
        {art.from}
      </span>
      <span aria-hidden className="pl-5 text-crisp-button text-crisp-muted">↓</span>
      <span className="block truncate rounded-full border border-crisp-rule bg-crisp-surface px-5 py-4 text-crisp-button text-crisp-ink">
        {art.to}
      </span>
    </div>
  ),
  form: (
    <div className="flex w-full flex-col gap-4">
      <div className="grid grid-cols-5 gap-2.5">
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className={`h-6 rounded-crisp-small ${i < 5 ? "bg-crisp-wash-strong" : i === 5 ? "bg-crisp-ink" : "border border-crisp-rule bg-crisp-surface"}`}
          />
        ))}
      </div>
      <span className="text-crisp-ui text-crisp-muted">{art.counter}</span>
    </div>
  ),
  phone: (
    <div className="flex w-full items-end justify-center gap-6">
      <div className="flex h-56 w-32 flex-col gap-2 rounded-crisp-card border border-crisp-rule bg-crisp-surface p-3">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="h-1.5 rounded-full bg-crisp-wash-strong" />
        ))}
      </div>
      <span className="pb-2 text-crisp-ui text-crisp-muted">{art.desk}</span>
    </div>
  ),
};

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
  return (
    <div className="flex w-full flex-col items-center gap-10">
      <Segments label={applyReasons.tabsLabel} options={options} value={kind} onChange={setKind} />
      <div
        aria-live="polite"
        className="grid w-full max-w-5xl items-center gap-10 rounded-crisp-stage bg-crisp-surface p-6 md:p-12 lg:grid-cols-2 lg:gap-16"
      >
        <div aria-hidden className="flex min-h-64 items-center rounded-crisp-card bg-crisp-wash p-8">
          {ART[kind]}
        </div>
        <div>
          <p className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">{reason.title}</p>
          <p className="mt-5 text-crisp-body leading-crisp-body text-crisp-muted">{reason.body}</p>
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
