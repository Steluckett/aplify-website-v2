import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { customersLive, customersLiveOn } from "@/data/content/crisp-customers";

import { Container, Grid, ICON_STROKE, Sentences } from "../primitives";
import { EYEBROW } from "../stage";

/**
 * "See it running": the clients' live careers sites, near the foot of a
 * product page (Job search and Aplify Apply, 23 Dec 2026). Words on the
 * left with the way through to Customers; on the right ONE white panel
 * split by hairlines, a cell a client, each a link out to the live page.
 * `part` picks the clients: only those running that part are listed.
 */
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";

export const LiveOn = ({ part }: { part: "search" | "apply" }) => {
  const words = customersLiveOn[part];
  const runs = part === "apply" ? "Aplify Apply" : "Job search";
  /* The content has its last space tied (`unwidow`), so compare loosely. */
  const sites = customersLive.sites.filter((s) => s.runs.some((r) => r.replace(/\u00a0/g, " ") === runs));
  return (
    <section
      id="live-sites"
      aria-labelledby="live-sites-title"
      className="scroll-mt-crisp-header border-t border-crisp-rule py-20 md:py-28"
    >
      <Container>
        <Grid className="items-center gap-y-12">
          <div className="col-span-12 lg:col-span-5 lg:pr-crisp-gutter">
            <Reveal variant="fade">
              <p className={EYEBROW}>{customersLiveOn.eyebrow}</p>
            </Reveal>
            <Reveal variant="up">
              <h2
                id="live-sites-title"
                className="mt-5 max-w-crisp-measure-section text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink"
              >
                <Sentences>{words.heading}</Sentences>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <p className="mt-5 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">
                {words.copy}
              </p>
              <Link
                href={customersLiveOn.all.href}
                className={`mt-6 inline-flex items-center gap-2 text-crisp-button font-medium text-crisp-accent hover:text-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action ${tint}`}
              >
                {customersLiveOn.all.label}
                <ArrowRight
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-4"
                />
              </Link>
            </Reveal>
          </div>

          <Reveal variant="rise" className="col-span-12 lg:col-span-7">
            {/* The hairlines are the list's own ground showing through a 1px gap. */}
            <ul
              className={`grid gap-px overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-rule ${sites.length === 3 ? "sm:grid-cols-3" : "grid-cols-2"}`}
            >
              {sites.map((s) => (
                <li key={s.id} className="bg-crisp-surface">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    className={`group flex h-full flex-col justify-between gap-10 p-5 hover:bg-crisp-band focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crisp-action md:p-8 ${tint}`}
                  >
                    <span className="flex h-12 items-center md:h-14">
                      <Image
                        src={s.logo}
                        alt={s.name}
                        width={Math.round(56 * s.ratio)}
                        height={56}
                        className="max-h-full w-auto max-w-full object-contain object-left"
                      />
                    </span>
                    <span className="block">
                      <span className="flex items-center gap-1.5 text-crisp-button font-medium text-crisp-accent">
                        {customersLive.visit}
                        <ArrowUpRight
                          aria-hidden
                          strokeWidth={ICON_STROKE}
                          className="size-4"
                        />
                        <span className="sr-only">
                          ({customersLive.external})
                        </span>
                      </span>
                      <span className="mt-1.5 block truncate text-crisp-small text-crisp-muted">
                        {s.host}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </Grid>
      </Container>
    </section>
  );
};
