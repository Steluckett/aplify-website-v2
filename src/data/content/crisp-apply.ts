/**
 * Copy for the Aplify Apply page (`/aplify-apply`), the second page of the
 * CRISP sitemap (claude.ai/artifact/2hQZEQ5UKdJ77NiKxnGKAX).
 *
 * Source of truth: the Aplify Bible's "Module: Aplify Apply" (read
 * 15 Dec 2026). Headlines are the sitemap's drafts. Every figure and quote
 * is from V2_HANDOVER §5 and is re-used from `crisp.ts` / `site.ts`, never
 * retyped.
 *
 * CLAIMS AUDIT, read before editing:
 * - 85 → 30 is always worded "application drop-off rate" (§5).
 * - The cost example is the Bible's own ("£1,500 a month of social bringing
 *   300 people to Apply: about £33 … about £7. Worked from the Brandon Trust
 *   drop-off"). 45 and 210 are that arithmetic (300 × 15%, 300 × 70%), and
 *   it is labelled as an example wherever it shows.
 * - No ATS is named, and applications land in the DASHBOARD, not the ATS;
 *   an ATS connection is on request. Aplify's own AI is "Aplify
 *   Intelligence". See the three rules at the top of `crisp.ts`.
 * - Never "one-click apply": that is a planned talent pool feature.
 * - No ATS screen is drawn (§6.4). The record is Aplify's own dashboard.
 * - Sample people are invented, on reserved example.* domains and Ofcom's
 *   drama phone range (§6.5).
 */
import { crispProof } from "@/data/content/crisp";
import { unwidow } from "@/utils/text/no-widow";

export const applyMeta = {
  title: "Aplify Apply - Reduce application drop-off",
  description:
    "Aplify Apply replaces the long ATS form with a short application on your own careers site, built for phones. Brandon Trust's application drop-off rate fell from 85% to 30%.",
  path: "/aplify-apply",
} as const;

export const applyHero = unwidow({
  eyebrow: "Aplify Apply",
  lead: "No account. No redirect.",
  accent: "Just apply.",
  standfirst:
    "Aplify Apply sits behind every Apply button and replaces the long ATS form with a short application in your own branding, on the same page, built for phones.",
  primary: "Book a demo",
  secondary: "See what changes",
  secondaryHref: "#changes",
  device: {
    context: "Night warehouse operative · Leeds",
    steps: ["Questions", "Details", "CV", "Done"],
    questions: [
      { q: "Do you have the right to work in the UK?", a: "Yes" },
      { q: "Can you work night shifts?", a: "Yes" },
      { q: "Do you hold a full driving licence?", a: "Yes" },
    ],
    details: [
      { label: "Name", value: "Sam Taylor" },
      { label: "Email", value: "sam.taylor@example.org" },
      { label: "Phone", value: "07700 900123" },
    ],
    cv: {
      prompt: "Add your CV",
      hint: "From your phone or your files",
      file: "Sam-Taylor-CV.pdf",
      added: "Added",
    },
    next: "Continue",
    send: "Send application",
    done: "Thanks for applying",
    doneNote: "We've emailed you a copy.",
  },
} as const);

export const applyReasons = unwidow({
  eyebrow: "Why people give up",
  heading:
    "Nobody has ever thanked you for making them create another password.",
  lead: "The application is where recruitment marketing either pays for itself or doesn't. Four things send people away.",
  cards: [
    {
      kind: "account",
      label: "The account",
      title: "A registration wall first",
      body: "An account and a password before a single question about the job, then an email to confirm it.",
    },
    {
      kind: "redirect",
      label: "The redirect",
      title: "A different web address",
      body: "The careers site hands over to another system in someone else's branding, and people wonder if they are still in the right place.",
    },
    {
      kind: "form",
      label: "The form",
      title: "Twenty fields, most on the CV",
      body: "Page after page of dates and history that are already on the CV they uploaded two screens ago.",
    },
    {
      kind: "phone",
      label: "The phone",
      title: "On a phone, on a break",
      body: "A form built for a desk, opened on a phone. People leave, and you have paid for every one of those clicks.",
    },
  ],
  /** Words inside the four small drawings. */
  art: {
    email: "Email address",
    password: "Create a password",
    rule: "8 or more characters, one symbol",
    from: "careers.example.co.uk",
    to: "apply.example.net/login",
    counter: "Field 6 of 20",
    desk: "Built for a desk",
  },
} as const);

export const applyChanges = unwidow({
  eyebrow: "What changes",
  heading:
    "Questions first, so nobody fills in a form for a job they can't do.",
  items: [
    {
      lead: "Questions first.",
      text: "A few yes or no questions (right to work, licence, hours) come before the form.",
    },
    {
      lead: "As long as it needs to be.",
      text: "You build your own form. We recommend short, with longer details collected later.",
    },
    {
      lead: "A CV from the phone.",
      text: "People add a CV or other files where they are, checked for type and size.",
    },
    {
      lead: "Consent and privacy.",
      text: "Consent boxes and a link to your privacy notice sit on the form.",
    },
    {
      lead: "Your branding throughout.",
      text: "From the job search to the thank-you page, it looks like you.",
    },
  ],
  scene: {
    window: "Your careers site · apply",
    context: "Delivery driver · Bristol",
    question: "Do you hold a full driving licence?",
    answer: "No",
    title: "This one isn't the right fit",
    body: "This job needs a full driving licence. Thank you for telling us before you filled anything in.",
    foot: "They find out here, kindly and early.",
    caption: "Illustrative example.",
  },
} as const);

export const applyProof = unwidow({
  eyebrow: crispProof.eyebrow,
  heading:
    "Application drop-off rate: 85% on the ATS form, 30% with Aplify Apply.",
  label: crispProof.label,
  before: 85,
  after: 30,
  second: { value: 55, label: crispProof.second.label },
  quote: crispProof.quote,
  cost: {
    label: "An example, not a client result",
    setup: "£1,500 a month of social brings 300 people to Apply.",
    people: 300,
    rows: [
      { name: "Through the ATS form", finish: 45, cost: "About £33", tone: "muted" },
      { name: "Through Aplify Apply", finish: 210, cost: "About £7", tone: "outcome" },
    ],
    finishLabel: "finish",
    costLabel: "an application",
    note: "Worked from Brandon Trust's application drop-off rate. Your own figures will differ.",
  },
} as const);

export const applyAts = unwidow({
  eyebrow: "Into your dashboard",
  heading: "Every application lands in your dashboard.",
  lead: "The person, their CV and their answers arrive in your Aplify dashboard, in one list your recruiters can work from.",
  items: [
    {
      lead: "Every applicant carries its channel.",
      text: "The source that brought them is captured with the application.",
    },
    {
      lead: "Nobody left wondering.",
      text: "Candidates get an email in your branding when their status changes.",
    },
    {
      lead: "Your ATS, on request.",
      text: "If you want applications in your ATS as well, we connect the two.",
    },
  ],
  record: {
    title: "Application",
    job: "Night warehouse operative · Leeds",
    person: "Sam Taylor",
    steps: [
      { name: "Applied on your careers site", detail: "CV and answers" },
      { name: "In your dashboard", detail: "With the source that brought them" },
      { name: "Status changed by your team", detail: "Moved to interview" },
      { name: "Candidate emailed", detail: "In your branding" },
    ],
    sourceLabel: "Source",
    source: "Facebook · Nights campaign",
    caption: "Illustrative example.",
  },
} as const);

export const applyChoice = unwidow({
  eyebrow: "Your choice",
  heading: "With it, your jobs get pages Google can read.",
  lead: "Aplify Apply is optional. The job search works on your site either way.",
  columns: [
    {
      label: "With Aplify Apply",
      tone: "outcome",
      points: [
        "Every job gets its own page on your site",
        "Google for Jobs and AI search can read those pages",
        "People apply on the page they are already on",
      ],
    },
    {
      label: "Without it",
      tone: "muted",
      points: [
        "The job search still works on your site",
        "Find out more goes to the job's page on your ATS",
        "People apply there, on the ATS form",
      ],
    },
  ],
} as const);

export const applyClose = unwidow({
  line: "How many people start your application and never finish it?",
  muted: "Let's find out on your own jobs.",
  cta: "Book a demo",
} as const);
