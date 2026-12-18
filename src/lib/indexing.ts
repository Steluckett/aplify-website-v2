/**
 * Whether search engines may index the site.
 *
 * OFF everywhere unless this is a Vercel production deployment AND
 * `ALLOW_INDEXING=true` is set on the project. So attaching the real domain
 * does not make the site findable: that takes a deliberate switch.
 *
 * While off, every page carries `noindex` twice: in its `<meta name="robots">`
 * (`generateMetadata`) and in an `X-Robots-Tag` response header
 * (`next.config.ts`, which repeats this check because it cannot use the `@/`
 * alias). `robots.txt` deliberately does NOT block crawling in that state: a
 * crawler that is blocked never reads the `noindex`, and a blocked URL can
 * still be listed by address alone if anything links to it.
 *
 * Server-only values, so read this from server code.
 */
export function isIndexingAllowed(): boolean {
  return process.env.VERCEL_ENV === "production" && process.env.ALLOW_INDEXING === "true";
}
