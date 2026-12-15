import { ExternalLink, ListChecks, LockKeyhole, Smartphone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import { applyReasons } from "@/data/content/crisp-apply";

import {
  Band,
  CardLabel,
  Container,
  Eyebrow,
  Grid,
  Heading,
  LabelIcon,
  Lead,
} from "../primitives";

/**
 * "Why people give up": four cards, each headed by a small drawing of the
 * thing that sends people away. The drawings are generic form furniture
 * (a password field, an address bar, a field grid, a desk form on a phone),
 * never a named product's screen (V2_HANDOVER §6.4), and they are still:
 * four loops side by side would be noise.
 */
const { art } = applyReasons;

const Field = ({ children }: { children: string }) => (
  <span className="block rounded-crisp-small border border-crisp-rule bg-crisp-surface px-3 py-2 text-crisp-label text-crisp-muted">
    {children}
  </span>
);

const ART: Record<(typeof applyReasons.cards)[number]["kind"], ReactNode> = {
  account: (
    <div className="flex w-full flex-col gap-1.5">
      <Field>{art.email}</Field>
      <Field>{art.password}</Field>
      <span className="text-crisp-label text-crisp-muted">{art.rule}</span>
    </div>
  ),
  redirect: (
    <div className="flex w-full flex-col gap-1.5">
      <span className="block truncate rounded-full bg-crisp-surface px-3 py-2 text-crisp-label text-crisp-muted line-through decoration-crisp-rule">
        {art.from}
      </span>
      <span aria-hidden className="pl-3 text-crisp-label text-crisp-muted">↓</span>
      <span className="block truncate rounded-full border border-crisp-rule bg-crisp-surface px-3 py-2 text-crisp-label text-crisp-ink">
        {art.to}
      </span>
    </div>
  ),
  form: (
    <div className="flex w-full flex-col gap-2.5">
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className={`h-3 rounded-crisp-small ${i < 5 ? "bg-crisp-wash-strong" : i === 5 ? "bg-crisp-ink" : "border border-crisp-rule bg-crisp-surface"}`}
          />
        ))}
      </div>
      <span className="text-crisp-label text-crisp-muted">{art.counter}</span>
    </div>
  ),
  phone: (
    <div className="flex w-full items-end justify-between gap-4">
      <div className="flex h-24 w-14 flex-col gap-1 rounded-crisp-panel border border-crisp-rule bg-crisp-surface p-1.5">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="h-1 rounded-full bg-crisp-wash-strong" />
        ))}
      </div>
      <span className="text-crisp-label text-crisp-muted">{art.desk}</span>
    </div>
  ),
};

const ICONS: Record<(typeof applyReasons.cards)[number]["kind"], LucideIcon> = {
  account: LockKeyhole,
  redirect: ExternalLink,
  form: ListChecks,
  phone: Smartphone,
};

export const ApplyReasons = () => (
  <Band tone="band" label={applyReasons.eyebrow}>
    <Container>
      <Eyebrow>{applyReasons.eyebrow}</Eyebrow>
      <Heading>{applyReasons.heading}</Heading>
      <Lead>{applyReasons.lead}</Lead>
      <Grid className="mt-crisp-rhythm-content gap-y-4">
        {applyReasons.cards.map((c, i) => (
          <Reveal
            key={c.kind}
            variant="up"
            delay={i * 70}
            className="col-span-12 sm:col-span-6 lg:col-span-3"
          >
            <article className="flex h-full flex-col rounded-crisp-card border border-crisp-rule bg-crisp-surface">
              <div
                aria-hidden
                className="flex h-40 items-center rounded-t-crisp-card border-b border-crisp-rule bg-crisp-wash p-6"
              >
                {ART[c.kind]}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="flex items-center gap-2">
                  <LabelIcon icon={ICONS[c.kind]} />
                  <CardLabel>{c.label}</CardLabel>
                </span>
                <h3 className="mt-6 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
                  {c.title}
                </h3>
                <p className="mt-4 text-crisp-card leading-crisp-body text-crisp-muted">
                  {c.body}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </Grid>
    </Container>
  </Band>
);
