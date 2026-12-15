import Image from "next/image";
import Link from "next/link";

import { crispFooter } from "@/data/content/crisp";

import { Container, Grid } from "./primitives";

/**
 * The footer on the 12-column grid: the mark and one line on four columns,
 * link columns on two each. An entry is a link once its page exists (Aplify
 * Apply so far) and plain text until then.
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
            <ul className="mt-4 flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.label} className="text-crisp-small text-crisp-muted">
                  {"href" in l ? (
                    <Link
                      href={l.href}
                      className="transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    l.label
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Grid>
      <p className="mt-16 text-crisp-small text-crisp-muted">
        © {new Date().getFullYear()} {crispFooter.legal}
      </p>
    </Container>
  </footer>
);
