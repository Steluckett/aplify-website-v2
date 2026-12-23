/**
 * Words on the insights page (`/insights`), 22 Dec 2026. It is for Stephen
 * and Mike, not visitors: a password-protected read of what people ask Ask
 * Aplify, so the site can be made to answer what is asked most. It is not
 * linked from anywhere and is never indexed.
 */
export const insights = {
  meta: { title: "Aplify insights", path: "/insights" },
  eyebrow: "Ask Aplify",
  heading: "What people are asking.",
  intro:
    "Every question put to Ask Aplify, with nothing that says who asked it. Use it to see what the site should answer sooner, and where Ask Aplify had no answer at all.",
  signIn: {
    heading: "Aplify insights",
    copy: "This page is for the Aplify team.",
    label: "Password",
    button: "Sign in",
    busy: "Checking",
    failed: "Something went wrong. Try again.",
    show: "Show the password",
    hide: "Hide the password",
  },
  shut: "No password has been set for this page yet. Add INSIGHTS_PASSWORD to the project in Vercel, then redeploy.",
  signOut: "Sign out",
  local: "This copy of the site is not connected to the shared store, so it only shows questions asked on this machine since it started.",
  empty: "No questions yet. They will appear here as people use Ask Aplify.",
  kept: (days: number) => `Questions are kept for ${days} days. Email addresses and phone numbers are removed before a question is saved.`,
  stats: {
    total: { label: "Questions", note: (week: number, month: number) => `${week} in the last 7 days, ${month} in the last 30` },
    sittings: { label: "Visits that asked", note: (per: string) => `${per} questions a visit on average` },
    followed: { label: "Asked more than once", note: "Visits where one answer was not enough" },
    missed: { label: "No answer", note: (n: number) => `${n} ${n === 1 ? "question" : "questions"} Ask Aplify could not answer` },
  },
  days: { heading: "The last 30 days", label: "Questions asked each day for the last 30 days" },
  top: {
    heading: "Asked most",
    copy: "The same question in different words is counted once where the wording matches. If a question is here often, the site should answer it without being asked.",
    columns: { question: "Question", asked: "Asked", missed: "No answer" },
  },
  unanswered: {
    heading: "Where Ask Aplify had no answer",
    copy: "Each of these is a gap: in what Ask Aplify knows, or in what the site says.",
  },
  threads: {
    heading: "Visits with a follow-up",
    copy: "Questions asked in one sitting, in order. A second question often means the first answer missed.",
    missed: "No answer",
  },
  pages: {
    heading: "Where answers sent people",
    copy: "The pages Ask Aplify linked to, by how often.",
  },
  recent: { heading: "Latest questions", columns: { when: "When", question: "Question", answer: "Answer given" } },
  /* The two halves of the page since 23 Dec 2026. */
  tabs: { label: "Sections", enquiries: "Enquiries", ask: "Ask Aplify" },
} as const;

/**
 * The Enquiries half of the page (23 Dec 2026): everyone who has booked a
 * demo, as a light list the team works down. Stephen: a mini Aplify
 * dashboard, a CRM with nearly everything taken out.
 */
export const enquiriesCopy = {
  eyebrow: "Book a demo",
  heading: "Who's asked to see it.",
  intro: "Everyone who has filled in the Book a demo form. Open one to read their answers, mark them as emailed back, set the demo and keep notes.",
  local: "This copy of the site is not connected to the shared store, so it only shows enquiries made on this machine since it started.",
  empty: "No enquiries yet. They will appear here as people book a demo.",
  none: "Nothing in this list.",
  kept: (days: number) => `Enquiries are deleted on their own after ${days} days. You can delete one sooner from its own panel.`,
  /* The four figures follow an enquiry from arriving to being a customer
     (onboarding and live added 23 Dec 2026). */
  stats: {
    fresh: { label: "New", note: "Waiting for a reply from us" },
    booked: { label: "Demos booked", note: (n: number) => `${n} still to come` },
    onboarding: { label: "Onboarding", note: "Said yes, being set up" },
    live: { label: "Live", note: "Up and running" },
  },
  filters: { all: "All", fresh: "New", replied: "Emailed back", booked: "Demo booked", onboarding: "Onboarding", live: "Live", lost: "Not going ahead" },
  status: { fresh: "New", replied: "Emailed back", booked: "Demo booked", onboarding: "Onboarding", live: "Live", lost: "Not going ahead" },
  signals: {
    sent: "Confirmation sent",
    failed: "Confirmation failed",
    off: "Confirmation not set up here",
    clicked: "Followed the link",
    notClicked: "Link not followed yet",
  },
  /* Where an enquiry came from (23 Dec 2026): the referring site, or a
     campaign's own tags, noted when the person arrived. */
  source: {
    label: "Came from",
    direct: "Direct",
    paid: "paid",
    unknown: "Source not recorded",
    totals: "Where they came from",
    landing: "Landed on",
    referrer: "Referring page",
    none: "None: typed, bookmarked or from an app",
    campaign: "Campaign",
    medium: "Medium",
    term: "Term",
    content: "Content",
  },
  open: "Show the enquiry from",
  /** Read out before the step number on a row's progress track ("Step 3 / 5"). */
  track: "Step",
  answers: {
    heading: "What they told us",
    email: "Email",
    organisation: "Organisation",
    hires: "Hires a year",
    team: "Recruitment team",
    topics: "Wants to see",
    everything: "Everything (none picked)",
    ats: "ATS",
    notGiven: "Not given",
    note: "Anything else",
    nothing: "Nothing added",
    received: "Received",
    confirmation: "Confirmation email",
    link: "Link in the email",
    linkAt: "Followed",
    linkNot: "Not followed yet",
  },
  work: {
    heading: "Where it's got to",
    reply: { label: "Reply", mark: "Mark as emailed back", done: "Emailed back", undo: "Undo" },
    demo: { label: "Demo", field: "Date and time", save: "Save", clear: "Clear", none: "Not booked yet" },
    outcome: {
      label: "After the demo",
      none: "Nothing decided yet",
      onboarding: "Move to onboarding",
      live: "Mark as live",
      lost: "Not going ahead",
      since: { onboarding: "Onboarding since", live: "Live since", lost: "Closed" },
      undo: "Undo",
    },
    notes: { label: "Notes", field: "Add a note", placeholder: "What was said, what they need, what's next", add: "Add note", remove: "Remove note" },
    delete: { ask: "Delete this enquiry", sure: "Delete for good? This can't be undone.", yes: "Delete", no: "Keep it" },
  },
  failed: "That didn't save. Try again.",
} as const;
