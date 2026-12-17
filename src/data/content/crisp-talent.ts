/**
 * Copy for the Talent pool page (`/talent-pool`).
 *
 * Added 15 Dec 2026 on Stephen's decision: the talent pool is ready to use,
 * so it gets its page now, ahead of the sitemap's "phase two". Source of
 * truth: the Aplify Bible's "Module: Talent pool" (read 15 Dec 2026).
 *
 * CLAIMS AUDIT, read before editing:
 * - Only features the Bible marks Live or Ready to launch are here.
 * - NOT on the page, because they are planned or unreleased: one-click
 *   apply from the pool, sending a job to members, saved searches, the
 *   personal dashboard, company stories and "recommend a friend".
 * - Never say a client uses the talent pool until one does. So there is no
 *   proof section, no logo and no figure on this page.
 * - This is the one place Aplify Intelligence reads people's profiles, not
 *   only adverts, and the page says so plainly. It is always "Aplify
 *   Intelligence", never "AI" (rule 1 at the top of `crisp.ts`), so the
 *   page no longer names OpenAI; the processor still has to be disclosed
 *   in the privacy notice and to any buyer's IT lead who asks. How this
 *   sits beside "works on adverts, not on people" is still open.
 * - `talentProblem`, `talentEmail` and `talentMatch` are the deeper
 *   sections (15 Dec 2026): the problem first, then points, then one
 *   drawing. `talentProblem.problem` is the Bible's own wording. The
 *   profile checks section is deliberately NOT deepened: whether the site
 *   mentions scoring at all is still Lee and Stephen's call.
 * - The "without a pool" drawing carries no figures: there are none to use.
 * - Sample people are invented; the places are real (V2_HANDOVER §6.5, §6.6).
 */
import { unwidow } from "@/utils/text/no-widow";

export const talentMeta = {
  title: "Talent pool - Keep the candidates you already paid for",
  description:
    "Aplify's talent pool keeps the people who applied and chose to stay in touch: no passwords, a weekly email of new jobs near them, and a search that works by meaning.",
  path: "/talent-pool",
} as const;

export const talentHero = unwidow({
  eyebrow: "Talent pool",
  lead: "You already paid for that candidate.",
  accent: "Keep them.",
  standfirst: "People who applied and chose to stay in touch, kept in one place and found again in plain words.",
  primary: "Book a demo",
} as const);

export const talentProblem = unwidow({
  id: "talent-problem",
  eyebrow: "The people you don't hire",
  heading: "What happens to the good people you don't hire?",
  problem:
    "Recruitment teams pay to attract good people, turn most of them down for today's job, and never contact them again. Next month they pay to attract the same people. Old applicants sit in the ATS, where nobody can search them by what they can actually do.",
  points: [
    {
      lead: "You already paid for them.",
      text: "Keeping the people who chose to stay in touch is cheaper than finding them again.",
    },
    {
      lead: "By choice.",
      text: "People join because they want to, and their consent is recorded, so the pool stays usable under GDPR.",
    },
    {
      lead: "They already know you.",
      text: "A growing pool of people who have seen your jobs and wanted one.",
    },
  ],
  loop: {
    without: {
      label: "Without a pool",
      steps: ["Pay to attract people", "Turn most of them down", "Never contact them again", "Pay to attract them again"],
      again: "And round again",
    },
    with: {
      label: "With a talent pool",
      steps: ["Pay to attract people", "Invite everyone to stay in touch", "Search them when the next job opens"],
    },
    label: "The same applicants, without a talent pool and with one",
  },
} as const);

export const talentMatch = unwidow({
  id: "talent-match",
  eyebrow: "Finding people again",
  heading: "Search for the person, not the keyword.",
  problem:
    "A keyword search only finds the words someone happened to type. Search for dementia care and you miss the carer who wrote memory care unit, who is exactly who you wanted.",
  points: [
    {
      lead: "Search the way you think.",
      text: "Describe the person you need in plain words. The search works by meaning, not exact keywords.",
    },
    {
      lead: "Filters that matter.",
      text: "Right to work, availability, driving licence, type of work and more.",
    },
    {
      lead: "Start from the job.",
      text: "Open a job and see the people already in your pool who fit it.",
    },
  ],
  scene: {
    jobLabel: "New job",
    job: "Night support worker",
    place: "Headingley, Leeds",
    fitLabel: "People in your pool who fit",
    label: "A new job, and three people already in the talent pool who fit it",
  },
} as const);

export const talentJoin = unwidow({
  eyebrow: "Joining",
  heading: "As easy to join as it was to apply.",
  copy: "People join because they want to, so the pool stays usable under GDPR.",
  steps: [
    { title: "They're invited", text: "On every application and its thank-you email. Consent is recorded." },
    { title: "A link, no password", text: "They sign in with a one-time link sent to their email." },
    { title: "A CV fills the profile", text: "Aplify Intelligence fills it in, and they check it." },
    { title: "They say what and where", text: "The kinds of work they want, and how far they'll go." },
  ],
} as const);

/**
 * The candidate's half of the talent pool (Stephen, 17 Dec 2026: "only half
 * of it is recruiter"). People who join get a dashboard of their own on the
 * client's site: the latest jobs for the work they chose, stories matched
 * to their field, and their profile, CV and job alerts. From the talent
 * pool build notes; the person, jobs and stories drawn are invented.
 */
export const talentCandidate = unwidow({
  id: "talent-candidate",
  eyebrow: "The candidate's side",
  heading: "A place of their own on your site.",
  problem:
    "A talent pool is only worth having if people come back to it. So joining gets them something: their own dashboard, in your brand.",
  points: [
    { lead: "The latest jobs for them.", text: "Chosen by the kinds of work they said they want." },
    { lead: "Stories from you.", text: "Articles and news matched to their field, so there is a reason to return." },
    {
      lead: "Their profile, in their hands.",
      text: "They update their details, CV and job alerts, or leave, at any time.",
    },
  ],
  scene: {
    label: "A candidate's talent pool dashboard: their profile, CV, job alerts and stories, with the latest jobs for them",
    hello: "Hello, Priya",
    context: "Care and support in Leeds",
    tiles: [
      { label: "Your profile", value: "8 of 8" },
      { label: "Your CV", value: "Added" },
      { label: "Job alerts", value: "On" },
      { label: "Stories", value: "2 new" },
    ],
    jobsLabel: "Latest jobs for you",
    jobs: [
      { title: "Night support worker", place: "Headingley" },
      { title: "Senior carer", place: "Bramley" },
      { title: "Healthcare assistant", place: "City centre" },
    ],
    storiesLabel: "Stories for you",
    story: { title: "A night shift on the memory care unit", read: "3 min read" },
  },
} as const);

export const talentEmail = unwidow({
  id: "talent-email",
  eyebrow: "Staying in touch",
  heading: "A weekly email of new jobs near them. Never the same job twice.",
  problem:
    "The people you turned down for one job don't check your careers site every week. Unless something tells them, the next right job passes them by, and you pay to reach them all over again.",
  points: [
    {
      lead: "New jobs, near them.",
      text: "A weekly email, built from the kinds of work they asked for and how far they said they would travel.",
    },
    {
      lead: "Never the same job twice.",
      text: "Each email only carries jobs they have not been sent before.",
    },
    {
      lead: "Their data, their control.",
      text: "They can change what they hear about, or leave, whenever they want.",
    },
  ],
  email: {
    from: "Your organisation",
    subject: "3 new jobs near you this week",
    jobs: [
      { title: "Support worker", place: "Headingley · 7 min" },
      { title: "Night support worker", place: "Kirkstall · 4 min" },
      { title: "Senior carer", place: "Horsforth · 12 min" },
    ],
    foot: "Change what you hear about, or leave, at any time.",
  },
} as const);

export const talentSearch = unwidow({
  scene: {
    window: "Talent pool · search",
    query: "dementia care nights",
    filters: ["Right to work", "Available now", "Driving licence"],
    resultsLabel: "3 people",
    people: [
      { name: "Priya Shah", line: "Night support worker, memory care unit", place: "Leeds" },
      { name: "Daniel Okoye", line: "Senior carer, residential home, waking nights", place: "Bradford" },
      { name: "Megan Hughes", line: "Healthcare assistant, older people's ward", place: "Wakefield" },
    ],
    caption: "None of the three profiles uses the words searched for.",
  },
} as const);

export const talentChecks = unwidow({
  eyebrow: "Profile checks",
  heading: "A second read of every profile. Your team still decides.",
  copy: "This is the one place Aplify Intelligence reads people's profiles as well as adverts, so it shows its working.",
  profile: {
    name: "Priya Shah",
    role: "Night support worker",
    score: 82,
    outOf: "out of 100",
    scoreLabel: "Profile quality",
    reasonsLabel: "Why",
    reasons: ["Three years of night support work", "Right to work confirmed"],
    timelineLabel: "Career history",
    gap: "Gap: 5 months",
    checkLabel: "CV against profile",
    check: "Driving licence is on the CV, not on the profile",
  },
} as const);

export const talentRecords = unwidow({
  eyebrow: "Records and consent",
  heading: "One record per person. Consent on record.",
  copy: "Everything a recruiter needs to know about someone, and everything that person agreed to.",
  rows: [
    { label: "One record per person", value: "Everything they have applied for, in one place" },
    { label: "Consent", value: "Recorded when they join" },
    { label: "Do-not-contact and deletion", value: "Recorded and acted on" },
    { label: "Pool numbers", value: "Members, active, CVs read and alert subscribers" },
    { label: "Invite someone", value: "A personal invitation in your branding" },
  ],
} as const);

export const talentClose = unwidow({
  line: "The right person for your next job may have applied for your last one.",
  muted: "Keep them close.",
  cta: "Book a demo",
} as const);
