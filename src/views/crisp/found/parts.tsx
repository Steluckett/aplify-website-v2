import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";

import { pointIcon } from "../point-icons";
import { Container, Grid, ICON_STROKE, Sentences } from "../primitives";
import { EYEBROW, Intro, Spec } from "../stage";

/**
 * The parts Get found's own pages share (Google for Jobs, AI search, SEO
 * for your jobs; 23 Dec 2026): the ruled panel of links, the plain answer
 * with its sheet of facts, the questions, and the way on to the others.
 */
export const ANCHOR = "scroll-mt-crisp-header";
export const H2 =
  "mt-5 max-w-crisp-measure-section text-crisp-section leading-crisp-title font-normal tracking-crisp-title text-crisp-ink";
export const COPY =
  "max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const ring =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crisp-action";

type Jump = {
  readonly href: string;
  readonly label: string;
  readonly line: string;
};

/** A ruled white panel of four links: the hero's contents, and the foot's way on. */
export const LinkPanel = ({
  label,
  items,
  down = false,
}: {
  label: string;
  items: readonly Jump[];
  down?: boolean;
}) => {
  const Arrow = down ? ArrowDown : ArrowRight;
  return (
    <nav aria-label={label}>
      <ul className="grid grid-cols-2 overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface lg:grid-cols-4">
        {items.map((it) => {
          const inner = (
            <>
              <span
                className={`flex size-9 items-center justify-center self-end rounded-full border border-crisp-rule text-crisp-muted group-hover:border-crisp-accent group-hover:bg-crisp-accent group-hover:text-crisp-action-ink ${tint}`}
              >
                <Arrow
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-4"
                />
              </span>
              <span>
                <span className="block text-crisp-body leading-crisp-title font-medium text-crisp-ink md:text-crisp-title md:font-normal md:tracking-crisp-title">
                  {it.label}
                </span>
                <span className="mt-2 block text-crisp-ui leading-crisp-body text-crisp-muted">
                  {it.line}
                </span>
              </span>
            </>
          );
          const cls = `group flex h-full flex-col justify-between gap-8 p-5 hover:bg-crisp-accent-wash md:p-8 ${tint} ${ring}`;
          return (
            <li
              key={it.href}
              className="border-crisp-rule odd:border-r lg:not-last:border-r [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
            >
              {it.href.startsWith("#") ? (
                <a href={it.href} className={cls}>
                  {inner}
                </a>
              ) : (
                <Link href={it.href} className={cls}>
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

/** The answer first, for a reader and for anything quoting the page. */
export const What = ({
  id,
  eyebrow,
  heading,
  copy,
  rows,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  copy: string;
  rows: readonly { readonly label: string; readonly value: string }[];
}) => (
  /* No top padding: this is the first section under a bare hero, which
     brings its own gap. Both together doubled it. */
  <section id={id} aria-label={eyebrow} className={`pb-20 md:pb-28 ${ANCHOR}`}>
    <Container>
      <Grid className="items-start gap-y-12">
        <Intro
          eyebrow={eyebrow}
          heading={heading}
          copy={copy}
          className="col-span-12 lg:col-span-5"
        />
        <Reveal
          variant="up"
          delay={80}
          className="col-span-12 lg:col-span-6 lg:col-start-7"
        >
          <Spec rows={rows} />
        </Reveal>
      </Grid>
    </Container>
  </section>
);

/**
 * Points as ONE white panel split by hairlines, each with its icon: the
 * approved way to set four short points (never four separate cards, and
 * never a list left floating mid-page; Stephen, 23 Dec 2026). Each cell
 * shares the panel's rows (subgrid), so a title that runs to two lines does
 * not push its own text below its neighbours'.
 */
export const Cells = ({
  items,
}: {
  items: readonly { readonly lead: string; readonly text: string }[];
}) => (
  <ul className="grid overflow-hidden rounded-crisp-stage border border-crisp-rule bg-crisp-surface md:grid-cols-2 lg:grid-cols-4">
    {items.map((it) => {
      const Icon = pointIcon(it.lead);
      return (
        <li
          key={it.lead}
          className="row-span-3 grid grid-rows-subgrid content-start p-crisp-card-pad not-last:border-b not-last:border-b-crisp-rule lg:border-b-0 lg:not-last:border-r lg:not-last:border-r-crisp-rule"
        >
          <Icon
            aria-hidden
            strokeWidth={ICON_STROKE}
            className="size-4.5 text-crisp-muted"
          />
          <h3 className="mt-crisp-card-title-gap text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
            {it.lead}
          </h3>
          <p className="mt-3.5 max-w-crisp-measure-card text-crisp-card leading-crisp-body text-crisp-muted">
            {it.text}
          </p>
        </li>
      );
    })}
  </ul>
);

/** Native `<details>`, as on the FAQ page: every answer is in the HTML. */
export const Faq = ({
  id,
  eyebrow,
  heading,
  items,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  items: readonly { readonly q: string; readonly a: readonly string[] }[];
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={`py-20 md:py-28 ${ANCHOR}`}
  >
    <Container>
      <Grid className="gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <p className={EYEBROW}>{eyebrow}</p>
          <h2 id={`${id}-title`} className={H2}>
            <Sentences>{heading}</Sentences>
          </h2>
        </div>
        <div className="col-span-12 border-b border-crisp-rule lg:col-span-7 lg:col-start-6">
          {items.map((item) => (
            <details key={item.q} className="group border-t border-crisp-rule">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-crisp-body font-medium text-crisp-ink hover:text-crisp-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action [&::-webkit-details-marker]:hidden ${tint}`}
              >
                <h3 className="font-medium">{item.q}</h3>
                <Plus
                  aria-hidden
                  strokeWidth={ICON_STROKE}
                  className="size-5 shrink-0 text-crisp-muted transition-[color,transform] duration-[var(--duration-fast)] ease-entrance group-open:rotate-45 group-open:text-crisp-accent"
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
      </Grid>
    </Container>
  </section>
);

/** The rest of Get found, from the foot of the page. */
export const More = ({
  eyebrow,
  heading,
  links,
}: {
  eyebrow: string;
  heading: string;
  links: readonly Jump[];
}) => (
  <section aria-label={eyebrow} className="pb-20 md:pb-28">
    <Container>
      <Intro eyebrow={eyebrow} heading={heading} />
      <Reveal variant="rise" className="mt-12">
        <LinkPanel label={eyebrow} items={links} />
      </Reveal>
    </Container>
  </section>
);
