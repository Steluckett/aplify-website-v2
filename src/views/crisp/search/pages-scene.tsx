"use client";

import { animated } from "@react-spring/web";

import { searchPages } from "@/data/content/crisp-search";

import { SceneFrame, Switch } from "../scene-frame";
import { Chrome } from "../ui";
import { useArrive } from "../use-arrive";
import { loose, useTake } from "../use-take";

/**
 * Every page sells its own jobs, as a scene: three pages of one careers
 * site in turn. The grey bars are the client's page; the tinted strip is
 * what Aplify puts in it. For each page the address changes, its own jobs
 * arrive, and the camera pushes in on them.
 */

const { tabs } = searchPages;
type Frame = { tab: number; close?: boolean; ms: number };

const FRAMES: readonly Frame[] = tabs.flatMap((_, tab) => [
  { tab, ms: 1300 },
  { tab, close: true, ms: 2100 },
  { tab, ms: 500 },
]);
const STILL = 1;

const Strip = ({ tab, still }: { tab: number; still: boolean }) => {
  const page = tabs[tab];
  const isSearch = page.id === "home";
  const trail = useArrive(page.jobs.length, still);
  return (
    <div className="rounded-crisp-card bg-crisp-accent-wash p-5">
      <p className="text-crisp-small font-medium text-crisp-accent">{loose(page.strip)}</p>
      <ul className={`mt-3 grid gap-2 ${isSearch ? "sm:grid-cols-[1fr_1fr_auto]" : ""}`}>
        {trail.map((style, i) => (
          <animated.li
            key={page.jobs[i]}
            style={style}
            className={`rounded-crisp-small bg-crisp-surface px-4 py-3.5 text-crisp-ui ${isSearch ? "text-crisp-muted" : "font-medium text-crisp-ink"}`}
          >
            {loose(page.jobs[i])}
          </animated.li>
        ))}
        {isSearch ? (
          <li className="rounded-crisp-small bg-crisp-action px-5 py-3.5 text-center text-crisp-ui font-medium text-crisp-ground">
            {searchPages.searchCta}
          </li>
        ) : null}
      </ul>
    </div>
  );
};

export const PagesScene = () => {
  const { ref, index, reduced } = useTake(FRAMES, STILL);
  const f = FRAMES[index];
  return (
    <SceneFrame sceneRef={ref} label={searchPages.label} pad="" zoom={f.close ? 1.3 : 1} origin="origin-[0%_62%]" still={reduced}>
      <Chrome address={tabs[f.tab].address} />
      <div className="flex min-h-0 flex-1 flex-col gap-5 p-5 md:p-10">
        <Switch options={tabs.map((t) => t.label)} at={f.tab} />
        <span className="mt-2 h-8 w-2/3 rounded-crisp-small bg-crisp-wash-strong" />
        <span className="h-3 w-full rounded-full bg-crisp-wash" />
        <span className="h-3 w-5/6 rounded-full bg-crisp-wash" />
        <span className="h-3 w-3/5 rounded-full bg-crisp-wash" />
        <Strip key={f.tab} tab={f.tab} still={reduced} />
        <span className="h-3 w-3/4 rounded-full bg-crisp-wash" />
        <span className="h-3 w-1/2 rounded-full bg-crisp-wash" />
      </div>
    </SceneFrame>
  );
};
