/**
 * Copy for the AI search page (`/get-found/ai-search`), the second of Get
 * found's own pages (23 Dec 2026). People search for this as "GEO"
 * (generative engine optimisation), "AEO" and "AI SEO", so the page uses
 * those names in passing; its own word for it stays "AI search", and
 * Aplify's own tool stays "Aplify Intelligence".
 *
 * The rules of `crisp-found.ts` apply, and one matters most: NOBODY can
 * promise an assistant's answer, and the page says so more than once. How
 * each assistant gathers what it reads differs and changes, so the page
 * describes what they have in common and names no mechanism it cannot
 * stand behind. No ATS and no job board is named. The drawings are Get
 * found's (`AiRoutes`, `AskScene`, `CleanScene`).
 */
import { unwidow } from "@/utils/text/no-widow";

export const aiMeta = {
  title: "AI search for jobs (GEO) - Be the job an assistant can read",
  description:
    "What GEO means for recruitment: how AI search differs from Google, what an assistant needs to read on a job page before it can recommend it, and how Aplify gets every job ready.",
  path: "/get-found/ai-search",
} as const;

export const aiHero = unwidow({
  eyebrow: "AI search (GEO)",
  /* Stephen's line (23 Dec 2026). */
  lead: "Someone just asked AI for a job.",
  accent: "Could it read yours?",
  standfirst:
    "More people now ask ChatGPT, Gemini or Perplexity where they used to type a search. Getting found there has picked up a name, GEO, and plenty of noise. For jobs it comes down to something plain: can a machine read the facts?",
  primary: "Book a demo",
  jumpLabel: "On this page",
  jumps: [
    { href: "#what-it-is", label: "What GEO is", line: "The name, without the noise" },
    { href: "#how-it-differs", label: "How it differs", line: "One answer, not a page of links" },
    { href: "#what-it-reads", label: "What an assistant reads", line: "The facts on a job page" },
    { href: "#with-aplify", label: "What Aplify does", line: "Every job tidied once" },
  ],
} as const);

export const aiWhat = unwidow({
  id: "what-it-is",
  eyebrow: "What it is",
  /* Written to be found (Stephen, 23 Dec 2026): the full name, the other
     names people search by, and "recruitment" and "job adverts" in plain
     sentences, never a list of keywords. */
  heading: "What is GEO (generative engine optimisation)?",
  copy: "GEO is making your pages easy for an AI assistant to read, trust and quote. It's the same idea as SEO, pointed at a different reader: ChatGPT, Gemini, Perplexity, Copilot and the AI answers now appearing in search engines. In recruitment the pages that matter are your job adverts, and GEO for jobs comes down to one question: can an assistant lift the pay, the place and the hours straight off the page?",
  rows: [
    { label: "Also called", value: "AEO, AI SEO, answer engine optimisation" },
    { label: "Who it's for", value: "ChatGPT, Gemini, Perplexity and the rest" },
    { label: "What changes", value: "One answer, not a page of links" },
    { label: "What doesn't", value: "Clear, current facts on your own pages" },
    { label: "Who decides the answer", value: "The assistant. It can't be bought" },
  ],
} as const);

export const aiDiffers = unwidow({
  id: "how-it-differs",
  eyebrow: "AI search and traditional search",
  heading: "In AI search, there's no page two to hide on.",
  copy: "A search engine hands over a page of links and lets the person choose. An assistant reads the pages itself and gives one answer. A job is either in it or it isn't.",
  statement: "An assistant can only recommend what it can read.",
} as const);

export const aiReads = unwidow({
  id: "what-it-reads",
  eyebrow: "What AI search reads on a job advert",
  heading: "Ask it a real question. Could your job page answer?",
  problem:
    "Somebody asks for night warehouse jobs near Holbeck paying over £13 an hour. To put a job in that answer, an assistant needs the pay, the place and the hours as plain facts. \u201cCompetitive salary, various locations\u201d gives it nothing to go on.",
  points: [
    {
      lead: "Facts, not adjectives.",
      text: "A title a person would say, pay as a number, an exact place and the hours.",
    },
    {
      lead: "In the page when it arrives.",
      text: "If the job only appears after a script runs, or sits behind a sign-in, there's nothing there to read.",
    },
    {
      lead: "Labelled for machines.",
      text: "The same labels Google for Jobs reads. One piece of groundwork, used twice.",
    },
    {
      lead: "Still true today.",
      text: "A closed job that's still up gets recommended, and somebody arrives at a dead end.",
    },
  ],
} as const);

export const aiAplify = unwidow({
  id: "with-aplify",
  eyebrow: "GEO for your jobs, with Aplify",
  heading: "Every job tidied once, for every reader.",
  copy: "What your ATS sends was written for a database. Aplify Intelligence turns each job into plain facts on a page of its own, on your site. It works on the advert's words, never its facts.",
  points: [
    {
      lead: "Facts worth quoting.",
      text: "A plain title, real pay, an exact place and the hours, tidied once for every job.",
    },
    {
      lead: "Labelled once.",
      text: "Every job page carries its facts in a form machines can read. No separate feed to keep up.",
    },
    {
      lead: "Closed means closed.",
      text: "When a job closes in your ATS, its page says so. Nobody gets recommended a dead advert.",
    },
    {
      /* Was "No promises." (23 Dec 2026): the page already says nobody can
         promise an answer, and a selling point should be something Aplify does. */
      lead: "No ATS needed.",
      text: "Aplify reads the feed your ATS already produces. If you don't have one, add jobs straight into Aplify.",
    },
  ],
} as const);

export const aiFaq = unwidow({
  id: "questions",
  eyebrow: "Questions",
  heading: "AI search for jobs, answered.",
  items: [
    {
      q: "What does GEO stand for?",
      a: ["Generative engine optimisation. It means making your pages easy for AI assistants to read and quote, the way SEO means making them easy for search engines to list. You'll also see it called AEO, answer engine optimisation, or AI SEO."],
    },
    {
      q: "Is GEO different from SEO?",
      a: [
        "Less than the name suggests. Both reward a page that states its facts clearly, loads them straight away and stays current. The difference is the result: a search engine lists you among others, an assistant either includes you in its answer or doesn't.",
        "For job pages, doing the groundwork for Google for Jobs properly covers most of it.",
      ],
    },
    {
      q: "How do AI assistants find jobs?",
      a: ["They answer from pages they can read on the web and from what search engines have already gathered. Each one works differently, and they change often. What they share is that they need the facts of a job stated plainly on a page they can reach."],
    },
    {
      q: "Can I pay to have my jobs recommended?",
      a: ["Not through Aplify, and we'd be wary of anyone who says they can arrange it. What's in your hands is whether your job pages can be read."],
    },
    {
      q: "Can Aplify guarantee my jobs come up in ChatGPT?",
      a: ["No. Nobody can promise an assistant's answer. Aplify makes sure every job is a complete, current, readable page on your own site, which is the part you control."],
    },
    {
      q: "Do I need to do anything extra on top of Google for Jobs?",
      a: ["Very little. The labels Google reads are the same ones an assistant can use. What matters more for AI search is the wording: a plain title, pay as a number and an exact place. Aplify Intelligence tidies those for every job."],
    },
    {
      q: "What's the difference between GEO, AEO and AI SEO?",
      a: ["They're three names for the same job: being the page an AI assistant reads and quotes. GEO is generative engine optimisation, AEO is answer engine optimisation, and AI SEO is what people call it when they don't want another acronym. For job adverts the work is identical whichever you call it."],
    },
    {
      q: "How can I check whether AI can read my job adverts?",
      a: [
        "Two quick tests. Ask an assistant for the job by its title and town, and see whether your own careers site is where it gets the answer. Then open one of your job pages with scripts switched off in the browser. If the page is empty, that's roughly what a machine sees.",
        "If the job is only on your ATS's address, or the pay isn't written as a number, those are the first things to fix.",
      ],
    },
    {
      q: "Does structured data help with AI search?",
      a: ["It helps to the extent that it states a job's facts in a form a machine doesn't have to guess at: the title, pay, location, hours and closing date, each labelled. It's the same labelling Google for Jobs asks for. It doesn't guarantee a place in any answer, and it only works if the labels match what the page says."],
    },
    {
      /* Kept (Stephen, 23 Dec 2026), so long as it never says they need one. */
      q: "Do I need an llms.txt file?",
      a: ["Probably not yet. It's a proposed way of pointing AI tools at the pages you want read, and there's little sign so far that the main assistants rely on it. Job pages that state their facts plainly, load them straight away and stay current matter far more."],
    },
    {
      q: "Is GEO worth doing for recruitment?",
      a: ["It's worth getting the groundwork right, because it's the same groundwork that Google for Jobs and ordinary search need: every job on your own site, readable, with real pay and an exact place. Do that once and you're ready for AI search without a separate project."],
    },
    {
      q: "How will I know if AI search is sending me applicants?",
      a: ["Aplify records where each applicant first came from, and AI tools are one of the channels it reports. You see it alongside Google, the job boards and your campaigns."],
    },
  ],
} as const);

export const aiMore = unwidow({
  eyebrow: "More ways to be found",
  heading: "AI search is one of four places people look.",
  links: [
    { href: "/get-found", label: "Get found", line: "All four, on one page" },
    { href: "/get-found/google-for-jobs", label: "Google for Jobs", line: "The jobs box above the results" },
    { href: "/get-found/seo-for-jobs", label: "SEO for your jobs", line: "The ordinary results underneath" },
    { href: "/get-found#job-boards", label: "Job boards", line: "A feed for every board" },
  ],
} as const);

export const aiClose = unwidow({
  line: "Ask an assistant for a job like yours.",
  muted: "Then let us show you what it could read.",
  cta: "Book a demo",
} as const);
