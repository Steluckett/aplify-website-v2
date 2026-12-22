/**
 * Copy for the Get found page (`/get-found`): jobs in from the ATS, cleaned
 * up once, and out to Google, AI search and the job boards. Headlines are
 * the sitemap's; the facts are the Aplify Bible's (read 15 Dec 2026). The
 * three copy rules at the top of `crisp.ts` apply: the clean-up is done by
 * "Aplify Intelligence"; "AI search" is other people's tools.
 *
 * Written for the redesigned page (15 Dec 2026): each section says ONE
 * thing, in a heading and at most a sentence. Keep it that short.
 *
 * - The clean-up guardrail is load-bearing (V2_HANDOVER §6.8, §6.10): it
 *   works on the advert's words, never its facts, and every value in the
 *   "after" here can be traced to its "before".
 * - No ranking promise for Google or AI search.
 * - No Google or assistant screen is copied (§6.4). Their marks are shown,
 *   on Stephen's say (15 Dec 2026); the panels are Aplify's own drawings.
 * - The Indeed apply link is being built, so it is not on the page.
 */
import { unwidow } from "@/utils/text/no-widow";

export const foundMeta = {
  title: "Get found - Google for Jobs, AI search and job board feeds",
  description:
    "Aplify collects every job from your ATS, cleans it up once, and sends it to Google for Jobs, AI search and the job boards, taking it down everywhere when it closes.",
  path: "/get-found",
} as const;

export const foundHero = unwidow({
  eyebrow: "Get found",
  /* Two rows (Stephen, 15 Dec 2026): the second, in blue, is the point. */
  lead: "Send Google a job,",
  accent: "not a database row.",
  standfirst: "Nobody has ever searched for \u201cREQ-48213 Support Wkr (Nights)\u201d. Every job is collected from your ATS, cleaned up once, and sent everywhere people look for work.",
  primary: "Book a demo",
  clean: {
    fromLabel: "From your ATS",
    toLabel: "On your site",
    /* Each pair: what the ATS sent, and what it becomes. Every value on the
       right can be traced to the left (§6.10). */
    pairs: [
      { field: "Title", raw: "WHSE OP - Nights (Grade 2) REF 2231", clean: "Night warehouse operative" },
      { field: "Pay", raw: "Hourly rate 13.40 GBP (nights)", clean: "£13.40 an hour" },
      { field: "Place", raw: "LDS11 / Holbeck / W.Yorks", clean: "Holbeck, Leeds" },
      { field: "Hours", raw: "4ON4OFF NIGHTS 12HR", clean: "Nights, four on, four off" },
    ],
    label: "One job, before and after Aplify Intelligence",
  },
} as const);

/**
 * The clean-up, shown. This drawing was the hero's until 15 Dec 2026, when
 * the four ways in took its place there (Stephen: get where the jobs go up
 * front). It now opens the second half of the page: how one job comes to be
 * good enough to send to all four.
 */
export const foundClean = unwidow({
  eyebrow: "Cleaned up once",
  heading: "One clean job, before it goes anywhere.",
  copy: "What your ATS sends was written for a database. Aplify Intelligence turns it into something a person would read.",
  /* The scene's own summary (Stephen, 18 Dec 2026): a real one runs to
     about 40 words, opens on the job title and says what the job asks for,
     so somebody knows what they are applying for. It does NOT repeat the
     pay or the place: the title and the pills beside it already say those.
     Everything in it is in the three readable lines of the description on
     the left. Written in parts, in order. */
  summary: [
    "Join us as a night warehouse operative.",
    "You'll pick and pack orders and load vehicles for next-day delivery.",
    "You'll need a counterbalance forklift licence,",
    "and some warehouse experience helps.",
    "Full training is given.",
  ],
  /* Three lines of the ATS's description left readable, so the duties and
     the requirements in the summary can be traced to them. */
  raw: [
    "DUTIES: PICK/PACK ORDERS, LOAD VEHICLES (NEXT DAY)",
    "ESSENTIAL: FLT LICENCE (COUNTERBALANCE)",
    "DESIRABLE: 6 MTHS WHSE EXP. FULL TRAINING GIVEN",
  ],
} as const);

export const foundGuard = unwidow({
  eyebrow: "Aplify Intelligence",
  heading: "Nobody ever applied for a bullet point.",
  /* "and never on people" came out (19 Dec 2026): in the talent pool it
     does read CVs, and says so. The whole story now has its own page. */
  copy: "Most adverts leave an ATS as a list of duties in capitals, written for the file, not for a person. So Aplify Intelligence rewrites each one to be found and read, in your tone of voice. It works on the advert's words, never its facts.",
  rules: ["Never adds a duty", "Never adds a benefit", "Never adds a requirement"],
  link: { label: "See everything Aplify Intelligence puts right", href: "/aplify-intelligence" },
} as const);

export const foundImport = unwidow({
  eyebrow: "Jobs come in on their own",
  heading: "When a job closes in the ATS, it comes down everywhere.",
  copy: "Aplify reads the feed your ATS already produces, every night. Nothing for your team to re-key.",
  report: {
    title: "Last night's import",
    rows: [
      { value: "12", label: "added" },
      { value: "5", label: "changed" },
      { value: "3", label: "removed" },
    ],
    foot: "The three removed jobs came down everywhere they were showing.",
    /* A few of last night's changes, as the import lists them. Invented. */
    changes: [
      { title: "Night warehouse operative", place: "Holbeck", state: "Added" },
      { title: "Support worker", place: "Headingley", state: "Changed" },
      { title: "Weekend driver", place: "Morley", state: "Removed" },
      { title: "Kitchen assistant", place: "Bramley", state: "Removed" },
    ],
    places: ["Your site", "Google", "Job boards"],
    gone: "Taken down",
    label:
      "Last night's import from the ATS feed: twelve jobs added, five changed and three removed, and the removed jobs taken down from the site, Google and the job boards",
  },
} as const);

/**
 * Where the clean job goes. This was one section with a switch; from 15 Dec
 * 2026 (Stephen) it is an index and four full sections, because the page has
 * the depth and each place deserves its space. Each of the four states the
 * PROBLEM first (why the job is not found today, and why the ATS alone does
 * not fix it) and only then what Aplify does. That is deliberate: these are
 * the sections where the fix means nothing until the problem is understood,
 * so they run longer than the one-sentence rule the rest of the page keeps.
 *
 * The platforms' own marks are shown beside each (`marks`, files in
 * `public/assets/marks/`), the way SonicJobs does, for trust. The panels
 * under them are Aplify's own drawings, not copies of anyone's screen.
 *
 * Facts are the Bible's Google for Jobs, AI search and job board modules
 * (read 15 Dec 2026). Still no ranking promise anywhere.
 */
export type MarkName = "google" | "bing" | "yahoo" | "duckduckgo" | "openai" | "gemini" | "perplexity";

export const foundOut = unwidow({
  eyebrow: "Where your jobs go",
  heading: "One clean job. Everywhere people look.",
  copy: "People look for work in four places now. Each wants something different from a job, and a raw ATS feed gives none of them what it needs.",
  channels: [
    { href: "#google-for-jobs", label: "Google for Jobs", line: "The jobs box above the results", marks: ["google"] },
    { href: "#organic-search", label: "SEO for your jobs", line: "The ordinary results underneath", marks: ["google", "bing", "yahoo", "duckduckgo"] },
    { href: "#ai-search", label: "AI search", line: "One answer, not a page of links", marks: ["openai", "gemini", "perplexity"] },
    { href: "#job-boards", label: "Job boards", line: "A feed for every board", marks: [] },
  ],
} as const);

export const foundGoogle = unwidow({
  id: "google-for-jobs",
  eyebrow: "Google for Jobs",
  marks: ["google"],
  heading: "Search Google for one of your jobs. Is it in the jobs box?",
  problem:
    "A lot of job searches start in the jobs box. Yours might be in it, but through a job board, with the board's apply journey attached. Or they're there with the wrong employer, no pay and a date that's already passed, under somebody else's fuller listing. We've been in that seat. It stings.",
  points: [
    {
      lead: "A page for every job.",
      text: "Each job gets its own page on your site, labelled the way Google asks. Google sees the whole job, not an empty shell.",
    },
    {
      lead: "Your name on the listing.",
      text: "The job stays on your site, in your branding, and Apply goes to your own form. That's why this comes with Aplify Apply.",
    },
    {
      lead: "Closed means closed.",
      text: "When a job closes, its page says so and Google takes it down. Nobody gets sent to a dead advert.",
    },
  ],
  check: {
    title: "What Google reads on a job page",
    before: "Inside the ATS",
    after: "With Aplify",
    rows: [
      { field: "Job title", before: "WHSE OP - Nights (Grade 2)", after: "Night warehouse operative" },
      { field: "Employer", before: "Often wrong", after: "Your company" },
      { field: "Pay", before: "Missing", after: "£13.40 an hour" },
      { field: "Place", before: "LDS11", after: "Holbeck, Leeds" },
      { field: "Closing date", before: "Out of date", after: "Kept current" },
      { field: "Apply", before: "On the ATS", after: "On your own site" },
    ],
    foot: "Labelled for Google for Jobs",
    label: "The facts Google reads on a job page, inside the ATS and with Aplify",
  },
} as const);

/**
 * What goes wrong in the jobs box, as three things a buyer can check for
 * themselves (Stephen, 15 Dec 2026: show the problem, and what it means for
 * the client). Sources and limits:
 * - Via a job board: the Bible's Indeed module says a board usually takes
 *   its jobs straight from the ATS, so its Apply leads to the same long
 *   form. That Google then shows the board's copy is ours to stand behind;
 *   it has been seen (the tracker's Cygnet check, 10 Dec) but not measured.
 * - A fuller listing above yours: NO ranking claim. The copy says what the
 *   other listing shows and that Google has more to match a search with.
 *   It never says missing facts are why it ranks lower. Lee to confirm.
 * - Closed jobs still listed: the Bible's Google for Jobs problem, verbatim
 *   in substance.
 * The listings are Aplify's own drawing, not Google's screen; the other
 * employer and its pay are invented.
 */
export const foundSeen = unwidow({
  id: "google-seen",
  eyebrow: "What you might find",
  marks: ["google"],
  heading: "Search for one of your own jobs. Which of these do you see?",
  items: [
    {
      lead: "Someone else's job sits above yours.",
      text: "Their listing shows the pay, the hours and a full address. Google has more to work with.",
    },
    {
      lead: "Yours is there, but through a job board.",
      text: "Google shows where it got the job. When that's a board, the apply goes to the board, and usually on to the same long ATS form. You're found, then you lose them.",
    },
    {
      lead: "A job you closed is still listed.",
      text: "Nobody told Google it had gone. Somebody clicks through and lands on a dead end with your name on it.",
    },
  ],
  cost: "Each one is a person who wanted your job and went somewhere else.",
  results: {
    title: "Jobs",
    query: "night warehouse operative leeds",
    listings: [
      {
        title: "Night warehouse operative",
        who: "Another employer",
        via: "On their own site",
        chips: ["£13.90 an hour", "Full time", "Leeds LS11"],
        state: "good",
      },
      {
        title: "WHSE OP - Nights (Grade 2)",
        who: "Your company",
        via: "via a job board",
        chips: ["No pay shown"],
        state: "weak",
      },
      {
        title: "Night warehouse operative",
        who: "Your company",
        via: "Posted over 30 days ago",
        chips: ["Closed last month"],
        state: "dead",
      },
    ],
    label: "Three listings for one search: another employer's full listing, yours through a job board, and a job that has closed",
  },
} as const);

export const foundOrganic = unwidow({
  id: "organic-search",
  eyebrow: "SEO for your jobs",
  /* Organic search is every search engine, not two (Stephen, 22 Dec 2026):
     the marks and the wording both say so. */
  marks: ["google", "bing", "yahoo", "duckduckgo"],
  heading: "The ordinary results still count.",
  problem:
    "Most ATS job pages sit on the ATS's address, not yours, and only assemble themselves after the page loads. Both are bad news for SEO. A search engine turns up, knocks, and the job hasn't loaded. Any visit it does get goes to someone else's website.",
  points: [
    {
      lead: "Every job on your own site.",
      text: "A page of its own for each job, on your site, at an address people and search engines can read.",
    },
    {
      lead: "The whole job is in the page.",
      text: "The title, pay and place are already in the page when a search engine arrives. Nothing waits on a script.",
    },
    {
      lead: "A map that stays current.",
      text: "New jobs join your sitemap, closed ones leave it. Search engines aren't sent to jobs that have gone.",
    },
  ],
  page: {
    address: "careers.example.co.uk/jobs/night-warehouse-operative",
    title: "Night warehouse operative",
    facts: ["£13.40 an hour", "Holbeck, Leeds", "Nights, four on, four off"],
    apply: "Apply now",
    mapTitle: "Your sitemap",
    map: [
      { path: "/jobs/night-warehouse-operative", state: "Added" },
      { path: "/jobs/support-worker-leeds", state: "Current" },
      { path: "/jobs/weekend-driver", state: "Removed" },
    ],
    label: "A job page on your own careers site, and the sitemap that lists it",
  },
} as const);

export const foundAi = unwidow({
  id: "ai-search",
  eyebrow: "AI search",
  marks: ["openai", "gemini", "perplexity"],
  heading: "If someone asks ChatGPT for jobs like yours nearby, do you come up?",
  problem:
    "More people now ask an assistant instead of typing a search. No page of results to work your way up, no page two to hide on. One answer, and a job is either in it or it isn't.",
  routes: [
    { label: "Traditional search", marks: ["google", "bing"], steps: ["Search", "Results", "Website"] },
    { label: "AI search", marks: ["openai", "gemini", "perplexity"], steps: ["Question", "Answer"] },
  ],
  statement: "An assistant can only recommend",
  statementAccent: "what it can read.",
  ask: {
    askLabel: "Somebody asks",
    question: "Night warehouse jobs near Holbeck that pay over £13 an hour?",
    readLabel: "What an assistant can read on your job page",
    title: "Night warehouse operative",
    facts: [
      { label: "Pay", value: "£13.40 an hour" },
      { label: "Place", value: "Holbeck, Leeds" },
      { label: "Hours", value: "Nights, four on, four off" },
      { label: "Status", value: "Open" },
    ],
    /* The drawing is a chat of Aplify's own design with the assistants'
       marks on it, not a copy of anyone's screen. It shows an answer, so it
       says underneath that nobody can promise one. */
    chatTitle: "An AI assistant",
    thinking: "Reading job pages",
    answer: "Here is one that fits, taken from the employer's own job page.",
    source: "careers.example.co.uk",
    input: "Ask anything",
    note: "Nobody can promise the answer.",
    label: "A question somebody might ask an assistant, and the facts it can read on an Aplify job page",
  },
  points: [
    {
      lead: "The same groundwork as Google.",
      text: "Every job page carries its facts in a form machines can read. No separate feed to keep up.",
    },
    {
      lead: "Facts worth quoting.",
      text: "A plain title, real pay, an exact place and the hours. Aplify Intelligence tidies them once, for every job.",
    },
    {
      lead: "No promises.",
      text: "Nobody can promise you the answer. Clear, current facts make a job easier to recommend, and closed jobs come down.",
    },
  ],
} as const);

export const foundBoards = unwidow({
  id: "job-boards",
  eyebrow: "Job boards",
  heading: "Once a feed is clean, it's an asset.",
  problem:
    "Most job boards take your jobs as a feed, each laid out its own way. Send the raw ATS feed and every job board shows the same codes, the same missing pay and jobs that closed last week. A perfectly good job, looking like a typo.",
  points: [
    {
      lead: "A feed for each board.",
      text: "Cleaned-up jobs go out as a ready-made feed for every job board you use, in the shape each one asks for.",
    },
    {
      lead: "The apply comes back to you.",
      text: "Most job boards send people back to the ATS: a sign-up wall, and the same drop-off. On a paid listing, that's budget you watch leave. With Aplify Apply the link leads to your own short form.",
    },
    {
      lead: "You see what each board sent.",
      text: "Aplify records where each person first came from, all the way through to the application.",
    },
  ],
  feed: {
    source: "Your clean jobs",
    count: "One list, kept current",
    /* Example UK job boards (Stephen, 18 Dec 2026), shown as their own
       logos. `logo` is the path of the artwork under `public/`.
       Indeed and Reed are their own artwork, from Wikimedia Commons (18 Dec
       2026); Totaljobs and CV-Library are files Stephen supplied the same
       day, cropped and resized. Still to confirm: that Aplify sends a feed
       to each of these. */
    boards: [
      { name: "Indeed", logo: "/assets/boards/indeed.svg" },
      { name: "Totaljobs", logo: "/assets/boards/totaljobs.png" },
      { name: "Reed", logo: "/assets/boards/reed.svg" },
      { name: "CV-Library", logo: "/assets/boards/cv-library.jpg" },
    ],
    feedLabel: "Its own feed",
    state: "Feed up to date",
    back: "Every apply link returns to your own form",
    label: "One clean list of jobs, sent as a separate feed to each of four job boards, with every apply link returning to your own form",
  },
} as const);

export const foundClose = unwidow({
  line: "Good recruitment marketing gets people to your careers site.",
  muted: "Great recruitment experiences get them to Apply.",
  cta: "Book a demo",
} as const);
