/**
 * Copy for the Google for Jobs page (`/get-found/google-for-jobs`), the
 * first of Get found's own pages (23 Dec 2026). Lee's point: people search
 * for help with this by name, and one Get found page cannot answer three
 * different searches. So this page is written to be FOUND for one search
 * and to teach first: what Google for Jobs is, why jobs go missing from it,
 * what Google asks of a job page, then what Aplify does.
 *
 * The rules of `crisp-found.ts` apply and matter more here:
 * - No ranking promise, anywhere. The page says so in its own words.
 * - No ATS and no job board is named.
 * - What Google requires and recommends is Google's own published list for
 *   job postings (title, description, date posted, employer and location
 *   required; pay, closing date, employment type and the rest recommended).
 *   Check it against Google's documentation before changing it.
 * - No timescale for when Google picks a job up: Google decides.
 * - The drawings are Get found's (`SeenScene`, `CheckScene`, `ImportScene`),
 *   so their sample data stays in `crisp-found.ts`.
 */
import { unwidow } from "@/utils/text/no-widow";

export const googleMeta = {
  title: "Google for Jobs - Get your jobs listed under your own name",
  description:
    "What Google for Jobs is, why your jobs are missing from it or showing through a job board, what Google needs from a job page, and how Aplify puts every job in properly.",
  path: "/get-found/google-for-jobs",
} as const;

export const googleHero = unwidow({
  eyebrow: "Google for Jobs",
  lead: "Get your jobs into Google for Jobs,",
  accent: "under your own name.",
  standfirst:
    "It's the box of jobs Google shows above everything else, and it costs nothing to be in. Most employers are in it by accident, through a job board, or not at all. Here's how it works and how to be in it properly.",
  primary: "Book a demo",
  /* The page's own contents, as the hero's panel. */
  jumpLabel: "On this page",
  jumps: [
    { href: "#what-it-is", label: "What it is", line: "The jobs box, in plain words" },
    { href: "#why-missing", label: "Why jobs go missing", line: "Three things to check today" },
    { href: "#what-google-needs", label: "What Google needs", line: "The facts it reads on a job page" },
    { href: "#with-aplify", label: "What Aplify does", line: "Every job in, and out when it closes" },
  ],
} as const);

export const googleWhat = unwidow({
  id: "what-it-is",
  eyebrow: "What it is",
  heading: "What is Google for Jobs?",
  /* Written to be found (Stephen, 23 Dec 2026): how people ask it ("post a
     job", "job posting structured data"), in plain sentences. */
  copy: "Search Google for a job and a box of listings appears above the ordinary results. That box is Google for Jobs, Google's own job search. It isn't a job board, and you can't post a job to it. Google fills it by reading job pages across the web, on employers' careers sites and on job boards, and it only lists the ones that carry job posting structured data: the facts of the job, labelled for a machine.",
  rows: [
    { label: "Where it shows", value: "Above the ordinary results" },
    { label: "What it costs", value: "Nothing. A place can't be bought" },
    { label: "Where the jobs come from", value: "Job pages Google can read" },
    { label: "How you get in", value: "Label each job page the way Google asks" },
    { label: "Who decides the order", value: "Google, and nobody else" },
  ],
} as const);

/* The three listings are `foundSeen.results`, drawn by `SeenScene`; these
   are this page's own words for them, numbered to match. */
export const googleMissing = unwidow({
  id: "why-missing",
  eyebrow: "Why jobs don't show on Google for Jobs",
  /* Shortened (Stephen, 23 Dec 2026): there is a lot of copy beside it. */
  heading: "Search for one of your jobs. What do you find?",
  copy: "Open a private window and search for a job you have live, with the town. One of three things usually turns up.",
  items: [
    {
      lead: "A fuller listing sits above yours.",
      text: "It shows the pay, the hours and a full address. Yours shows a title. Google has more to match a search with, and so does the person reading.",
    },
    {
      lead: "Yours is there, through a job board.",
      text: "Google found the board's copy of your job, so Apply goes to the board, and usually on to the same long form. You were found, and then you lost them.",
    },
    {
      lead: "A job you closed is still listed.",
      text: "Nobody told Google it had gone. Someone clicks through to a dead end with your name on it.",
    },
  ],
  cost: "And sometimes there's a fourth: nothing at all, because the job page gave Google nothing it could read.",
} as const);

export const googleNeeds = unwidow({
  id: "what-google-needs",
  eyebrow: "What Google for Jobs needs",
  heading: "Google reads a job page like a form. Most leave it half empty.",
  problem:
    "Behind every listing in the jobs box is a job page carrying its facts as labels a machine can read. That's job posting structured data, and Google publishes the list of what it wants. Most job pages that come straight from an ATS fill in some of it, in the ATS's own shorthand, on the ATS's address.",
  points: [
    {
      lead: "It must have these.",
      text: "A job title, the full description, the date it was posted, who the employer is and where the job is.",
    },
    {
      lead: "It should have these.",
      text: "The pay, the closing date, whether it's full time or part time, and whether the job can be done from home.",
    },
    {
      lead: "And it must be true.",
      text: "The labels have to match what a person sees on the page, and a closed job has to say it's closed. Google drops pages that don't.",
    },
  ],
} as const);

export const googleAplify = unwidow({
  id: "with-aplify",
  eyebrow: "Google for Jobs, with Aplify",
  heading: "Every job in, properly. Every closed job out.",
  problem:
    "Doing this by hand for one job is fiddly. Doing it for every job, every night, forever, is a job nobody has. Aplify does it as part of putting your jobs on your own site.",
  points: [
    {
      lead: "A page for every job.",
      text: "Each job gets its own page on your site, labelled the way Google asks. Nothing for your team to add.",
    },
    {
      lead: "Facts worth quoting.",
      text: "Aplify Intelligence tidies the title, pay, place and hours once, so the labels say what a person would.",
    },
    {
      lead: "Your name on the listing.",
      text: "The job stays on your site, in your branding, and Apply goes to your own short form.",
    },
    {
      lead: "Closed means closed.",
      text: "When a job closes in your ATS, its page says so and Google takes it down. No dead ends.",
    },
  ],
} as const);

export const googleFaq = unwidow({
  id: "questions",
  eyebrow: "Questions",
  heading: "Google for Jobs, answered.",
  items: [
    {
      q: "Is Google for Jobs free?",
      a: ["Yes. There's nothing to pay and no advert to buy. A place in the jobs box can't be bought, and neither can a higher one. Google decides what it shows from the job pages it can read."],
    },
    {
      q: "How do I post a job on Google for Jobs?",
      a: [
        "You don't post to it. Google finds job pages and reads the facts on them, so the work is on your own job pages: one page for each job, with its title, description, date, employer and location labelled the way Google asks.",
        "Aplify builds those pages and labels them for every job, and keeps them current.",
      ],
    },
    {
      q: "Why aren't my jobs showing in Google for Jobs?",
      a: [
        "The usual reasons: the job page isn't labelled for Google, the page only fills in after it loads so Google sees it empty, the job sits on your ATS's address behind a sign-in, or the closing date on it has passed.",
        "It can also be there without you knowing, through a job board's copy of it.",
      ],
    },
    {
      q: "Why does my job say \"via\" a job board?",
      a: ["Google shows where it found the job. If it read the job board's copy and not a page of your own, the listing carries the board's name and Apply goes to the board. Give Google a complete page on your own site and it has your version to show."],
    },
    {
      q: "How do I get a closed job taken down?",
      a: ["Google takes a job down when its page says it has closed, or has gone. The trouble is doing that for every job on the day it closes. Aplify reads your ATS's feed every night and closes the page when the job closes."],
    },
    {
      q: "What is job posting structured data?",
      a: [
        "It's a set of labels inside a job page that tells a machine which words are the job title, which are the pay, where the job is, who the employer is and when it closes. People can't see it. Google can, and it's how a job gets into Google for Jobs. You may also see it called JobPosting schema or job schema markup.",
        "Aplify adds it to every job page and keeps it matching what the page says.",
      ],
    },
    {
      q: "How do I check whether my jobs are on Google for Jobs?",
      a: ["Search Google for the job title and the town, in a private window, and look in the jobs box. If your job is there, check whose name is on it and where Apply goes. To test a single page, Google's Rich Results Test will tell you whether it can read the job's details."],
    },
    {
      q: "Do I need a job board to appear on Google for Jobs?",
      a: ["No. Google reads employers' own job pages directly, and a job on your own careers site can be listed under your own name. Job boards appear there because they label their pages for Google. Your site can do the same."],
    },
    {
      q: "Does a job need to show the salary?",
      a: ["Google doesn't insist on it, but it asks for it, and a listing with pay tells the person searching far more than one without. If your ATS holds the pay, Aplify shows it in one clear format on every job."],
    },
    {
      q: "Is Google for Jobs the same as Google Careers?",
      a: ["No. Google for Jobs is the job search built into Google, listing vacancies from employers everywhere. Google Careers is where Google advertises jobs at Google."],
    },
    {
      q: "Do I need to change my ATS?",
      a: ["No. Aplify reads the feed your ATS already produces, and your ATS carries on as it is. If you don't have an ATS, you can add jobs straight into Aplify."],
    },
    {
      q: "Can Aplify get my jobs to the top?",
      a: ["No, and nobody honestly can. Google decides the order. What Aplify does is give Google a complete, current, readable page for every job, which is the part that's yours to control."],
    },
  ],
} as const);

/** The rest of Get found, from the foot of the page. */
export const googleMore = unwidow({
  eyebrow: "More ways to be found",
  heading: "Google for Jobs is one of four places people look.",
  links: [
    { href: "/get-found", label: "Get found", line: "All four, on one page" },
    { href: "/get-found/ai-search", label: "AI search", line: "One answer, not a page of links" },
    { href: "/get-found/seo-for-jobs", label: "SEO for your jobs", line: "The ordinary results underneath" },
    { href: "/get-found#job-boards", label: "Job boards", line: "A feed for every board" },
  ],
} as const);

export const googleClose = unwidow({
  line: "Search for one of your jobs.",
  muted: "Then let us show you what it could say.",
  cta: "Book a demo",
} as const);
