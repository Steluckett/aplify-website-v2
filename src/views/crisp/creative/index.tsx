import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  type AdFormat,
  adFormatIds,
  adFormats,
  adText,
  creativeFilms,
  creativePage,
  creativeUsps,
  creatives,
} from "@/data/content/crisp-creative";
import exportsList from "@/data/content/creative-exports.json";

import { Container } from "../primitives";
import { Ad } from "./ad";
import { CreativeBoard } from "./board";

/**
 * The creative library (`/creative`): every social advert for Aplify in one
 * place, a section for each of the six parts of Aplify, then films and
 * client testimonials. For the team: open for now while it is being built
 * (Stephen, 23 Dec 2026), never indexed, and not linked from the site.
 *
 * A working page like `/insights`, not a marketing one: no header, footer
 * or motion. The adverts are the colour; the page round them is white and
 * ruled.
 */

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";
const uspName = (id: string) => creativeUsps.find((u) => u.id === id)?.name ?? "";

const Part = ({ id, name, note, children }: { id: string; name: string; note: string; children?: React.ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 border-b border-crisp-rule py-14 last:border-b-0 md:py-20">
    <h2 id={`${id}-heading`} className="text-crisp-section leading-crisp-title tracking-crisp-title text-crisp-ink">
      {name}
    </h2>
    <p className="mt-3 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">{note}</p>
    {children}
  </section>
);

export const CrispCreativeView = () => {
  const jumps = [...creativeUsps.map((u) => ({ id: u.id, name: u.name })), creativePage.films, creativePage.testimonials];
  return (
    /* `data-lenis-prevent`: the site's smooth scroll (Lenis, in the root
       layout) takes the wheel for itself, so a box that scrolls inside the
       page, like the post copy, would not move. This hands every wheel and
       touch on this page back to the browser. A working page does not need
       smooth scrolling (Stephen, 23 Dec 2026). */
    <div data-lenis-prevent className="crisp min-h-svh">
      <main className="pt-12 pb-24 md:pt-16">
        <Container>
          <Image src="/aplify-dark.svg" alt="Aplify" width={96} height={24} className="h-6 w-auto" />
          <header className="mt-12 grid gap-x-crisp-gutter gap-y-8 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-crisp-feature leading-crisp-display tracking-crisp-display text-crisp-ink">{creativePage.heading}</h1>
              <p className="mt-5 max-w-crisp-measure-copy text-crisp-body leading-crisp-body text-crisp-muted">{creativePage.intro}</p>
            </div>
            <nav aria-label={creativePage.parts} className="lg:col-span-5 lg:self-end">
              <ul className="flex flex-wrap gap-2 lg:justify-end">
                {jumps.map((j) => (
                  <li key={j.id}>
                    <Link
                      href={`#${j.id}`}
                      className={`inline-flex h-10 items-center rounded-full border border-crisp-rule px-4 text-crisp-ui font-medium text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`}
                    >
                      {j.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          <CreativeBoard items={creatives} exported={exportsList.files} />

          <Part {...creativePage.films}>
            <ul className="mt-10 overflow-hidden rounded-crisp-card border border-crisp-rule">
              {creativeFilms.map((f) => (
                <li key={f.title} className="grid gap-x-crisp-gutter gap-y-1 border-crisp-rule p-6 not-last:border-b md:grid-cols-12 md:p-8">
                  <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink md:col-span-4">{f.title}</p>
                  <p className="text-crisp-ui leading-crisp-body text-crisp-muted md:col-span-6">{f.brief}</p>
                  <p className="text-crisp-small text-crisp-muted md:col-span-2 md:text-right">
                    <span className="block font-medium text-crisp-ink">{uspName(f.usp)}</span>
                    {f.status}
                  </p>
                </li>
              ))}
            </ul>
          </Part>

          <Part {...creativePage.testimonials} />
        </Container>
      </main>
    </div>
  );
};

/**
 * One advert on its own, at the shape asked for (`/creative/frame/[id]`).
 * It fits the window, whatever the window is; in a window of exactly the
 * export size it fills it edge to edge, which is how the PNGs are made.
 */
export const CrispCreativeFrameView = ({
  id,
  format,
  slide,
  play,
}: {
  id: string;
  format?: string;
  slide?: string;
  /** "1" plays the moving version, which is what the video export films. */
  play?: string;
}) => {
  const c = creatives.find((x) => x.id === id);
  if (!c) notFound();
  const shape: AdFormat = adFormatIds.find((f) => f === format) ?? "square";
  const ad = c.type === "carousel" ? c.slides[Math.max(0, Number(slide ?? 1) - 1)] : c.ad;
  if (!ad) notFound();
  const { width, height } = adFormats[shape];

  return (
    <main className="crisp ad-frame grid h-svh place-items-center bg-crisp-band [container-type:size]">
      <h1 className="sr-only">{adText(ad)}</h1>
      <div style={{ width: `min(100cqw, calc(100cqh * ${width / height}))` }}>
        <Ad ad={ad} usp={c.usp} format={shape} moving={play === "1"} />
      </div>
    </main>
  );
};

/**
 * A carousel laid out for print, one card a page (`/creative/print/[id]`).
 * Printed to PDF by the export script, it is the file LinkedIn takes for a
 * carousel. The page size is the card's own, so nothing is scaled; the two
 * print rules below cannot be utilities because they belong to the page,
 * not to an element, and their values come from the shape's data.
 */
export const CrispCreativePrintView = ({ id, format }: { id: string; format?: string }) => {
  const c = creatives.find((x) => x.id === id);
  if (!c || c.type !== "carousel") notFound();
  const shape: AdFormat = format === "portrait" ? "portrait" : "square";
  const { width, height } = adFormats[shape];

  return (
    <main className="crisp ad-frame">
      <style>{`@page { size: ${width}px ${height}px; margin: 0 } html { print-color-adjust: exact; -webkit-print-color-adjust: exact }`}</style>
      <h1 className="sr-only">{c.title}</h1>
      {c.slides.map((ad, i) => (
        <div key={i} className="overflow-hidden not-last:break-after-page" style={{ width, height }}>
          <Ad ad={ad} usp={c.usp} format={shape} />
        </div>
      ))}
    </main>
  );
};
