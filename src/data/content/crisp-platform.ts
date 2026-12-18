/**
 * Copy for the Platform page (`/platform`): for recruiters and IT. The
 * dashboard, candidate emails, reporting, security and getting started.
 * Facts are the Aplify Bible's (read 15 Dec 2026); the three copy rules at
 * the top of `crisp.ts` apply, and they shape this page most:
 *
 * - Applications land in the DASHBOARD, and in a connected ATS too. Aplify
 *   is "already integrated with major ATSs; if yours isn't yet, it is on
 *   its way or we build it" (revised 15 Dec 2026). No ATS is named. A
 *   client needs no ATS at all.
 * - Security is quiet and exact. Hosting region and sub-processors are not
 *   stated: they are unconfirmed. No go-live timescale is given either.
 * - The dashboard quote is Ben Hopwell's, approved for the dashboard
 *   (V2_HANDOVER §5), re-used from `crisp.ts`.
 * - Sample people and the source bars are invented and say so.
 *
 * Written for the redesigned page (15 Dec 2026): one idea a section, in a
 * heading and at most a sentence. `platformDash`, `platformEmails` and
 * `platformReport` are the deeper sections added the same day: the problem
 * first (the Bible's "The problem it solves", close to verbatim), then
 * points, then one drawing.
 *
 * - Distance is shown in the dashboard's own plain bands (Local, Nearby,
 *   Further out, Far), not miles.
 * - Reporting never claims cost per hire: Aplify holds no spend data. Hires
 *   by channel need the ATS to send status back, so it is worded "where".
 * - The second-stage reminder is left out until it is confirmed.
 */
import { crispProof } from "@/data/content/crisp";
import { unwidow } from "@/utils/text/no-widow";

export const platformMeta = {
  title: "Platform - Recruiter dashboard, candidate emails and GDPR",
  description:
    "Every application lands in one simple dashboard, and into your ATS too: Aplify is already integrated with major ATSs. Branded candidate emails, source reporting, and candidate data encrypted and never stored on your website.",
  path: "/platform",
} as const;

export const platformHero = unwidow({
  eyebrow: "Platform",
  lead: "Every application in one place.",
  accent: "Nothing replaced.",
  standfirst: "Applications and event sign-ups in one list, not four inboxes. Your ATS and your careers site stay as they are.",
  primary: "Book a demo",
  table: {
    address: "Aplify dashboard · Applications",
    columns: { person: "Applicant", job: "Applied for", source: "Source", distance: "Distance", status: "Status" },
    rows: [
      { person: "Sam Taylor", job: "Night warehouse operative", source: "Facebook advert", distance: "Local", status: "New" },
      { person: "Priya Shah", job: "Support worker", source: "Google for Jobs", distance: "Nearby", status: "Interview" },
      { person: "Daniel Okoye", job: "Customer service adviser", source: "Job board", distance: "Further out", status: "Offer" },
      { person: "Megan Hughes", job: "Open day: support worker roles", source: "Careers site", distance: "Local", status: "Booked" },
      { person: "Aisha Rahman", job: "Support worker", source: "Nights campaign", distance: "Nearby", status: "New" },
    ],
    label: "The applications list in the Aplify dashboard",
  },
} as const);

export const platformQuote = crispProof.secondQuote;

export const platformDash = unwidow({
  id: "platform-dashboard",
  eyebrow: "The dashboard",
  heading: "What came in today? One screen answers it.",
  problem:
    "ATS screens are built for process and compliance, not for a quick look at what came in today. Recruiters without a connected ATS end up in shared inboxes and spreadsheets. And nobody can see at a glance where applicants came from, or how far they live from the job.",
  points: [
    {
      lead: "The numbers first.",
      text: "New this week, waiting for review, in progress and hired, on the first screen.",
    },
    {
      lead: "Find anyone.",
      text: "Search by name, email or phone. Filter by status, job, source, town and date.",
    },
    {
      lead: "The person, not the form.",
      text: "One record for each person, with everything they have applied for and every email they have had.",
    },
    {
      lead: "It looks like yours.",
      text: "Your colours and logo, on your own web address, with a layout for phones.",
    },
  ],
  glance: {
    tiles: [
      { label: "New this week", value: "18" },
      { label: "Waiting for review", value: "7" },
      { label: "In progress", value: "12" },
      { label: "Hired", value: "3" },
    ],
    person: "Sam Taylor",
    applied: "Applied twice",
    timeline: [
      { what: "Applied: Night warehouse operative", when: "Mon" },
      { what: "Thanks for applying email opened", when: "Mon" },
      { what: "Moved to interview", when: "Wed" },
      { what: "Note added by the hiring manager", when: "Wed" },
    ],
    label: "The dashboard's four headline figures, and one person's timeline",
  },
} as const);

export const platformEmails = unwidow({
  id: "platform-emails",
  eyebrow: "Candidate emails",
  heading: "Hearing nothing is what puts people off applying again.",
  problem:
    "Most applicants hear nothing after pressing submit, or get one automated line from a no-reply address. They don't apply to that employer again, and they tell others. ATS emails are hard for a recruitment team to edit and rarely look like the brand.",
  points: [
    {
      lead: "Silence is a decision.",
      text: "Emails are tied to statuses, not sent by hand. Change a status and the person is told where they stand.",
    },
    {
      lead: "Your voice.",
      text: "Twelve ready-made emails. Your team edits the words in plain text and the branded design is applied for them.",
    },
    {
      lead: "Know it arrived.",
      text: "Delivered, opened and clicked show on the person's timeline, so \"I never heard back\" can be checked.",
    },
  ],
} as const);

export const platformReport = unwidow({
  id: "platform-reporting",
  eyebrow: "Reporting",
  heading: "Do you know which advert your last hire came from?",
  problem:
    "Most teams can't see which advert, board or campaign produced a hire. The ATS records \"website\" or nothing at all, because the person was redirected and the tracking was lost on the way. So budget follows habit, not results, and good channels get cut.",
  points: [
    {
      lead: "Caught at the door.",
      text: "The source is captured on your own site, before any redirect can lose it, and travels with the application.",
    },
    {
      lead: "First touch, not last click.",
      text: "The channel that first brought someone is remembered for 30 days. It is the one that earned them.",
    },
    {
      lead: "Hires, not only applications.",
      text: "Where your ATS sends status back, channels can be compared on who was hired.",
    },
    {
      lead: "The data is yours.",
      text: "Export every person's journey as a spreadsheet and measure it in your own tools.",
    },
  ],
} as const);

export const platformAts = unwidow({
  eyebrow: "Your ATS",
  heading: "Keep your ATS. Or don't have one at all.",
  copy: "Jobs come from it on day one, and applications land in your dashboard. Aplify is already integrated with major ATSs, and if yours isn't one of them yet, it is on its way or we build it for you. No ATS? Create your jobs in Aplify and run everything from here.",
  flow: { ats: "Your ATS", aplify: "Aplify", dashboard: "Your dashboard", jobs: "Jobs", applications: "Applications" },
  request: "Connected: applications go into your ATS as well",
} as const);

export const platformCandidates = unwidow({
  eyebrow: "Candidates and reporting",
  heading: "Nobody left wondering. Every hire traced to its channel.",
  email: {
    title: "An email at every step",
    copy: "Each status change sends an email in your branding and your tone of voice.",
    from: "Your organisation",
    subject: "Thanks for applying, Sam",
    body: "We've got your application for Night warehouse operative. We'll email you as soon as there's news.",
    status: "Sent when the application arrived",
    /* The steps that each send one. The first is the email drawn above. */
    steps: ["Application received", "Interview booked", "Offer made"],
    sent: "Emailed",
    stepsLabel: "Each status change sends one",
    label:
      "An email to a candidate in the employer's branding, thanking them for applying, and the three status changes that each send one: application received, interview booked and offer made",
  },
  sources: {
    title: "Where each applicant came from",
    label:
      "Where applicants came from, as bars by channel: job boards most, then Google for Jobs, social, a named campaign and AI tools",
    copy: "Sources grouped into channels people recognise.",
    bars: [
      { label: "Job boards", share: 78 },
      { label: "Google for Jobs", share: 56 },
      { label: "Social", share: 44 },
      { label: "A named campaign", share: 30 },
      { label: "AI tools", share: 12 },
    ],
  },
} as const);

export const platformSecurity = unwidow({
  eyebrow: "Security and GDPR",
  heading: "No candidate data is stored on your website.",
  copy: "Applications and CVs go straight to Aplify. Your website shows the experience and never holds a candidate.",
  rows: [
    { label: "Personal data", value: "Encrypted, field by field" },
    { label: "Candidate accounts", value: "None. No passwords to lose" },
    { label: "Old applications", value: "Anonymised after 12 months" },
    { label: "Access and deletion requests", value: "Handled in the platform" },
    { label: "Dashboard sign-in", value: "Two-factor, for everyone" },
    { label: "Between organisations", value: "Nothing is shared" },
  ],
} as const);

export const platformStart = unwidow({
  eyebrow: "Getting started",
  heading: "On WordPress, two settings to go live.",
  steps: [
    { title: "We read your feed", text: "Aplify maps the job feed from your ATS and checks it against real jobs." },
    { title: "We set up your brand", text: "Your colours and fonts, your tone of voice, and the form you want." },
    { title: "You switch it on", text: "The plugin creates its own pages. Every setting is yours to change later." },
  ],
} as const);

export const platformClose = unwidow({
  line: "Keep what you run.",
  muted: "Lose the friction.",
  cta: "Book a demo",
} as const);
