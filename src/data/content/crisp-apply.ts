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
 * - `applyChanges`, `applyForm` and `applyAts` are the deeper sections
 *   (15 Dec 2026, after Get found and Job search): a short paragraph on
 *   what goes wrong today, then ruled points, then one drawing. The
 *   "problem" paragraphs are written for the site from the Bible's facts;
 *   they are not the Bible's own words.
 * - Sample people are invented, on reserved example.* domains and Ofcom's
 *   drama phone range (§6.5).
 */
import { crispProof } from "@/data/content/crisp";
import { unwidow } from "@/utils/text/no-widow";

export const applyMeta = {
  title: "Aplify Apply - Reduce application drop-off",
  description:
    "Aplify Apply replaces the long ATS form with a short application on your own careers site or landing pages, built for phones. Brandon Trust's application drop-off rate fell from 85% to 30%.",
  path: "/aplify-apply",
} as const;

export const applyHero = unwidow({
  eyebrow: "Aplify Apply",
  lead: "No account. No redirect.",
  accent: "Just apply.",
  standfirst:
    "Aplify Apply sits behind every Apply button and replaces the long ATS form with a short application in your own branding, on the same page, built for phones.",
  primary: "Book a demo",
  /* The hero sets the two ways to apply side by side: length is the picture. */
  compare: {
    ats: {
      label: "The ATS way",
      steps: [
        "Create an account",
        "Choose a password",
        "Check your email to confirm",
        "Sent to a different web address",
        "Sign in again",
        "Twenty fields, most already on your CV",
        "Upload the CV you just retyped",
      ],
      foot: "On a phone, on a break. Most people leave.",
    },
    aplify: { label: "With Aplify Apply", foot: "Same page, same brand. Done." },
  },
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
  copy: "The application is where recruitment marketing either pays for itself or doesn't. Four things send people away.",
  tabsLabel: "What sends people away",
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
  id: "apply-questions",
  eyebrow: "Questions first",
  heading:
    "Questions first, so nobody fills in a form for a job they can't do.",
  problem:
    "On most forms the question that rules someone out comes last, if it is asked at all. They give twenty minutes to a job they could never have had, and your team reads an application it has to turn down.",
  points: [
    {
      lead: "A few questions, before anything else.",
      text: "Yes or no: right to work, a licence, the hours. They come before the form, not after it.",
    },
    {
      lead: "A kind no, early.",
      text: "Someone who isn't right finds out on a page that says so kindly, before they have filled anything in.",
    },
    {
      lead: "Your questions, for each job.",
      text: "Whatever the role really needs, asked once and in plain words.",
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
  },
} as const);

export const applyForm = unwidow({
  id: "apply-form",
  eyebrow: "Your form",
  heading: "The form is yours. We'd keep it short.",
  problem:
    "An ATS form asks everything it might ever need, of everyone, on day one. Most of it is already on the CV, and the rest can wait until you know you want to talk to them.",
  points: [
    {
      lead: "Build your own.",
      text: "Questions that only appear when they apply, follow-ups, your own fields and file uploads.",
    },
    {
      lead: "A CV from the phone.",
      text: "People add a CV or other files from wherever they are, checked for type and size.",
    },
    {
      lead: "Consent in the right place.",
      text: "Consent boxes and a link to your privacy notice sit on the form itself.",
    },
    {
      lead: "Your branding throughout.",
      text: "From the job search to the thank-you page, it looks like you.",
    },
  ],
  builder: {
    title: "Application form",
    job: "Delivery driver",
    fields: [
      { name: "Full name", kind: "Text" },
      { name: "Mobile number", kind: "Phone" },
      { name: "Do you hold a full driving licence?", kind: "Yes or no" },
      { name: "Which categories?", kind: "Follow-up", when: "Only if they answer yes" },
      { name: "Your CV", kind: "File" },
      { name: "Consent and privacy notice", kind: "Tick box" },
    ],
    foot: "Six fields. One only shows if it is needed.",
    label: "An application form being built: six fields, one of which only appears after a yes",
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
  id: "apply-lands",
  eyebrow: "Into your dashboard",
  heading: "Every application lands in your dashboard.",
  problem:
    "An application that arrives as an email, or waits in a queue nobody opens, is a person left waiting. And if you can't see which advert brought them, you can't tell which of your spend is working.",
  points: [
    {
      lead: "The whole application, in one list.",
      text: "The person, their CV and their answers, where your recruiters can work from them.",
    },
    {
      lead: "Every applicant carries its channel.",
      text: "The source that brought them is captured with the application.",
    },
    {
      lead: "Nobody left wondering.",
      text: "Candidates get an email in your branding when their status changes.",
    },
    {
      lead: "A way to stay in touch.",
      text: "Every application carries an invitation to join your talent pool.",
    },
    {
      lead: "Into your ATS too.",
      text: "Aplify is already integrated with major ATSs. If yours isn't one of them yet, it is on its way or we build it for you.",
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
  },
} as const);

export const applyChoice = unwidow({
  eyebrow: "Your choice",
  heading: "With it, your jobs get pages Google can read.",
  copy: "Aplify Apply is optional. The job search works on your site either way.",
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
