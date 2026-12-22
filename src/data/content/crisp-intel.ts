import { unwidow } from "@/utils/text/no-widow";

/**
 * Aplify Intelligence (`/aplify-intelligence`), written 19 Dec 2026.
 *
 * Stephen, 18 Dec: the site mentions the tidy-up in bits (Get found, Home)
 * but nowhere says how deep it goes, or that it exists to put right two
 * things nobody chose: recruiters typing the same thing differently, and
 * ATSs that have no proper place to hold it. Examples are mixed across
 * sectors on purpose (19 Dec 2026): one care job in the hero, a driver in
 * the title and description scenes, warehouse and office elsewhere. "One of the key things about
 * Aplify." He asked for the page to be written boldly from what is known,
 * and will say what cannot be claimed yet.
 *
 * SOURCES, read 19 Dec 2026: `APLIFY-FEATURES-AND-COPY.md` (the "Clean"
 * stage) and the product itself (Core: the title, pay, summary and
 * description services, the job family classifier, the job type resolver,
 * the region lookup, the place look-up with its postcode check, the feed
 * analyser, and PLAN-026 / PLAN-027).
 *
 * TO CONFIRM WITH STEPHEN (written as live, on his instruction to be bold):
 * - every fix named here is switched on for clients today
 * - "twelve regions", "about 40 words", and that each fix can be switched
 *   on or off per feed
 * - search understanding meaning (the product has it; is it on?)
 * - the tone-of-voice claim (the product takes a client's own guidance)
 *
 * Rules kept: "Aplify Intelligence", never "AI", for Aplify's own work; no
 * ATS is named; every person, job and figure in a drawing is invented and
 * set in Leeds, as on the rest of the site. Nothing here is a client's data.
 */

export const intelMeta = {
  title: "Aplify Intelligence - Every job tidied before anyone sees it",
  description:
    "Aplify Intelligence puts right what an ATS feed gets wrong on every job: title, pay, place, region, job family, summary and description.",
  path: "/aplify-intelligence",
} as const;

export const intelHero = unwidow({
  eyebrow: "Aplify Intelligence",
  lead: "The job is good.",
  accent: "The data isn't.",
  standfirst:
    "Every job that leaves an ATS carries the same handful of faults: a shouted title, pay as a riddle, a place no map has heard of. Aplify Intelligence puts each one right before a single person sees it.",
  primary: "Book a demo",
  /* One job, field by field: what arrived, and what it became. Nine fields,
     because that is how far it goes. `raw` is what the feed held. */
  fields: [
    { field: "Title", raw: "SUPPORT WKR - WAKING NIGHTS - HEADINGLEY (PERM) REF 4471", clean: "Support worker" },
    { field: "Pay", raw: "13.10 GBP Hourly (+12.07% hol)", clean: "£13.10 an hour" },
    { field: "Place", raw: "HDG / Headingley Ln / LS6", clean: "Headingley, Leeds" },
    { field: "Region", raw: "W.YORKS", clean: "Yorkshire and the Humber" },
    { field: "Hours", raw: "WAKING NIGHTS 3X12", clean: "Waking nights" },
    { field: "Job type", raw: "PERM P/T", clean: "Permanent, part time" },
    { field: "Job family", raw: "Not in the feed", clean: "Care and support", missing: true },
    { field: "Summary", raw: "Not in the feed", clean: "Written for the job card", missing: true },
    { field: "Description", raw: "One block, 2,300 characters", clean: "Four headed sections" },
  ],
  from: "As it arrived",
  to: "As people see it",
  working: "Tidying",
  done: "Tidied",
  count: "{n} of {total} put right",
  label:
    "One job from an ATS feed, tidied field by field by Aplify Intelligence: the title, pay, place, region, hours, job type, job family, summary and description",
} as const);

export const intelWhy = unwidow({
  eyebrow: "Why jobs arrive like this",
  heading: "Nobody did anything wrong. The job still reads badly.",
  copy: "There are two reasons, and neither is your team's fault. Fixing them by hand means asking busy people to type more carefully, for ever.",
  causes: [
    {
      title: "Ten recruiters, ten ways",
      text: "One writes £12.60ph. One writes 12.60 per hour. One puts the town in the title, another the shift. Each is fine on its own. Together they're a search nobody can filter.",
      points: ["The same pay, written five ways", "The same region, spelled three ways", "Shifts, towns and codes in the title"],
    },
    {
      title: "One box is all the ATS has",
      text: "An ATS was built to run hiring, not to publish adverts. Pay is a line of free text. The place is a site code. There's nowhere to write a summary, and the description is one block.",
      points: ["Pay as text, not as a figure", "A site code where a place should be", "No summary, no headings, no job family"],
    },
  ],
  /* The two drawings (Stephen, 19 Dec 2026: the section was plain). Left:
     what six recruiters typed for the same three things. Right: the form
     an ATS gives them, and the fields it has no box for. Invented. */
  people: {
    title: "What six recruiters typed",
    entries: [
      { who: "AK", field: "Pay", text: "£12.60ph" },
      { who: "JS", field: "Pay", text: "12.60 per hour" },
      { who: "RM", field: "Title", text: "Warehouse Op - Leeds - Nights" },
      { who: "TB", field: "Title", text: "WHSE OPERATIVE (NIGHTS)" },
      { who: "DP", field: "Region", text: "W.Yorks" },
      { who: "LH", field: "Region", text: "West Yorkshire" },
    ],
    label: "Six recruiters' entries: the same pay typed two ways, the same title two ways and the same region two ways",
  },
  form: {
    title: "New vacancy",
    boxes: [
      { label: "Salary", value: "Free text" },
      { label: "Location", value: "SITE-014" },
      { label: "Description", value: "One box" },
    ],
    missing: ["Summary", "Job family", "Region"],
    missingNote: "No field",
    label: "An ATS vacancy form with a free-text salary box, a site code for the location and one box for the description, and no field for a summary, a job family or a region",
  },
} as const);

export const intelPay = unwidow({
  id: "intel-pay",
  eyebrow: "Pay",
  heading: "Five ways to write the same pay. One way to show it.",
  problem:
    "Pay is the first thing people look for and the least consistent thing in a feed. Written as free text, it can't be searched, sorted, compared or sent to Google as a figure.",
  points: [
    { lead: "One format, every job.", text: "An hourly rate reads as an hourly rate and a salary as a salary, the same way on every advert." },
    { lead: "Ranges and limits kept.", text: "From, up to, and from one figure to another all survive, and read the way people say them." },
    { lead: "Never a guess.", text: "Notes in brackets are set aside. If there is no real figure, no pay is shown." },
  ],
  /* What five recruiters typed, and what each becomes. The last has no
     figure in it at all, so nothing is shown. Invented. */
  rows: [
    { raw: "13.10 GBP Hourly (+12.07% hol)", clean: "£13.10 an hour" },
    { raw: "£13.10ph", clean: "£13.10 an hour" },
    { raw: "25000-28000 pa (pro rata)", clean: "£25,000 to £28,000 a year" },
    { raw: "Up to £45,000 per annum", clean: "Up to £45,000 a year" },
    { raw: "0", clean: "Not shown" },
  ],
  from: "In the feed",
  to: "On the advert",
  foot: "A real figure, so it can be searched, sorted and sent to Google.",
  label:
    "Five pay values as recruiters typed them, each shown in one consistent format, and one with no real figure that is not shown at all",
} as const);

export const intelPlace = unwidow({
  id: "intel-place",
  eyebrow: "Place and region",
  heading: "A place name is not a place.",
  problem:
    "A feed gives a site code, or an address with a name in it. Look that up and a depot called Richmond House lands in Richmond, two counties away, and every travel time after it is wrong.",
  points: [
    { lead: "The postcode wins.", text: "When a name and a postcode disagree, the job goes where the postcode says." },
    { lead: "A pin on the map.", text: "Every job gets one, which is what makes nearest-first and travel time possible." },
    { lead: "One list of regions.", text: "W.Yorks, West Yorkshire and WEST YORKS become one region people can filter by." },
  ],
  scene: {
    raw: "Richmond House, 14 Low Lane, LS11 9XX",
    wrong: { name: "Richmond", note: "Matched on the name", miles: "58 miles out" },
    right: { name: "Holbeck, Leeds", note: "Matched on the postcode" },
    region: { label: "Region", spellings: ["W.YORKS", "West Yorkshire", "WEST YORKS"], clean: "Yorkshire and the Humber" },
    travel: "11 min by bus",
    travelLabel: "From Kirkstall",
    label:
      "An address with a misleading name in it: the job is placed by its postcode in Holbeck, Leeds, not in Richmond, its three region spellings become one, and a travel time can be worked out",
  },
} as const);

export const intelTitle = unwidow({
  id: "intel-title",
  eyebrow: "Title and job family",
  heading: "A title people search for. Filed where they would look.",
  problem:
    "With nowhere else to put them, the shift, the town, the contract and a reference all end up in the title. Nobody types that into a search box.",
  points: [
    { lead: "The role, and nothing else.", text: "Towns, shifts, pay and references come out of the title and go where they belong." },
    { lead: "What matters stays.", text: "Licences, registrations, grades and seniority are part of the job, so they are kept exactly as written." },
    { lead: "Sorted into your families.", text: "Each job is filed under your own job families and roles, so the filters match how you hire." },
  ],
  scene: {
    /* The title in pieces, and where each piece goes. `to` is a field on
       the right; "drop" is thrown away. Invented. */
    pieces: [
      { text: "HGV DRIVER (CLASS 1)", to: "title" },
      { text: "NIGHTS", to: "hours" },
      { text: "HOLBECK", to: "place" },
      { text: "PERM", to: "type" },
      { text: "REF 4471", to: "drop" },
    ],
    fields: [
      { key: "title", label: "Title", value: "HGV driver (Class 1)" },
      { key: "hours", label: "Hours", value: "Nights" },
      { key: "place", label: "Place", value: "Holbeck" },
      { key: "type", label: "Job type", value: "Permanent" },
    ],
    dropped: "Reference set aside",
    kept: "Licence class kept",
    family: { label: "Job family", path: ["Driving", "HGV driver"] },
    from: "The title in the feed",
    label:
      "A title holding a role, a shift, a town, a contract type and a reference, taken apart: the role and its licence class stay as the title, the rest go to their own fields, and the job is filed under Driving, HGV driver",
  },
} as const);

export const intelWords = unwidow({
  id: "intel-words",
  eyebrow: "Summary and description",
  heading: "The words get rewritten. The facts don't move.",
  problem:
    "The description arrives as one block, often in capitals, opening with the pay and the reference all over again. There's no short version for a job card, because the ATS never had a box for one.",
  points: [
    { lead: "A summary for the card.", text: "About 40 words that open on the job and say what it asks for, written from the description itself." },
    { lead: "Headings people can scan.", text: "The same content, in clear sections. A list stays a list. Prose stays prose." },
    { lead: "In your voice.", text: "Your own tone and your own words for things: your customers, your sites, your teams." },
  ],
  scene: {
    from: "The description in the feed",
    to: "On the job page",
    /* The readable lines of the wall, so the rewrite can be traced. */
    raw: [
      "HGV DRIVER CLASS 1 NIGHTS HOLBECK REF 4471 £17.50PH",
      "DUTIES: TRUNKING RUNS, VEHICLE CHECKS, HANDOVER TO OPERATIVES",
      "ESSENTIAL: C+E LICENCE, DRIVER CPC. DESIRABLE: 1 YR EXP",
    ],
    summaryLabel: "Summary for the job card",
    summary:
      "Join us as a Class 1 driver on nights. You'll run trunking routes between our depots, check your vehicle over and hand over to your colleagues at each end. You'll need a C+E licence and a current Driver CPC, and a year's experience helps.",
    headings: ["About the role", "What you'll do", "What you'll need", "What you get"],
    voice: { label: "Your voice", from: "operatives", to: "your colleagues" },
    gone: "Pay and reference taken out: the advert already shows them",
    label:
      "A job description that arrives as one block in capitals, rewritten into four headed sections with a 40-word summary, in the employer's own words, with the repeated pay and reference removed",
  },
} as const);

export const intelGuard = unwidow({
  eyebrow: "The rule it works to",
  heading: "It works on the advert's words. Never its facts.",
  /* It does read people's CVs in the talent pool (and says so there: "it
     shows its working, and it never decides"), so this page must not say it
     never works on people, as Get found's line does. */
  copy: "Every figure, duty and requirement on the finished advert was in the job you sent. Where it reads a CV, in the talent pool, it shows its working and leaves the decision to you.",
  rules: ["Never adds a duty", "Never adds a benefit", "Never adds a requirement", "Never decides about a person"],
} as const);

export const intelRun = unwidow({
  eyebrow: "How it runs",
  heading: "Once per job. Again only when something changes.",
  copy: "It isn't a project and nobody has to press anything. It runs as jobs arrive.",
  /* A week in one job's life, drawn (Stephen, 19 Dec 2026: the table was
     weak). `parts` are the hero's nine fields by name. */
  moments: [
    { when: "Monday night", what: "The job arrives", note: "All nine parts are tidied" },
    { when: "Wednesday", what: "The pay changes in your ATS", note: "Picked up on the next import" },
    { when: "Wednesday night", what: "Only the pay is redone", note: "Eight parts left exactly as they were" },
  ],
  parts: ["Title", "Pay", "Place", "Region", "Hours", "Job type", "Job family", "Summary", "Description"],
  /** The part that changes mid-week: its place in `parts`. */
  changed: 1,
  kept: "Your original is kept beside it, untouched",
  points: [
    { lead: "Switch any fix off.", text: "Each one can be turned on or off for a feed." },
    { lead: "Tidy a job again.", text: "Any job, from the dashboard, whenever you like." },
    { lead: "A new feed in minutes.", text: "Read and mapped by Aplify Intelligence, then checked by a person." },
  ],
  label:
    "One job across a week: all nine parts are tidied when it arrives on Monday night, the pay changes in the ATS on Wednesday, and that night only the pay is redone while the other eight are left as they were",
} as const);

export const intelBase = unwidow({
  eyebrow: "Why it matters",
  heading: "Everything else Aplify does stands on this.",
  copy: "A search can only filter what's consistent. A map can only pin what has a place. Google can only show pay if it's a figure.",
  /* Six cards in the Home overview's manner (Stephen, 19 Dec 2026): the
     words, then a small scene that plays when the card is hovered, or on
     screen where there is no hover. `mini` picks the scene. */
  items: [
    { mini: "filter", title: "A search that filters", text: "By job family, region, hours and pay, because every job now has them.", href: "/job-search", link: "Job search" },
    { mini: "travel", title: "Minutes, not miles", text: "Nearest first and the travel time, because every job has a pin.", href: "/job-search", link: "Travel time" },
    { mini: "google", title: "Found on Google", text: "Title, pay, place and dates labelled the way Google for Jobs asks.", href: "/get-found", link: "Get found" },
    { mini: "ai", title: "Read by AI search", text: "A clear advert in plain words is one an assistant can quote.", href: "/get-found", link: "AI search" },
    { mini: "feed", title: "A feed worth sending", text: "The same clean job goes back out to wherever else you advertise.", href: "/get-found", link: "Where jobs go" },
    { mini: "people", title: "People found in plain words", text: "The same reading, of CVs: profiles filled in and people matched to a job.", href: "/talent-pool", link: "Talent pool" },
  ],
  /* What each small scene shows. Invented, and set in Leeds. */
  minis: {
    filter: { chips: ["Driving", "Yorkshire and the Humber", "Nights"], from: "128 jobs", to: "12 jobs" },
    travel: {
      rows: [
        { title: "Support worker", min: "7 min" },
        { title: "Night warehouse operative", min: "11 min" },
        { title: "Customer service adviser", min: "13 min" },
      ],
      head: "Nearest first",
    },
    google: { labels: ["Title", "Pay", "Place", "Dates"], head: "What Google is told" },
    ai: { ask: "Night driving jobs near Holbeck?", answer: "HGV driver (Class 1), nights, Holbeck. £17.50 an hour." },
    feed: { job: "HGV driver (Class 1)", places: ["Your site", "Google", "Job boards"] },
    people: {
      ask: "Carers with night experience",
      rows: [
        { name: "Hannah Whitfield", score: "94" },
        { name: "Daniel Okoye", score: "88" },
      ],
    },
  },
} as const);

export const intelClose = unwidow({
  line: "How many of your jobs still read",
  muted: "the way your ATS wrote them?",
  cta: "Book a demo",
} as const);
