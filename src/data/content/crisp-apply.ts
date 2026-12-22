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
    "A short application on your own careers site, built for phones, in place of the long ATS form. Brandon Trust's drop-off rate fell from 85% to 30%.",
  path: "/aplify-apply",
} as const;

export const applyHero = unwidow({
  eyebrow: "Aplify Apply",
  lead: "No account. No redirect.",
  accent: "Just apply.",
  standfirst:
    "Nobody ever said \u201cI\u2019d love to create an account first.\u201d Aplify Apply sits behind every Apply button and swaps the long ATS form for a short one, on the same site, in your branding.",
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
  copy: "This is where all that recruitment marketing pays off, or doesn't. We've watched too many good campaigns die here. Four things send people away.",
  tabsLabel: "What sends people away",
  cards: [
    {
      kind: "account",
      label: "The account",
      title: "A registration wall first",
      body: "An account and a password before one question about the job. Then an email to confirm it. Most people just wanted to apply.",
    },
    {
      kind: "redirect",
      label: "The redirect",
      title: "A different web address",
      body: "Your careers site hands them to another system, in someone else's branding. Cue wondering if they're still in the right place.",
    },
    {
      kind: "form",
      label: "The form",
      title: "Twenty fields, most on the CV",
      body: "Page after page of dates and history. All of it already on the CV they uploaded two screens ago.",
    },
    {
      kind: "phone",
      label: "The phone",
      title: "On a phone, on a break",
      body: "A form built for a desk, opened on a phone. People leave, and you've paid for every one of those clicks.",
    },
  ],
  /** Words inside the four scenes. Generic form furniture, never a named product's screen. */
  art: {
    label: "What sends people away, played out",
    /* The account */
    create: "Create an account to apply",
    email: "Email address",
    typedEmail: "sam.taylor@example.com",
    password: "Create a password",
    again: "Confirm your password",
    rules: ["8 or more characters", "One capital letter", "One number", "One symbol"],
    error: "Needs one symbol",
    robot: "I am not a robot",
    terms: "I accept the terms of use",
    register: "Create account",
    stepsLabel: "Before the first question",
    steps: ["Email", "Password", "Password again", "Robot check", "Terms", "Confirm email"],
    confirm: "Check your email to confirm your account",
    then: "Then the application can start.",
    /* The redirect */
    site: "Your careers site",
    job: "Night warehouse operative",
    place: "Holbeck, Leeds",
    apply: "Apply now",
    from: "careers.example.co.uk",
    to: "apply.example.net/login",
    nav: ["Jobs", "About us", "Our homes"],
    other: "Applicant portal",
    signin: "Sign in or register to continue",
    username: "Username",
    pass: "Password",
    forgot: "Forgotten your password?",
    signinCta: "Sign in",
    newHere: "New here? Register for an account",
    lost: "Is this still the right place?",
    /* The form */
    field: "Field",
    of: "of",
    total: 20,
    onCv: "Already on the CV",
    /* What they type, field after field. Invented. The first few are typed
       out; the rest go by quicker. `secs` is how long each one takes them,
       for the scene's own clock: an illustration, not a measured figure. */
    fields: [
      { label: "Address line 1", value: "14 Garden Road", secs: 20 },
      { label: "Previous employer", value: "Northfield Logistics", secs: 25 },
      { label: "Job title held", value: "Warehouse operative", secs: 20 },
      { label: "Date from", value: "03/2021", secs: 30 },
      { label: "Date to", value: "06/2024", secs: 25 },
      { label: "Reason for leaving", value: "Contract ended", secs: 35 },
      { label: "Referee one", value: "Dana Whitaker, line manager", secs: 60 },
      { label: "Referee two", value: "Chris Bell, supervisor", secs: 70 },
      { label: "Education history", value: "GCSEs, 2012", secs: 45 },
    ],
    soFar: "so far",
    closed: "Tab closed",
    /* The phone */
    sideways: "Scroll sideways to carry on",
    formTitle: "Application form",
    section: "Section 1 of 7: Personal details",
    required: "* Required",
    save: "Save and continue",
    wide: [
      "Title",
      "Forename",
      "Surname",
      "Known as",
      "Address line 1",
      "Address line 2",
      "Town",
      "County",
      "Postcode",
      "Country",
      "Home phone",
      "Mobile",
      "Email",
      "Date of birth",
      "NI number",
      "Nationality",
      "Next of kin",
      "Relationship",
      "Their phone",
      "Their address",
    ],
    gone: "They left",
  },
} as const);

export const applyChanges = unwidow({
  id: "apply-questions",
  /* The trade's name for these (Stephen, 22 Dec 2026), and no longer
     "Questions first" twice. They are not always yes or no, and both they
     and the main form can differ for each job family. */
  eyebrow: "Pre-screening questions",
  heading:
    "Questions first, so nobody fills in a form for a job they can't do.",
  problem:
    "On most forms the question that rules someone out comes last, if it's asked at all. So they spend twenty minutes on a job they could never have had, and your team reads it and has to say no. Pre-screening questions ask it first.",
  points: [
    {
      lead: "A few questions, before anything else.",
      text: "Right to work, a licence, the hours. Asked before the form, not after it.",
    },
    {
      lead: "A kind no, early.",
      text: "If it's not right for them, a page says so kindly. Before they've filled anything in.",
    },
    {
      lead: "Different for each job family.",
      text: "A care role can ask about right to work, a nursing role for an NMC PIN. Each kind of job asks only what it needs.",
    },
  ],
  scene: {
    window: "Your careers site · apply",
    context: "Delivery driver · Bristol",
    /* Asked first, and answered yes, before the one that rules them out. */
    asked: ["Do you have the right to work in the UK?", "Can you work weekends?"],
    yes: "Yes",
    no: "No",
    label:
      "Three yes or no questions asked before the form. Two are answered yes. The third asks for a full driving licence and is answered no, and a page says kindly that this job is not the right fit",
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
    "An ATS form asks for everything it might ever need, from everyone, on day one. Your life story, before anyone's said hello. Most of it's on the CV already. The rest can wait.",
  points: [
    {
      lead: "Build your own.",
      text: "Questions that only appear when they apply, follow-ups, your own fields, file uploads. A different form for each job family, if you want one.",
    },
    {
      lead: "CVs and other files.",
      text: "Added from wherever people keep them. Checked for type and size.",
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
  },
} as const);

export const applyAts = unwidow({
  id: "apply-lands",
  eyebrow: "Into your dashboard",
  heading: "Every application lands in your dashboard.",
  problem:
    "An application that sits in a queue nobody opens is a person left waiting. And if you can't see which source brought them, you can't tell what's working. We've sat in that budget meeting.",
  points: [
    {
      lead: "The whole application, in one list.",
      text: "The person, their CV and their answers, all in one place for your recruiters.",
    },
    {
      lead: "Every applicant carries its channel.",
      text: "The source that brought them is captured with the application.",
    },
    {
      lead: "Nobody left wondering.",
      text: "Candidates get an email in your branding when their status changes. You choose which of those emails are switched on.",
    },
    {
      lead: "Into your ATS too.",
      text: "Aplify is already integrated with major ATSs. If yours isn't one of them yet, it's on its way, or it can be built for you.",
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
    label:
      "One application in the Aplify dashboard: the person, their answers, their CV, how far away they live and the advert that brought them. The team moves it from new to interview, the candidate is emailed, and they join the talent pool",
    /* The stages a recruiter moves it through. */
    stages: ["New", "Reviewed", "Interview"],
    /* What arrived with the application. */
    parts: [
      { label: "Answers", value: "3 of 3 yes" },
      { label: "CV", value: "Sam-Taylor-CV.pdf" },
      { label: "Distance", value: "11 min by car" },
    ],
    /* What happens to it, in order. */
    events: [
      { name: "Applied on your careers site", detail: "Mon 09:14" },
      { name: "Thanks for applying email", detail: "Opened" },
      { name: "Moved to interview", detail: "By your team" },
      { name: "Interview email", detail: "Delivered" },
      { name: "Invited to your talent pool", detail: "Joined" },
    ],
  },
} as const);

export const applyChoice = unwidow({
  eyebrow: "Your choice",
  heading: "Found wherever people look. Finished on your own site.",
  copy: "Aplify Apply is optional. The job search works either way. Here's what changes when you switch it on.",
  marks: ["google", "bing", "openai", "gemini", "perplexity"],
  marksLine: "Read by search engines and AI assistants",
  with: {
    label: "With Aplify Apply",
    points: [
      {
        icon: "page",
        lead: "A page for every job.",
        text: "On your own site, in your branding, and built to load fast.",
      },
      {
        icon: "found",
        lead: "Found wherever people look.",
        text: "Google for Jobs, the ordinary search results and assistants such as ChatGPT, Gemini and Perplexity can all read it.",
      },
      {
        icon: "apply",
        lead: "They apply where they are.",
        text: "No redirect, no account. The application's on the page they're already on.",
      },
      {
        icon: "source",
        lead: "You know what worked.",
        text: "Every application carries the advert or channel that brought it.",
      },
      {
        icon: "touch",
        lead: "Nobody left wondering.",
        text: "Status emails in your branding, for the steps you switch on.",
      },
    ],
  },
  without: {
    label: "Without it",
    points: [
      "The job search still works on your site.",
      "Find out more goes to the job's page on your ATS.",
      "Search engines and AI assistants find that page, not yours.",
      "People apply there, on the ATS form.",
    ],
  },
} as const);

export const applyClose = unwidow({
  line: "How many people start your application and never finish it?",
  muted: "Let's find out on your own jobs.",
  cta: "Book a demo",
} as const);
