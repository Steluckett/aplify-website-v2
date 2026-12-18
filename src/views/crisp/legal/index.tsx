import Link from "next/link";
import { Fragment } from "react";

import { type LegalDoc, type LegalPara, legalCommon, legalDocs } from "@/data/content/crisp-legal";

import { Container, Grid } from "../primitives";
import { CrispShell } from "../shell";

/**
 * A legal page (`/privacy`, `/cookies`, `/terms`): one layout for all three,
 * drawn from `crisp-legal.ts`.
 *
 * Deliberately plain, but set with the rest of the site: the title, the date
 * and a contents list sit in a bordered card on the left of the grid (Stephen,
 * 18 Dec 2026) that stays put while the text scrolls; the page's one-sentence summary leads the right in the site's
 * title type; sections follow under hairlines, with lists as ruled rows the
 * way the spec sheets are. No scenes and no motion: this is a page to read.
 */

const LINK =
  "text-crisp-accent underline decoration-crisp-rule underline-offset-4 transition-colors duration-[var(--duration-fast)] ease-entrance hover:decoration-crisp-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";

const Para = ({ children }: { children: LegalPara }) =>
  typeof children === "string" ? (
    <>{children}</>
  ) : (
    <>
      {children.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : part.href.startsWith("/") ? (
          <Link key={i} href={part.href} className={LINK}>
            {part.label}
          </Link>
        ) : (
          <a key={i} href={part.href} className={LINK}>
            {part.label}
          </a>
        ),
      )}
    </>
  );

const COPY = "max-w-crisp-measure-lead text-crisp-body leading-crisp-body text-crisp-muted";

export const CrispLegalView = ({ doc }: { doc: LegalDoc }) => (
  <CrispShell current={doc.path}>
    <article className="bg-crisp-ground pt-16 pb-crisp-section md:pt-24">
      <Container>
        <Grid className="gap-y-12">
          <header className="col-span-12 self-start rounded-crisp-card border border-crisp-rule p-6 md:sticky md:top-24 md:col-span-4 md:p-8">
            <p className="text-crisp-small font-medium tracking-crisp-caps text-crisp-accent uppercase">
              {legalCommon.eyebrow}
            </p>
            <h1 className="mt-5 text-crisp-statement leading-crisp-display font-normal tracking-crisp-display text-crisp-ink">
              {doc.title}
            </h1>
            <p className="mt-5 text-crisp-small text-crisp-muted">
              {legalCommon.updatedLabel} <time dateTime={legalCommon.updated.iso}>{legalCommon.updated.text}</time>
            </p>

            <nav aria-label={legalCommon.contentsLabel} className="mt-8 hidden border-t border-crisp-rule pt-8 md:block">
              <p className="text-crisp-small font-medium text-crisp-ink">{legalCommon.contentsLabel}</p>
              <ol className="mt-4 flex flex-col gap-2.5">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-crisp-small text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </header>

          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{doc.summary}</p>

            {doc.sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="mt-12 scroll-mt-24 border-t border-crisp-rule pt-12"
              >
                <h2
                  id={`${s.id}-title`}
                  className="text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink"
                >
                  {s.heading}
                </h2>

                {s.body?.map((p, i) => (
                  <p key={i} className={`mt-5 ${COPY}`}>
                    <Para>{p}</Para>
                  </p>
                ))}

                {s.points ? (
                  <ul className="mt-6 max-w-crisp-measure-lead border-b border-crisp-rule">
                    {s.points.map((point) => (
                      <li
                        key={point.lead}
                        className="border-t border-crisp-rule py-4 text-crisp-body leading-crisp-body text-crisp-muted"
                      >
                        <span className="font-medium text-crisp-ink">{point.lead}</span> <Para>{point.text}</Para>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {s.after?.map((p, i) => (
                  <p key={i} className={`mt-5 ${COPY}`}>
                    <Para>{p}</Para>
                  </p>
                ))}
              </section>
            ))}

            <nav
              aria-label={legalCommon.othersLabel}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-crisp-rule pt-8 text-crisp-small text-crisp-muted"
            >
              <span>{legalCommon.othersLabel}</span>
              {legalDocs
                .filter((other) => other.path !== doc.path)
                .map((other) => (
                  <Link key={other.path} href={other.path} className={LINK}>
                    {other.title}
                  </Link>
                ))}
            </nav>
          </div>
        </Grid>
      </Container>
    </article>
  </CrispShell>
);
