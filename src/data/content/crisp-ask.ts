/**
 * Words for "Ask Aplify", the ask-us-anything panel in the header (Stephen,
 * 15 Dec 2026). The answers themselves come from `app/api/ask`, which reads
 * `data/knowledge/aplify-public.ts`.
 */
export const crispAsk = {
  button: "Ask Aplify",
  title: "Ask Aplify",
  heading: "Ask us anything.",
  sub: "About what Aplify does, how it fits with your ATS, or what it has changed for the teams who use it.",
  again: "Ask something else",
  placeholder: "Type your question",
  submit: "Ask",
  close: "Close",
  startersLabel: "People often ask",
  /** The way across to the FAQ page, from the panel before a question is asked. */
  browse: "Browse common questions",
  asked: "You asked",
  thinking: "Looking through what we know",
  readMore: "Read more",
  cta: "Book a demo",
  ctaLine: "Want it on your own jobs?",
  error: "Something went wrong. Try again in a moment.",
} as const;
