import Image from "next/image";
import Link from "next/link";

import { crispFooter } from "@/data/content/crisp";
import { companyLines } from "@/data/content/crisp-legal";

import { ConsentLink } from "./consent";
import { Container, Grid } from "./primitives";

/**
 * The footer on the 12-column grid: the mark and one line on four columns,
 * link columns on two each. Every entry is a link: all the pages exist.
 */
export const CrispFooter = () => (
  <footer className="border-t border-crisp-rule py-16">
    <Container>
      <Grid className="gap-y-10">
        <div className="col-span-12 md:col-span-4">
          <Image src="/aplify-dark.svg" alt="Aplify" width={96} height={24} className="h-6 w-auto" />
          <p className="mt-5 max-w-crisp-measure-card text-crisp-small text-crisp-muted">{crispFooter.blurb}</p>
        </div>
        {crispFooter.columns.map((col, i) => (
          <nav
            key={col.title}
            aria-label={col.title}
            className={`col-span-6 md:col-span-2 ${i === 0 ? "md:col-start-9" : ""}`}
          >
            <p className="text-crisp-small font-medium text-crisp-ink">{col.title}</p>
            <ul className="mt-4 flex flex-col gap-3 max-md:mt-2 max-md:gap-0">
              {col.links.map((l) => (
                <li key={l.label} className="text-crisp-small text-crisp-muted">
                  <Link
                    href={l.href}
                    className="transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink max-md:inline-flex max-md:min-h-11 max-md:items-center"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Grid>
      {/* The foot: the legal lines on the left, and on the right the way
          back to the cookie question (only when Analytics is set up). */}
      <div className="mt-16 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-crisp-rule pt-8 text-crisp-small text-crisp-muted">
        <div className="flex flex-col gap-2">
          <p>
            © {new Date().getFullYear()} {crispFooter.legal}
          </p>
          {/* The company details a UK company's website has to show, the
              registered office on a line of its own. */}
          <p>
            {companyLines[0]}
            <br />
            {companyLines[1]}
          </p>
        </div>
        <ConsentLink className="inline-flex items-center gap-2 transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action" />
      </div>
    </Container>
  </footer>
);
