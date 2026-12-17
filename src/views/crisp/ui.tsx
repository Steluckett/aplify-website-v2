"use client";

import type { LucideIcon } from "lucide-react";

import { ICON_STROKE } from "./primitives";

/**
 * Two small parts the drawn scenes share: the address bar of a drawn page,
 * and a segmented control (one of a few, in a pill) for the scenes that
 * really switch.
 */
const tint = "transition-colors duration-[var(--duration-base)] ease-entrance";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";

export const Chrome = ({ address }: { address: string }) => (
  <div className="flex items-center gap-3 border-b border-crisp-rule px-5 py-3.5">
    <span aria-hidden className="flex gap-1.5">
      <i className="size-2.5 rounded-full bg-crisp-wash-strong" />
      <i className="size-2.5 rounded-full bg-crisp-wash-strong" />
      <i className="size-2.5 rounded-full bg-crisp-wash-strong" />
    </span>
    <span className="truncate rounded-full bg-crisp-wash px-4 py-1.5 text-crisp-small text-crisp-muted">
      {address}
    </span>
  </div>
);

export const Segments = <T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { readonly id: T; readonly label: string; readonly icon?: LucideIcon }[];
  value: T;
  onChange: (id: T) => void;
}) => (
  <div
    role="group"
    aria-label={label}
    className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-crisp-device bg-crisp-wash p-1"
  >
    {options.map(({ id, label: text, icon: Icon }) => (
      <button
        key={id}
        type="button"
        aria-pressed={value === id}
        onClick={() => onChange(id)}
        className={`flex h-10 items-center gap-2 rounded-full px-3 text-crisp-ui font-medium sm:px-4 ${tint} ${ring} ${value === id ? "bg-crisp-ink text-crisp-ground" : "text-crisp-ink hover:bg-crisp-wash-strong"}`}
      >
        {Icon ? <Icon aria-hidden strokeWidth={ICON_STROKE} className="size-4" /> : null}
        {text}
      </button>
    ))}
  </div>
);
