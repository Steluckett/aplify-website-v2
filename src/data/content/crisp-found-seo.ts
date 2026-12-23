/**
 * Copy for the SEO page (`/get-found/seo-for-jobs`), the third of Get
 * found's own pages (23 Dec 2026): the ordinary search results, on every
 * search engine. People search for this as "recruitment SEO", "careers site
 * SEO" and "SEO for job postings".
 *
 * The rules of `crisp-found.ts` apply: no ranking promise, no ATS and no
 * job board named. The page describes what Aplify does to a job page (its
 * own page on the client's site, the job in the HTML, a sitemap kept
 * current) and claims nothing about the rest of a careers site. The
 * drawings are Get found's (`OrganicScene`, `ImportScene`).
 */
import { unwidow } from "@/utils/text/no-widow";

export const seoMeta = {
  title: "SEO for job pages - Every job on your own careers site",
  description:
    "Why job adverts that live on an ATS rarely show in search results, what a search engine needs from a job page, and how Aplify gives every job its own readable page on your site.",
  path: "/get-found/seo-for-jobs",
} as const;

export const seoHero = unwidow({
  eyebrow: "SEO for your jobs",
  lead: "Your jobs are on the internet.",
  accent: "Just not on your website.",
  standfirst:
    "Most job adverts live on the ATS's address, not the employer's, and only appear once the page has finished loading. So the careers site you paid for earns nothing from them. Recruitment SEO starts by bringing every job home.",
  primary: "Book a demo",
  jumpLabel: "On this page",
  jumps: [
    { href: "#what-it-is", label: "What it is", line: "SEO, for a job advert" },
    { href: "#why-not-found", label: "Why jobs aren't found", line: "Four things an ATS page does" },
    { href: "#what-it-needs", label: "What a job page needs", line: "A page, an address, a map" },
    { href: "#kept-current", label: "Kept current", line: "Closed jobs leave on their own" },
  ],
} as const);

export const seoWhat = unwidow({
  id: "what-it-is",
  eyebrow: "What it is",
  heading: "What is SEO for job pages?",
  copy: "It's making each job a page a search engine can find, read and list in its ordinary results, the ones under the adverts and the jobs box. Not a trick and not a campaign: one proper page for every job, on your own site, kept current.",
  rows: [
    { label: "Where it shows", value: "The ordinary results, on every search engine" },
    { label: "What it costs", value: "Nothing for the click" },
    { label: "What it needs", value: "A readable page for each job, on your site" },
    { label: "What usually goes wrong", value: "The jobs live on the ATS's address" },
    { label: "Who decides the order", value: "The search engine, and nobody else" },
  ],
} as const);

export const seoWhy = unwidow({
  id: "why-not-found",
  eyebrow: "Why jobs aren't found",
  heading: "A search engine turns up, knocks, and the job hasn't loaded.",
  copy: "An ATS is built to process applications, and it's good at it. Being found was never its job. Four things its job pages tend to do:",
  items: [
    {
      lead: "They live on someone else's address.",
      text: "The job sits on the ATS's website. Any visit it earns goes to them, not to your careers site.",
    },
    {
      lead: "They load empty.",
      text: "The page builds itself after it opens. A search engine that doesn't wait sees a blank.",
    },
    {
      lead: "Nobody can read the address.",
      text: "A string of codes and numbers says nothing about the job to a person or a search engine.",
    },
    {
      lead: "They never leave.",
      text: "Closed jobs stay up, or vanish into an error page. Either way a visitor meets a dead end.",
    },
  ],
} as const);

export const seoNeeds = unwidow({
  id: "what-it-needs",
  eyebrow: "What a job page needs",
  heading: "A page, an address and a map.",
  problem:
    "None of this is exotic. It's what any page on your site needs to be found. It's just never been done for the jobs, because the jobs were never on your site.",
  points: [
    {
      lead: "Every job on your own site.",
      text: "A page of its own for each job, on your site, at an address people and search engines can read.",
    },
    {
      lead: "The whole job is in the page.",
      text: "The title, pay and place are already in the page when a search engine arrives. Nothing waits on a script.",
    },
    {
      lead: "Words people search for.",
      text: "Aplify Intelligence turns the ATS's shorthand into the title and place somebody would type.",
    },
    {
      lead: "A map that stays current.",
      text: "New jobs join your sitemap, closed ones leave it. Search engines aren't sent to jobs that have gone.",
    },
  ],
} as const);

export const seoCurrent = unwidow({
  id: "kept-current",
  eyebrow: "Kept current",
  heading: "Nobody has to remember to take a job down.",
  problem:
    "SEO done once goes stale by Friday, because jobs open and close every week. Aplify reads the feed your ATS already produces, every night, and the site follows.",
  points: [
    {
      lead: "New jobs appear on their own.",
      text: "Added in your ATS today, a page on your site by morning. Nothing for your team to re-key.",
    },
    {
      lead: "Closed means closed.",
      text: "When a job closes, its page says so and it leaves the sitemap.",
    },
    {
      lead: "You see what search sent.",
      text: "Aplify records where each applicant first came from, so search shows up as its own channel.",
    },
  ],
} as const);

export const seoFaq = unwidow({
  id: "questions",
  eyebrow: "Questions",
  heading: "SEO for job pages, answered.",
  items: [
    {
      q: "Why don't my jobs show up when I search for them?",
      a: [
        "Usually because the job isn't really on your website. It's on your ATS's address, the page fills in after it loads, and nothing tells a search engine it exists.",
        "Search for the exact job title and town in a private window. If the first result for your own job is a job board, that's the sign.",
      ],
    },
    {
      q: "Does it matter that my jobs are on my ATS's address?",
      a: ["Yes. Whatever a job page earns in search belongs to the website it sits on. On the ATS's address, that's the ATS. On your own site, every job adds to your careers site, and the visitor lands with you."],
    },
    {
      q: "Is this the same as Google for Jobs?",
      a: ["No, though the groundwork overlaps. Google for Jobs is the box of listings above the results. SEO is about the ordinary results underneath, on Google and on every other search engine. A proper job page on your own site serves both."],
    },
    {
      q: "Do other search engines matter?",
      a: ["They do. Not everybody uses Google, and a page that's readable for one search engine is readable for the rest. Nothing extra is needed for each."],
    },
    {
      q: "Do I need to change my ATS or rebuild my careers site?",
      a: ["No. Aplify reads the feed your ATS already produces and adds the job pages to the site you have. If you don't have an ATS, you can add jobs straight into Aplify."],
    },
    {
      q: "What happens to a job's page when the job closes?",
      a: ["It says the job has closed and it leaves the sitemap, so search engines stop sending people to it. That happens on its own when the job closes in your ATS."],
    },
    {
      q: "Can Aplify guarantee my jobs rank first?",
      a: ["No, and be wary of anyone who says they can. Search engines decide the order. Aplify gives every job a complete, readable, current page on your own site, which is the part you control."],
    },
  ],
} as const);

export const seoMore = unwidow({
  eyebrow: "More ways to be found",
  heading: "Search results are one of four places people look.",
  links: [
    { href: "/get-found", label: "Get found", line: "All four, on one page" },
    { href: "/get-found/google-for-jobs", label: "Google for Jobs", line: "The jobs box above the results" },
    { href: "/get-found/ai-search", label: "AI search", line: "One answer, not a page of links" },
    { href: "/get-found#job-boards", label: "Job boards", line: "A feed for every board" },
  ],
} as const);

export const seoClose = unwidow({
  line: "Your careers site should be where your jobs live.",
  muted: "Let us show you what that looks like.",
  cta: "Book a demo",
} as const);
