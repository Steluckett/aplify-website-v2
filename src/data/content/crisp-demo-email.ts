/**
 * The email somebody gets back when they book a demo (23 Dec 2026). The
 * site tells employers that hearing nothing is what puts people off, so its
 * own form answers straight away, from an address that can be replied to.
 *
 * Rules for this email:
 * - Every word in it is ours. Anyone can type any address into the form, so
 *   nothing the form's sender typed goes into the email except their first
 *   name, and that only when it is plainly a name (`api/demo/route.ts`).
 *   It must never be a way to send somebody else a message with our logo on.
 * - Replies go to `company.email` (accounts@aplify.io, which the whole team
 *   reads; Stephen, 23 Dec 2026). Never a no-reply address.
 * - It is one email about the request they made, not marketing: nobody is
 *   added to a list, and the footer says so. Keep it that way, or the form
 *   needs a marketing opt-in.
 * - "Within one working day" matches the form's own finished screen
 *   (`book-demo.ts`). It is a service promise; change both together.
 * - No tracking: no rewritten links and no open pixel.
 * - Deliberately NOT run through `unwidow`: email clients show a
 *   non-breaking space as an odd gap, and the plain-text part must be plain.
 */
export const demoEmail = {
  subject: "Thanks for asking to see Aplify",
  /* No hidden preview line (23 Dec 2026). Microsoft passed this email on
     SPF, DKIM and DMARC and still filed it as junk, under "Promotions":
     hidden text is what marketing email does, and filters score it. An
     inbox now previews the first real line, which says the same thing. */
  /* The site's own point, made on the reader: they sent a form and got an
     answer, which is what Aplify does for candidates (Stephen, 23 Dec 2026:
     something cleverer than a thank you; the thanks is the next line). */
  heading: "You filled in a form and heard back.",
  /** On its own line, in the brand blue. */
  headingAccent: "Imagine that.",
  /** {name} is their first name. Used only when the name is plainly a name. */
  greeting: "Hi {name},",
  greetingPlain: "Hello,",
  body: [
    "Thanks for asking to see Aplify. Your request has reached us, and one of the team will email you within one working day to find a time that suits you.",
    "You're not in a queue and this isn't a no-reply address. If you'd like to tell us anything before we speak, just reply to this email.",
  ],
  meanwhile: {
    text: "If you'd rather not wait, Aplify is running on real careers sites right now. Go and search for a job on one.",
    label: "See it on live careers sites",
    path: "/customers",
  },
  signoff: ["Speak soon,", "The Aplify team"],
  footer: {
    /* Reworded the same day for the same reason: "mailing list" and
       "marketing" are what a junk filter looks for, even in a sentence
       promising neither. It says the same three things in plainer words. */
    why: "We sent this because someone asked for a demo with this address on aplify.io.",
    use: "We'll only use your details to reply and arrange it, and for nothing else.",
    notYou: "If that wasn't you, reply and we'll delete them.",
    privacy: { label: "Privacy notice", path: "/privacy" },
  },
} as const;

/** The line under the form's last button: what happens to the answers. */
export const demoNotice = {
  text: "We'll use your details only to reply and arrange your demo.",
  link: { label: "Privacy notice", href: "/privacy" },
} as const;
