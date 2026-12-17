"use client";

import { Bus, CarFront, Check, Footprints, LayoutGrid, List, type LucideIcon, Map as MapIcon, MapPin, Search } from "lucide-react";
import { useState } from "react";

import {
  searchBrand,
  searchCampaign,
  searchEvents,
  searchHero,
  searchPages,
  searchViews,
} from "@/data/content/crisp-search";
import { v2Demo } from "@/data/content/crisp-v2";

import { ICON_STROKE } from "../primitives";
import { Chrome, Segments } from "../ui";

/**
 * The Job search page's drawn product. Each is the one thing its section
 * shows, drawn large. Three of them really work: the hero search re-orders
 * as you change how you travel (and the map follows), the page mock swaps
 * with its tabs, and the brand search changes look.
 */
type Mode = (typeof v2Demo.search.modes)[number]["id"];
const MODE_ICON: Record<Mode, LucideIcon> = { car: CarFront, bus: Bus, walk: Footprints };
const tint = "transition-colors duration-[var(--duration-base)] ease-entrance";

/* Where things sit on the hero's map, in the SVG's own units. Kirkstall is
   north-west of the centre, Headingley north-east of Kirkstall, Holbeck just
   south of the centre: right relative to each other, not to scale. */
const HOME = { x: 150, y: 200 };
const PLACES: Record<string, { x: number; y: number }> = {
  Headingley: { x: 300, y: 110 },
  "City centre": { x: 420, y: 330 },
  Holbeck: { x: 370, y: 440 },
};

/**
 * The hero: the job search itself, in a browser, on a map. Change how you
 * travel and the list re-orders, the pins renumber and the route moves to
 * whichever job is now nearest.
 */
export const HeroSearch = () => {
  const [mode, setMode] = useState<Mode>("car");
  const { ui } = searchHero;
  const jobs = [...v2Demo.search.jobs].sort((a, b) => a[mode] - b[mode]);
  const nearest = PLACES[jobs[0].place.replace(/ /g, " ")];
  const modes = v2Demo.search.modes.map((m) => ({ ...m, icon: MODE_ICON[m.id] }));

  return (
    <div className="w-full overflow-hidden rounded-t-crisp-card border border-b-0 border-crisp-rule bg-crisp-surface">
      <Chrome address={ui.address} />
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-5 p-5 md:p-8">
          <div className="grid gap-2 sm:grid-cols-2">
            <span className="flex items-center gap-2.5 rounded-full border border-crisp-rule px-4 py-3 text-crisp-ui text-crisp-ink">
              <Search aria-hidden strokeWidth={ICON_STROKE} className="size-4 text-crisp-muted" />
              {ui.what}
            </span>
            <span className="flex items-center gap-2.5 rounded-full border border-crisp-rule px-4 py-3 text-crisp-ui text-crisp-ink">
              <MapPin aria-hidden strokeWidth={ICON_STROKE} className="size-4 text-crisp-muted" />
              {ui.where}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segments label={v2Demo.search.modesLabel} options={modes} value={mode} onChange={setMode} />
            <span className="text-crisp-small text-crisp-accent">{ui.hint}</span>
          </div>
          <p className="text-crisp-small text-crisp-muted">
            {jobs.length} {ui.resultsLabel}
          </p>
          <ol aria-live="polite" className="flex flex-col gap-2">
            {jobs.map((j, i) => (
              <li
                key={j.title}
                className={`flex items-center gap-4 rounded-crisp-panel border px-4 py-4 ${tint} ${i === 0 ? "border-crisp-accent bg-crisp-accent-wash" : "border-crisp-rule"}`}
              >
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-full text-crisp-label font-semibold ${tint} ${i === 0 ? "bg-crisp-accent text-crisp-action-ink" : "bg-crisp-wash-strong text-crisp-ink"}`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-crisp-button leading-snug font-medium text-crisp-ink">{j.title}</span>
                  <span className="block text-crisp-small text-crisp-muted">
                    {j.place} · {j.pay}
                  </span>
                </span>
                <span className="text-crisp-button font-medium text-crisp-ink tabular-nums">
                  {j[mode]} {v2Demo.search.min}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <svg
          viewBox="0 0 600 520"
          role="img"
          aria-label={ui.mapLabel}
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full min-h-96 w-full bg-crisp-band lg:block"
        >
          {/* Roads: a few quiet strokes, enough to read as a map. */}
          <g fill="none" stroke="var(--crisp-surface)" strokeLinecap="round">
            <path d="M-20 260 C120 220 220 170 300 110 S520 20 640 10" strokeWidth="14" />
            <path d="M150 200 C240 250 330 290 420 330 S560 400 640 420" strokeWidth="14" />
            <path d="M420 330 C400 370 385 410 370 440 S330 500 300 540" strokeWidth="10" />
            <path d="M-20 420 C100 400 240 430 370 440 S560 480 640 470" strokeWidth="10" />
            <path d="M300 110 C340 200 390 270 420 330" strokeWidth="8" />
            <path d="M60 -20 C90 80 120 150 150 200 S170 400 150 540" strokeWidth="8" />
          </g>
          {/* The route to whichever job is nearest now. */}
          <path
            d={`M${HOME.x} ${HOME.y} Q${(HOME.x + nearest.x) / 2 + 30} ${(HOME.y + nearest.y) / 2 - 30} ${nearest.x} ${nearest.y}`}
            fill="none"
            stroke="var(--crisp-action)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="2 10"
          />
          <circle cx={HOME.x} cy={HOME.y} r="9" fill="var(--crisp-ink)" />
          <circle cx={HOME.x} cy={HOME.y} r="18" fill="none" stroke="var(--crisp-ink)" strokeOpacity="0.2" strokeWidth="2" />
          <text x={HOME.x - 18} y={HOME.y + 44} fontSize="15" fontWeight="500" fill="var(--crisp-ink)">
            {ui.you}
          </text>
          {jobs.map((j, i) => {
            const at = PLACES[j.place.replace(/ /g, " ")];
            return (
              <g key={j.title}>
                <circle
                  cx={at.x}
                  cy={at.y}
                  r="17"
                  fill={i === 0 ? "var(--crisp-action)" : "var(--crisp-surface)"}
                  stroke={i === 0 ? "var(--crisp-action)" : "var(--crisp-muted)"}
                  strokeWidth="2"
                />
                <text
                  x={at.x}
                  y={at.y + 5}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="600"
                  fill={i === 0 ? "var(--crisp-action-ink)" : "var(--crisp-ink)"}
                >
                  {i + 1}
                </text>
                <text x={at.x + 28} y={at.y + 5} fontSize="15" fill="var(--crisp-muted)">
                  {j.place}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

/** The line under a screen in the campaign flow: what to know about it. */
const Note = ({ lead, text }: { lead: string; text: string }) => (
  <p className="mt-5 min-h-12 px-1 text-crisp-ui leading-crisp-body text-crisp-muted">
    <span className="font-medium text-crisp-ink">{lead}</span> {text}
  </p>
);

/**
 * Advert, landing page, application: one promise carried through three
 * screens. Each screen has its one note directly under it, so the words and
 * the picture are read together.
 */
export const CampaignFlow = () => {
  const { advert, page, applied } = searchCampaign.flow;
  const label = "text-crisp-label font-semibold tracking-crisp-label text-crisp-muted uppercase";
  const card = "flex min-h-64 flex-1 flex-col rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6";
  const join = "mx-auto h-8 w-px bg-crisp-accent lg:mt-36 lg:h-px lg:w-10";
  return (
    <ol className="grid w-full max-w-5xl items-stretch gap-4 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
      <li className="flex flex-col">
        <div className={card}>
          <span className={label}>{advert.label}</span>
          <span className="mt-8 text-crisp-small text-crisp-muted">{advert.source}</span>
          <span className="mt-1 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
            {advert.title}
          </span>
          <span className="mt-auto self-start rounded-full bg-crisp-ink px-4 py-2 text-crisp-small font-medium text-crisp-ground">
            {advert.cta}
          </span>
        </div>
        <Note {...advert.note} />
      </li>
      <li aria-hidden className={join} />
      <li className="flex flex-col">
        <div className={card}>
          <span className={label}>{page.label}</span>
          <span className="mt-8 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
            {page.title}
          </span>
          <span className="mt-1 text-crisp-small text-crisp-accent">{page.count}</span>
          <ul className="mt-5 flex flex-col gap-2">
            {page.jobs.map((j) => (
              <li key={j} className="rounded-crisp-panel bg-crisp-wash px-4 py-2.5 text-crisp-ui text-crisp-ink">
                {j}
              </li>
            ))}
          </ul>
        </div>
        <Note {...page.note} />
      </li>
      <li aria-hidden className={join} />
      <li className="flex flex-col">
        <div className={card}>
          <span className={label}>{applied.label}</span>
          <span className="mt-8 flex size-11 items-center justify-center rounded-full bg-crisp-outcome text-crisp-action-ink">
            <Check aria-hidden strokeWidth={2} className="size-5" />
          </span>
          <span className="mt-4 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
            {applied.title}
          </span>
          <span className="mt-1 text-crisp-small text-crisp-outcome">{applied.source}</span>
        </div>
        <Note {...applied.note} />
      </li>
    </ol>
  );
};

/**
 * A page of the client's site with its own jobs in it. The grey bars are the
 * page; the white strip is what Aplify puts there. The tabs swap which page.
 */
export const PageMock = () => {
  const [tab, setTab] = useState<(typeof searchPages.tabs)[number]["id"]>("service");
  const page = searchPages.tabs.find((t) => t.id === tab) ?? searchPages.tabs[0];
  const isSearch = page.id === "home";
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <Segments label={searchPages.tabsLabel} options={searchPages.tabs} value={tab} onChange={setTab} />
      <div className="w-full max-w-xl overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface">
        <Chrome address={page.address} />
        <div aria-live="polite" className="flex flex-col gap-4 p-6">
          <span aria-hidden className="h-6 w-2/3 rounded-crisp-small bg-crisp-wash-strong" />
          <span aria-hidden className="h-3 w-full rounded-full bg-crisp-wash" />
          <span aria-hidden className="h-3 w-5/6 rounded-full bg-crisp-wash" />
          <div className="mt-2 rounded-crisp-panel border border-crisp-accent bg-crisp-accent-wash p-4">
            <p className="text-crisp-small font-medium text-crisp-accent">{page.strip}</p>
            <ul className={`mt-3 grid gap-2 ${isSearch ? "sm:grid-cols-[1fr_1fr_auto]" : ""}`}>
              {page.jobs.map((j) => (
                <li
                  key={j}
                  className={`rounded-crisp-small bg-crisp-surface px-4 py-2.5 text-crisp-ui ${isSearch ? "text-crisp-muted" : "font-medium text-crisp-ink"}`}
                >
                  {j}
                </li>
              ))}
              {isSearch ? (
                <li className="rounded-crisp-small bg-crisp-action px-4 py-2.5 text-center text-crisp-ui font-medium text-crisp-action-ink">
                  {searchPages.searchCta}
                </li>
              ) : null}
            </ul>
          </div>
          <span aria-hidden className="h-3 w-3/4 rounded-full bg-crisp-wash" />
        </div>
      </div>
    </div>
  );
};

/** An open day as a ticket: the day, the place, and how full it is. */
export const EventTicket = () => {
  const t = searchEvents.ticket;
  return (
    <div className="grid w-full max-w-xl overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface sm:grid-cols-[auto_1fr]">
      <div className="flex flex-col justify-center gap-1 bg-crisp-outcome px-8 py-6 text-crisp-action-ink">
        <span className="text-crisp-statement leading-crisp-title tracking-crisp-display">{t.day}</span>
        <span className="text-crisp-small">{t.time}</span>
      </div>
      <div className="flex flex-col gap-5 p-6">
        <div>
          <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{t.title}</p>
          <p className="mt-2 flex items-center gap-2 text-crisp-ui text-crisp-muted">
            <MapPin aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
            {t.venue}
          </p>
        </div>
        <div>
          <div aria-hidden className="h-2 rounded-full bg-crisp-wash-strong">
            <span
              className="block h-full rounded-full bg-crisp-outcome"
              style={{ width: `${(t.booked / t.places) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-crisp-small text-crisp-muted">
            <b className="font-medium text-crisp-ink">
              {t.booked} {t.of} {t.places}
            </b>{" "}
            {t.bookedLabel}
          </p>
        </div>
        <span className="self-start rounded-full bg-crisp-ink px-5 py-2.5 text-crisp-small font-medium text-crisp-ground">
          {t.cta}
        </span>
      </div>
    </div>
  );
};

/** One search, two looks: the switch changes its corners and its button. */
export const BrandSearch = () => {
  const [look, setLook] = useState<(typeof searchBrand.looks)[number]["id"]>("one");
  const one = look === "one";
  const shape = one ? "rounded-full" : "rounded-crisp-small";
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <Segments label={searchBrand.looksLabel} options={searchBrand.looks} value={look} onChange={setLook} />
      <div
        aria-live="polite"
        className={`grid w-full max-w-3xl gap-3 border border-crisp-rule bg-crisp-surface p-4 sm:grid-cols-[1fr_1fr_auto] ${one ? "rounded-crisp-device sm:rounded-full" : "rounded-crisp-panel"}`}
      >
        {[
          { icon: Search, text: searchBrand.what },
          { icon: MapPin, text: searchBrand.where },
        ].map(({ icon: Icon, text }) => (
          <span key={text} className={`flex items-center gap-2.5 bg-crisp-wash px-5 py-3.5 text-crisp-button text-crisp-ink ${shape}`}>
            <Icon aria-hidden strokeWidth={ICON_STROKE} className="size-4 text-crisp-muted" />
            {text}
          </span>
        ))}
        <span
          className={`px-6 py-3.5 text-center text-crisp-button font-medium text-crisp-action-ink ${tint} ${shape} ${one ? "bg-crisp-action" : "bg-crisp-outcome"}`}
        >
          {searchBrand.cta}
        </span>
      </div>
    </div>
  );
};

type View = (typeof searchViews.scene.views)[number]["id"];
const VIEW_ICON: Record<View, LucideIcon> = { list: List, grid: LayoutGrid, map: MapIcon };
/* Where the three jobs and the person sit on the small map, in its own units. */
const SPOTS = [
  { x: 250, y: 70 },
  { x: 300, y: 215 },
  { x: 340, y: 150 },
] as const;

/** The same three jobs as a list, a grid or a map: the switch really switches. */
export const ViewsScene = () => {
  const [view, setView] = useState<View>("list");
  const { scene } = searchViews;
  const options = scene.views.map((v) => ({ ...v, icon: VIEW_ICON[v.id] }));
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <Segments label={scene.tabsLabel} options={options} value={view} onChange={setView} />
      <div
        aria-live="polite"
        aria-label={scene.label}
        className="flex min-h-80 w-full flex-col justify-center overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface p-5 md:p-6"
      >
        {view === "list" ? (
          <ul>
            {scene.jobs.map((j) => (
              <li key={j.title} className="flex items-center justify-between gap-4 border-crisp-rule py-4 not-first:border-t">
                <span>
                  <span className="block text-crisp-button font-medium text-crisp-ink">{j.title}</span>
                  <span className="mt-0.5 block text-crisp-small text-crisp-muted">{j.place}</span>
                </span>
                <span className="shrink-0 rounded-full bg-crisp-accent-wash px-3 py-1.5 text-crisp-small font-medium text-crisp-accent tabular-nums">
                  {j.min}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {view === "grid" ? (
          <ul className="grid grid-cols-2 gap-3">
            {scene.jobs.map((j) => (
              <li key={j.title} className="flex flex-col justify-between gap-6 rounded-crisp-panel border border-crisp-rule p-4 last:col-span-2">
                <span className="text-crisp-button font-medium text-crisp-ink">{j.title}</span>
                <span className="flex items-center justify-between gap-2 text-crisp-small text-crisp-muted">
                  {j.place}
                  <span className="font-medium text-crisp-accent tabular-nums">{j.min}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {view === "map" ? (
          <div className="relative overflow-hidden rounded-crisp-panel bg-crisp-wash">
            <svg viewBox="0 0 440 280" aria-hidden className="block w-full">
              <path d="M-10 190 C 120 150, 220 230, 450 120" className="fill-none stroke-crisp-surface" strokeWidth={14} />
              <path d="M150 -10 C 190 90, 260 150, 330 290" className="fill-none stroke-crisp-surface" strokeWidth={10} />
              <path d="M-10 60 C 140 70, 300 30, 450 60" className="fill-none stroke-crisp-surface" strokeWidth={8} />
              <circle cx={120} cy={150} r={16} className="fill-crisp-outcome-wash" />
              <circle cx={120} cy={150} r={6} className="fill-crisp-outcome" />
              {SPOTS.map((s, i) => (
                <g key={scene.jobs[i].title}>
                  <circle cx={s.x} cy={s.y} r={15} className="fill-crisp-ink" />
                  <text x={s.x} y={s.y + 5} textAnchor="middle" className="fill-crisp-ground text-crisp-small font-medium">
                    {i + 1}
                  </text>
                </g>
              ))}
            </svg>
            <span className="absolute inset-x-0 top-3 mx-auto w-fit rounded-full border border-crisp-rule bg-crisp-surface px-3.5 py-1.5 text-crisp-small font-medium text-crisp-ink">
              {scene.area}
            </span>
            <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-4 rounded-crisp-small border border-crisp-rule bg-crisp-surface px-4 py-3">
              <span className="text-crisp-ui font-medium text-crisp-ink">
                1 · {scene.jobs[0].title}, {scene.jobs[0].place}
              </span>
              <span className="shrink-0 text-crisp-small font-medium text-crisp-accent tabular-nums">{scene.jobs[0].min}</span>
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};
