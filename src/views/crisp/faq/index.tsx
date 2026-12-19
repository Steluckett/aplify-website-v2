import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

import { faqGroups, faqIntro, faqMeta } from "@/data/content/crisp-faq";

import { AskCta } from "../ask";
import { Container, Grid, ICON_STROKE } from "../primitives";
import { CrispShell } from "../shell";

/**
 * The FAQ (`/faq`): the ground Ask Aplify covers, as a page a search engine
 * or an AI assistant can read. Linked from the footer and from the Ask
 * panel, not from the header (Stephen, 19 Dec 2026).
 *
 * The legal pages' frame: the title, the way across to Ask Aplify and a
 * list of the groups hold the left in a bordered card that stays put; the
 * questions run down the right. Each question is a native `<details>`, so
 * every answer is in the HTML whether or not it is open, it works with no
 * script, and the keyboard and screen readers get it for nothing. Opening
 * one is a discrete state: the mark turns on token timing.
 */

const tint = "transition-[color,transform,border-color] duration-[var(--duration-fast)] ease-entrance";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";

export const CrispFaqView = () => (
  <CrispShell current={faqMeta.path}>
    <article className="bg-crisp-ground pt-16 pb-crisp-section md:pt-24">
      <Container>
        <Grid className="gap-y-12">
          <header className="col-span-12 self-start rounded-crisp-card border border-crisp-rule p-6 md:sticky md:top-24 md:col-span-4 md:p-8">
            <p className="text-crisp-small font-medium tracking-crisp-caps text-crisp-accent uppercase">{faqIntro.eyebrow}</p>
            <h1 className="mt-5 text-crisp-statement leading-crisp-display font-normal tracking-crisp-display text-crisp-ink">
              {faqIntro.heading}
            </h1>
            <p className="mt-5 text-crisp-body leading-crisp-body text-crisp-muted">{faqIntro.copy}</p>
            <div className="mt-6">
              <AskCta>{faqIntro.ask}</AskCta>
            </div>

            <nav aria-label={faqIntro.groupsLabel} className="mt-8 hidden border-t border-crisp-rule pt-8 md:block">
              <p className="text-crisp-small font-medium text-crisp-ink">{faqIntro.groupsLabel}</p>
              <ol className="mt-4 flex flex-col gap-2.5">
                {faqGroups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className={`text-crisp-small text-crisp-muted hover:text-crisp-ink ${tint} ${ring}`}>
                      {g.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </header>

          <div className="col-span-12 md:col-span-7 md:col-start-6">
            {faqGroups.map((g, n) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className={`scroll-mt-24 ${n > 0 ? "mt-16" : ""}`}>
                <h2
                  id={`${g.id}-title`}
                  className="text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink"
                >
                  {g.title}
                </h2>

                <div className="mt-6 border-b border-crisp-rule">
                  {g.items.map((item) => (
                    <details key={item.q} className="group border-t border-crisp-rule">
                      <summary
                        className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-crisp-body font-medium text-crisp-ink hover:text-crisp-accent [&::-webkit-details-marker]:hidden ${tint} ${ring}`}
                      >
                        <h3 className="font-medium">{item.q}</h3>
                        <Plus
                          aria-hidden
                          strokeWidth={ICON_STROKE}
                          className={`size-5 shrink-0 text-crisp-muted group-open:rotate-45 group-open:text-crisp-accent ${tint}`}
                        />
                      </summary>
                      <div className="flex max-w-crisp-measure-lead flex-col gap-4 pr-10 pb-6 text-crisp-body leading-crisp-body text-crisp-muted">
                        {item.a.map((para) => (
                          <p key={para}>{para}</p>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>

                <p className="mt-5 flex flex-wrap items-center gap-x-2 text-crisp-small text-crisp-muted">
                  {faqIntro.moreLabel}
                  <Link
                    href={g.more.href}
                    className={`inline-flex items-center gap-1.5 font-medium text-crisp-accent hover:text-crisp-ink ${tint} ${ring}`}
                  >
                    {g.more.label}
                    <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-3.5" />
                  </Link>
                </p>
              </section>
            ))}
          </div>
        </Grid>
      </Container>
    </article>
  </CrispShell>
);
