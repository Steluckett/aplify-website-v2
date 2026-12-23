/**
 * Words for the cookie banner and the "Cookie choices" link (23 Dec 2026).
 * The banner only exists when Google Analytics is set up
 * (`NEXT_PUBLIC_GA_ID`). The two buttons carry equal weight on purpose: the
 * UK rules say refusing must be as easy as agreeing, and the site's own
 * argument is that people should not be worn down by forms.
 *
 * Not run through `unwidow`: the banner is a narrow box and must wrap freely.
 */
export const consentCopy = {
  label: "Cookies",
  heading: "Can we count your visit?",
  body: "We'd like to use Google Analytics to see which pages get read. It sets cookies, so it's your call. Say no and the site works exactly the same.",
  /** What follows the question on a phone, where the box has to stay small. */
  short: "It uses Google Analytics cookies.",
  yes: "That's fine",
  no: "No thanks",
  more: { label: "What it sets", href: "/cookies" },
  /** The link in the footer, and the button on the cookies page. */
  change: "Cookie choices",
} as const;
