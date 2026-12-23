"use client";

import { animated, useReducedMotion, useSpring } from "@react-spring/web";
import { CalendarCheck, Check, ChevronDown, Flag, Handshake, MailCheck, MailX, MousePointerClick, Rocket, Signpost, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { enquiriesCopy as copy } from "@/data/content/crisp-insights";
import { sourceName } from "@/lib/arrival";

import { type EnquiryView, type Stage, STAGES, stageOf } from "./stage";

/**
 * The enquiry list on `/insights`: one row a person, opening to their
 * answers on the left and the three things the team does on the right
 * (emailed back, the demo's date and time, notes). Every change goes to
 * `/api/insights/enquiries/[id]` and the page then loads again, so what is
 * shown is always what the server holds.
 *
 * A working screen in the site's own dress: white panels on the grey, one
 * hairline, pills for state, blue only for what is new or to be pressed.
 * A row opens to its own height on a spring; everything else is a discrete
 * state change on token timing.
 */

const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const LABEL =
  "text-crisp-label font-semibold tracking-crisp-label text-crisp-muted uppercase";
const GHOST = `inline-flex h-9 items-center gap-2 rounded-full border border-crisp-rule bg-crisp-surface px-4 text-crisp-small font-medium text-crisp-ink hover:border-crisp-ink disabled:opacity-50 ${tint} ${ring}`;
const SOLID = `inline-flex h-9 items-center gap-2 rounded-full bg-crisp-action px-4 text-crisp-small font-medium text-crisp-action-ink hover:bg-crisp-action-hover disabled:opacity-50 ${tint} ${ring}`;
const FIELD = `rounded-crisp-panel border border-crisp-rule bg-crisp-surface px-3.5 text-crisp-ui text-crisp-ink ${ring}`;

const when = (t: number) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/London",
  }).format(t);

/** A picked "YYYY-MM-DDTHH:mm" as it should read, with no time zone sums:
 *  it is clock time in the UK as typed, and is shown exactly so. */
const demoWhen = (at: string) => {
  const [y, m, d, h, min] = at.split(/[-T:]/).map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(Date.UTC(y, m - 1, d, h, min));
};

const PILL: Record<Stage, string> = {
  fresh: "bg-crisp-accent text-crisp-action-ink",
  replied: "bg-crisp-wash-strong text-crisp-ink",
  booked: "bg-crisp-accent-wash text-crisp-accent",
  onboarding: "bg-crisp-outcome-wash text-crisp-outcome",
  /* The one orange on the page (Stephen, 23 Dec 2026): a customer who is
     live is the thing to spot. White on it, at his eye: the dark ink was
     hard to read on the orange. */
  live: "bg-crisp-highlight text-crisp-action-ink",
  lost: "border border-crisp-rule text-crisp-muted",
};

/** The steps an enquiry passes through, in order. "Not going ahead" is off the track. */
const TRACK = ["fresh", "replied", "booked", "onboarding", "live"] as const;

/** A folded panel that opens to its own measured height on a spring. */
const Fold = ({
  id,
  open,
  children,
}: {
  id: string;
  open: boolean;
  children: ReactNode;
}) => {
  const reduced = useReducedMotion() ?? false;
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const style = useSpring({
    height: open ? height : 0,
    opacity: open ? 1 : 0,
    immediate: reduced,
    config: { tension: 260, friction: 30 },
  });
  return (
    <animated.div
      id={id}
      inert={!open}
      className="overflow-hidden"
      style={style}
    >
      <div ref={inner}>{children}</div>
    </animated.div>
  );
};

/** A small sign beside a name: was the confirmation sent, was its link followed. */
/** Where an enquiry came from, in a word or two; `undefined` if never recorded. */
const sourceOf = (e: EnquiryView) => sourceName(e.arrival, copy.source);

const Signal = ({
  on,
  bad = false,
  icon,
  children,
}: {
  on: boolean;
  bad?: boolean;
  icon: ReactNode;
  children: string;
}) => (
  <span
    className={`inline-flex items-center gap-1.5 text-crisp-small whitespace-nowrap ${bad ? "text-crisp-outcome" : on ? "text-crisp-ink" : "text-crisp-muted"}`}
  >
    <span className={on && !bad ? "text-crisp-accent" : ""}>{icon}</span>
    {children}
  </span>
);

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="grid gap-1 border-b border-crisp-rule py-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-5">
    <dt className="text-crisp-small text-crisp-muted">{label}</dt>
    <dd className="text-crisp-ui leading-crisp-body text-crisp-ink">
      {children}
    </dd>
  </div>
);

const Step = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="border-b border-crisp-rule py-5 last:border-b-0">
    <p className={LABEL}>{label}</p>
    <div className="mt-3">{children}</div>
  </div>
);

const Card = ({
  e,
  open,
  toggle,
}: {
  e: EnquiryView;
  open: boolean;
  toggle: () => void;
}) => {
  const router = useRouter();
  const panelId = useId();
  const noteId = useId();
  const demoId = useId();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [demo, setDemo] = useState(e.demoAt ?? "");
  const [note, setNote] = useState("");
  const [sure, setSure] = useState(false);
  const stage = stageOf(e);
  const at = TRACK.indexOf(stage as (typeof TRACK)[number]);

  /** Sends one change, then has the page read the list again. */
  const send = async (
    method: "PATCH" | "DELETE",
    body?: Record<string, unknown>,
  ) => {
    if (busy) return false;
    setBusy(true);
    setProblem("");
    try {
      const res = await fetch(`/api/insights/enquiries/${e.id}`, {
        method,
        headers: { "content-type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) {
        const failed: { error?: { message?: string } } = await res
          .json()
          .catch(() => ({}));
        setProblem(failed.error?.message ?? copy.failed);
        setBusy(false);
        return false;
      }
      router.refresh();
      setBusy(false);
      return true;
    } catch {
      setProblem(copy.failed);
      setBusy(false);
      return false;
    }
  };

  const w = copy.work;
  const a = copy.answers;
  const from = copy.source;
  const source = sourceOf(e);

  return (
    <li
      className={`overflow-hidden rounded-crisp-card border bg-crisp-surface ${tint} ${open ? "border-crisp-ink" : "border-crisp-rule"}`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${copy.open} ${e.name}`}
        onClick={toggle}
        className={`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-3 p-5 text-left hover:bg-crisp-band md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_auto_auto] md:p-6 ${tint} ${ring}`}
      >
        <span className="min-w-0">
          <span className="block truncate text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
            {e.name}
          </span>
          <span className="mt-1 block truncate text-crisp-ui text-crisp-muted">
            {e.organisation}
          </span>
        </span>
        <span className="order-3 col-span-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 md:order-none md:col-span-1">
          {/* First, so the list can be read down for where people come from. */}
          <Signal
            on={Boolean(source)}
            icon={<Signpost aria-hidden className="size-4" />}
          >
            {source ?? copy.source.unknown}
          </Signal>
          <Signal
            on={e.confirm === "sent"}
            bad={e.confirm === "failed"}
            icon={
              e.confirm === "failed" ? (
                <MailX aria-hidden className="size-4" />
              ) : (
                <MailCheck aria-hidden className="size-4" />
              )
            }
          >
            {copy.signals[e.confirm]}
          </Signal>
          <Signal
            on={Boolean(e.clicked)}
            icon={<MousePointerClick aria-hidden className="size-4" />}
          >
            {e.clicked ? copy.signals.clicked : copy.signals.notClicked}
          </Signal>
          {e.demoAt ? (
            <Signal on icon={<CalendarCheck aria-hidden className="size-4" />}>
              {demoWhen(e.demoAt)}
            </Signal>
          ) : null}
        </span>
        {/* The flag: what stage this enquiry is at, by name, with a track of
            the five steps from arriving to live under it. Always the stage's
            name (it used to show the demo's date in its place), so the list
            can be read down its right-hand edge. */}
        <span className="flex flex-col items-end gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-crisp-small font-medium whitespace-nowrap ${PILL[stage]}`}>
            <Flag aria-hidden className="size-3.5" />
            {copy.status[stage]}
          </span>
          <span role="img" aria-label={`${copy.track} ${Math.max(at, 0) + 1} / ${TRACK.length}`} className="flex gap-1">
            {TRACK.map((step, n) => (
              <i key={step} className={`block h-1 w-5 rounded-full ${stage !== "lost" && n <= at ? "bg-crisp-accent" : "bg-crisp-wash-strong"}`} />
            ))}
          </span>
          <span className="text-crisp-small whitespace-nowrap text-crisp-muted tabular-nums">{when(e.t)}</span>
        </span>
        <ChevronDown
          aria-hidden
          className={`size-5 shrink-0 text-crisp-muted transition-transform duration-[var(--duration-fast)] ease-entrance max-md:hidden ${open ? "rotate-180" : ""}`}
        />
      </button>

      <Fold id={panelId} open={open}>
        <div className="grid gap-x-12 gap-y-8 border-t border-crisp-rule p-5 md:p-8 lg:grid-cols-2">
          <section aria-label={a.heading}>
            <h3 className="text-crisp-body font-medium text-crisp-ink">
              {a.heading}
            </h3>
            <dl className="mt-3 border-t border-crisp-rule">
              <Row label={a.email}>
                <a
                  href={`mailto:${e.email}`}
                  className={`font-medium text-crisp-accent hover:text-crisp-action-hover ${tint} ${ring}`}
                >
                  {e.email}
                </a>
              </Row>
              <Row label={a.organisation}>{e.organisation}</Row>
              <Row label={a.hires}>{e.hires}</Row>
              <Row label={a.team}>{e.team}</Row>
              <Row label={a.topics}>
                {e.topics.length ? (
                  <span className="flex flex-wrap gap-1.5">
                    {e.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full bg-crisp-band px-2.5 py-0.5 text-crisp-small text-crisp-ink"
                      >
                        {topic}
                      </span>
                    ))}
                  </span>
                ) : (
                  a.everything
                )}
              </Row>
              <Row label={a.ats}>{e.ats || a.notGiven}</Row>
              <Row label={a.note}>{e.note || a.nothing}</Row>
              <Row label={from.label}>{source ?? from.unknown}</Row>
              {e.arrival ? (
                <>
                  <Row label={from.referrer}>
                    {e.arrival.referrer || from.none}
                  </Row>
                  {e.arrival.landing ? (
                    <Row label={from.landing}>{e.arrival.landing}</Row>
                  ) : null}
                  {(["campaign", "medium", "term", "content"] as const).map(
                    (tag) =>
                      e.arrival?.[tag] ? (
                        <Row key={tag} label={from[tag]}>
                          {e.arrival[tag]}
                        </Row>
                      ) : null,
                  )}
                </>
              ) : null}
              <Row label={a.received}>{when(e.t)}</Row>
              <Row label={a.confirmation}>{copy.signals[e.confirm]}</Row>
              <Row label={a.link}>
                {e.clicked ? `${a.linkAt} ${when(e.clicked)}` : a.linkNot}
              </Row>
            </dl>
          </section>

          <section aria-label={w.heading}>
            <h3 className="text-crisp-body font-medium text-crisp-ink">
              {w.heading}
            </h3>
            <div className="mt-3 border-t border-crisp-rule">
              <Step label={w.reply.label}>
                {e.replied ? (
                  <p className="flex flex-wrap items-center gap-3 text-crisp-ui text-crisp-ink">
                    <span className="inline-flex items-center gap-2">
                      <Check
                        aria-hidden
                        strokeWidth={2.5}
                        className="size-4 text-crisp-accent"
                      />
                      {w.reply.done} {when(e.replied)}
                    </span>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => send("PATCH", { replied: false })}
                      className={`text-crisp-small font-medium text-crisp-muted underline underline-offset-4 hover:text-crisp-ink ${tint} ${ring}`}
                    >
                      {w.reply.undo}
                    </button>
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => send("PATCH", { replied: true })}
                    className={SOLID}
                  >
                    <Check aria-hidden strokeWidth={2.5} className="size-4" />
                    {w.reply.mark}
                  </button>
                )}
              </Step>

              <Step label={w.demo.label}>
                <p className="mb-3 flex items-center gap-2 text-crisp-ui text-crisp-ink">
                  <CalendarCheck
                    aria-hidden
                    className={`size-4 ${e.demoAt ? "text-crisp-accent" : "text-crisp-muted"}`}
                  />
                  {e.demoAt ? demoWhen(e.demoAt) : w.demo.none}
                </p>
                <form
                  className="flex flex-wrap items-center gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (demo) void send("PATCH", { demoAt: demo });
                  }}
                >
                  <label htmlFor={demoId} className="sr-only">
                    {w.demo.field}
                  </label>
                  <input
                    id={demoId}
                    type="datetime-local"
                    step={900}
                    value={demo}
                    onChange={(event) => setDemo(event.target.value)}
                    className={`h-9 ${FIELD}`}
                  />
                  <button
                    type="submit"
                    disabled={busy || !demo || demo === e.demoAt}
                    className={GHOST}
                  >
                    {w.demo.save}
                  </button>
                  {e.demoAt ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        if (await send("PATCH", { demoAt: null })) setDemo("");
                      }}
                      className={`text-crisp-small font-medium text-crisp-muted underline underline-offset-4 hover:text-crisp-ink ${tint} ${ring}`}
                    >
                      {w.demo.clear}
                    </button>
                  ) : null}
                </form>
              </Step>

              <Step label={w.outcome.label}>
                {e.outcome ? (
                  <p className="flex flex-wrap items-center gap-3 text-crisp-ui text-crisp-ink">
                    <span className="inline-flex items-center gap-2">
                      <Check
                        aria-hidden
                        strokeWidth={2.5}
                        className="size-4 text-crisp-accent"
                      />
                      {w.outcome.since[e.outcome]}{" "}
                      {e.outcomeAt ? when(e.outcomeAt) : ""}
                    </span>
                    {e.outcome === "onboarding" ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => send("PATCH", { outcome: "live" })}
                        className={SOLID}
                      >
                        <Rocket aria-hidden className="size-4" />
                        {w.outcome.live}
                      </button>
                    ) : null}
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => send("PATCH", { outcome: null })}
                      className={`text-crisp-small font-medium text-crisp-muted underline underline-offset-4 hover:text-crisp-ink ${tint} ${ring}`}
                    >
                      {w.outcome.undo}
                    </button>
                  </p>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => send("PATCH", { outcome: "onboarding" })}
                      className={GHOST}
                    >
                      <Handshake aria-hidden className="size-4" />
                      {w.outcome.onboarding}
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => send("PATCH", { outcome: "lost" })}
                      className={`inline-flex h-9 items-center px-2 text-crisp-small font-medium text-crisp-muted hover:text-crisp-ink ${tint} ${ring}`}
                    >
                      {w.outcome.lost}
                    </button>
                  </div>
                )}
              </Step>

              <Step label={w.notes.label}>
                {e.notes.length ? (
                  <ul className="mb-4 flex flex-col gap-3">
                    {e.notes.map((n) => (
                      <li
                        key={n.t}
                        className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-crisp-panel bg-crisp-band px-4 py-3"
                      >
                        <span>
                          <span className="block text-crisp-ui leading-crisp-body whitespace-pre-wrap text-crisp-ink">
                            {n.text}
                          </span>
                          <span className="mt-1 block text-crisp-small text-crisp-muted tabular-nums">
                            {when(n.t)}
                          </span>
                        </span>
                        <button
                          type="button"
                          disabled={busy}
                          aria-label={w.notes.remove}
                          onClick={() => send("PATCH", { removeNote: n.t })}
                          className={`flex size-7 items-center justify-center rounded-full text-crisp-muted hover:bg-crisp-wash-strong hover:text-crisp-ink ${tint} ${ring}`}
                        >
                          <X aria-hidden className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <form
                  onSubmit={async (event) => {
                    event.preventDefault();
                    if (
                      note.trim() &&
                      (await send("PATCH", { note: note.trim() }))
                    )
                      setNote("");
                  }}
                >
                  <label htmlFor={noteId} className="sr-only">
                    {w.notes.field}
                  </label>
                  <textarea
                    id={noteId}
                    rows={3}
                    value={note}
                    maxLength={2000}
                    placeholder={w.notes.placeholder}
                    onChange={(event) => setNote(event.target.value)}
                    className={`block w-full py-2.5 leading-crisp-body placeholder:text-crisp-muted ${FIELD}`}
                  />
                  <button
                    type="submit"
                    disabled={busy || !note.trim()}
                    className={`mt-2 ${GHOST}`}
                  >
                    {w.notes.add}
                  </button>
                </form>
              </Step>
            </div>

            <p
              role="alert"
              className="min-h-5 pt-2 text-crisp-small text-crisp-outcome"
            >
              {problem}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {sure ? (
                <>
                  <span className="text-crisp-small text-crisp-ink">
                    {w.delete.sure}
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => send("DELETE")}
                    className={`inline-flex h-9 items-center gap-2 rounded-full bg-crisp-ink px-4 text-crisp-small font-medium text-crisp-ground disabled:opacity-50 ${ring}`}
                  >
                    <Trash2 aria-hidden className="size-4" />
                    {w.delete.yes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSure(false)}
                    className={GHOST}
                  >
                    {w.delete.no}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setSure(true)}
                  className={`inline-flex items-center gap-2 text-crisp-small font-medium text-crisp-muted hover:text-crisp-ink ${tint} ${ring}`}
                >
                  <Trash2 aria-hidden className="size-4" />
                  {w.delete.ask}
                </button>
              )}
            </div>
          </section>
        </div>
      </Fold>
    </li>
  );
};

export const Enquiries = ({
  enquiries,
}: {
  enquiries: readonly EnquiryView[];
}) => {
  const [filter, setFilter] = useState<"all" | Stage>("all");
  const [open, setOpen] = useState<string | null>(null);
  const shown =
    filter === "all"
      ? enquiries
      : enquiries.filter((e) => stageOf(e) === filter);
  const count = (f: "all" | Stage) =>
    f === "all"
      ? enquiries.length
      : enquiries.filter((e) => stageOf(e) === f).length;

  /* How many came from each place, most first. Enquiries from before the
     source was recorded are left out, not counted as "direct". */
  const tally = new Map<string, number>();
  for (const e of enquiries) {
    const name = sourceOf(e);
    if (name) tally.set(name, (tally.get(name) ?? 0) + 1);
  }
  const sources = [...tally].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  return (
    <div className="mt-10">
      {sources.length ? (
        <dl className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-crisp-small">
          <dt className="font-medium text-crisp-ink">{copy.source.totals}</dt>
          {sources.map(([name, n]) => (
            <dd key={name} className="inline-flex items-center gap-1.5 text-crisp-muted">
              {name}
              <span className="font-medium text-crisp-ink tabular-nums">{n}</span>
            </dd>
          ))}
        </dl>
      ) : null}
      <div
        role="group"
        aria-label={copy.filters.all}
        className="flex flex-wrap gap-2"
      >
        {(["all", ...STAGES] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-crisp-small font-medium ${tint} ${ring} ${
              filter === f
                ? "border-crisp-ink bg-crisp-ink text-crisp-ground"
                : "border-crisp-rule bg-crisp-surface text-crisp-ink hover:border-crisp-ink"
            }`}
          >
            {copy.filters[f]}
            <span
              className={`tabular-nums ${filter === f ? "text-crisp-ground/70" : "text-crisp-muted"}`}
            >
              {count(f)}
            </span>
          </button>
        ))}
      </div>

      {shown.length ? (
        <ul className="mt-5 flex flex-col gap-3">
          {shown.map((e) => (
            <Card
              key={e.id}
              e={e}
              open={open === e.id}
              toggle={() => setOpen((id) => (id === e.id ? null : e.id))}
            />
          ))}
        </ul>
      ) : (
        <p className="mt-5 rounded-crisp-card border border-crisp-rule bg-crisp-surface p-8 text-crisp-body text-crisp-muted">
          {copy.none}
        </p>
      )}
    </div>
  );
};
