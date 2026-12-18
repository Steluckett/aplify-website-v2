"use client";

import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";

import { useContactModal } from "@/hooks/use-contact-modal";

/**
 * The page's one call to action. Opens the existing book-a-demo flow
 * (`views/site/book-demo.tsx`), so every "Book a demo" on the page summons
 * the same stepped enquiry the Aurora site uses.
 */
export const DemoButton = ({
  children,
  size = "md",
}: {
  children: ReactNode;
  size?: "sm" | "md";
}) => {
  const open = useContactModal((s) => s.open);
  return (
    <button
      type="button"
      onClick={open}
      className={`inline-flex items-center justify-center rounded-full bg-crisp-action font-medium text-crisp-action-ink transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-crisp-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action ${size === "sm" ? "h-9 px-4 text-crisp-small" : "h-11 px-[1.125rem] text-crisp-button"}`}
    >
      {children}
    </button>
  );
};

/** The quiet partner to the demo button: an outlined pill link. */
export const GhostLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a
    href={href}
    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-crisp-rule px-[1.125rem] text-crisp-button font-medium text-crisp-ink transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-crisp-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action"
  >
    {children}
    {/* It scrolls down the page, so it says so: a small orange arrow, the hero's supporting mark. */}
    <ArrowDown aria-hidden strokeWidth={2} className="size-4 text-crisp-highlight" />
  </a>
);
