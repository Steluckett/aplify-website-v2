/**
 * Copy for the pricing and getting started page (`/pricing`), first pass
 * 22 Dec 2026.
 *
 * Why one page (Stephen, 22 Dec 2026): "what do I need?" and "what does it
 * cost?" are the same question, and three numbers do not fill a page alone.
 * The price is the hero because that is what a link called "Pricing"
 * promises; the steps follow.
 *
 * The figures are Stephen's (22 Dec 2026): £1,500 setup and £500 a month
 * for Aplify; the talent pool adds £500 setup and £500 a month, and needs
 * Aplify (it shows Aplify's jobs on the candidate's dashboard, so Aplify has
 * to take the jobs in first; a client may use Aplify for that alone),
 * no minimum or maximum term, all plus VAT. This REVERSES the earlier rule
 * that the site gives no price or contract term. The FAQ answer and the Ask
 * Aplify knowledge carry the same figures: change all three together.
 *
 * Still held back, as everywhere: no go-live timescale, no ATS named. A
 * client needs no ATS (jobs can be added in Aplify). Where a client has no
 * site, say "we can build it for you" and nothing more: AudienceLink does
 * the building, but is not named on the site (Stephen, 22 Dec 2026). Outside WordPress is kept light until Mike says how it works.
 *
 * TO CONFIRM: what the setup fee covers and whether a group pays it once;
 * that everything bar the talent pool is in the £500; any notice period.
 */
import { unwidow } from "@/utils/text/no-widow";

export const pricingMeta = {
  title: "Pricing and getting started - Aplify",
  description:
    "What Aplify costs and what it takes to get it on your site: £1,500 setup, £500 a month, no minimum term. We do most of the setup.",
  path: "/pricing",
} as const;

export const pricingHero = unwidow({
  eyebrow: "Pricing and getting started",
  lead: "What it costs.",
  accent: "What it takes.",
  standfirst:
    "One setup fee, one monthly price and no minimum term. You give us your jobs and your brand, and we do most of the rest.",
  primary: "Book a demo",
} as const);

/* The page in three beats, under the hero: each is a way down to its
   section (Stephen, 22 Dec 2026: "choose what you want, we'll set it up,
   off you go"). */
export const pricingOverview = unwidow({
  label: "How it goes",
  beats: [
    { label: "Choose", title: "Pick what you want", text: "Aplify, with or without the talent pool.", href: "#pricing" },
    { label: "Set up", title: "We set it up", text: "Your feed, your form and your brand.", href: "#getting-started" },
    { label: "Go", title: "Off you go", text: "Invite your team. Stay as long as it works.", href: "#good-to-know" },
  ],
} as const);

/*
 * The price table. One plan and one add-on, so it is one table with a
 * switch, not two plans side by side: the switch adds the talent pool, the
 * monthly figure runs up and the pool's lines light. Figures are numbers
 * here so the total is worked out, not typed.
 */
export const pricingPlan = unwidow({
  eyebrow: "Pricing",
  heading: "One price. One add-on.",
  copy: "No tiers, no per-seat pricing and no minimum term.",
  monthly: 500,
  pool: 500,
  setup: 1500,
  poolSetup: 500,
  setupLabel: "Setup, once",
  name: "Aplify",
  nameWithPool: "Aplify and the talent pool",
  per: "a month, plus VAT",
  terms: [{ label: "Minimum term", value: "None" }],
  toggle: { label: "Add the talent pool", price: "+ £500 a month, + £500 setup" },
  cta: "Book a demo",
  includes: {
    label: "What you get",
    items: [
      "The job search, on your site",
      "Aplify Apply, the application people finish",
      "Your jobs sent to Google, AI search and the job boards",
      "Aplify Intelligence on every job",
      "Your dashboard, candidate emails and reports",
      "As many recruiter logins as you like",
    ],
  },
  poolIncludes: {
    label: "With the talent pool",
    items: [
      "A branded pool people choose to join",
      "Search for the person, not the keyword",
      "Job alerts and stories that keep people warm",
    ],
  },
  foot: "All prices plus VAT. The talent pool runs on the jobs in Aplify, so it needs an Aplify subscription. Add it at any time.",
} as const);

/** Whose job a step is. `either` is the one the client can do or hand over. */
export type StepWho = "you" | "us" | "either";
/** Which small drawing sits beside a step (`pricing/art.tsx`). */
export type StepArt = "feed" | "map" | "brief" | "form" | "brand" | "styled" | "site" | "admin" | "team";

export const pricingSteps = unwidow({
  eyebrow: "Getting started",
  heading: "Most of the work is ours.",
  copy: "What happens between saying yes and going live, and whose job each bit is.",
  who: { you: "You", us: "Aplify", either: "You or Aplify" },
  steps: [
    {
      who: "you",
      art: "feed",
      title: "Point us at your jobs",
      text: "A feed from your ATS, if you have one. If you don't, add jobs straight into Aplify.",
    },
    {
      who: "us",
      art: "map",
      title: "We map your feed",
      text: "Your fields are matched to Aplify's and checked against your real jobs.",
    },
    {
      who: "us",
      art: "brief",
      title: "We brief Aplify Intelligence",
      text: "It tidies each job where you ask it to, and writes the short and long descriptions to your instructions.",
    },
    {
      who: "us",
      art: "form",
      title: "We build your application form",
      text: "The form itself and the screening questions asked before it, set up for the jobs you hire for.",
    },
    {
      who: "you",
      art: "brand",
      title: "Send us your brand",
      text: "Logo, colours, fonts and a steer on tone of voice.",
    },
    {
      who: "us",
      art: "styled",
      title: "We style the lot",
      text: "The search, the application and your dashboard, in your brand.",
    },
    {
      who: "either",
      art: "site",
      title: "It goes on your site",
      text: "Install it yourself or leave it to us. How depends on what your site runs on, which is next.",
    },
    {
      who: "us",
      art: "admin",
      title: "We set up your admin",
      text: "One login that runs everything.",
    },
    {
      who: "you",
      art: "team",
      title: "Invite your team",
      text: "As many recruiters as you like.",
    },
  ] as readonly { who: StepWho; art: StepArt; title: string; text: string }[],
} as const);

/*
 * What the small drawings say. Sample data, invented: the feed address, the
 * field names, the brand and the people are nobody's. The brand's colours
 * are a made-up client's, so they are not Aplify tokens and are set inline.
 * The WordPress rows are a drawing of "a plugin and two settings", not the
 * plugin's real labels (to confirm with Mike).
 */
export const pricingArt = {
  feed: { url: "yourcompany.example/jobs.xml", or: "or", manual: "Add a job" },
  map: [
    { raw: "job_title", clean: "Title" },
    { raw: "salary_from", clean: "Pay" },
    { raw: "loc_code", clean: "Location" },
  ],
  brief: {
    by: "Aplify Intelligence",
    rows: [
      { label: "Tidy the job title", on: true },
      { label: "Write the short description", on: true },
      { label: "Write the long description", on: false },
    ],
    note: "Warm and plain. No jargon.",
  },
  form: {
    question: "Do you hold a full driving licence?",
    answers: ["Yes", "No"],
    fields: ["Name", "Phone", "CV"],
  },
  brand: {
    initial: "Y",
    font: "Aa",
    tone: "Warm, plain, direct",
    main: "#0e6e5c",
    deep: "#12302b",
    light: "#f3c14b",
  },
  styled: { search: "Jobs near you", job: "Support worker", meta: "Headingley · £13.10 an hour", apply: "Apply" },
  site: { address: "yourcompany.example/jobs", search: "Jobs near you" },
  admin: { initials: "HC", name: "Hannah Clarke", role: "Admin", check: "Two-factor sign-in" },
  team: {
    people: [
      { initials: "TR", name: "Tom Reilly" },
      { initials: "AK", name: "Aisha Khan" },
    ],
    role: "Recruiter",
    invite: "Invite a recruiter",
  },
  wordpress: {
    plugin: "Aplify",
    state: "Active",
    rows: [
      { label: "Connect to Aplify", value: "Connected" },
      { label: "Search page", value: "Created" },
    ],
  },
  none: { address: "your-new-site.example", page: "Your careers site", by: "Built for you" },
} as const;

export const pricingSite = unwidow({
  eyebrow: "Your site",
  heading: "Where it goes depends on what you've got.",
  copy: "It's the one step that changes from client to client. Pick yours.",
  label: "What your site runs on",
  options: [
    {
      id: "wordpress",
      label: "WordPress",
      title: "A plugin and two settings.",
      text: "Install the Aplify plugin and connect it. It creates its own pages for the search and for every job. Do it yourself or leave it to us.",
      cta: "",
    },
    {
      id: "other",
      label: "Other site",
      title: "It runs outside WordPress too.",
      text: "The full search and application can sit on other kinds of site. How depends on what yours is built on, so it starts with a quick conversation.",
      cta: "Talk to us",
    },
    {
      id: "none",
      label: "No site yet",
      title: "Then it needs somewhere to live.",
      text: "Aplify goes on a site, so it needs one. If you don't have a careers site or a landing page, we can build it for you.",
      cta: "Talk to us",
    },
  ],
} as const);

export const pricingSmall = unwidow({
  eyebrow: "Good to know",
  heading: "The small print is small.",
  copy: "The questions that usually come next.",
  rows: [
    { label: "Minimum term", value: "None" },
    { label: "Recruiter logins", value: "As many as you like" },
    { label: "Talent pool", value: "Add it any time" },
    { label: "Your ATS", value: "Stays. Or use none at all" },
    { label: "Candidate data", value: "Never stored on your website" },
  ],
  ask: "Ask Aplify",
  faq: { label: "Questions and answers", href: "/faq" },
} as const);

export const pricingClose = unwidow({
  line: "That's the whole price list.",
  muted: "Come and see what it buys.",
  cta: "Book a demo",
} as const);
