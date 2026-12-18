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
  agenda: {
    ...bookDemo.agenda,
    topics: [
      "Aplify Apply",
      "The job search",
      "Getting found on Google",
      "The dashboard",
      "Aplify Intelligence",
      "Your ATS, or going without one",
    ],
  },
} as const;
