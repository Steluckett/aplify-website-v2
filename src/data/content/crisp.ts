/**
 * Copy for the CRISP home page (branch `design/crisp-home`).
 *
 * Source of truth: the Aplify Bible (Claude Doc, 15 Dec 2026) and the
 * sitemap proposal (claude.ai/artifact/2hQZEQ5UKdJ77NiKxnGKAX). Lines in
 * quotes below are the Brand Playbook's own (page 8/9) or the product
 * tour's. Every figure and quote is from the approved list in
 * V2_HANDOVER §5 and is re-used from `site.ts` rather than retyped, so a
 * correction there carries through.
 *
 * NO "Illustrative" LABELS (Stephen, 15 Dec 2026). A drawn example is
 * obviously an example, and the label was clutter. Do not caption drawings
 * as illustrative. Two guards stay, because they are claims, not labels:
 * "An example, not a client result" on the Aplify Apply cost sum, and
 * "Nobody can promise the answer" under the AI search chat.
 */
/*
 * THREE COPY RULES (Stephen, 15 Dec 2026). They bind every CRISP page:
 *
 * 1. Aplify's own AI is "Aplify Intelligence", never "AI". ("AI search"
 *    stays: that names other people's tools, such as ChatGPT, not ours.)
 * 2. Applications land in the client's Aplify DASHBOARD. On ATSs, be open:
 *    "already integrated with major ATSs; if yours isn't yet, it is on its
 *    way or can be built for you" (Stephen, later on 15 Dec 2026, replacing
 *    the earlier "only on request" wording, which read as a blocker). A
 *    client does not need an ATS at all: jobs can be created in Aplify.
 *    The pages were reworded to this on 15 Dec 2026.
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
  /* The product pages, in the sitemap's order (Aplify Intelligence added
     19 Dec 2026, on Stephen's say, "for now"). The demo is the button.
     `note` is the line under each in the phone menu: what the page is. */
  links: [
    { label: "Aplify Apply", href: "/aplify-apply", note: "The application people finish" },
    { label: "Job search", href: "/job-search", note: "A search people can use" },
    {
      label: "Get found",
      href: "/get-found",
      note: "Google, AI search and the job boards",
      /* Its own pages, one per search (23 Dec 2026): the header opens them
         as a panel under the bar, the phone menu lists them under the row. */
      overview: { label: "Get found", note: "Everywhere your jobs go, on one page" },
      more: [
        { label: "AI search", href: "/get-found/ai-search", note: "Be the job an assistant can read and recommend", marks: ["openai", "gemini", "perplexity"] },
        { label: "Google for Jobs", href: "/get-found/google-for-jobs", note: "Your jobs in the jobs box, under your own name", marks: ["google"] },
        { label: "SEO for your jobs", href: "/get-found/seo-for-jobs", note: "Every job on your own site, where search engines can read it", marks: ["google", "bing", "yahoo", "duckduckgo"] },
      ],
      open: "Show the Get found pages",
    },
    { label: "Platform", href: "/platform", note: "Jobs, applications and reports in one place" },
    { label: "Talent pool", href: "/talent-pool", note: "The people who want to work for you" },
    { label: "Aplify Intelligence", href: "/aplify-intelligence", note: "Every job tidied before anyone sees it" },
  ],
  /* The header since 23 Dec 2026 (Stephen): the six product pages fold
     into ONE item, "Product", which opens the same panel Get found had, so
     there is room for Customers and Guides. Pricing joins them in the bar.
     The phone menu lists the product pages, then these three. */
  product: { label: "Product", open: "Show the product pages", foundLabel: "Get found, in depth" },
  pages: [
    { label: "Customers", href: "/customers", note: "Careers sites running Aplify today" },
    { label: "Guides", href: "/guides", note: "Plain answers on being found and applied to" },
  ],
  pricing: { label: "Pricing", href: "/pricing", note: "What it costs and what it takes" },
  /** The phone menu's button and sheet, for screen readers. */
  menu: { open: "Open menu", close: "Close menu", label: "Menu" },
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
    "Aplify sits between your jobs and the people looking for them: a job search that works like the apps on their phone, and an application they actually finish.",
  standfirstStrong: "No account. No redirect.",
  primary: "Book a demo",
  secondary: "See how it works",
  secondaryHref: "#what-aplify-does",
  /* Home's second button (22 Dec 2026): it opens Ask Aplify and asks this
     for the visitor, so the whole of Aplify is one tap and one screen. The
     answer is written, not generated: see `OVERVIEW` in the knowledge file,
     whose question must match this one. */
  ask: {
    label: "Aplify in a nutshell",
    question: "What does Aplify do, in a nutshell?",
    /* The few extra words the button opens to show on a first visit
       (`v2/nutshell-spotlight.tsx`). Short: it has to fit a phone. */
    nudge: { line: "Short on time?" },
  },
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

/*
 * The ATS logos under "Nothing replaced" (Stephen, 22 Dec 2026). They
 * replaced the dashboard quote there. The claim is narrow on purpose: Aplify
 * READS THE JOB FEED these systems can send, which is true of them without
 * a formal integration, so the label never says "integrated" or "partner".
 * "and plenty more" keeps it from reading as the whole list. Shown in their
 * own colours. This is the one place the site names ATSs; written copy and
 * Ask Aplify still name none. Each file came from the vendor's own website
 * on 22 Dec 2026 (TribePad's is white on their site, so it is set in their
 * own purple here). `ratio` is width over height.
 */
export const crispAtsLogos = unwidow({
  label: "Reads the job feed from the ATS you already use. These, and plenty more.",
  logos: [
    { name: "TribePad", src: "/assets/ats/tribepad.svg", ratio: 4.13 },
    { name: "Workday", src: "/assets/ats/workday.svg", ratio: 2.12, shift: -0.14 },
    { name: "Eploy", src: "/assets/ats/eploy.svg", ratio: 2.6, shift: 0.06 },
    { name: "Greenhouse", src: "/assets/ats/greenhouse.svg", ratio: 4.47 },
    { name: "Sona", src: "/assets/ats/sona.png", ratio: 3.7 },
    { name: "Teamtailor", src: "/assets/ats/teamtailor.svg", ratio: 9.32 },
    { name: "Jobtrain", src: "/assets/ats/jobtrain.svg", ratio: 3.55 },
    { name: "iCIMS", src: "/assets/ats/icims.svg", ratio: 5.91 },
    { name: "Oleeo", src: "/assets/ats/oleeo.png", ratio: 2.75 },
    { name: "Hireful", src: "/assets/ats/hireful.svg", ratio: 4.67 },
    { name: "BambooHR", src: "/assets/ats/bamboohr.svg", ratio: 7.08 },
    { name: "Bullhorn", src: "/assets/ats/bullhorn.svg", ratio: 2.62 },
    { name: "Lever", src: "/assets/ats/lever.png", ratio: 4.05 },
    { name: "Cornerstone", src: "/assets/ats/cornerstone.svg", ratio: 6.43 },
    { name: "Ashby", src: "/assets/ats/ashby.svg", ratio: 3.05 },
    { name: "Jobvite", src: "/assets/ats/jobvite.svg", ratio: 4.55 },
  ],
} as const);

export const crispProblem = unwidow({
  eyebrow: "The problem",
  heading:
    "Most recruitment teams don't have a traffic problem. They have a completion problem.",
  /* Widened 17 Dec 2026 (Stephen): people drop out across the whole
     journey, not only at the form, and Home has to say so before it shows
     what Aplify does about each part. No figures beyond the approved one. */
  body: "It's never one big thing. It's death by a thousand cuts. You pay for the advert, the board, the social post and the careers site, then people drop away at every step, and you never see them go. That's the bit that hurts.",
  /* The hinge into the answer (Stephen, 21 Dec 2026): who is saying this.
     The Aurora site's "Why we built it" line, without its last sentence,
     which tied the whole story to the form. */
  /* Not shown from 22 Dec 2026 (Stephen: off Home for now, may be used
     elsewhere). Kept here so the approved wording is not lost. */
  closingMuted: "Aplify wasn't built by software people trying to understand recruitment.",
  closing: "It was built by recruitment people who got tired of the software.",
  /* The cuts (Stephen, 21 Dec 2026): the playbook's "death by a thousand
     cuts" drawn as a route that thins at eight places, in the order a
     candidate meets them. They are the places the five chapters beneath
     answer, not only the form: found, search, the apply journey, the
     silence after it, and being let go for good. No figures: there are no
     approved ones. */
  cuts: {
    label:
      "A candidate's route from your advert, getting thinner at eight cuts: not found, can't say how far, sent elsewhere, make an account, 50 form fields, on a phone, silence, never heard again. Only a few are still there at the end",
    items: [
      "Not found",
      "Can't say how far",
      "Sent elsewhere",
      "Make an account",
      "50 form fields",
      "On a phone",
      "Silence",
      "Never heard again",
    ],
    end: "Actually applied",
  },
  /* The leak (Stephen, 17 Dec 2026): the problem drawn as people dropping
     away at each of the three places, which is what the paragraph says and
     what the rest of Home answers. It replaced a single line on a chart,
     which was SonicJobs' own device. No figures on the gates: there are no
     approved ones. Only the form's share is real, and it is drawn to it
     (Brandon Trust: 85% left at the ATS form). */
  leak: {
    label:
      "People who click through to a job drop away at three places: the job advert, the job search and the apply form. Few are left to apply",
    start: "They click through",
    end: "They apply",
    gates: [
      { label: "The job advert", short: "Advert", why: "They can't make sense of it" },
      { label: "The job search", short: "Search", why: "It can't say how far away it is" },
      { label: "The apply form", short: "Form", why: "It asks for an account first" },
    ],
  },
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
  /* The race (Stephen, 17 Dec 2026): two candidates tap Apply at the same
     moment. Each lane is a window that follows its candidate through the
     journey, one stop in focus at a time. No timings: there are no approved
     figures for how long either takes. The step counts are real. */
  start: "Taps Apply",
  apply: "Apply",
  step: "Step",
  of: "of",
  left: {
    label: "The ATS way",
    stops: [
      "Create an account",
      "Choose a password",
      "Check your email to confirm",
      "Sent to a different web address",
      "Twenty fields, most already on your CV",
    ],
    /** The stop that takes the candidate somewhere else: the path to it is broken. */
    leavesAt: 3,
    /** The address bar on that stop, before and after. Invented, on example domains. */
    address: { before: "yourcompany.example", after: "apply.another-site.example" },
    foot: "Most people leave.",
  },
  right: {
    label: "With Aplify Apply",
    stops: ["A few quick questions", "Your details, on the same page", "Add your CV"],
    done: "Done",
    foot: "Same page, same brand. Straight into your Aplify dashboard.",
    tags: ["No account", "No redirect", "Built for phones"],
    yes: "Yes",
    no: "No",
  },
  statementMuted: "Nobody remembers which ATS you use.",
  statement: "They remember how applying felt.",
} as const);

export const crispHow = unwidow({
  eyebrow: "How it works",
  heading: "Keep what you run. Lose the friction.",
  standfirst:
    "Aplify replaces nothing you already run. Jobs come from your ATS, or you create them in Aplify, and every application lands in your Aplify dashboard.",
  tabs: [
    {
      label: "Get found",
      title: "Jobs come in and get cleaned up",
      short: "Tidied once, then sent to Google, AI search and the boards.",
      body: "Every job is collected from your ATS, or created in Aplify, tidied once by Aplify Intelligence (clearer titles, the pay up front, a pin on the map) and sent to Google for Jobs, AI search and the job boards. When it closes, it comes down everywhere.",
      rows: [
        { raw: "WHSE OP - Nights (Grade 2) REF 2231", clean: "Night warehouse operative" },
        { raw: "£25,500-£26,100 pa pro rata", clean: "£12.60 an hour" },
        { raw: "W.Yorks / LDS / Leeds North", clean: "Leeds · 2.1 miles" },
      ],
      /* The platforms' own marks, as on Get found (Stephen, 15 Dec 2026:
         logos for trust). On the tab card, and with a label in its panel. */
      sent: {
        label: "Sent to",
        marks: ["google", "bing", "openai", "gemini", "perplexity"],
        and: "and your job boards",
        link: { label: "See where your jobs go", href: "/get-found#google-for-jobs" },
      },
    },
    {
      label: "Job search",
      title: "People find a job near them",
      short: "Nearest first, with the travel time, on your own site.",
      body: "A job search on your own careers site and landing pages: search by job and place, nearest first, and the travel time by car, bus or on foot.",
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
      body: "A short application on the same page, built for phones. Each one lands in your Aplify dashboard with the channel that brought them, and in your ATS too where it is connected.",
      rows: [
        { raw: "Application received", clean: "In your dashboard" },
        { raw: "Source", clean: "Facebook · Nights campaign" },
        { raw: "Status", clean: "Candidate emailed" },
      ],
    },
  ],
} as const);

/**
 * Home as the one-stop overview (Stephen, 17 Dec 2026): "someone to get the
 * message straight away, what Aplify does. It's the whole experience", not
 * only Aplify Apply. So after the completion problem comes one section that
 * says what Aplify is, as the five stages of the journey in order, and then
 * a chapter for each stage that links to its own page. These replace the
 * three "How it works" tabs, which hid two thirds of the story behind
 * clicks and left out candidate emails and the talent pool.
 */
export const crispWhat = unwidow({
  id: "what-aplify-does",
  eyebrow: "What Aplify does",
  /* In two parts so the second can take its own line from `lg` (Stephen,
     22 Dec 2026: turn over after the comma). */
  heading: "Every step a candidate takes,",
  headingRest: "with fewer places to give up.",
  lead: "Aplify takes your jobs, tidies them up and gets them found. People get a proper search and a short application, hear from you at every step, and you keep them for next time.",
  stages: [
    {
      href: "#get-found",
      label: "Get found",
      /* The cleaning has its own band under the overview now (19 Dec 2026),
         so this card is only about where the jobs go. */
      title: "Found wherever people look",
      text: "Out to search engines, Google for Jobs, AI search and the job boards. Closed means closed, everywhere.",
    },
    {
      href: "#job-search",
      label: "Job search",
      title: "A search people can use",
      text: "Nearest first, with travel times and filters you choose. On your own careers site and landing pages.",
    },
    {
      href: "#aplify-apply",
      label: "Aplify Apply",
      title: "An application they finish",
      text: "A short form on the same site. No account, no redirect, no pinching and zooming.",
    },
    {
      href: "#platform",
      label: "Platform",
      title: "Everyone kept informed",
      text: "Candidates, applications and talent pool members in one place. Nobody left guessing.",
    },
    {
      href: "#talent-pool",
      label: "Talent pool",
      title: "Kept for next time",
      text: "Missed out, or just want to stay in touch? They hear about the next job that fits.",
    },
  ],
} as const);

/**
 * The band between the overview and the chapters (Stephen, 19 Dec 2026).
 * Aplify Intelligence is not a sixth stage of the journey: it is what the
 * five stand on. So it is not a card in the overview; it gets one band of
 * its own, said once, before the chapters that depend on it, and each
 * chapter then names what a clean job makes possible there. `fields` are
 * the rows the small scene reads, by name, from the Aplify Intelligence
 * page's own job (`intelHero.fields`).
 */
export const crispIntelBand = unwidow({
  id: "aplify-intelligence",
  eyebrow: "Aplify Intelligence",
  heading: "Your ATS wasn't built for this bit.",
  copy: "It's nobody's fault. It was built to run hiring, not to publish adverts. So every job gets put right before anyone sees it: title, pay, place, summary and the full job description. Clean data is the foundation. Everything else is built on it.",
  link: { label: "See everything it puts right", href: "/aplify-intelligence" },
  fields: ["Title", "Pay", "Place", "Summary"],
  from: "From your ATS",
  to: "On your site",
  label: "Four fields of one job as the ATS sent them, each read by Aplify Intelligence and put right: the title, the pay, the place and the summary",
} as const);

export const crispChapters = unwidow({
  found: {
    id: "get-found",
    eyebrow: "Get found",
    /* About where jobs go, and no longer the tidy-up (19 Dec 2026): Aplify
       Intelligence has its own band above the chapters and its own page.
       Each chapter now says, once, what a clean job makes possible there. */
    heading: "Your jobs, found wherever people look.",
    problem:
      "Most job hunts start on Google, an AI assistant or a job board. Not on your careers site. Write a cracking advert, label it wrong, and it may as well be in a drawer.",
    points: [
      {
        lead: "In Google's jobs box.",
        text: "Every job carries the title, pay, place and dates Google asks for. Real figures, real places.",
      },
      {
        lead: "Built for SEO.",
        text: "Every job gets its own page on your site, with the whole job in it for search engines to read.",
      },
      {
        lead: "Read by AI search.",
        text: "Say it plainly and an assistant can find it and quote it. No wall of capitals.",
      },
      {
        lead: "Out to your job boards.",
        text: "One clean feed to wherever else you advertise. When a job closes, it comes down everywhere. No chasing ghosts.",
      },
    ],
    marks: ["google", "bing", "openai", "gemini", "perplexity"],
    link: { label: "See where your jobs go", href: "/get-found" },
  },
  search: {
    id: "job-search",
    eyebrow: "Job search",
    heading: "A job search that works like the apps on their phone.",
    problem:
      "Most careers sites give you a keyword box and a very long list. Forty jobs in, you find the one you liked is an hour's drive away, or it's nights when you wanted days. People want to find the job that's right for them, and to know how long it takes to get there.",
    points: [
      {
        lead: "Nearest first.",
        text: "Every result shows the time by car, bus or on foot. Every job has a real place on the map, so it can.",
      },
      { lead: "List, grid or map.", text: "People browse however they like, and filter by the things that matter: role, hours, region." },
      { lead: "On your own site.", text: "Your careers site and your landing pages, in your brand. Not ours." },
    ],
    link: { label: "See the job search", href: "/job-search" },
  },
  apply: {
    id: "aplify-apply",
    eyebrow: "Aplify Apply",
    heading: "An application people actually finish.",
    problem:
      "A typical ATS wants an account, a password and a confirmation email before it even asks one question. Try that on your phone, on a ten-minute break, with your bus about to turn up. You'd give up too.",
    points: [
      { lead: "No account, no redirect.", text: "They apply on the page, on the site they're already on." },
      { lead: "A few questions first.", text: "People find out early whether the job's right for them, before they've filled anything in." },
      { lead: "Built for phones too.", text: "Big buttons, short steps and nothing to pinch or zoom. One thumb does the job." },
    ],
    link: { label: "See Aplify Apply", href: "/aplify-apply" },
  },
  platform: {
    id: "platform",
    eyebrow: "Platform",
    /* Two short sentences, a line each. The column holds about 29
       characters a line: "Every application in one place." was 31, so each
       sentence wrapped and the headline ran to four ragged lines (Stephen,
       18 Dec 2026). */
    heading: "Nobody left wondering. Not them, not you.",
    problem:
      "After they apply, most people hear nothing. And you're left piecing together who applied, and from where. Then someone asks how the campaign did, and the honest answer is three spreadsheets and a shrug.",
    points: [
      {
        lead: "One dashboard.",
        text: "Every application lands with the channel that brought it, so you can report on what's working.",
      },
      { lead: "Emails in your voice.", text: "Candidates hear from you at every step, and it sounds like you." },
      {
        lead: "With your ATS, or without one.",
        text: "Aplify is already integrated with major ATSs. And you don't need one at all, if you'd prefer.",
      },
    ],
    link: { label: "See the platform", href: "/platform" },
  },
  talent: {
    id: "talent-pool",
    eyebrow: "Talent pool",
    /* Not only people who applied and missed out (Stephen, 22 Dec 2026):
       the pool is also for people who searched, found nothing that fitted
       and want to hear when something does. */
    heading: "The people who want to work for you, kept for the right job.",
    problem:
      "Some people search and don't find the right job. Others apply and just miss out. Either way they wanted to work for you, and they're working for your competitor by the time the right job turns up. The talent pool keeps them in touch, and gives you somewhere to find them.",
    /* Both halves (Stephen, 17 Dec 2026: "only half of it is recruiter"):
       what the candidate gets, then what the recruiter can do. */
    points: [
      {
        lead: "A dashboard of their own.",
        text: "They sign in with an email link, so there's no password to forget. Latest jobs, stories from you, their own profile.",
      },
      { lead: "New jobs by email.", text: "Jobs that fit them, as they go live. Never the same one twice." },
      {
        lead: "Search by skills.",
        text: "Recruiters search in plain words, and get a quality score with the reasons behind it.",
      },
    ],
    link: { label: "See the talent pool", href: "/talent-pool" },
  },
} as const);

/**
 * Home's own job search scene (Stephen, 17 Dec 2026): the search being used,
 * not a still of it. Somebody types where they live, picks a suggestion and
 * gets jobs nearest first by car, each with its pay, then looks at them as a grid, a list and a
 * map. Four jobs in the grid and on the map, eight in the list. Every job has an Apply button. Places are real parts of Leeds; the jobs and
 * times are invented, and match the hero demo's.
 */
export const crispSearchScene = unwidow({
  label:
    "A job search: somebody types Kirkstall, picks it from the suggestions, and four jobs appear nearest first with the drive time, shown as a grid, a list and a map",
  placeholder: "Where do you live?",
  typed: "Kirk",
  suggestions: ["Kirkstall, Leeds", "Kirkstall Forge, Leeds", "Kirkstall Road, Leeds"],
  mode: "Nearest first, by car",
  views: [
    { id: "grid", label: "Grid" },
    { id: "list", label: "List" },
    { id: "map", label: "Map" },
  ],
  jobs: [
    /* Pay is invented, and above the National Living Wage. The warehouse
       rate matches the Get found scene's. */
    { title: "Support worker", place: "Headingley", pay: "£13.10 an hour", min: "7 min" },
    { title: "Shop assistant", place: "Bramley", pay: "£12.90 an hour", min: "9 min" },
    { title: "Night warehouse operative", place: "Holbeck", pay: "£13.40 an hour", min: "11 min" },
    { title: "Customer service adviser", place: "City centre", pay: "£13.00 an hour", min: "13 min" },
  ],
  /* The list view carries on with these: it is the compact view, so it
     shows twice as many in the same space. */
  more: [
    { title: "Kitchen assistant", place: "Burley", pay: "£12.80 an hour", min: "14 min" },
    { title: "Cleaner", place: "Armley", pay: "£12.75 an hour", min: "15 min" },
    { title: "Delivery driver", place: "Hunslet", pay: "£13.20 an hour", min: "17 min" },
    { title: "Receptionist", place: "Chapel Allerton", pay: "£13.00 an hour", min: "19 min" },
  ],
  apply: "Apply",
  area: "Search this area",
} as const);

/**
 * Home's own Aplify Apply scene (Stephen, 17 Dec 2026), on the pattern set
 * by the job search scene: the thing being used, in one take, with the
 * camera moving in and out. Somebody taps Apply on a job page and the form
 * opens there, on the same address; three questions, their details, a CV
 * from the phone, done, and it lands in the dashboard. The person is
 * invented, on an example domain and a reserved phone number.
 */
export const crispApplyScene = unwidow({
  label:
    "An application with Aplify Apply: somebody taps Apply on a job page, answers three yes or no questions, gives their details, adds a CV and is done, without leaving the page. The application lands in the Aplify dashboard",
  address: "yourcompany.example/jobs",
  job: { title: "Night warehouse operative", meta: "Holbeck · £13.40 an hour" },
  /* The job page the Apply button sits on: its facts as chips, and the
     advert under headings, so the page is a page and not a button in a
     blank frame. The body text is drawn as lines. */
  page: {
    chips: ["£13.40 an hour", "Holbeck, Leeds", "Nights"],
    sections: ["About the job", "What you'll do", "Shifts and pay"],
  },
  apply: "Apply",
  next: "Continue",
  send: "Send application",
  yes: "Yes",
  no: "No",
  questions: [
    "Do you have the right to work in the UK?",
    "Can you work night shifts?",
    "Do you hold a full driving licence?",
  ],
  fields: [
    { label: "Name", value: "Sam Taylor" },
    { label: "Email", value: "sam.taylor@example.com" },
    { label: "Phone", value: "07700 900123" },
  ],
  cv: { ask: "Add your CV", hint: "From your phone or your files", file: "Sam-Taylor-CV.pdf", added: "Added" },
  done: { title: "Application sent", text: "No account. No redirect." },
  landed: { label: "In your Aplify dashboard", who: "Sam Taylor", when: "Just now" },
} as const);

/**
 * Home's own Platform scene (Stephen, 17 Dec 2026), on the job search
 * scene's pattern and laid out after the live Applications dashboard: four
 * headline tiles, one search bar, then applications as rows with a status,
 * the channel that brought them, the distance and whether their email
 * arrived. An application lands, the candidate is emailed at each step, and
 * the recruiter finds them again by name.
 *
 * Only the layout comes from the product. Every person, job and figure
 * here is invented: nothing is copied from a client's dashboard.
 */
export const crispPlatformScene = unwidow({
  label:
    "The Aplify dashboard: a new application lands, the candidate is emailed as they move from received to interview to offer, and the recruiter finds them by searching their name",
  title: "Applications",
  tiles: [
    { label: "New this week", value: 42 },
    { label: "Waiting for review", value: 12 },
    { label: "In progress", value: 118 },
    { label: "Hired", value: 9 },
  ],
  search: { placeholder: "Name, email or phone number", typed: "Sam", button: "Search" },
  count: { all: "applications", one: "1 application" },
  /** The application that lands. Its status moves through `statuses` as the emails go out. */
  fresh: {
    initials: "ST",
    name: "Sam Taylor",
    job: "Night warehouse operative",
    place: "Holbeck",
    source: "Google for Jobs",
    distance: "2 mi",
  },
  statuses: ["Submitted", "Interview booked", "Offer made"],
  rows: [
    {
      initials: "PS",
      name: "Priya Shah",
      job: "Support worker",
      place: "Headingley",
      status: "Reviewed",
      source: "ChatGPT",
      distance: "4 mi",
    },
    {
      initials: "DO",
      name: "Daniel Okoye",
      job: "Care assistant",
      place: "Bramley",
      status: "Interview booked",
      source: "Facebook",
      distance: "6 mi",
    },
    {
      initials: "MH",
      name: "Megan Hughes",
      job: "Customer service adviser",
      place: "City centre",
      status: "Submitted",
      source: "Careers site",
      distance: "3 mi",
    },
  ],
  mail: { sending: "Sending", delivered: "Delivered" },
} as const);

/**
 * Home's own Talent pool scene (Stephen, 17 Dec 2026), on the job search
 * scene's pattern, laid out after the product's Talent Pool screen and its
 * candidate panel, and drawn dark: the product has a dark mode, and the
 * Home scenes are to alternate light and dark so they do not all look the
 * same. This is the first dark one.
 *
 * What it shows is what is particular to the talent pool: a search by
 * skills in plain words, people ranked for it, a quality score out of 100
 * with the reasons behind it, and "Find similar".
 *
 * Only the layout is the product's. Every person, score and figure is
 * invented; the three people are the Talent pool page's own.
 */
export const crispPoolScene = unwidow({
  label:
    "The Aplify talent pool: a recruiter searches by skills, three people who fit are ranked with a quality score, and one profile opens to show the score out of 100 and the reasons for it",
  title: "Talent pool",
  tiles: [
    { label: "New this week", value: 6 },
    { label: "Ready now", value: 11 },
    { label: "Active this week", value: 9 },
    { label: "Your invites", value: 3 },
  ],
  search: {
    placeholder: "Skills or experience",
    typed: "dementia care, nights",
    near: "Leeds · 15 miles",
    button: "Search",
  },
  count: { all: "46 people", found: "3 people fit" },
  /** Before the search: newest first. */
  before: [
    { initials: "TB", name: "Tom Bennett", line: "Kitchen assistant", place: "Leeds", status: "Open to offers", score: 38 },
    { initials: "MH", name: "Megan Hughes", line: "Healthcare assistant", place: "Wakefield", status: "Actively looking", score: 71 },
    { initials: "AK", name: "Amir Khan", line: "Delivery driver", place: "Leeds", status: "Open to offers", score: 55 },
    { initials: "DO", name: "Daniel Okoye", line: "Senior carer, waking nights", place: "Bradford", status: "Actively looking", score: 84 },
  ],
  /** After it: best fit first. */
  found: [
    { initials: "PS", name: "Priya Shah", line: "Night support worker, memory care", place: "Leeds", status: "Actively looking", score: 92 },
    { initials: "DO", name: "Daniel Okoye", line: "Senior carer, waking nights", place: "Bradford", status: "Actively looking", score: 84 },
    { initials: "MH", name: "Megan Hughes", line: "Healthcare assistant", place: "Wakefield", status: "Actively looking", score: 71 },
  ],
  profile: {
    meta: "Leeds · Actively looking · Available now",
    scoreLabel: "Quality score",
    scoreNote: "Scored on their profile and their CV.",
    parts: [
      { label: "Experience", got: 23, of: 25, why: "Five years in dementia and memory care." },
      { label: "Right to work", got: 20, of: 20, why: "UK citizen." },
      { label: "Qualifications", got: 13, of: 15, why: "NVQ Level 3 Health and Social Care." },
      { label: "Availability", got: 15, of: 15, why: "Free now, nights." },
    ],
    actions: ["Email", "CV"],
    similar: "Find similar",
  },
} as const);

/**
 * Home's own Get found scene. From 19 Dec 2026 it is the search and
 * nothing of the tidy-up (Stephen): the Aplify Intelligence panel directly
 * above it on Home already shows a job's feed being put right, so this
 * starts where that ends. Somebody searches, and one of your jobs is among
 * the results; somebody asks an AI assistant, and it answers with the same
 * job.
 *
 * It ends on a result and not a checklist of engines (Stephen: "it should
 * feel less of a tick box and more of a result"). Jobs are structured for
 * every search engine and AI assistant, so the marks shown are examples
 * and the line says "every". Nothing here promises where a job ranks or
 * what an assistant will say. The job is the Get found page's
 * (`foundHero`), and every word about it can be traced to its feed.
 */
export const crispFoundScene = unwidow({
  label:
    "Somebody searches for night warehouse jobs near them, and one of your jobs is in the results with its pay, its place and a way to apply. Then somebody asks an AI assistant for night warehouse work near Holbeck, and it answers with the same job",
  site: "yourcompany.example",
  apply: "Apply",
  search: {
    placeholder: "Search",
    query: "night warehouse jobs near me",
    heading: "Jobs",
    near: "near Leeds",
    summary: "Night shifts in Holbeck, four on, four off, at £13.40 an hour.",
  },
  assistant: {
    name: "AI assistant",
    question: "Is there any night warehouse work near Holbeck?",
    /** Arrives in these parts, in order. */
    answer: ["Yes. There is a night warehouse operative job in Holbeck, Leeds.", "It pays £13.40 an hour,", "four nights on, four off."],
    source: "Read from",
  },
  marks: ["google", "bing", "openai", "gemini", "perplexity"],
  line: "Read by every search engine and AI assistant, and sent to your job boards.",

  /* The tidy-up, which this scene no longer shows. The Get found page's
     clean-up drawing (`found/clean-scene`) and the overview card
     (`overview-minis`) still do, and read it from here. */
  by: "Aplify Intelligence",
  before: "As your ATS sent it",
  working: "Working on it",
  after: "Ready",
  /** How many of `foundHero.clean.pairs` are shown: title, pay, place. */
  lines: 3,
  summary: {
    label: "Summary for the job card",
    tag: "Written",
    /** Arrives in these parts, in order. */
    parts: ["Night shifts in Holbeck,", "four on, four off,", "at £13.40 an hour."],
  },
  description: {
    label: "Job description",
    tag: "Improved",
    headings: ["The role", "Shifts and pay"],
  },
  result: {
    query: "night warehouse jobs near me",
    site: "yourcompany.example",
    apply: "Apply",
    marks: ["google", "bing", "openai", "gemini", "perplexity"],
    line: "Read by every search engine and AI assistant, and sent to your job boards.",
  },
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
      title: "Your ATS, right where it is",
      body: "Nobody's asking you to rip anything out. Jobs come in from your ATS, and applications land in your dashboard and back in your ATS. Haven't got one? You don't need one.",
    },
    {
      label: "Job search",
      title: "Your careers site and landing pages",
      body: "People stay with you from the first search to the last question. Your name, your colours, your address at the top. Nobody gets handed to a site that looks nothing like you.",
    },
    {
      label: "Security",
      title: "Your data, locked up tight",
      body: "No candidate data is stored on your website. Personal details are encrypted, and old applications are anonymised after 12 months.",
    },
  ],
} as const);

/* Getting started, on Home (22 Dec 2026): the short answer to "what do I
   need to get this on my site?", and the price in one line. The full
   version is the pricing page (`crisp-pricing.ts`); keep the figures in
   step with it. */
export const crispStart = unwidow({
  eyebrow: "Getting started",
  heading: "You bring the jobs. We do the rest.",
  /* The layout says the headline (22 Dec 2026): a narrow card for the
     client's part beside a wide panel, three times its width, for
     Aplify's. `art` names a drawing in `pricing/art.tsx`. */
  you: {
    label: "You",
    title: "Point us at your jobs",
    text: "A feed from your ATS, or add them straight into Aplify. Then invite your team when it's live.",
    art: "feed",
  },
  us: {
    label: "Aplify",
    items: [
      { art: "map", title: "We map your feed", text: "Your fields matched to ours, and your application form built." },
      { art: "styled", title: "We put it in your brand", text: "The search, the application and your dashboard." },
      { art: "site", title: "We get it on your site", text: "A plugin on WordPress. Other sites start with a chat." },
    ],
  },
  /* No price here (23 Dec 2026): people are sold the product first, and
     the price is one click away on the link. */
  cta: { line: "See it running on your own jobs.", button: "Book a demo" },
  link: { label: "Pricing and getting started", href: "/pricing" },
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
      links: [
        { label: "Aplify Apply", href: "/aplify-apply" },
        { label: "Job search", href: "/job-search" },
        { label: "Get found", href: "/get-found" },
        { label: "Platform", href: "/platform" },
        { label: "Talent pool", href: "/talent-pool" },
        { label: "Aplify Intelligence", href: "/aplify-intelligence" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Book a demo", href: "/demo" },
        { label: "Customers", href: "/customers" },
        { label: "Guides", href: "/guides" },
        { label: "Pricing", href: "/pricing" },
        { label: "Questions and answers", href: "/faq" },
        { label: "Security and GDPR", href: "/platform#security" },
        { label: "Privacy notice", href: "/privacy" },
        { label: "Cookies", href: "/cookies" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ],
  legal: "Aplify. All rights reserved.",
} as const);
