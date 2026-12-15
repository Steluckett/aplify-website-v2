import Image from "next/image";
import Link from "next/link";

import { crispNav } from "@/data/content/crisp";

import { DemoButton } from "./demo-button";
import { Container } from "./primitives";

/**
 * The sticky header: 64px, the ground at 92% with a blur. Measured off
 * SonicJobs, but with no hairline under it (Stephen, 15 Dec 2026). The links point at sections of this page for
 * now; they move to the four product pages once those are built.
 */
export const CrispNav = () => (
  <header className="sticky top-0 z-40 bg-crisp-veil backdrop-blur-md">
    <Container className="flex h-crisp-header items-center gap-8">
      <Link href="/" aria-label="Aplify home" className="flex items-center">
        <Image
          src="/aplify-dark.svg"
          alt="Aplify"
          width={96}
          height={24}
          priority
          className="h-6 w-auto"
        />
      </Link>
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex items-center gap-7">
          {crispNav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-crisp-small font-medium text-crisp-muted transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-crisp-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto">
        <DemoButton size="sm">{crispNav.cta}</DemoButton>
      </div>
    </Container>
  </header>
);
