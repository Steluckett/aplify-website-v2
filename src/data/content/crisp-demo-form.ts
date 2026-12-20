import { bookDemo } from "./book-demo";

/**
 * The Book a demo form's words on the CRISP site. The flow and almost all of
 * the copy are the Aurora form's (`book-demo.ts`); only what the copy rules
 * at the top of `crisp.ts` change is overridden here: product names
 * ("Aplify Apply", "Aplify Intelligence"), and no "AI".
 *
 * Carried over unchanged, and still to confirm before launch: "within one
 * working day" is a service promise nobody has signed off.
 */
export const crispDemoForm = {
  ...bookDemo,
  /** The last button while the answers are on their way. */
  sending: "Sending",
  /** Shown if the request could not be sent and the server gave no reason. */
  failed: "We couldn't send that just now. Try again in a moment.",
  /* The finished screen's headline (tone of voice pass, 20 Dec 2026). Here, not in `book-demo.ts`, so the Aurora form keeps its own. One line, so nothing takes the accent blue. */
  done: { ...bookDemo.done, lines: ["Done."] },
  agenda: {
    ...bookDemo.agenda,
    /* Everything the site sells, so anyone can ask about any or all of it
       (Stephen, 18 Dec 2026): the five pages, plus the parts of them people
       ask for by name. "AI search" is the site's own phrase for being
       found through AI assistants; the trade's "GEO" is not widely known.
       The job boards are left out until it is confirmed which ones Aplify
       feeds. Not here on Stephen's call the same day: campaign landing
       pages (Aplify doesn't offer them) and Aplify Intelligence (part of
       the product, not a product). The route only accepts topics from
       this list. */
    topics: [
      "Aplify Apply",
      "The job search",
      "Getting found on Google",
      "Showing up in AI search",
      "Talent pool",
      "The dashboard",
      "Open days and events",
      "Your ATS, or going without one",
    ],
    /** One free line, so an enquiry can say what the buttons can't. */
    noteLabel: "Anything else we should know? (optional)",
    notePlaceholder: "A deadline, a problem to fix, a question",
  },
} as const;
