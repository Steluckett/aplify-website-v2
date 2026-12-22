import { ArrowRight, Check, MapPin, Plus, Rss, Search, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import { pricingArt, type StepArt } from "@/data/content/crisp-pricing";

import { ICON_STROKE } from "../primitives";
import { Chrome } from "../ui";

/**
 * The small drawings on the pricing page: one beside each step of getting
 * started, and one for each answer in the site chooser. Each is a piece of
 * the product or of the client's own kit, drawn in the scenes' vocabulary
 * (white pieces with a hairline, pills, a mono line for anything raw) and
 * set on a tinted panel by whoever uses it. They are still: the page is a
 * price list, and nothing on it needs to perform. All sample data.
 */

const PIECE = "border border-crisp-rule bg-crisp-surface";
const CARD = `${PIECE} w-full overflow-hidden rounded-crisp-card`;
const ROW = "flex items-center justify-between gap-4 px-4 py-3 not-last:border-b not-last:border-crisp-rule";
const icon = { strokeWidth: ICON_STROKE, "aria-hidden": true } as const;

/** Initials in a disc: a person in the dashboard. */
const Face = ({ children }: { children: ReactNode }) => (
  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-crisp-accent-wash text-crisp-label font-semibold text-crisp-accent">
    {children}
  </span>
);

/** A switch, drawn: on in the action blue, off in the grey. */
const Switch = ({ on }: { on: boolean }) => (
  <span className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 ${on ? "justify-end bg-crisp-accent" : "bg-crisp-wash-strong"}`}>
    <i className="size-4 rounded-full bg-crisp-surface" />
  </span>
);

/** The search bar, as it sits on a page. `colour` paints its button in a client's brand. */
const SearchPill = ({ label, colour }: { label: string; colour?: string }) => (
  <p className={`${PIECE} flex h-12 w-full items-center gap-3 rounded-full pr-1.5 pl-4`}>
    <MapPin {...icon} className="size-4 shrink-0 text-crisp-muted" />
    <span className="min-w-0 flex-1 truncate text-crisp-ui text-crisp-ink">{label}</span>
    <span
      className="grid size-9 shrink-0 place-items-center rounded-full bg-crisp-ink text-crisp-ground"
      style={colour ? { backgroundColor: colour } : undefined}
    >
      <Search {...icon} className="size-4" />
    </span>
  </p>
);

/** Two ways in: a feed address, or a job added by hand. */
const Feed = () => (
  <div className="flex w-full flex-col items-center gap-3">
    <p className={`${PIECE} flex h-12 w-full items-center gap-3 rounded-full px-4`}>
      <Rss {...icon} className="size-4 shrink-0 text-crisp-accent" />
      <span className="truncate font-mono text-crisp-small text-crisp-muted">{pricingArt.feed.url}</span>
    </p>
    <p className="text-crisp-label font-semibold tracking-crisp-label text-crisp-muted uppercase">{pricingArt.feed.or}</p>
    <p className={`${PIECE} flex h-12 w-full items-center justify-between rounded-full pr-1.5 pl-5`}>
      <span className="text-crisp-ui font-medium text-crisp-ink">{pricingArt.feed.manual}</span>
      <span className="grid size-9 place-items-center rounded-full bg-crisp-ink text-crisp-ground">
        <Plus {...icon} className="size-4" />
      </span>
    </p>
  </div>
);

/** Their field on the left, in mono; Aplify's on the right. */
const FieldMap = () => (
  <ul className={CARD}>
    {pricingArt.map.map((r) => (
      <li key={r.raw} className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-4 py-3 not-last:border-b not-last:border-crisp-rule">
        <span className="truncate font-mono text-crisp-small text-crisp-muted">{r.raw}</span>
        <ArrowRight {...icon} className="size-4 text-crisp-accent" />
        <span className="text-crisp-ui font-medium text-crisp-ink">{r.clean}</span>
      </li>
    ))}
  </ul>
);

/** What Aplify Intelligence is asked to do, switch by switch, and the instruction it writes to. */
const Brief = () => (
  <div className={CARD}>
    <p className="flex items-center gap-2 border-b border-crisp-rule px-4 py-3 text-crisp-small font-medium text-crisp-accent">
      <Sparkles {...icon} className="size-4" />
      {pricingArt.brief.by}
    </p>
    {pricingArt.brief.rows.map((r) => (
      <p key={r.label} className={`${ROW} border-b border-crisp-rule`}>
        <span className={`text-crisp-ui ${r.on ? "text-crisp-ink" : "text-crisp-muted"}`}>{r.label}</span>
        <Switch on={r.on} />
      </p>
    ))}
    <p className="bg-crisp-band px-4 py-3 text-crisp-small text-crisp-muted">“{pricingArt.brief.note}”</p>
  </div>
);

/** A screening question, answered, and the short form that follows it. */
const Form = () => (
  <div className={CARD}>
    <div className="border-b border-crisp-rule p-4">
      <p className="text-crisp-ui font-medium text-crisp-ink">{pricingArt.form.question}</p>
      <p className="mt-3 flex gap-2">
        {pricingArt.form.answers.map((a, i) => (
          <span
            key={a}
            className={`flex h-9 flex-1 items-center justify-center rounded-full text-crisp-small font-medium ${i === 0 ? "bg-crisp-ink text-crisp-ground" : "bg-crisp-wash text-crisp-ink"}`}
          >
            {a}
          </span>
        ))}
      </p>
    </div>
    <p className="flex gap-2 p-4">
      {pricingArt.form.fields.map((f) => (
        <span key={f} className="flex h-9 flex-1 items-center rounded-crisp-small border border-crisp-rule px-3 text-crisp-small text-crisp-muted">
          {f}
        </span>
      ))}
    </p>
  </div>
);

/** A brand, as it arrives: a logo, three colours, a typeface and a line on tone. */
const Brand = () => {
  const b = pricingArt.brand;
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center gap-3">
        <span
          className="grid size-14 shrink-0 place-items-center rounded-crisp-panel text-crisp-title font-medium text-crisp-ground"
          style={{ backgroundColor: b.main }}
        >
          {b.initial}
        </span>
        <span className={`${PIECE} grid size-14 shrink-0 place-items-center rounded-crisp-panel text-crisp-title text-crisp-ink`}>
          {b.font}
        </span>
        <span className={`${PIECE} flex h-14 flex-1 items-center justify-center gap-2 rounded-crisp-panel`}>
          {[b.main, b.deep, b.light].map((c) => (
            <i key={c} className="size-7 rounded-full" style={{ backgroundColor: c }} />
          ))}
        </span>
      </div>
      <p className={`${PIECE} rounded-full px-5 py-3 text-crisp-ui text-crisp-ink`}>{b.tone}</p>
    </div>
  );
};

/** The search and a job, wearing that brand. */
const Styled = () => {
  const s = pricingArt.styled;
  const b = pricingArt.brand;
  return (
    <div className="flex w-full flex-col gap-3">
      <SearchPill label={s.search} colour={b.main} />
      <div className={`${PIECE} flex items-center justify-between gap-4 rounded-crisp-card p-4`}>
        <p className="min-w-0">
          <span className="block truncate text-crisp-button font-medium" style={{ color: b.deep }}>
            {s.job}
          </span>
          <span className="mt-0.5 block truncate text-crisp-small text-crisp-muted">{s.meta}</span>
        </p>
        <span
          className="flex h-9 shrink-0 items-center rounded-full px-4 text-crisp-small font-medium text-crisp-ground"
          style={{ backgroundColor: b.main }}
        >
          {s.apply}
        </span>
      </div>
    </div>
  );
};

/** A page of the client's site with the search on it. `children` replaces the page's own lines. */
export const SitePage = ({ address, children }: { address: string; children?: ReactNode }) => (
  <div className={CARD}>
    <Chrome address={address} />
    <div className="flex flex-col gap-4 p-5">
      {children ?? (
        <>
          <i className="h-3 w-2/5 rounded-full bg-crisp-wash-strong" />
          <SearchPill label={pricingArt.site.search} />
          <i className="h-2 w-4/5 rounded-full bg-crisp-wash" />
          <i className="h-2 w-3/5 rounded-full bg-crisp-wash" />
        </>
      )}
    </div>
  </div>
);

/** The admin: one person, and how they sign in. */
const Admin = () => (
  <div className={CARD}>
    <p className={ROW}>
      <span className="flex min-w-0 items-center gap-3">
        <Face>{pricingArt.admin.initials}</Face>
        <span className="truncate text-crisp-ui font-medium text-crisp-ink">{pricingArt.admin.name}</span>
      </span>
      <span className="rounded-full bg-crisp-ink px-2.5 py-1 text-crisp-label font-medium text-crisp-ground">
        {pricingArt.admin.role}
      </span>
    </p>
    <p className={ROW}>
      <span className="flex items-center gap-3 text-crisp-ui text-crisp-muted">
        <ShieldCheck {...icon} className="size-4 text-crisp-accent" />
        {pricingArt.admin.check}
      </span>
      <Check {...icon} className="size-4 text-crisp-accent" />
    </p>
  </div>
);

/** The team, and room for one more. */
const Team = () => (
  <div className="flex w-full flex-col gap-2">
    <ul className={CARD}>
      {pricingArt.team.people.map((p) => (
        <li key={p.name} className={ROW}>
          <span className="flex min-w-0 items-center gap-3">
            <Face>{p.initials}</Face>
            <span className="truncate text-crisp-ui font-medium text-crisp-ink">{p.name}</span>
          </span>
          <span className="rounded-full bg-crisp-wash px-2.5 py-1 text-crisp-label font-medium text-crisp-ink">
            {pricingArt.team.role}
          </span>
        </li>
      ))}
    </ul>
    <p className="flex items-center justify-between gap-4 rounded-crisp-card border border-dashed border-crisp-ink/25 px-4 py-3">
      <span className="text-crisp-ui text-crisp-muted">{pricingArt.team.invite}</span>
      <span className="grid size-9 place-items-center rounded-full bg-crisp-ink text-crisp-ground">
        <Plus {...icon} className="size-4" />
      </span>
    </p>
  </div>
);

const STEP_ART: Record<StepArt, () => ReactNode> = {
  feed: Feed,
  map: FieldMap,
  brief: Brief,
  form: Form,
  brand: Brand,
  styled: Styled,
  site: () => <SitePage address={pricingArt.site.address} />,
  admin: Admin,
  team: Team,
};

export const StepDrawing = ({ art }: { art: StepArt }) => {
  const Drawing = STEP_ART[art];
  return <Drawing />;
};

/* ── The site chooser's three answers ──────────────────────────────────── */

/** WordPress: the plugin, switched on, and its two settings done. */
export const WordPressArt = () => (
  <div className={CARD}>
    <p className={ROW}>
      <span className="flex items-center gap-3 text-crisp-button font-medium text-crisp-ink">
        <span className="grid size-9 place-items-center rounded-crisp-small bg-crisp-ink text-crisp-label font-semibold text-crisp-ground">
          {pricingArt.wordpress.plugin.slice(0, 1)}
        </span>
        {pricingArt.wordpress.plugin}
      </span>
      <span className="rounded-full bg-crisp-accent-wash px-2.5 py-1 text-crisp-label font-medium text-crisp-accent">
        {pricingArt.wordpress.state}
      </span>
    </p>
    {pricingArt.wordpress.rows.map((r) => (
      <p key={r.label} className={ROW}>
        <span className="text-crisp-ui text-crisp-muted">{r.label}</span>
        <span className="flex items-center gap-2 text-crisp-ui font-medium text-crisp-ink">
          <Check {...icon} className="size-4 text-crisp-accent" />
          {r.value}
        </span>
      </p>
    ))}
  </div>
);

/** No site yet: the page to come, outlined, with the search waiting on it. */
export const NoSiteArt = () => (
  <SitePage address={pricingArt.none.address}>
    <div className="flex flex-col items-center gap-2 rounded-crisp-panel border border-dashed border-crisp-ink/25 px-4 py-6 text-center">
      <span className="text-crisp-ui font-medium text-crisp-ink">{pricingArt.none.page}</span>
      <span className="text-crisp-small text-crisp-muted">{pricingArt.none.by}</span>
    </div>
    <SearchPill label={pricingArt.site.search} />
  </SitePage>
);
