/**
 * Where a visitor came from (23 Dec 2026): the site that sent them and any
 * campaign tags on the address they landed on. It is noted once, when they
 * arrive, and goes nowhere unless they send the Book a demo form, when it
 * is kept with their enquiry so the team can see which searches, assistants
 * and campaigns bring people in.
 *
 * - Nothing is sent or recorded for a visitor who does not send the form.
 * - It is held in the tab's own session storage, not a cookie, and the
 *   browser empties that when the tab is closed. The cookies page says so
 *   (`crisp-legal.ts`): change it there if this changes.
 * - Only the referring site's host and path are kept, never its query
 *   string, which on some sites carries what a person typed.
 * - It is the FIRST arrival in the tab: somebody who finds the site through
 *   a search and books a demo three pages later still counts as the search.
 *
 * This file is shared by the browser (noting and reading), the form's
 * route (checking and storing) and Insights (naming the source).
 */
export interface Arrival {
  /** Host and path of the page that linked here; empty when there was none. */
  referrer: string;
  /** The path they landed on. */
  landing: string;
  /** `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`. */
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
}

const KEY = "aplify-arrival";
/** The longest any one value may be, here and in the route's own check. */
export const ARRIVAL_MAX = 200;

const clip = (text: string | null) => (text ?? "").trim().slice(0, ARRIVAL_MAX);

/** The referring page without its query string; empty for this site itself. */
const cleanReferrer = (raw: string, own: string) => {
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.host === own) return "";
    return clip(`${url.host}${url.pathname === "/" ? "" : url.pathname}`);
  } catch {
    return "";
  }
};

/** Notes the arrival, once for the tab. Safe to call on every page. */
export const noteArrival = () => {
  try {
    if (window.sessionStorage.getItem(KEY)) return;
    const tags = new URLSearchParams(window.location.search);
    const arrival: Arrival = {
      referrer: cleanReferrer(document.referrer, window.location.host),
      landing: clip(window.location.pathname),
      source: clip(tags.get("utm_source")),
      medium: clip(tags.get("utm_medium")),
      campaign: clip(tags.get("utm_campaign")),
      term: clip(tags.get("utm_term")),
      content: clip(tags.get("utm_content")),
    };
    window.sessionStorage.setItem(KEY, JSON.stringify(arrival));
  } catch {
    /* Storage is switched off: the enquiry simply has no source. */
  }
};

/** What was noted on arrival, for the form to send. */
export const readArrival = (): Arrival | null => {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return null;
    const a = JSON.parse(raw) as Partial<Record<keyof Arrival, unknown>>;
    const text = (v: unknown) => clip(typeof v === "string" ? v : "");
    return {
      referrer: text(a.referrer),
      landing: text(a.landing),
      source: text(a.source),
      medium: text(a.medium),
      campaign: text(a.campaign),
      term: text(a.term),
      content: text(a.content),
    };
  } catch {
    return null;
  }
};

/**
 * Names people would use for the places visitors come from. Checked in
 * order, so an assistant on a search company's own domain is named before
 * the search engine is. The last four are the clients whose careers sites
 * link here from their footers.
 */
const NAMES: readonly (readonly [RegExp, string])[] = [
  [/gemini\.google|bard\.google/, "Gemini"],
  [/chatgpt|openai/, "ChatGPT"],
  [/perplexity/, "Perplexity"],
  [/copilot/, "Copilot"],
  [/claude\.ai|anthropic/, "Claude"],
  [/bing\./, "Bing"],
  [/google/, "Google"],
  [/duckduckgo/, "DuckDuckGo"],
  [/yahoo/, "Yahoo"],
  [/linkedin|lnkd\.in/, "LinkedIn"],
  [/facebook|fb\.com|fb\.me/, "Facebook"],
  [/instagram/, "Instagram"],
  [/(^|\.)t\.co$|twitter|(^|\.)x\.com/, "X"],
  [/youtube|youtu\.be/, "YouTube"],
  [/brandontrust/, "Brandon Trust's site"],
  [/cygnet/, "Cygnet's site"],
  [/caringhomes/, "Caring Homes' site"],
  [/voyagecare/, "Voyage Care's site"],
];

const named = (text: string) => {
  const t = text.toLowerCase();
  return NAMES.find(([pattern]) => pattern.test(t))?.[1];
};

const PAID = /^(cpc|ppc|paid|paidsearch|paid[-_ ]?social|display|ads?)$/i;

/**
 * One short name for where an enquiry came from: a campaign's own source
 * first (it was put there on purpose), then the referring site, then
 * "direct". `undefined` when nothing was recorded at all, which is every
 * enquiry from before this existed.
 */
export const sourceName = (
  a: Arrival | undefined,
  words: { direct: string; paid: string },
): string | undefined => {
  if (!a) return undefined;
  if (a.source) {
    const name = named(a.source) ?? a.source;
    return PAID.test(a.medium) ? `${name} (${words.paid})` : name;
  }
  if (a.referrer) {
    const host = a.referrer.split("/")[0] ?? "";
    return named(host) ?? host.replace(/^www\./, "");
  }
  return words.direct;
};
