/**
 * Copy for the CRISP home page (branch `design/crisp-home`).
 *
 * Source of truth: the Aplify Bible (Claude Doc, 15 Dec 2026) and the
 * sitemap proposal (claude.ai/artifact/2hQZEQ5UKdJ77NiKxnGKAX). Lines in
 * quotes below are the Brand Playbook's own (page 8/9) or the product
 * tour's. Every figure and quote is from the approved list in
 * V2_HANDOVER §5 and is re-used from `site.ts` rather than retyped, so a
 * correction there carries through.
 */
/*
 * THREE COPY RULES (Stephen, 15 Dec 2026). They bind every CRISP page:
 *
 * 1. Aplify's own AI is "Aplify Intelligence", never "AI". ("AI search"
 *    stays: that names other people's tools, such as ChatGPT, not ours.)
 * 2. Applications land in the client's Aplify DASHBOARD. Never promise that
 *    they land in the ATS: that depends on an integration existing. An ATS
 *    connection is something Aplify does on request, and is worded that way.
 * 3. No ATS is named, anywhere. Not Eploy, not TribePad, not Workday. This
 *    replaces V2_HANDOVER §5/§6.3, which allowed Eploy by name.
 */
import { testimonials } from "@/data/content/site";
import { unwidow } from "@/utils/text/no-widow";

const quote = (name: string) => {
  const q = testimonials.quotes.find((t) => t.name === name);
  if (!q) throw new Error(`No approved quote from ${name}`);
  return q;
};

export const crispNav = unwidow({
  links: [
    /* Aplify Apply has its page. The other three still point at sections of
       Home until Job search, Get found and Platform are built. */
    { label: "Aplify Apply", href: "/aplify-apply" },
    { label: "Talent pool", href: "/talent-pool" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Proof", href: "/#proof" },
    { label: "Your setup", href: "/#ats" },
  ],
  cta: "Book a demo",
} as const);

export const crispHero = unwidow({
  /** The full sentence, for screen readers and the static fallback. */
  sentence: "You got them this far. Don't lose them at the job search, the job page or the apply form.",
  /* Restructured 15 Dec 2026 (Stephen): the typed word closes the headline,
     so nothing sits after it to be pushed around as it changes. */
  lead: "You got them this far.",
  stem: "Don't lose them",
  /** Travels with the typed word, so "at" never ends a line alone. */
  prefix: "at",
  /** The cycling word. The first is the one a still frame shows. */
  /* The three places people drop out, in the order they meet them
     (Stephen, 15 Dec 2026). */
  words: ["the job search", "the job page", "the apply form"],
  standfirst:
    "Aplify sits between your ATS and the people looking for your jobs: a job search that works like the apps on their phone, and an application they actually finish.",
  standfirstStrong: "No account. No redirect.",
  primary: "Book a demo",
  secondary: "See how it works",
  secondaryHref: "#how-it-works",
  device: {
    context: "Warehouse operative · Leeds",
    step: "Before you apply",
    /** Illustrative questions, from the product tour's demo. */
    questions: [
      { q: "Do you have the right to work in the UK?", a: "Yes" },
      { q: "Can you work night shifts?", a: "Yes" },
      { q: "Do you hold a full driving licence?", a: "Yes" },
    ],
    next: "Continue",
    last: "Add your CV",
    done: "Application sent",
    doneNote: "We've emailed you a copy.",
  },
} as const);

export const crispLogos = unwidow({
  /** Sector-neutral on purpose (Stephen, 15 Dec 2026): Aplify is for any
   *  organisation that hires at volume, not only care. */
  label: "Trusted by UK employers who hire at scale",
  /** Voyage Care and Caring Homes added on Stephen's say-so, 15 Dec 2026. */
  logos: [
    { name: "Brandon Trust", src: "/assets/case-studies/brandon-lockup.png", ratio: 642 / 311 },
    { name: "Cygnet Group", src: "/assets/case-studies/cygnet.svg", ratio: 220 / 88 },
    { name: "HC-One", src: "/assets/case-studies/hc-one-mark.svg", ratio: 165 / 59 },
    { name: "Voyage Care", src: "/assets/case-studies/voyage-care.png", ratio: 510 / 122 },
    { name: "Caring Homes", src: "/assets/case-studies/caring-homes-careers.png", ratio: 1072 / 425 },
  ],
} as const);

export const crispProblem = unwidow({
  eyebrow: "The problem",
  heading:
    "Most recruitment teams don't have a traffic problem. They have a completion problem.",
  body: "The money goes into adverts, job boards, social and the careers site. Then the candidate is handed to a system built for HR, and most of them leave.",
  chart: {
    title: "Brandon Trust · application drop-off rate",
    before: { value: 85, label: "ATS form" },
    after: { value: 30, label: "Aplify Apply" },
    note: "Same traffic, same jobs, same team.",
  },
} as const);

export const crispCompare = unwidow({
  eyebrow: "Where it goes wrong",
  heading: "Candidates don't compare ATSs. They compare experiences.",
  lead: "Every redirect is a moment to wonder whether this is still the right place. Most people find out on a phone, on a break.",
  left: {
    label: "The ATS way",
    window: "Your ATS · apply",
    flow: ["Account", "Password", "Email", "Form"],
    steps: [
      "Create an account",
      "Choose a password",
      "Check your email to confirm",
      "Sent to a different web address",
      "Twenty fields, most already on your CV",
    ],
    foot: "On a phone, on a break. Most people leave.",
    tags: [],
  },
  right: {
    label: "With Aplify Apply",
    window: "Your careers site · apply",
    flow: ["Questions", "Details", "CV", "Done"],
    steps: [
      "A few yes / no questions first",
      "Your details, on the same page",
      "Add your CV from your phone",
    ],
    foot: "Same page, same brand. Straight into your Aplify dashboard.",
    tags: ["No account", "No redirect", "Built for phones"],
  },
  statementMuted: "Nobody remembers which ATS you use.",
  statement: "They remember how applying felt.",
} as const);

export const crispHow = unwidow({
  eyebrow: "How it works",
  heading: "Keep the ATS. Lose the friction.",
  standfirst:
    "Aplify replaces nothing you already run. Jobs still start in your ATS, and every application lands in your Aplify dashboard.",
  tabs: [
    {
      label: "Get found",
      title: "Jobs come in and get cleaned up",
      short: "Tidied once, then sent to Google, AI search and the boards.",
      body: "Every job is collected from your ATS, tidied once by Aplify Intelligence (clearer titles, the pay up front, a pin on the map) and sent to Google for Jobs, AI search and the job boards. When it closes, it comes down everywhere.",
      rows: [
        { raw: "WHSE OP - Nights (Grade 2) REF 2231", clean: "Night warehouse operative" },
        { raw: "£25,500-£26,100 pa pro rata", clean: "£12.60 an hour" },
        { raw: "W.Yorks / LDS / Leeds North", clean: "Leeds · 2.1 miles" },
      ],
    },
    {
      label: "Job search",
      title: "People find a job near them",
      short: "Nearest first, with the travel time, on your own site.",
      body: "A job search on your own careers site and campaign pages: search by job and place, nearest first, and the travel time by car, bus or on foot.",
      rows: [
        { raw: "Night warehouse operative", clean: "12 min by car" },
        { raw: "Customer service adviser", clean: "18 min by bus" },
        { raw: "Support worker", clean: "25 min walk" },
      ],
    },
    {
      label: "Aplify Apply",
      title: "They apply, and it lands in your dashboard",
      short: "A short application, then straight into your dashboard.",
      body: "A short application on the same page, built for phones. Each one lands in your Aplify dashboard with the channel that brought them. If you want it in your ATS too, we connect the two on request.",
      rows: [
        { raw: "Application received", clean: "In your dashboard" },
        { raw: "Source", clean: "Facebook · Nights campaign" },
        { raw: "Status", clean: "Candidate emailed" },
      ],
    },
  ],
} as const);

export const crispProof = unwidow({
  eyebrow: "Brandon Trust",
  figureBefore: "85%",
  figureAfter: "30%",
  heading: "85% gave up on the ATS form. 30% with Aplify Apply.",
  label: "Application drop-off rate",
  second: { figure: "55%", label: "more applications submitted" },
  quote: quote("Louise Mitchell"),
  secondQuote: quote("Ben Hopwell"),
} as const);

export const crispAts = unwidow({
  eyebrow: "Works with what you run",
  heading: "Nothing replaced. Connected where you need it.",
  cards: [
    {
      label: "Applications",
      title: "Your ATS",
      body: "Keep it. Jobs come in from it, and applications land in your Aplify dashboard. If you want them in your ATS as well, we build that connection on request.",
    },
    {
      label: "Job search",
      title: "Your careers site",
      body: "The job search and the application sit on the site you already have, in your branding. On WordPress, two settings to go live.",
    },
    {
      label: "Security",
      title: "Your data",
      body: "No candidate data is stored on your website. Personal details are encrypted, and old applications are anonymised after 12 months.",
    },
  ],
} as const);

export const crispClose = unwidow({
  line: "How many people start your application",
  muted: "and never finish it?",
  cta: "Book a demo",
} as const);

export const crispFooter = unwidow({
  blurb: "The recruitment experience candidates actually finish.",
  columns: [
    {
      title: "Product",
      /* An entry gets an href when its page exists; the rest are plain text. */
      links: [
        { label: "Aplify Apply", href: "/aplify-apply" },
        { label: "Job search" },
        { label: "Get found" },
        { label: "Platform" },
        { label: "Talent pool", href: "/talent-pool" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Book a demo" },
        { label: "Privacy notice" },
        { label: "Cookies" },
        { label: "Terms" },
      ],
    },
  ],
  legal: "Aplify. All rights reserved.",
} as const);
