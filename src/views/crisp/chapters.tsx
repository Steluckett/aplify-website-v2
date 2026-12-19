import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import { crispChapters } from "@/data/content/crisp";

import { HomeApplyScene } from "./home-apply";
import { HomeFoundScene } from "./home-found";
import { HomePlatformScene } from "./home-platform";
import { HomePoolScene } from "./home-pool";
import { HomeSearchScene } from "./home-search";
import { Marks } from "./marks";
import { Container, Grid, ICON_STROKE } from "./primitives";
import { Brief } from "./stage";

/**
 * Home's five chapters, in the order a job and a candidate meet them: get
 * found, job search, Aplify Apply, the platform, the talent pool (Stephen,
 * 17 Dec 2026: Home is the one-stop overview and the other pages go into
 * the detail).
 *
 * Every chapter is the same shape, on purpose, so the page reads as one
 * journey: the problem first, three things Aplify does about it, a link to
 * the page that goes deeper, and one animated scene of Home's own. Copy and
 * scene swap sides down the page.
 *
 * Every scene is its card: it runs edge to edge, with no stage round it and
 * no frame set into one. Light scenes have a grey hairline; dark ones, on
 * the navy, have none. Dark and light are mixed so the five do not all look
 * alike. From 19 Dec 2026 the black Aplify Intelligence panel sits above
 * the chapters, so Get found is light and the job search is dark: black
 * panel, light, dark, light, light, dark. Forms are still read on white.
 */

type Chapter = (typeof crispChapters)[keyof typeof crispChapters];

const Chapter = ({
  chapter,
  flip,
  before,
  children,
}: {
  chapter: Chapter;
  /** Scene on the left, copy on the right. */
  flip?: boolean;
  before?: ReactNode;
  children: ReactNode;
}) => (
  <section id={chapter.id} aria-labelledby={`${chapter.id}-title`} className="scroll-mt-24 py-16 md:py-24">
    <Container>
      <Grid className="items-center gap-y-12">
        <div className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
          <Brief
            id={chapter.id}
            eyebrow={chapter.eyebrow}
            heading={chapter.heading}
            problem={chapter.problem}
            points={chapter.points}
            before={before}
          />
          <Reveal variant="up" delay={180}>
            <Link
              href={chapter.link.href}
              className="mt-8 inline-flex items-center gap-2 text-crisp-button font-medium text-crisp-accent transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
            >
              {chapter.link.label}
              <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-4" />
            </Link>
          </Reveal>
        </div>
        <div className={`col-span-12 lg:col-span-6 ${flip ? "lg:order-1" : "lg:col-start-7"}`}>{children}</div>
      </Grid>
    </Container>
  </section>
);

export const CrispChapters = () => {
  const { found, search, apply, platform, talent } = crispChapters;
  return (
    <>
      <Chapter chapter={found} before={<Marks names={found.marks} />}>
        <Reveal variant="rise">
          <HomeFoundScene light />
        </Reveal>
      </Chapter>

      <Chapter chapter={search} flip>
        <Reveal variant="rise">
          <HomeSearchScene dark />
        </Reveal>
      </Chapter>

      <Chapter chapter={apply}>
        <Reveal variant="rise">
          <HomeApplyScene />
        </Reveal>
      </Chapter>

      <Chapter chapter={platform} flip>
        <Reveal variant="rise">
          <HomePlatformScene />
        </Reveal>
      </Chapter>

      <Chapter chapter={talent}>
        <Reveal variant="rise">
          <HomePoolScene />
        </Reveal>
      </Chapter>
    </>
  );
};
