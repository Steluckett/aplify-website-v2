/**
 * Copy for the Job search page (`/job-search`): the careers site and
 * campaign landing pages. Headlines are the sitemap's; the facts are the
 * Aplify Bible's Job search, Campaign landing pages, Events and Branding
 * modules (read 15 Dec 2026). The three copy rules at the top of `crisp.ts`
 * apply.
 *
 * Written for the redesigned page (15 Dec 2026): each section says ONE
 * thing, in a heading and at most a sentence, and the drawn product carries
 * the rest. Keep it that short.
 *
 * - Events are "open days and events", not a named product.
 * - Other websites beyond WordPress are high level only, until confirmed.
 * - Jobs, times and the event are illustrative; the places are real parts
 *   of Leeds, and the travel times are plausible from Kirkstall.
 */
import { unwidow } from "@/utils/text/no-widow";

export const searchMeta = {
  title: "Job search - Careers site search and campaign landing pages",
  description:
    "Search by job and place, nearest first, with travel time by car, bus or on foot, on your own careers site and on every campaign landing page.",
  path: "/job-search",
} as const;

export const searchHero = unwidow({
  eyebrow: "Job search",
  lead: "A job search that works like the apps on everyone's phone.",
  standfirst: "Nearest first, with the minutes it takes to get there. On your own site, in your own branding.",
  primary: "Book a demo",
  ui: {
    address: "yourcareers.co.uk/jobs",
    what: "All jobs",
    where: "Kirkstall, Leeds",
    resultsLabel: "jobs, nearest first",
    you: "You",
    hint: "Try it: change how you travel.",
    mapLabel: "A map of Leeds showing three jobs and the nearest one's route",
  },
} as const);

/**
 * The deeper sections (15 Dec 2026, after Get found): where the fix means
 * nothing until the problem is understood, the section says the problem
 * first, in a short paragraph, then three points, then one drawing. Those
 * are `searchProblem`, `searchViews` and `searchClosed`. The problem
 * paragraphs are the Bible's "The problem it solves", close to verbatim.
 */
export const searchProblem = unwidow({
  id: "search-problem",
  eyebrow: "The first question",
  heading: "How far is it? Most careers sites can't say.",
  problem:
    "A careers site's own search is usually the ATS's: a keyword box that can't find the job, or finds it three times under three titles. Most people looking for frontline work are on a phone and need a job near home. Job boards answer that better, so you pay a board to send people back to your own vacancies.",
  points: [
    {
      lead: "Search by job and place.",
      text: "A keyword and a town or postcode, with places suggested as you type.",
    },
    {
      lead: "Jobs near me.",
      text: "One tap uses the person's location, puts the nearest job first and shows the miles on every one.",
    },
    {
      lead: "Filters that earn their place.",
      text: "Job family, role, region, hours, brand and site, as few or as many as you like. A filter only appears when it would narrow the list.",
    },
    {
      lead: "Your whole careers site.",
      text: "Every job and every filter on your main jobs page. A landing page is the same search, narrowed to one thing.",
    },
  ],
  compare: {
    label: "The same search, on the ATS and with Aplify",
    before: {
      label: "The ATS search",
      query: "delivery driver",
      rows: ["Delivery Drvr (Days) REF 0412", "DELIVERY DRIVER - HNSLT", "Delivery Driver Hunslet x3"],
      foot: "Three results, one job. No idea how far.",
    },
    after: {
      label: "With Aplify",
      what: "Delivery driver",
      where: "Kirkstall, Leeds",
      rows: [
        { title: "Delivery driver", place: "Burley", miles: "1.4 miles", min: "7 min" },
        { title: "Delivery driver", place: "Hunslet", miles: "4.2 miles", min: "17 min" },
      ],
      foot: "Nearest first",
    },
  },
} as const);

export const searchViews = unwidow({
  id: "search-views",
  eyebrow: "List, grid or map",
  heading: "Some people read a list. Some want the map.",
  problem:
    "People choose a job the way they choose a flat or a takeaway. Some scan a list. Some go straight to the map to see what is round the corner. One plain list of results only suits the first.",
  points: [
    {
      lead: "Three views of the same results.",
      text: "List, grid or map. The search stays exactly as it was when someone switches.",
    },
    {
      lead: "A map that behaves like a map.",
      text: "Pins gather where jobs cluster, it shows where you are, and you can search the area you are looking at. The map view is an add-on.",
    },
    {
      lead: "Back to where you were.",
      text: "A row of the jobs someone has already looked at, so a good one is never lost.",
    },
  ],
  scene: {
    tabsLabel: "How the results are shown",
    views: [
      { id: "list", label: "List" },
      { id: "grid", label: "Grid" },
      { id: "map", label: "Map" },
    ],
    /* The jobs themselves are Home's (`crispSearchScene`), so this scene and
       the hero's show the same results. */
    area: "Search this area",
    you: "You",
    label: "The same jobs shown three ways: eight in a list, four in a grid, and four on a map",
  },
} as const);

export const searchClosed = unwidow({
  id: "search-closed",
  eyebrow: "The job page",
  heading: "A closed job shouldn't be a dead end.",
  problem:
    "A link to a job lives on long after the job closes: in an old advert, a forwarded email, a search result. On most sites it lands on an error, or on a job nobody can apply for.",
  points: [
    {
      lead: "A page for every job.",
      text: "Each job has its own page, built on the server, so it loads fast and search engines and AI tools can read it.",
    },
    {
      lead: "Closed, with somewhere to go.",
      text: "A closed job says so, offers the jobs that are open now, and tells search engines it has gone.",
    },
    {
      lead: "Every live job on one page.",
      text: "One plain page lists everything that is open, for people and for search engines.",
    },
  ],
  page: {
    address: "yourcareers.co.uk/jobs/kitchen-assistant",
    open: "Open for applications",
    apply: "Apply",
    status: "This job has closed",
    title: "Kitchen assistant",
    place: "Burley, Leeds",
    cta: "See current jobs",
    nextLabel: "Open now, nearby",
    next: [
      { title: "Chef de partie", place: "City centre" },
      { title: "Support worker", place: "Headingley" },
    ],
    label: "A closed job's page, saying it has closed and offering the jobs open now",
  },
} as const);

export const searchTravel = unwidow({
  eyebrow: "Travel time",
  heading: "Ten miles by car and ten miles by bus are different jobs.",
  copy: "So every job shows the minutes, not the miles, for the way that person travels.",
  job: "One job: support worker, Headingley",
  from: "from Kirkstall",
  unit: "min",
} as const);

export const searchCampaign = unwidow({
  eyebrow: "Campaign landing pages",
  heading: "The advert says night shifts in Leeds. So does the page.",
  copy: "Send an advert for night shifts to a search box with every job you have, and people leave. So a landing page takes the search that runs your whole careers site and locks it to one job family, one place or one brand. It always shows what's open now.",
  /* Three screens, each with the one thing to know about it underneath.
     The note belongs to its screen: nothing is listed apart from the
     picture it explains. */
  flow: {
    advert: {
      label: "The advert",
      source: "Sponsored",
      title: "Night shifts in Leeds",
      cta: "See the jobs",
      note: { lead: "Any search, as a link or a QR code.", text: "For adverts, posters, emails and social posts." },
    },
    page: {
      label: "The landing page",
      title: "Night shifts in Leeds",
      count: "12 jobs open now",
      jobs: ["Night warehouse operative", "Night support worker", "Night security officer"],
      note: { lead: "Always current.", text: "Jobs appear and come down on their own." },
    },
    applied: {
      label: "The application",
      title: "Applied",
      source: "Source: Facebook advert",
      note: { lead: "Applied on the page.", text: "And it carries the advert it came from." },
    },
    label:
      "An advert for night shifts in Leeds, the landing page it opens with the same words and the night jobs open now, and an application that carries the advert it came from",
  },
} as const);

export const searchPages = unwidow({
  eyebrow: "Every page sells its own jobs",
  /* Not care-only (19 Dec 2026): the site must read as any employer's. */
  heading: "Drivers' page, driving jobs. Store page, that store's vacancies.",
  copy: "Each page on your site lists its own live vacancies, in your colours, fonts and buttons, without anyone updating it.",
  tabsLabel: "Kinds of page",
  tabs: [
    {
      id: "service",
      label: "A service page",
      address: "yourcareers.co.uk/drivers",
      strip: "Driving jobs",
      jobs: ["HGV driver, nights", "Van driver", "Transport planner"],
    },
    {
      id: "place",
      label: "A location page",
      address: "yourcareers.co.uk/stores/headingley",
      strip: "Jobs at this store",
      jobs: ["Shop assistant", "Team leader", "Stockroom assistant"],
    },
    {
      id: "home",
      label: "The homepage",
      address: "yourcareers.co.uk",
      strip: "Find a job near you",
      jobs: ["Job or keyword", "Town or postcode"],
    },
  ],
  searchCta: "Search",
  label:
    "Three pages of one careers site in turn: a drivers' page listing driving jobs, a store's page listing that store's vacancies, and the homepage with the search",
} as const);

export const searchEvents = unwidow({
  eyebrow: "Open days and events",
  heading: "Open days get the same short sign-up.",
  copy: "An event has its own page with the venue and directions. Places are tracked, and attendance is recorded against the candidate.",
  ticket: {
    day: "Sat",
    time: "10am to 2pm",
    title: "Open day: support worker roles",
    venue: "Headingley, Leeds",
    booked: 26,
    places: 40,
    bookedLabel: "places booked",
    of: "of",
    cta: "Book a place",
    fields: [
      { label: "Name", value: "Priya Shah" },
      { label: "Mobile", value: "07700 900123" },
    ],
    done: "You're booked",
    doneNote: "Saturday, 10am. Directions are on their way.",
    label:
      "An open day's page: the day, the venue and the places left. Someone books with a name and a mobile number, and the places booked go up by one",
  },
} as const);

export const searchClose = unwidow({
  line: "Can someone find your nearest job in under ten seconds?",
  cta: "Book a demo",
} as const);
