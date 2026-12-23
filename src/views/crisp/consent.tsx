"use client";

import { animated, useReducedMotion, useTransition } from "@react-spring/web";
import { Cookie } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { consentCopy as copy } from "@/data/content/crisp-consent";
import { publicEnv } from "@/env";
import { useConsent } from "@/hooks/use-consent";

/**
 * Google Analytics, and the question that has to come first (23 Dec 2026).
 *
 * NOTHING of Google's loads until a visitor says yes: no script, no cookie,
 * no request. Saying no, or saying nothing, leaves the site exactly as it
 * was. Changing a yes to a no switches the counting off for the rest of the
 * visit and removes Analytics' cookies. Without `NEXT_PUBLIC_GA_ID` none of
 * this exists and the site sets no cookies at all.
 *
 * The banner is a small box in a corner, not a wall across the page: a
 * screen-covering consent wall is the kind of form this site argues against,
 * and it would count against the page in search on a phone. It does not
 * take the keyboard's focus or lock the page.
 */

const GA_ID = publicEnv.NEXT_PUBLIC_GA_ID;
/** Pages that are not for visitors: the team's own, and the advert frames
 *  the export script photographs. */
const QUIET = ["/insights", "/creative"];

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const BUTTON = `inline-flex h-10 flex-1 items-center justify-center rounded-full border border-crisp-ink px-4 text-crisp-small font-medium text-crisp-ink hover:bg-crisp-ink hover:text-crisp-ground ${tint} ${ring}`;

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag } & Record<string, unknown>;

/** Loads Analytics once, the way Google's own snippet does. */
const start = (id: string) => {
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${id}`] = false;
  if (w.gtag) return;
  w.dataLayer = w.dataLayer ?? [];
  /* Google's snippet pushes the `arguments` object itself, not an array. */
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer?.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", id);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
};

/** Stops the counting for this visit and removes the cookies Analytics set. */
const stop = (id: string) => {
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${id}`] = true;
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !(name === "_ga" || name.startsWith("_ga_") || name === "_gid")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
};

export const Consent = () => {
  const pathname = usePathname();
  const reduced = useReducedMotion() ?? false;
  const { choice, asking, load, answer } = useConsent();
  const started = useRef(false);
  const quiet = QUIET.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    if (GA_ID) load();
  }, [load]);

  /* Act on the answer: start counting on a yes, stop on a later no. */
  useEffect(() => {
    if (!GA_ID || choice === undefined) return;
    if (choice === "yes" && !quiet) {
      start(GA_ID);
      started.current = true;
    } else if (choice === "no" && started.current) {
      stop(GA_ID);
    }
  }, [choice, quiet]);

  const show = Boolean(GA_ID) && asking && !quiet;
  const box = useTransition(show, {
    from: { opacity: 0, y: 16 },
    enter: { opacity: 1, y: 0 },
    leave: { opacity: 0, y: 16 },
    immediate: reduced,
    config: { tension: 260, friction: 28 },
  });

  return box((style, shown) =>
    shown ? (
      <animated.aside
        aria-label={copy.label}
        style={{ opacity: style.opacity, transform: style.y.to((y) => `translate3d(0,${y}px,0)`) }}
        className="crisp fixed inset-x-4 bottom-4 z-50 rounded-crisp-card border border-crisp-rule bg-crisp-surface p-5 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:w-full sm:max-w-sm sm:p-6"
      >
        <p className="text-crisp-body leading-crisp-title font-medium text-crisp-ink">{copy.heading}</p>
        <p className="mt-2 text-crisp-small leading-crisp-body text-crisp-muted">
          {copy.body}{" "}
          <Link href={copy.more.href} className={`font-medium text-crisp-ink underline decoration-crisp-rule underline-offset-4 hover:decoration-crisp-ink ${tint} ${ring}`}>
            {copy.more.label}
          </Link>
        </p>
        {/* Equal weight, refusal first: saying no is as easy as saying yes. */}
        <div className="mt-5 flex gap-2">
          <button type="button" onClick={() => answer("no")} className={BUTTON}>
            {copy.no}
          </button>
          <button type="button" onClick={() => answer("yes")} className={BUTTON}>
            {copy.yes}
          </button>
        </div>
      </animated.aside>
    ) : null,
  );
};

/** "Cookie choices": opens the banner again. Draws nothing when Analytics is off. */
export const ConsentLink = ({ className = "" }: { className?: string }) => {
  const ask = useConsent((s) => s.ask);
  if (!GA_ID) return null;
  return (
    <button type="button" onClick={ask} className={className}>
      <Cookie aria-hidden strokeWidth={1.5} className="size-4" />
      {copy.change}
    </button>
  );
};
