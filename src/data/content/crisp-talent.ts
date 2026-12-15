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
  standfirst:
    "People who applied and chose to stay in touch, kept in one place and found again in plain words. Keeping them is cheaper than finding them again.",
  primary: "Book a demo",
  secondary: "See how people join",
  secondaryHref: "#joining",
} as const);

export const talentJoin = unwidow({
  eyebrow: "Joining",
  heading: "As easy to join as it was to apply.",
  lead: "People join because they want to, so the pool stays usable under GDPR.",
  cards: [
    {
      label: "The invitation",
      title: "Join by choice",
      body: "Every application and its thank-you email carry an invitation, and consent is recorded.",
    },
    {
      label: "Signing in",
      title: "No password",
      body: "People sign in with a one-time link sent to their email.",
    },
    {
      label: "The profile",
      title: "A CV fills it in",
      body: "They upload a CV, Aplify Intelligence fills in the profile, and they check it.",
    },
    {
      label: "Preferences",
      title: "What and where",
      body: "They choose the kinds of work they want, and where.",
    },
    {
      label: "Staying in touch",
      title: "A weekly job email",
      body: "New jobs near them, once a week, and never the same job twice.",
    },
    {
      label: "Control",
      title: "Their data, their say",
      body: "Full control of their settings and their data, whenever they want it.",
    },
  ],
} as const);

export const talentSearch = unwidow({
  eyebrow: "For recruiters",
  heading: "Search the way recruiters think.",
  lead: "Describe the person you need. The search works by meaning, not exact keywords.",
  items: [
    {
      lead: "Search by meaning.",
      text: "\"Dementia care nights\" finds the right people even when their words differ.",
    },
    {
      lead: "Filters.",
      text: "Right to work, availability, driving licence, type of work and more.",
    },
    {
      lead: "Matching people for a job.",
      text: "Start from a job and see who in the pool fits it.",
    },
    {
      lead: "Invite someone.",
      text: "Add a person and send them a personal invitation in your branding.",
    },
  ],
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
    caption: "Illustrative example. None of the three profiles uses the words searched for.",
  },
} as const);

export const talentChecks = unwidow({
  eyebrow: "Profile checks",
  heading: "A second read of every profile. Your team still decides.",
  lead: "This is the one place Aplify Intelligence reads people's profiles as well as adverts, so it shows its working.",
  cards: [
    {
      label: "Quality",
      title: "A score with its reasons",
      body: "A quality score out of 100 for each profile, with the reasoning shown beside it.",
    },
    {
      label: "History",
      title: "A career timeline",
      body: "Career history laid out as a timeline, with the gaps highlighted.",
    },
    {
      label: "Consistency",
      title: "CV against profile",
      body: "A check of what the CV says against what the profile says.",
    },
  ],
  note: "Aplify Intelligence reads CVs and powers search by meaning. Both are switched on per company.",
} as const);

export const talentRecords = unwidow({
  eyebrow: "Records and consent",
  heading: "One record per person. Consent on record.",
  items: [
    {
      lead: "One record per person.",
      text: "Everything someone has applied for, in one place.",
    },
    {
      lead: "Pool numbers.",
      text: "Members, active members, CVs read and alert subscribers, on your main dashboard.",
    },
    {
      lead: "Consent and deletion.",
      text: "Consent, do-not-contact and deletion requests are recorded and acted on.",
    },
  ],
} as const);

export const talentClose = unwidow({
  line: "The right person for your next job may have applied for your last one.",
  muted: "Keep them close.",
  cta: "Book a demo",
} as const);
