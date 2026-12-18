import {
  Activity,
  Briefcase,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  FileText,
  Inbox,
  LayoutGrid,
  MapPin,
  Plus,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";

import { talentMatch } from "@/data/content/crisp-talent";

import { ICON_STROKE } from "../primitives";

/**
 * The recruiter's talent pool, at the full width of the page: the one
 * picture on the page that is a whole screen and not a close-up. Laid out
 * after the product's Talent Pool screen with its filters open: the rail,
 * four counts, the search by skills and place, the filters, and the people
 * who fit with a quality score each. It runs off the foot of its card,
 * where it fades, so it reads as a list that carries on.
 *
 * Only the layout is the product's. Every name and figure is invented. The
 * search is a different one from the hero's scene above it.
 */

const RAIL = [LayoutGrid, Building2, FileText, Briefcase, Inbox, Calendar, Users];
/** The talent pool's place on the rail. */
const HERE = 6;
const TILE_ICONS = [UserPlus, Zap, Activity, Send];

const COLS =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 md:grid-cols-[minmax(0,2.4fr)_1.3fr_1fr_0.8fr_1fr_auto]";

/** A quality score out of 100, as the ring the product draws. */
const Ring = ({ score }: { score: number }) => (
  <span className="relative grid size-10 shrink-0 place-items-center">
    <svg viewBox="0 0 40 40" className="absolute inset-0 size-full -rotate-90">
      <circle cx={20} cy={20} r={17} strokeWidth={3} className="fill-none stroke-crisp-rule" />
      <circle
        cx={20}
        cy={20}
        r={17}
        strokeWidth={3}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100 - score}
        className="fill-none stroke-crisp-outcome"
      />
    </svg>
    <span className="text-crisp-small font-medium text-crisp-ink tabular-nums">{score}</span>
  </span>
);

export const PoolScreen = () => {
  const { screen } = talentMatch;
  const { search } = screen;
  return (
    <div
      role="img"
      aria-label={screen.label}
      className="relative overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface"
    >
      <div aria-hidden className="flex h-190 md:h-244">
        <div className="hidden w-18 shrink-0 flex-col items-center gap-2 border-r border-crisp-rule py-6 md:flex">
          <i className="mb-4 block size-7 rounded-crisp-small bg-crisp-ink" />
          {RAIL.map((Icon, i) => (
            <span
              key={i}
              className={`grid size-10 place-items-center rounded-full ${i === HERE ? "bg-crisp-ink text-crisp-ground" : "text-crisp-muted"}`}
            >
              <Icon strokeWidth={ICON_STROKE} className="size-4.5" />
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 bg-crisp-band/45 px-5 pt-7 md:px-10 md:pt-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">{screen.title}</p>
              <p className="mt-2 text-crisp-small text-crisp-muted">{screen.joined}</p>
            </div>
            <span className="hidden shrink-0 items-center gap-2 rounded-full bg-crisp-action px-5 py-3 text-crisp-small font-medium text-crisp-ground sm:inline-flex">
              <Plus strokeWidth={ICON_STROKE} className="size-4" />
              {screen.add}
            </span>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {screen.tiles.map((t, i) => {
              const Icon = TILE_ICONS[i];
              return (
                <div key={t.label} className="rounded-crisp-card bg-crisp-surface p-5">
                  <div className="flex items-start justify-between">
                    <span className="grid size-9 place-items-center rounded-crisp-small bg-crisp-accent-wash text-crisp-accent">
                      <Icon strokeWidth={ICON_STROKE} className="size-4.5" />
                    </span>
                    <dd className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink tabular-nums">
                      {t.value}
                    </dd>
                  </div>
                  <dt className="mt-3 text-crisp-ui font-medium text-crisp-ink">{t.label}</dt>
                  <p className="mt-0.5 hidden text-crisp-small text-crisp-muted sm:block">{t.note}</p>
                </div>
              );
            })}
          </dl>

          <div className="mt-6 flex items-stretch gap-2 rounded-crisp-card bg-crisp-surface p-2">
            <p className="flex min-w-0 flex-1 items-center gap-3 rounded-crisp-small bg-crisp-band px-4 py-3 text-crisp-ui text-crisp-ink">
              <Sparkles strokeWidth={ICON_STROKE} className="size-4.5 shrink-0 text-crisp-highlight" />
              <span className="min-w-0 flex-1 truncate">{search.typed}</span>
              <span className="hidden shrink-0 rounded-full bg-crisp-surface p-0.5 text-crisp-small lg:flex">
                {search.modes.map((m, i) => (
                  <span key={m} className={`rounded-full px-3 py-1 ${i ? "text-crisp-muted" : "bg-crisp-band font-medium text-crisp-ink"}`}>
                    {m}
                  </span>
                ))}
              </span>
            </p>
            <p className="hidden items-center gap-3 rounded-crisp-small bg-crisp-band px-4 py-3 text-crisp-ui text-crisp-ink md:flex">
              <MapPin strokeWidth={ICON_STROKE} className="size-4.5 text-crisp-accent" />
              {search.place}
              <span className="rounded-full bg-crisp-surface px-3 py-1 text-crisp-small text-crisp-muted">{search.within}</span>
            </p>
            <p className="hidden items-center gap-2 rounded-crisp-small border border-crisp-ink px-4 py-3 text-crisp-small font-medium text-crisp-ink md:flex">
              <SlidersHorizontal strokeWidth={ICON_STROKE} className="size-4" />
              {search.filters}
            </p>
            <p className="flex items-center gap-2 rounded-crisp-small bg-crisp-action px-5 py-3 text-crisp-small font-medium text-crisp-ground">
              <Search strokeWidth={ICON_STROKE} className="size-4" />
              {search.button}
            </p>
          </div>

          <div className="mt-3 hidden rounded-crisp-card bg-crisp-surface p-5 md:block">
            <dl className="grid grid-cols-3 gap-3 lg:grid-cols-6">
              {screen.filters.map((f) => (
                <div key={f.label}>
                  <dt className="text-crisp-label text-crisp-muted">{f.label}</dt>
                  <dd
                    className={`mt-1.5 flex items-center justify-between gap-2 rounded-crisp-small px-3 py-2.5 text-crisp-small ${f.set ? "bg-crisp-accent-wash font-medium text-crisp-ink" : "bg-crisp-band text-crisp-muted"}`}
                  >
                    <span className="truncate">{f.value}</span>
                    <ChevronDown strokeWidth={ICON_STROKE} className="size-4 shrink-0" />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-crisp-small bg-crisp-band px-3 py-2 text-crisp-small font-medium text-crisp-ink">
              <span className="grid size-4 place-items-center rounded-sm bg-crisp-ink text-crisp-ground">
                <Check strokeWidth={3} className="size-3" />
              </span>
              {screen.licence}
            </p>
          </div>

          <div className="mt-7 flex items-center justify-between gap-4">
            <p className="text-crisp-button font-medium text-crisp-ink">{screen.count}</p>
            <p className="flex items-center gap-3 text-crisp-small text-crisp-muted">
              <span className="hidden sm:inline">{screen.sortLabel}</span>
              <span className="flex items-center gap-2 rounded-crisp-small bg-crisp-surface px-3 py-2 font-medium text-crisp-ink">
                {screen.sort}
                <ChevronDown strokeWidth={ICON_STROKE} className="size-4" />
              </span>
            </p>
          </div>

          <div className="mt-4 rounded-t-crisp-card bg-crisp-surface">
            <p className={`${COLS} border-b border-crisp-rule px-5 py-3.5 text-crisp-label font-medium text-crisp-muted`}>
              {screen.columns.map((c, i) => (
                <span key={c} className={i && i < 5 ? "hidden md:block" : ""}>
                  {c}
                </span>
              ))}
            </p>
            <ul>
              {screen.rows.map((r) => (
                <li key={r.name} className={`${COLS} border-b border-crisp-rule px-5 py-3.5 text-crisp-small text-crisp-ink`}>
                  <span className="flex min-w-0 items-center gap-3.5">
                    <i className="grid size-10 shrink-0 place-items-center rounded-full bg-crisp-band text-crisp-label font-medium text-crisp-ink not-italic">
                      {r.initials}
                    </i>
                    <span className="min-w-0">
                      <span className="block truncate text-crisp-ui font-medium">{r.name}</span>
                      <span className="flex items-center gap-2 text-crisp-muted">
                        <span className="truncate">{r.line}</span>
                        <span className="hidden shrink-0 items-center gap-1 font-medium text-crisp-ink lg:flex">
                          <FileText strokeWidth={ICON_STROKE} className="size-3.5" />
                          {screen.cv}
                        </span>
                      </span>
                    </span>
                  </span>
                  <span className="hidden items-center gap-2 md:flex">
                    <i className={`block size-2 rounded-full ${r.looking ? "bg-crisp-accent" : "bg-crisp-rule"}`} />
                    {r.status}
                  </span>
                  <span className="hidden md:block">{r.right}</span>
                  <span className="hidden md:block">{r.free}</span>
                  <span className="hidden text-crisp-muted md:block">{r.joined}</span>
                  <Ring score={r.score} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <i aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-crisp-surface to-transparent" />
    </div>
  );
};
