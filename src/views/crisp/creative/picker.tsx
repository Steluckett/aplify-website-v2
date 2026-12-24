"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { creativePage } from "@/data/content/crisp-creative";

import { RING, TINT } from "./parts";

/**
 * A tick list behind a button: the three choices at the top of the creative
 * library (which part of Aplify, who for, what to say). The button reads as
 * a word in a sentence, so the row says what it does: "I want to post about
 * Talent pool for Recruiters". Nothing ticked means no limit, and the button
 * shows `none` in the quieter tone.
 *
 * On a phone the list spans the screen, held by the filter bar (whose
 * backdrop blur makes it the containing block), so it cannot run off the
 * edge.
 *
 * It opens and shuts without motion: a discrete state, like a native select.
 * Shuts on Escape and on a press anywhere outside it.
 */
export const Picker = <T extends string>({
  label,
  none,
  options,
  value,
  onChange,
}: {
  /** What the list chooses, for a screen reader. */
  label: string;
  /** What the button says with nothing ticked. */
  none: string;
  options: readonly {
    readonly id: T;
    readonly label: string;
    readonly note?: string;
    readonly count: number;
  }[];
  value: readonly T[];
  onChange: (next: T[]) => void;
}) => {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const list = useId();

  useEffect(() => {
    if (!open) return;
    const press = (e: PointerEvent) => {
      if (
        root.current &&
        e.target instanceof Node &&
        !root.current.contains(e.target)
      )
        setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", press);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const picked = options.filter((o) => value.includes(o.id));
  const text =
    picked.length === 0
      ? none
      : picked.length === 1
        ? picked[0].label
        : `${picked[0].label} ${creativePage.more(picked.length - 1)}`;
  const toggle = (id: T) =>
    onChange(
      value.includes(id) ? value.filter((v) => v !== id) : [...value, id],
    );

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label={`${label}: ${text}`}
        aria-expanded={open}
        aria-controls={list}
        onClick={() => setOpen((o) => !o)}
        className={`flex h-10 max-w-full items-center gap-2 rounded-full border px-4 text-crisp-ui font-medium ${TINT} ${RING} ${
          picked.length
            ? "border-crisp-ink bg-crisp-surface text-crisp-ink"
            : "border-crisp-rule bg-crisp-surface text-crisp-muted hover:border-crisp-ink hover:text-crisp-ink"
        }`}
      >
        <span className="truncate">{text}</span>
        <ChevronDown
          aria-hidden
          strokeWidth={1.5}
          className="size-4 shrink-0"
        />
      </button>
      {open ? (
        <div
          id={list}
          role="group"
          aria-label={label}
          className="z-20 mt-2 rounded-crisp-panel border border-crisp-rule bg-crisp-surface p-2 max-sm:fixed max-sm:inset-x-crisp-margin sm:absolute sm:top-full sm:left-0 sm:w-80"
        >
          <ul>
            {options.map((o) => {
              const on = value.includes(o.id);
              return (
                <li key={o.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => toggle(o.id)}
                    className={`flex w-full items-start gap-3 rounded-crisp-small px-3 py-2 text-left hover:bg-crisp-wash ${TINT} ${RING}`}
                  >
                    <span
                      aria-hidden
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-crisp-small border ${on ? "border-crisp-action bg-crisp-action text-crisp-action-ink" : "border-crisp-rule"}`}
                    >
                      {on ? (
                        <Check strokeWidth={2} className="size-3.5" />
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-crisp-ui font-medium text-crisp-ink">
                        {o.label}
                      </span>
                      {o.note ? (
                        <span className="block text-crisp-small leading-crisp-body text-crisp-muted">
                          {o.note}
                        </span>
                      ) : null}
                    </span>
                    <span className="text-crisp-small text-crisp-muted tabular-nums">
                      {o.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
};
