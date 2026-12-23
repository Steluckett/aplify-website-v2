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
 *   apply from the pool, sending a job to members and saved searches.
 *   The personal dashboard, company stories and "recommend a friend" ARE
 *   live in the plugin (Stephen, 18 Dec 2026) and may be shown. So may
 *   the quality score's breakdown.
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
    "Aplify's talent pool keeps the people who want to work for you: no passwords, alerts when a job that fits them goes live, and a search that works by meaning.",
  path: "/talent-pool",
} as const;

export const talentHero = unwidow({
  eyebrow: "Talent pool",
  lead: "You already paid for that candidate.",
  accent: "Keep them.",
  standfirst: "The people who just missed out, and the candidates who searched and found nothing that day. They wanted to work for you. Keep them warm, and find them again in plain words.",
  primary: "Book a demo",
} as const);

export const talentProblem = unwidow({
  id: "talent-problem",
  eyebrow: "The people you don't hire",
  heading: "What happens to the good people you don't hire?",
  problem:
    "You pay to attract good people. You can't hire all of them, so most get a polite no. Next month you pay to find them all over again. Meanwhile they sit in the ATS, where nobody can search them by what they can actually do.",
  points: [
    {
      lead: "You already paid for them.",
      text: "Keeping the people who chose to stay in touch is cheaper than finding them again.",
    },
    {
      lead: "By choice.",
      text: "Some applied and weren't right this time. Others never applied and just want to hear from you. Everyone's consent is recorded.",
    },
    {
      lead: "They already know you.",
      text: "A growing pool of people who've seen your jobs and wanted one.",
    },
  ],
  /* One job, played twice: the same applicants without a talent pool and
     with one. Every name is invented. */
  scene: {
    label:
      "One job with four applicants. One is hired and three are turned down. Without a talent pool the three are never contacted again and the next job starts from nothing. With one, they are invited, two join, and the next job opens with two people who already fit",
    modes: { without: "Without a pool", with: "With a talent pool" },
    job: { title: "Night support worker", place: "Headingley", count: "4 applicants", open: "Open", filled: "Filled" },
    people: [
      { initials: "RA", name: "Ryan Ashworth", line: "Support worker, nights" },
      { initials: "PS", name: "Priya Shah", line: "Night support worker, memory care" },
      { initials: "DO", name: "Daniel Okoye", line: "Senior carer, waking nights" },
      { initials: "CB", name: "Chloe Barker", line: "Care assistant" },
    ],
    hired: "Hired",
    no: "Not this time",
    lost: "Never contacted again",
    invited: "Invited to stay in touch",
    joined: "Joined your pool",
    next: {
      when: "Next month",
      title: "Senior carer",
      place: "Bramley",
      without: "0 applicants. Paying to advertise again.",
      with: "2 people in your pool already fit",
    },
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
  /* The recruiter's talent pool screen, at the full width of the page
     (17 Dec 2026). Laid out after the product's Talent Pool screen with its
     filters open. Only the layout is the product's: every name, figure and
     filter value is invented. It shows a different search from the hero's. */
  screen: {
    label:
      "The Aplify talent pool screen: four counts across the top, a search by skills near Leeds with filters for right to work, availability and a driving licence, and the people who fit, ranked by quality score",
    title: "Talent pool",
    joined: "248 people have joined your talent pool",
    add: "Add candidate",
    tiles: [
      { label: "New this week", value: 6, note: "2 more than last week" },
      { label: "Ready now", value: 11, note: "Looking, free within a week" },
      { label: "Active this week", value: 9, note: "Signed in to their profile" },
      { label: "Your invites", value: 3, note: "All joined" },
    ],
    search: {
      typed: "autism support, days",
      modes: ["Skills", "Name"],
      place: "Leeds",
      within: "15 miles",
      filters: "Filters",
      button: "Search",
    },
    filters: [
      { label: "Right to work", value: "Any", set: false },
      { label: "Work status", value: "Any", set: false },
      { label: "Availability", value: "Within a week", set: true },
      { label: "Quality score", value: "Any", set: false },
      { label: "Job family", value: "Care and support", set: true },
      { label: "Role", value: "Any", set: false },
    ],
    licence: "UK driving licence",
    count: "7 people fit",
    sortLabel: "Sort by",
    sort: "Best fit first",
    columns: ["Candidate", "Status", "Right to work", "Available", "Joined", "Score"],
    cv: "CV",
    rows: [
      { initials: "HW", name: "Hannah Whitfield", line: "Autism support worker · Leeds", looking: true, status: "Actively looking", right: "UK citizen", free: "Now", joined: "2 weeks ago", score: 94 },
      { initials: "KA", name: "Kwame Asante", line: "Learning disability support · Morley", looking: true, status: "Actively looking", right: "UK citizen", free: "Now", joined: "1 month ago", score: 88 },
      { initials: "SM", name: "Sofia Marques", line: "Support worker, supported living · Leeds", looking: true, status: "Actively looking", right: "Settled status", free: "1 week", joined: "3 days ago", score: 81 },
      { initials: "LC", name: "Liam Corrigan", line: "Teaching assistant, SEN · Pudsey", looking: false, status: "Open to offers", right: "UK citizen", free: "1 week", joined: "2 months ago", score: 76 },
      { initials: "NH", name: "Nadia Hussain", line: "Care assistant · Bradford", looking: true, status: "Actively looking", right: "UK citizen", free: "Now", joined: "5 days ago", score: 72 },
      { initials: "JP", name: "Joe Pemberton", line: "Youth worker · Wakefield", looking: false, status: "Open to offers", right: "UK citizen", free: "Now", joined: "3 weeks ago", score: 67 },
      { initials: "EB", name: "Ellie Braithwaite", line: "Healthcare assistant · Leeds", looking: true, status: "Actively looking", right: "UK citizen", free: "1 week", joined: "1 week ago", score: 63 },
    ],
  },
} as const);

/**
 * What makes this pool different (the October 2026 deck, "Why not just use
 * the talent pool in your ATS?"). It compares against a typical talent
 * pool and names no system: nothing here says an ATS is needed.
 */
export const talentCompare = unwidow({
  eyebrow: "A different kind of pool",
  heading: "Most talent pools are a list of names. This one keeps people warm.",
  copy: "A list is for the recruiter. People only stay in a pool that gives them something back.",
  theirs: "A typical talent pool",
  ours: "The Aplify talent pool",
  pairs: [
    { what: "Joining", theirs: "They tick a box on a form.", ours: "A one-time link, and a profile their CV fills in." },
    { what: "Staying in touch", theirs: "The odd job email, sometimes old or not relevant.", ours: "An alert when a job that fits them goes live." },
    { what: "Coming back", theirs: "Nothing for them to come back to.", ours: "Their own dashboard, with stories matched to their work." },
    { what: "Search", theirs: "Keyword search, if any.", ours: "Search by meaning, with scores, CV checks and distance to the job." },
    { what: "Built for", theirs: "Built for the recruiter.", ours: "Built for the recruiter and the candidate." },
  ],
} as const);

/** For managers: who is using the pool (the October 2026 deck). Every name and figure is invented. */
export const talentManagers = unwidow({
  id: "talent-managers",
  eyebrow: "For managers",
  heading: "See who's actually using it.",
  problem: "A talent pool nobody opens is just another list. We've all got one. So the pool reports on its own use, person by person, month by month.",
  points: [
    { lead: "Usage per person.", text: "Profiles viewed, CVs downloaded, notes written, invites sent and time spent." },
    { lead: "Activity over time.", text: "A daily view of how much the pool is being used." },
    { lead: "A return on what you pay.", text: "See that the tool is being used, and where your team might need support." },
  ],
  usage: {
    label:
      "A month of talent pool usage for a team of four recruiters: profiles viewed, CVs downloaded, notes written and time spent, with the least active person marked as someone who might need support",
    title: "Team usage",
    month: "November",
    columns: ["Recruiter", "Profiles", "CVs", "Notes", "Time in pool"],
    flag: "Might need a hand",
    rows: [
      { initials: "SO", name: "Sam Okafor", profiles: 142, cvs: 38, notes: 51, time: "9h 20m", share: 1 },
      { initials: "AK", name: "Aisha Khan", profiles: 118, cvs: 29, notes: 44, time: "7h 45m", share: 0.83 },
      { initials: "DW", name: "Dan Whitaker", profiles: 87, cvs: 21, notes: 30, time: "5h 10m", share: 0.55 },
      { initials: "CM", name: "Chloe Marsh", profiles: 40, cvs: 8, notes: 11, time: "2h 05m", share: 0.22 },
    ],
  },
} as const);

/**
 * The talent pool sold on its own (the October 2026 deck, "Option 1").
 * Stephen, 18 Dec 2026: it is a product few do well, and a way in to the
 * rest of Aplify. The addresses drawn are example ones.
 */
export const talentAlone = unwidow({
  id: "talent-alone",
  eyebrow: "On its own",
  heading: "Start with the talent pool. Keep everything else.",
  problem: "You don't need a new website to have a talent pool. It runs alongside the site you have, in your brand, on its own address.",
  points: [
    { lead: "Your site stays as it is.", text: "Add a link to join from your homepage, your job adverts and your job pages." },
    { lead: "Your brand, your address.", text: "We host it on a subdomain of your website, in your colours and fonts." },
    { lead: "Live in weeks, not months.", text: "Add the job search and Aplify Apply later, and it all joins up." },
  ],
  scene: {
    label:
      "A website that stays as it is, with a link to join the talent pool added to its homepage, job adverts and job pages. The links lead to the talent pool on its own address in the same brand, with sign-up, profiles and jobs that fit for candidates, and search, scores and notes for the team",
    site: "example.co.uk",
    kept: "Stays as it is",
    places: ["Homepage", "Job adverts", "Job pages"],
    link: "Join our talent pool",
    pool: "talentpool.example.co.uk",
    fresh: "In your brand",
    sides: [
      { who: "For candidates", items: ["Sign-up", "Their profile", "Jobs that fit"] },
      { who: "For your team", items: ["Search", "Scores", "Notes"] },
    ],
  },
} as const);

export const talentJoin = unwidow({
  eyebrow: "Joining",
  /* Stephen, 18 Dec 2026: the pool is not only for people turned down. Some
     join simply because they want to stay close to the organisation, and
     the page has to say so. Wording is a proposal, not yet signed off. */
  heading: "Not ready to apply today. Still want to work for you.",
  copy: "Some people join after an application that didn't work out. Others like what you do and want to hear first. Either way it takes a minute.",
  steps: [
    { title: "They choose to join", text: "From your site, a job page or a thank-you email. Consent is recorded." },
    { title: "A link, no password", text: "They sign in with a one-time link sent to their email." },
    { title: "A CV fills the profile", text: "Aplify Intelligence fills it in, and they check it. A CV is optional." },
    { title: "They say what and where", text: "Their choices decide the jobs they see on their dashboard." },
  ],
  /* What each step looks like to the person joining. Invented throughout. */
  scene: {
    label:
      "Joining a talent pool in four steps: an invitation in the thank-you email, a one-time sign-in link with no password, a CV that fills in the profile, and choosing the kinds of work wanted and how far to travel, which decide the jobs shown on their dashboard. Each step can be picked to play it",
    invite: {
      from: "Your organisation",
      subject: "Thanks for applying, Priya",
      body: "We've got your application. Want to hear about other jobs like this one?",
      cta: "Join our talent pool",
      consent: "Consent recorded",
    },
    link: {
      title: "Check your email",
      line: "We've sent a one-time link to priya@example.com",
      mail: "Your sign-in link",
      cta: "Sign in",
      done: "You're in",
      note: "No password to make, or to forget.",
    },
    cv: {
      file: "Priya-Shah-CV.pdf",
      reading: "Reading it",
      read: "Read",
      fields: [
        { label: "Recent role", value: "Night support worker" },
        { label: "Experience", value: "5 years, dementia and memory care" },
        { label: "Qualification", value: "NVQ Level 3 Health and Social Care" },
        { label: "Right to work", value: "UK citizen" },
      ],
      note: "Filled in by Aplify Intelligence. They check it before it is saved.",
    },
    wants: {
      what: "What kinds of work?",
      kinds: ["Support work", "Nights", "Senior carer", "Days", "Bank shifts"],
      /** Which of `kinds` they pick, in order. */
      picked: [0, 1, 2],
      where: "How far will you travel?",
      distance: "20 minutes",
      save: "Save and finish",
      done: "You're in the pool",
      /* What those choices do: the dashboard only shows jobs that fit them. */
      shows: {
        label: "Now on your dashboard",
        jobs: [
          { title: "Night support worker", place: "Headingley · 7 min" },
          { title: "Senior carer, nights", place: "Bramley · 12 min" },
        ],
        note: "Only jobs that fit what you chose.",
      },
    },
  },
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
  heading: "Not just a list of names. A reason to stay.",
  problem: "Most people aren't ready to apply first time. So joining gets them something: their own dashboard, in your brand, with the latest jobs for the work they chose.",
  points: [
    { lead: "One nudge at a time.", text: "Add a CV, finish your profile, turn on job alerts: the next useful step, never a list of chores." },
    { lead: "Stories from you.", text: "Articles and videos matched to their kind of work, so there is a reason to return." },
    { lead: "Recommend a friend.", text: "A personal invitation from someone who already likes you, linked back to them." },
    { lead: "Their profile, in their hands.", text: "They update their details, CV and job alerts, or leave, at any time." },
  ],
  /* Laid out after the real candidate dashboard, seen 18 Dec 2026 (header,
     six tiles, latest jobs, stories) plus the nudge from its build notes.
     Only the layout is the product's: the person, jobs and stories are
     invented. */
  screen: {
    label:
      "A candidate's talent pool dashboard on an employer's careers site. One nudge at a time: they add a CV, which fills in their details, then turn job alerts on. Six tiles show their details, CV, job alerts, stories, settings and recommend a friend, above the latest jobs for them and stories matched to their work",
    site: "Your careers site",
    context: "Care and support in Leeds",
    name: "Priya",
    hello: "Hi Priya, your profile at a glance",
    /* The one nudge showing, as the scene goes. */
    nudges: [
      { text: "Add your CV and we'll fill in your details.", cta: "Add a CV" },
      { text: "Turn on job alerts and hear about new jobs first.", cta: "Turn on" },
      { text: "You're all set. New jobs will come to you.", cta: "" },
    ],
    /* Six tiles, as on the real dashboard: a counter, and a sentence with
       one word picked out. `values` is the counter as the scene goes;
       `bar` tiles draw their progress along the bottom edge. */
    tiles: [
      { pre: "Share your", key: "basic details", post: "with us", values: ["3/8", "8/8"], bar: true },
      { pre: "Share your", key: "CV", post: "with us", values: ["0/1", "Reading", "1/1"], bar: true },
      { pre: "Subscribe to future", key: "job alerts", post: "", values: ["0/1", "1/1"], bar: true },
      { pre: "Some interesting", key: "stories", post: "about us", values: ["2 new"], bar: false },
      { pre: "", key: "Settings", post: "for profile, interests and privacy", values: [""], bar: false },
      { pre: "", key: "Recommend", post: "a friend", values: ["1 sent"], bar: false },
    ],
    jobsLabel: "Latest jobs for you",
    view: "Find out more",
    jobs: [
      { title: "Night support worker", place: "Headingley", far: "2 miles away", pay: "£13.10 an hour" },
      { title: "Senior carer", place: "Bramley", far: "4 miles away", pay: "£13.60 an hour" },
      { title: "Healthcare assistant", place: "City centre", far: "3 miles away", pay: "£12.90 an hour" },
    ],
    storiesLabel: "Stories for you",
    fresh: "New",
    stories: [
      { why: "For night staff", title: "A night shift on the memory care unit", read: "3 min read", fresh: true },
      { why: "For support workers", title: "From bank shifts to team leader in two years", read: "4 min read", fresh: true },
    ],
  },
} as const);

export const talentEmail = unwidow({
  id: "talent-email",
  eyebrow: "Staying in touch",
  heading: "New jobs that fit them, as they go live. Never the same job twice.",
  problem:
    "The people you turned down for one job don't check your careers site every week. Unless something tells them, the next right job passes them by, and you pay to reach them all over again.",
  points: [
    {
      lead: "New jobs, near them.",
      text: "An alert when a job goes live that fits the work they chose and how far they'll travel.",
    },
    {
      lead: "Never the same job twice.",
      text: "Each email only carries jobs they haven't been sent before.",
    },
    {
      lead: "Their data, their control.",
      text: "They can change what they hear about, or leave, whenever they want.",
    },
  ],
  /* Two alerts, so the second can show that no job comes round twice.
     Alerts go as jobs go live (the October 2026 deck), not weekly: Stephen
     is confirming which the product does (tracker, 18 Dec 2026). */
  email: {
    label:
      "A job alert from an employer to a talent pool member. The first carries three new jobs near them, each with its travel time and pay. The next carries two different jobs, none repeated",
    from: "Your organisation",
    to: "to Priya",
    hello: "Hi Priya,",
    view: "View job",
    foot: "Change what you hear about, or leave, at any time.",
    weeks: [
      {
        when: "Mon 4 Jan, 8:00",
        subject: "3 new jobs near you",
        intro: "Three new jobs, all within the 20 minutes you said you would travel.",
        jobs: [
          { title: "Support worker", place: "Headingley · 7 min", pay: "£12.80 an hour" },
          { title: "Night support worker", place: "Kirkstall · 4 min", pay: "£13.10 an hour" },
          { title: "Senior carer", place: "Horsforth · 12 min", pay: "£13.60 an hour" },
        ],
      },
      {
        when: "Thu 7 Jan, 9:30",
        subject: "2 new jobs near you",
        intro: "Two jobs that went live today. None you have been sent before.",
        jobs: [
          { title: "Healthcare assistant", place: "Meanwood · 9 min", pay: "£12.90 an hour" },
          { title: "Support worker, days", place: "Burley · 6 min", pay: "£12.80 an hour" },
        ],
      },
    ],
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

/**
 * One person opened, as the recruiter sees them (18 Dec 2026). Laid out
 * after the product's talent pool pop-up: header and actions, a summary
 * strip, then Overview, Notes and Jobs. Only the layout is the product's.
 * The person is the top result of the search drawn above; every name,
 * note, job and figure is invented. The score's parts and their weights
 * are the October 2026 deck's, and add up to the score shown.
 */
export const talentPerson = unwidow({
  eyebrow: "One person",
  heading: "Open anyone. Everything you need to make the call.",
  copy: "Their score and how it was reached, your team's notes, what they've applied for and the live jobs that fit. Email, call or find more people like them from the same place.",
  card: {
    label:
      "A talent pool member opened by a recruiter. A header with email, call, CV and find similar, a summary of score, availability, right to work and work status, and three tabs: an overview with a quality score of 94 broken into seven weighted parts, the team's notes with a new one being added, and the jobs they have applied for beside the live jobs that fit them",
    badge: "Talent pool member",
    initials: "HW",
    name: "Hannah Whitfield",
    meta: "Leeds · Joined 2 weeks ago",
    actions: ["Email", "Call", "CV"],
    similar: "Find similar",
    strip: [
      { label: "Quality score", value: "94 / 100" },
      { label: "Available", value: "Now" },
      { label: "Right to work", value: "UK citizen" },
      { label: "Work status", value: "Actively looking" },
    ],
    tabs: ["Overview", "Notes", "Jobs"],
    overview: {
      score: 94,
      title: "Quality score",
      text: "From her profile and CV. The parts marked are assessed by Aplify Intelligence, with its reasoning beside the score.",
      parts: [
        { label: "Experience", got: 22, of: 25, read: true },
        { label: "Right to work", got: 20, of: 20, read: false },
        { label: "Qualifications", got: 13, of: 15, read: true },
        { label: "Availability", got: 15, of: 15, read: false },
        { label: "Completeness", got: 10, of: 10, read: false },
        { label: "Specialisms", got: 9, of: 10, read: false },
        { label: "CV uploaded", got: 5, of: 5, read: false },
      ],
    },
    notes: {
      title: "Notes",
      typed: "Called her. Keen on days, can start in two weeks.",
      placeholder: "Add a note about this candidate",
      add: "Add note",
      team: "Your team sees notes too.",
      mine: { by: "Sam Okafor", when: "Just now" },
      earlier: { by: "Aisha Khan", when: "3 Dec", text: "Interviewed well for the Morley job. A close second." },
      statusTitle: "Status",
      status: [
        { label: "Happy to be contacted", value: "Yes" },
        { label: "Job alerts", value: "On" },
      ],
      switches: [
        { label: "Do not contact", text: "Hidden from searches." },
        { label: "Hired", text: "Placed, so also hidden from searches." },
      ],
    },
    jobs: {
      appliedTitle: "Applied for",
      applied: [{ title: "Autism support worker", place: "Morley", when: "12 Nov", stage: "Interviewed" }],
      fitTitle: "Live jobs that fit",
      fitNote: "Within 15 miles, nearest first: what her job alerts would send.",
      fit: [
        { title: "Support worker, days", place: "Headingley", far: "3 miles" },
        { title: "Learning disability support worker", place: "Pudsey", far: "6 miles" },
        { title: "Autism support worker", place: "Horsforth", far: "7 miles" },
      ],
    },
  },
} as const);

export const talentChecks = unwidow({
  eyebrow: "Profile checks",
  heading: "A second read of every profile. Your team still decides.",
  copy: "Aplify Intelligence reads each CV, fills in the profile and draws the career history to scale, so a gap shows before the interview, not during it. It shows its working, and it never decides.",
  /* The career history is drawn to scale between `from` and `to` (years,
     as decimals). The person is invented. */
  profile: {
    label:
      "One talent pool profile read a second time. A career history drawn to scale from 2018 to 2026 with three jobs, a five month gap marked between the first two, and bank shifts in a lane of their own. Below it, the CV checked against the profile: right to work and a qualification match, a driving licence differs, and a medication award is on the CV but not on the profile",
    name: "Priya Shah",
    role: "Night support worker",
    read: "CV read",
    timelineLabel: "Career history, to scale",
    from: 2018,
    to: 2026,
    ticks: [2018, 2020, 2022, 2024, 2026],
    jobs: [
      { title: "Care assistant", start: 2018, end: 2020.5 },
      { title: "Support worker", start: 2020.92, end: 2022.9 },
      { title: "Night support worker", start: 2022.9, end: 2026 },
    ],
    gap: { label: "5 month gap", start: 2020.5, end: 2020.92 },
    bank: { title: "Bank shifts", start: 2021.5, end: 2022.9 },
    checkLabel: "CV against profile",
    checks: [
      { item: "Right to work", result: "Matches", kind: "ok" },
      { item: "NVQ Level 3", result: "Matches", kind: "ok" },
      { item: "Driving licence", result: "Differs", kind: "differs" },
      { item: "Level 2 medication award", result: "Not on profile", kind: "missing" },
    ],
  },
} as const);

/**
 * One record per person (the October 2026 deck, "One person. One record.
 * One timeline."). Laid out after the product's candidate record. The
 * person and every event are invented.
 */
export const talentRecords = unwidow({
  id: "talent-records",
  eyebrow: "Records and consent",
  heading: "One person. One record. One timeline.",
  problem: "An applicant and a talent pool member are the same person, so they're the same record. Nothing is typed in twice.",
  points: [
    { lead: "Applications and the pool, joined up.", text: "Open a pool member and see what they applied for. Open an applicant and see whether they are in the pool." },
    { lead: "Notes follow the person.", text: "Wherever they are viewed, with who wrote them." },
    { lead: "Consent on record.", text: "When they joined and what they agreed to. They can ask for a copy of their data, or its deletion, at any time." },
  ],
  record: {
    label:
      "One person's record as a timeline: they applied from a job board advert, were shortlisted, opened and clicked a second-stage email, had a note added after a call, then joined the talent pool from the thank-you email",
    initials: "DO",
    name: "Daniel Okoye",
    line: "Senior carer · 4 miles away",
    pool: "In your talent pool",
    events: [
      { when: "Mon 09:12", title: "Applied", text: "Came from a job board advert" },
      { when: "Mon 14:30", title: "Shortlisted", text: "By Sam" },
      { when: "Tue 10:05", title: "Second-stage email", text: "Delivered · opened · clicked" },
      { when: "Tue 16:40", title: "Note from Sam", text: "Called him. Keen on nights, can start in two weeks." },
      { when: "Wed 09:00", title: "Joined the talent pool", text: "From the thank-you email" },
    ],
  },
} as const);

export const talentClose = unwidow({
  line: "The right person for your next job may have applied for your last one.",
  muted: "Keep them close.",
  cta: "Book a demo",
} as const);
