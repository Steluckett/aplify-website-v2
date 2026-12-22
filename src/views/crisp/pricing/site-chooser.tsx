"use client";

import { useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { pricingArt, pricingSite } from "@/data/content/crisp-pricing";

import { DemoButton } from "../demo-button";
import { Segments } from "../ui";
import { NoSiteArt, SitePage, WordPressArt } from "./art";

type SiteId = (typeof pricingSite.options)[number]["id"];

/** One drawing an answer: the plugin, a page with the search on it, a page still to be built. */
const ART: Record<SiteId, () => React.ReactNode> = {
  wordpress: WordPressArt,
  other: () => <SitePage address={pricingArt.site.address} />,
  none: NoSiteArt,
};

/**
 * The one step of getting started that differs between clients: what the
 * search goes on. Three choices in the scenes' segmented control, and the
 * answer for the one picked: its words on the left, its drawing on a tinted
 * panel on the right. A real switch, so it is a control and not a wizard:
 * nothing is asked for, and every answer is one tap away.
 */
export const SiteChooser = () => {
  const [site, setSite] = useState<SiteId>("wordpress");
  const picked = pricingSite.options.find((o) => o.id === site) ?? pricingSite.options[0];
  const Drawing = ART[picked.id];

  return (
    <div className="rounded-crisp-stage border border-crisp-rule bg-crisp-surface p-4 md:p-6">
      <div className="flex justify-center pt-2 md:pt-4">
        <Segments label={pricingSite.label} options={pricingSite.options} value={site} onChange={setSite} />
      </div>
      <div aria-live="polite" className="mt-6 grid gap-6 md:mt-8 lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-h-56 flex-col justify-center px-2 py-4 md:px-8 lg:min-h-80">
          <Reveal key={picked.id} variant="fade">
            <h3 className="text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink">
              {picked.title}
            </h3>
            <p className="mt-4 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
              {picked.text}
            </p>
            {picked.cta ? (
              <div className="mt-8">
                <DemoButton>{picked.cta}</DemoButton>
              </div>
            ) : null}
          </Reveal>
        </div>
        <div
          aria-hidden
          className={`flex min-h-64 items-center justify-center rounded-crisp-card p-6 md:p-10 ${picked.id === "none" ? "bg-crisp-band" : "bg-crisp-accent-wash"}`}
        >
          <Reveal key={picked.id} variant="up" className="w-full max-w-96">
            <Drawing />
          </Reveal>
        </div>
      </div>
    </div>
  );
};
