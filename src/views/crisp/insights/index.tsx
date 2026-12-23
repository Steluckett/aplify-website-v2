import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { enquiriesCopy, insights } from "@/data/content/crisp-insights";
import { OVERVIEW } from "@/data/knowledge/aplify-public";
import { KEEP_DAYS, readAskLog } from "@/lib/api/ask-log";
import {
  KEEP_DAYS as ENQUIRY_KEEP_DAYS,
  listEnquiries,
} from "@/lib/api/enquiries";
import {
  insightsConfigured,
  isSignedInToInsights,
  teamLockApplies,
} from "@/lib/api/insights-auth";

import { Container } from "../primitives";
import { Enquiries } from "./enquiries";
import { type EnquiryView, stageOf } from "./stage";
import { SignIn, SignOut } from "./sign-in";
import { summarise } from "./summary";

/**
 * The insights page (`/insights`), for the Aplify team, in two halves:
 * Enquiries (who has booked a demo, and what has been done about each;
 * 23 Dec 2026) and Ask Aplify (what people ask it). Behind one password (`lib/api/insights-auth`). It reads the
 * anonymous question list (`lib/api/ask-log`) on the server each time it
 * loads, so nothing about it reaches a browser that is not signed in.
 *
 * A working page, not a marketing one: no header, footer or motion. The
 * figures are one white panel split by hairlines, then each list is a
 * plain ruled table, in the site's own type and greys.
 */

const PANEL =
  "overflow-hidden rounded-crisp-card border border-crisp-rule bg-crisp-surface";
const LABEL =
  "text-crisp-label font-semibold tracking-crisp-label text-crisp-muted uppercase";
const TH = `${LABEL} px-5 py-3 text-left font-semibold`;
const TD = "px-5 py-3.5 align-top text-crisp-ui leading-crisp-body";

const when = (t: number) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/London",
  }).format(t);
const percent = (share: number) => `${Math.round(share * 100)}%`;

const Frame = ({ children }: { children: ReactNode }) => (
  <div className="crisp min-h-svh bg-crisp-band">
    <main className="py-12 md:py-16">
      <Container>
        <Image
          src="/aplify-dark.svg"
          alt="Aplify"
          width={96}
          height={24}
          className="h-6 w-auto"
        />
        {children}
      </Container>
    </main>
  </div>
);

/**
 * The way in: one white box in the middle of the grey, with the logo, what
 * the page is and the password (Stephen, 23 Dec 2026). Also shown, without
 * the form, when no password has been set.
 */
const Door = ({
  heading,
  copy,
  children,
}: {
  heading: string;
  copy: string;
  children?: ReactNode;
}) => (
  <div className="crisp">
    <div className="flex min-h-svh items-center justify-center bg-crisp-band p-crisp-margin">
      <main className="w-full max-w-md rounded-crisp-stage border border-crisp-rule bg-crisp-surface p-8 md:p-10">
        <Image
          src="/aplify-dark.svg"
          alt="Aplify"
          width={96}
          height={24}
          className="h-6 w-auto"
        />
        <h1 className="mt-10 text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">
          {heading}
        </h1>
        <p className="mt-3 text-crisp-body leading-crisp-body text-crisp-muted">
          {copy}
        </p>
        {children}
      </main>
    </div>
  </div>
);

const Block = ({
  heading,
  copy,
  children,
}: {
  heading: string;
  copy?: string;
  children: ReactNode;
}) => (
  <section className="mt-14">
    <h2 className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
      {heading}
    </h2>
    {copy ? (
      <p className="mt-2 max-w-crisp-measure-copy text-crisp-ui leading-crisp-body text-crisp-muted">
        {copy}
      </p>
    ) : null}
    <div className="mt-6">{children}</div>
  </section>
);

/** A small grey pill for a question Ask Aplify could not answer. */
const Missed = () => (
  <span className="ml-2 inline-block rounded-full bg-crisp-wash-strong px-2 py-0.5 text-crisp-label font-medium whitespace-nowrap text-crisp-ink">
    {insights.threads.missed}
  </span>
);

/** The page's two halves, as links: the server draws whichever is asked for. */
const Tabs = ({ at }: { at: "enquiries" | "ask" }) => (
  <nav
    aria-label={insights.tabs.label}
    className="mt-8 flex gap-2 border-b border-crisp-rule"
  >
    {(["enquiries", "ask"] as const).map((t) => (
      <Link
        key={t}
        href={
          t === "ask" ? `${insights.meta.path}?tab=ask` : insights.meta.path
        }
        aria-current={at === t ? "page" : undefined}
        className="-mb-px border-b-2 border-transparent px-1 pb-3 text-crisp-button font-medium text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action aria-[current=page]:border-crisp-accent aria-[current=page]:text-crisp-ink not-first:ml-6"
      >
        {insights.tabs[t]}
      </Link>
    ))}
  </nav>
);

/**
 * Enquiries (23 Dec 2026): everyone who has booked a demo, with what the
 * team has done about each. The figures are counted here on the server; the
 * list itself is a client component, because it is worked on.
 */
const EnquiriesTab = async () => {
  const { enquiries, connected, at } = await listEnquiries();
  /* The private token in an email's link never goes to the browser. */
  const rows: EnquiryView[] = enquiries.map(
    ({ token: _token, ...rest }) => rest,
  );
  const today = new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "short",
    timeZone: "Europe/London",
  }).format(at);
  const c = enquiriesCopy;
  const count = (stage: string) =>
    rows.filter((e) => stageOf(e) === stage).length;
  const stats = [
    { ...c.stats.fresh, figure: count("fresh") },
    {
      label: c.stats.booked.label,
      figure: count("booked"),
      note: c.stats.booked.note(
        rows.filter(
          (e) =>
            stageOf(e) === "booked" && (e.demoAt ?? "").slice(0, 10) >= today,
        ).length,
      ),
    },
    { ...c.stats.onboarding, figure: count("onboarding") },
    { ...c.stats.live, figure: count("live") },
  ];
  return (
    <Frame>
      <header className="mt-12 flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className={LABEL}>{c.eyebrow}</p>
          <h1 className="mt-3 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-ink">
            {c.heading}
          </h1>
          <p className="mt-4 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
            {c.intro}
          </p>
        </div>
        <SignOut label={insights.signOut} />
      </header>
      <Tabs at="enquiries" />

      {connected ? null : (
        <p className="mt-8 rounded-crisp-panel border border-crisp-rule bg-crisp-surface px-5 py-4 text-crisp-ui text-crisp-ink">
          {c.local}
        </p>
      )}

      {rows.length === 0 ? (
        <p className={`mt-10 ${PANEL} p-8 text-crisp-body text-crisp-muted`}>
          {c.empty}
        </p>
      ) : (
        <>
          <dl className={`mt-10 grid sm:grid-cols-2 lg:grid-cols-4 ${PANEL}`}>
            {stats.map((st) => (
              <div
                key={st.label}
                className="border-crisp-rule p-6 not-last:border-b sm:odd:border-r lg:border-b-0 lg:not-last:border-r md:p-8"
              >
                <dt className={LABEL}>{st.label}</dt>
                <dd className="mt-4 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-ink tabular-nums">
                  {st.figure}
                </dd>
                <dd className="mt-2 text-crisp-small leading-crisp-body text-crisp-muted">
                  {st.note}
                </dd>
              </div>
            ))}
          </dl>
          <Enquiries enquiries={rows} />
        </>
      )}

      <p className="mt-14 text-crisp-small text-crisp-muted">
        {c.kept(ENQUIRY_KEEP_DAYS)}
      </p>
    </Frame>
  );
};

/**
 * Puts another team-only page behind the same sign-in as Insights (the
 * creative library, 23 Dec 2026). One password and one cookie for both, so
 * signing in to either opens the other. Open on a machine running the site
 * by hand (`teamLockApplies`).
 */
export const TeamOnly = async ({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) => {
  if (!teamLockApplies()) return children;
  if (!insightsConfigured()) {
    return <Door heading={heading} copy={insights.shut} />;
  }
  if (!(await isSignedInToInsights())) {
    return (
      <Door heading={heading} copy={insights.signIn.copy}>
        <SignIn copy={insights.signIn} />
      </Door>
    );
  }
  return children;
};

export const CrispInsightsView = async ({ tab }: { tab?: string }) => {
  if (!insightsConfigured()) {
    return <Door heading={insights.signIn.heading} copy={insights.shut} />;
  }

  if (!(await isSignedInToInsights())) {
    return (
      <Door heading={insights.signIn.heading} copy={insights.signIn.copy}>
        <SignIn copy={insights.signIn} />
      </Door>
    );
  }

  if (tab !== "ask") return <EnquiriesTab />;

  const { entries: logged, connected, at } = await readAskLog();
  /* The "in a nutshell" question is asked by a button, not typed, and is no
     longer logged. This leaves out the ones logged before that, so they do
     not sit at the top of "Asked most" until they age out. */
  const plain = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const preset = plain(OVERVIEW.question);
  const entries = logged.filter((e) => plain(e.q) !== preset);
  const s = summarise(entries, at);
  const stats = [
    {
      ...insights.stats.total,
      figure: String(s.total),
      note: insights.stats.total.note(s.week, s.month),
    },
    {
      ...insights.stats.sittings,
      figure: String(s.sittings),
      note: insights.stats.sittings.note(s.perSitting.toFixed(1)),
    },
    {
      ...insights.stats.followed,
      figure: percent(s.followedShare),
      note: insights.stats.followed.note,
    },
    {
      ...insights.stats.missed,
      figure: percent(s.missedShare),
      note: insights.stats.missed.note(s.missed),
    },
  ];

  return (
    <Frame>
      <header className="mt-12 flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className={LABEL}>{insights.eyebrow}</p>
          <h1 className="mt-3 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-ink">
            {insights.heading}
          </h1>
          <p className="mt-4 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
            {insights.intro}
          </p>
        </div>
        <SignOut label={insights.signOut} />
      </header>
      <Tabs at="ask" />

      {connected ? null : (
        <p className="mt-8 rounded-crisp-panel border border-crisp-rule bg-crisp-surface px-5 py-4 text-crisp-ui text-crisp-ink">
          {insights.local}
        </p>
      )}

      {s.total === 0 ? (
        <p className={`mt-10 ${PANEL} p-8 text-crisp-body text-crisp-muted`}>
          {insights.empty}
        </p>
      ) : (
        <>
          <dl className={`mt-10 grid sm:grid-cols-2 lg:grid-cols-4 ${PANEL}`}>
            {stats.map((st) => (
              <div
                key={st.label}
                className="border-crisp-rule p-6 not-last:border-b sm:odd:border-r lg:border-b-0 lg:not-last:border-r md:p-8"
              >
                <dt className={LABEL}>{st.label}</dt>
                <dd className="mt-4 text-crisp-statement leading-crisp-display tracking-crisp-display text-crisp-ink tabular-nums">
                  {st.figure}
                </dd>
                <dd className="mt-2 text-crisp-small leading-crisp-body text-crisp-muted">
                  {st.note}
                </dd>
              </div>
            ))}
          </dl>

          <Block heading={insights.days.heading}>
            <div className={`${PANEL} p-6 md:p-8`}>
              <ol
                role="img"
                aria-label={insights.days.label}
                className="flex h-32 items-end gap-1"
              >
                {s.days.map((d) => (
                  <li
                    key={d.label}
                    title={`${d.label}: ${d.n}`}
                    className="flex h-full flex-1 items-end"
                  >
                    <i
                      className={`block w-full rounded-xs ${d.n ? "bg-crisp-accent" : "bg-crisp-wash-strong"}`}
                      style={{
                        height: d.n
                          ? `${Math.max(6, (d.n / s.busiest) * 100)}%`
                          : "2px",
                      }}
                    />
                  </li>
                ))}
              </ol>
              <p className="mt-3 flex justify-between text-crisp-small text-crisp-muted tabular-nums">
                <span>{s.days[0].label}</span>
                <span>{s.days[s.days.length - 1].label}</span>
              </p>
            </div>
          </Block>

          <Block heading={insights.top.heading} copy={insights.top.copy}>
            <div className={`${PANEL} overflow-x-auto`}>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-crisp-rule">
                    <th scope="col" className={TH}>
                      {insights.top.columns.question}
                    </th>
                    <th scope="col" className={`${TH} text-right`}>
                      {insights.top.columns.asked}
                    </th>
                    <th scope="col" className={`${TH} text-right`}>
                      {insights.top.columns.missed}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {s.top.map((t) => (
                    <tr
                      key={t.q + t.last}
                      className="not-last:border-b not-last:border-crisp-rule"
                    >
                      <td className={`${TD} text-crisp-ink`}>{t.q}</td>
                      <td
                        className={`${TD} text-right font-medium text-crisp-ink tabular-nums`}
                      >
                        {t.n}
                      </td>
                      <td
                        className={`${TD} text-right text-crisp-muted tabular-nums`}
                      >
                        {t.missed || ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>

          {s.unanswered.length ? (
            <Block
              heading={insights.unanswered.heading}
              copy={insights.unanswered.copy}
            >
              <ul className={PANEL}>
                {s.unanswered.map((e) => (
                  <li
                    key={`${e.t}${e.q}`}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-3.5 not-last:border-b not-last:border-crisp-rule"
                  >
                    <span className="text-crisp-ui leading-crisp-body text-crisp-ink">
                      {e.q}
                    </span>
                    <span className="text-crisp-small whitespace-nowrap text-crisp-muted tabular-nums">
                      {when(e.t)}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}

          {s.threads.length ? (
            <Block
              heading={insights.threads.heading}
              copy={insights.threads.copy}
            >
              <ul className="grid gap-4 lg:grid-cols-2">
                {s.threads.map((t) => (
                  <li key={t.start} className={`${PANEL} p-5 md:p-6`}>
                    <p className="text-crisp-small text-crisp-muted tabular-nums">
                      {when(t.start)}
                    </p>
                    <ol className="mt-3 flex flex-col gap-2.5">
                      {t.asked.map((a, i) => (
                        <li
                          key={`${i}${a.q}`}
                          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-crisp-ui leading-crisp-body text-crisp-ink"
                        >
                          <span className="text-crisp-muted tabular-nums">
                            {i + 1}
                          </span>
                          <span>
                            {a.q}
                            {a.c ? null : <Missed />}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}

          {s.pages.length ? (
            <Block heading={insights.pages.heading} copy={insights.pages.copy}>
              <ul className={PANEL}>
                {s.pages.map(([label, n]) => (
                  <li
                    key={label}
                    className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] items-center gap-5 px-5 py-3.5 not-last:border-b not-last:border-crisp-rule"
                  >
                    <span className="truncate text-crisp-ui text-crisp-ink">
                      {label}
                    </span>
                    <span
                      aria-hidden
                      className="h-2 overflow-hidden rounded-full bg-crisp-wash"
                    >
                      <i
                        className="block h-full rounded-full bg-crisp-accent"
                        style={{ width: `${(n / s.pages[0][1]) * 100}%` }}
                      />
                    </span>
                    <span className="text-crisp-ui font-medium text-crisp-ink tabular-nums">
                      {n}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}

          <Block heading={insights.recent.heading}>
            <div className={`${PANEL} overflow-x-auto`}>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-crisp-rule">
                    <th scope="col" className={TH}>
                      {insights.recent.columns.when}
                    </th>
                    <th scope="col" className={TH}>
                      {insights.recent.columns.question}
                    </th>
                    <th scope="col" className={TH}>
                      {insights.recent.columns.answer}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {s.recent.map((e) => (
                    <tr
                      key={`${e.t}${e.q}`}
                      className="not-last:border-b not-last:border-crisp-rule"
                    >
                      <td
                        className={`${TD} whitespace-nowrap text-crisp-muted tabular-nums`}
                      >
                        {when(e.t)}
                      </td>
                      <td className={`${TD} text-crisp-ink`}>{e.q}</td>
                      <td className={`${TD} text-crisp-muted`}>
                        {e.h}
                        {e.c ? null : <Missed />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>
        </>
      )}

      <p className="mt-14 text-crisp-small text-crisp-muted">
        {insights.kept(KEEP_DAYS)}
      </p>
    </Frame>
  );
};
