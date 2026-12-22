/**
 * The FAQ page (`/faq`), written 19 Dec 2026.
 *
 * Why it exists: Ask Aplify answers questions in a panel, which a search
 * engine or an AI assistant never opens. This page is the same ground as a
 * real page they can read, marked up as questions and answers. The panel
 * links here ("Browse common questions") and this page opens the panel.
 *
 * EVERY answer is drawn from `data/knowledge/aplify-public.ts`, the one
 * file that says what the site may tell a buyer, and keeps its hard rules:
 * no ATS and no job board is named, no go-live time is given (the price
 * and the no-minimum-term line are public from 22 Dec 2026, and match
 * `crisp-pricing.ts`), no ranking is promised, and Brandon Trust is the only
 * client result. If the knowledge file changes, change the answer here.
 *
 * TO CONFIRM WITH STEPHEN: the answer to "Is Aplify only for care?" (his
 * own words, 19 Dec: any kind of job, any kind of company) and the wording
 * of the pricing answer.
 */

export const faqMeta = {
  title: "Questions and answers - Aplify",
  description:
    "Straight answers about Aplify: your ATS, applications, Google for Jobs and AI search, candidate data, reporting and the talent pool.",
  path: "/faq",
} as const;

export interface Faq {
  q: string;
  /** Paragraphs, in order. Plain text: it is also the structured data. */
  a: string[];
}

export interface FaqGroup {
  id: string;
  title: string;
  items: Faq[];
  /** Where to read more. */
  more: { label: string; href: string };
}

export const faqIntro = {
  eyebrow: "Questions and answers",
  heading: "Straight answers.",
  copy: "The questions recruitment teams ask us most. If yours isn't here, ask it.",
  ask: "Ask Aplify",
  groupsLabel: "On this page",
  moreLabel: "Read more:",
} as const;

export const faqGroups: FaqGroup[] = [
  {
    id: "ats",
    title: "Your ATS",
    more: { label: "Platform", href: "/platform" },
    items: [
      {
        q: "Do we have to replace our ATS?",
        a: [
          "No. You keep it. Aplify sits between your ATS and the people looking for your jobs, and replaces nothing you already run. Jobs still start in your ATS.",
          "Aplify reads the job feed almost every ATS can already produce, so there is no integration project before you see anything working.",
        ],
      },
      {
        q: "Which ATSs does Aplify work with?",
        a: [
          "Any ATS that can produce a job feed, from day one. Aplify is also already integrated with major ATSs. With a connected ATS, applications go into it as well as into the Aplify dashboard, its own screening questions can be pulled into the application form, and status changes come back so candidates are kept informed.",
          "If your ATS is not connected yet, that connection is either on its way or can be built for you.",
        ],
      },
      {
        q: "Can we use Aplify without an ATS?",
        a: [
          "Yes. You don't need one at all. Recruiters can create, edit and duplicate jobs in Aplify itself, ask everything they need on the application form, and manage every application in the dashboard. Aplify can be the whole recruitment experience on its own.",
        ],
      },
      {
        q: "How do our jobs get from the ATS into Aplify?",
        a: [
          "Through the feed your ATS already produces. Aplify reads it every night, and there is an \"Import now\" for anything urgent. Setting up a new feed takes minutes: Aplify Intelligence does the first pass and a person checks it.",
          "When a job leaves your ATS, it comes down everywhere on the next import.",
        ],
      },
    ],
  },
  {
    id: "applying",
    title: "Applications",
    more: { label: "Aplify Apply", href: "/aplify-apply" },
    items: [
      {
        q: "What is Aplify Apply?",
        a: [
          "A short application, in your own branding, on the page the candidate is already on. It sits behind every Apply button and takes the place of the long ATS form. It is built for phones.",
          "It is optional. Without it the job search still works, and the job's button goes to its page on your ATS.",
        ],
      },
      {
        q: "Do candidates need to create an account?",
        a: ["No. There is no account, no password and no redirect. They apply where they are."],
      },
      {
        q: "Can we ask our own questions?",
        a: [
          "Yes. You build your own form: questions that appear only when they apply, follow-ups, custom fields and file uploads. Pre-screening questions, such as right to work, a licence or the hours, can come first, so someone who is not right for the job finds out kindly and early. Both those and the form itself can be different for each job family.",
          "We recommend keeping it short, with longer details collected later.",
        ],
      },
      {
        q: "What difference does a shorter application make?",
        a: [
          "At Brandon Trust, the application drop-off rate was 85% on the ATS form and 30% with Aplify Apply, and 55% more applications were submitted.",
        ],
      },
    ],
  },
  {
    id: "found",
    title: "Being found",
    more: { label: "Get found", href: "/get-found" },
    items: [
      {
        q: "How do our jobs get into Google for Jobs?",
        a: [
          "Each job gets its own page on your careers site or landing pages, carrying the labels Google asks for: title, description, pay, location, employer and dates. They are written when the job publishes, so your jobs can appear in Google's jobs box under your own name. Pay is only included when there is a real figure.",
          "Google can be told the moment a job is added, changed or closed. This needs Aplify Apply, because without it there is no job page for Google to read.",
        ],
      },
      {
        q: "Will our jobs show up in AI search?",
        a: [
          "AI assistants read the same labelled job pages that Google does, so there is no separate feed to manage. Clear, current facts make a job easier for an assistant to find and recommend. Nobody can promise what an assistant will answer.",
        ],
      },
      {
        q: "What does Aplify Intelligence do to our job adverts?",
        a: [
          "It tidies every job before anyone sees it: a clearer title, the pay up front, a real place and the hours, a short summary for the job card and a description people can read.",
          "It works on the advert's words, never its facts. It never adds a duty, a benefit or a requirement.",
        ],
      },
      {
        q: "What happens when a job closes?",
        a: [
          "It comes down everywhere on the next import: your site, Google and the job boards. The job's own page says it has closed, offers the jobs that are open now, and tells search engines it has gone.",
        ],
      },
      {
        q: "Can Aplify send our jobs to job boards?",
        a: [
          "Yes. The cleaned-up jobs go out to boards and partners as a ready-made feed for each. With Aplify Apply, the apply link comes back to your own form.",
        ],
      },
    ],
  },
  {
    id: "site",
    title: "Your site and getting started",
    more: { label: "Job search", href: "/job-search" },
    items: [
      {
        q: "Is Aplify only for care?",
        a: [
          "No. Aplify works for any employer and any kind of job. It suits any team where people look for work near home and apply on a phone.",
        ],
      },
      {
        q: "What kind of website does it work on?",
        a: [
          "Your own careers site and landing pages, in your branding. Today it is delivered as a plugin for WordPress sites. Other websites are possible, and are one for a conversation.",
        ],
      },
      {
        q: "Does it work on campaign landing pages?",
        a: [
          "Yes. A landing page can be locked to one job family, one place or one brand, and it always shows what is open now. Any page can show just its own jobs.",
        ],
      },
      {
        q: "What do we need to do to get started?",
        a: [
          "Very little. Aplify maps the job feed from your ATS and sets up your brand, your tone of voice and your form. You switch it on.",
        ],
      },
    ],
  },
  {
    id: "data",
    title: "Candidate data",
    more: { label: "Security and GDPR", href: "/platform#security" },
    items: [
      {
        q: "Where does candidate data go?",
        a: [
          "No candidate data is stored on your website. Applications and CVs go straight to Aplify, where personal data is encrypted field by field. Candidates have no accounts and no passwords.",
          "Nothing is shared between organisations, and dashboard sign-in uses two-factor for everyone.",
        ],
      },
      {
        q: "How does Aplify help with GDPR?",
        a: [
          "Consent boxes and a link to your privacy notice sit on the application form. Access and deletion requests are handled in the platform, and old applications are anonymised after 12 months.",
        ],
      },
    ],
  },
  {
    id: "reporting",
    title: "Reporting and cost",
    more: { label: "Platform", href: "/platform" },
    items: [
      {
        q: "Can we see where applicants came from?",
        a: [
          "Yes. The source is captured on your own site, before any redirect can lose it, and the first channel that brought someone is remembered for 30 days. Sources are grouped into channels people recognise, and every application carries its channel.",
        ],
      },
      {
        q: "Can Aplify bring down our cost per application?",
        a: [
          "Aplify doesn't hold your advertising spend, so it doesn't report cost per application or cost per hire. What it changes is how many people finish the application for the same spend, which is what moves cost per application.",
          "It records the channel that first brought each applicant, and a full export lets you work the cost out in your own tools.",
        ],
      },
      {
        q: "How much does Aplify cost?",
        a: [
          "Aplify is £500 a month, with a one-off setup fee of £1,500. The talent pool is a further £500 a month with £500 of setup, and you need Aplify to have it, because it runs on the jobs Aplify takes in. All prices are plus VAT.",
          "There is no minimum term.",
        ],
      },
    ],
  },
  {
    id: "pool",
    title: "Talent pool",
    more: { label: "Talent pool", href: "/talent-pool" },
    items: [
      {
        q: "What is the talent pool?",
        a: [
          "A way to keep in touch with people who want to work for you. Someone who is not right for today's job may be right for next month's. Every application and its thank-you email invite the person to stay in touch, and their consent is recorded.",
          "They sign in with a one-time email link, with no password, and choose the kinds of work they want and where. They are emailed new jobs near them that fit, and never the same job twice.",
        ],
      },
      {
        q: "How do recruiters find people in the talent pool?",
        a: [
          "By searching in plain words for skills and experience, then filtering by right to work, availability and driving licence. They can also open a job to see the people in the pool who fit it.",
        ],
      },
    ],
  },
];
