import Image from "next/image";
import Link from "next/link";

import { crispNav } from "@/data/content/crisp";

import { AskButton } from "./ask";
import { DemoButton } from "./demo-button";
import { NavDrop } from "./nav-drop";
import { NavMenu } from "./nav-menu";
import { Container } from "./primitives";

/**
 * The sticky header: 64px, the ground at 92% with a blur. Measured off
 * SonicJobs, but with no hairline under it (Stephen, 15 Dec 2026). The links point at sections of this page for
 * now; they move to the four product pages once those are built. `current`
 * is the page's own path: its link is marked and set in ink. Below `lg` (six links need the room) the
 * links give way to the menu button (`nav-menu.tsx`).
 */
/** The pages Get found has of its own, for the foot of the product panel. */
const FOUND = crispNav.links.flatMap((l) => ("more" in l ? l.more : []));

export const CrispNav = ({ current }: { current?: string }) => (
  <header className="sticky top-0 z-40 bg-crisp-veil backdrop-blur-md">
    <Container className="flex h-crisp-header items-center gap-8">
      <Link href="/" aria-label="Aplify home" className="flex items-center">
        <Image
          src="/aplify-dark.svg"
          alt="Aplify"
          width={96}
          height={24}
          priority
          className="h-5 w-auto sm:h-6"
        />
      </Link>
      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex items-center gap-8">
          <NavDrop
            label={crispNav.product.label}
            pages={crispNav.links}
            deepLabel={crispNav.product.foundLabel}
            deep={FOUND}
            current={current}
          />
          {[...crispNav.pages, crispNav.pricing].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={
                  l.href === current || current?.startsWith(`${l.href}/`)
                    ? "page"
                    : undefined
                }
                className="text-crisp-small font-medium text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink aria-[current=page]:text-crisp-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex items-center gap-2">
        {/* A round icon below `lg`, where the bar is logo, Ask, demo, menu. */}
        <AskButton />
        {/* The open menu carries its own Book a demo, so the bar's steps
            back while it is open: one call to action on screen, not two. */}
        <div className="transition-opacity duration-[var(--duration-fast)] ease-entrance [header:has([data-nav-menu][aria-expanded=true])_&]:pointer-events-none [header:has([data-nav-menu][aria-expanded=true])_&]:opacity-0">
          <DemoButton size="sm">{crispNav.cta}</DemoButton>
        </div>
        <NavMenu current={current} />
      </div>
    </Container>
  </header>
);
