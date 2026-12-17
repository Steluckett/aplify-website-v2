/**
 * Copy for the Book a demo page (`/demo`). The enquiry itself is the
 * existing stepped flow (`views/site/book-demo.tsx`), opened from the
 * button; this page is the short wrapper round it.
 *
 * - No demo length is given: "30 minutes" in the sitemap is a placeholder.
 * - The five questions are the sitemap's, from the product tour.
 * - The three "what happens next" steps are a first draft, not sourced.
 */
import { unwidow } from "@/utils/text/no-widow";

export const demoMeta = {
  title: "Book a demo - See Aplify on your own jobs",
  description: "Book a walkthrough of Aplify using your own jobs and your own careers site.",
  path: "/demo",
} as const;

export const demoHero = unwidow({
  eyebrow: "Book a demo",
  lead: "See Aplify on your own jobs.",
  standfirst: "Not a slideshow. A walkthrough on your jobs and your careers site, so you see what a candidate would see.",
  primary: "Book a demo",
  nextLabel: "What happens next",
  steps: [
    { title: "Tell us where you are", text: "Your careers site, and what you run today. It takes a minute." },
    { title: "We set it up on your jobs", text: "Your own live jobs, in the job search and the application." },
    { title: "We walk you through it", text: "As a candidate first, then as a recruiter in the dashboard." },
  ],
} as const);

export const demoQuestions = unwidow({
  eyebrow: "Before we talk",
  heading: "Five questions worth asking about your own careers site.",
  copy: "Try them now. Whatever you find, bring it with you.",
  items: [
    { ask: "Search Google for one of your jobs.", check: "Is it in the jobs box?" },
    { ask: "Ask ChatGPT for jobs like yours nearby.", check: "Do you come up?" },
    { ask: "Apply for one of your jobs on a phone.", check: "How long does it take?" },
    { ask: "Think of your last hire.", check: "Which advert did they come from?" },
    { ask: "Think of the good people you didn't hire.", check: "What happens to them now?" },
  ],
} as const);

export const demoClose = unwidow({
  line: "Bring your hardest job to fill.",
  muted: "We'll start there.",
  cta: "Book a demo",
} as const);
