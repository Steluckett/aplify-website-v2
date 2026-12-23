import { create } from "zustand";

/**
 * A visitor's answer to "may we count visits?" (Google Analytics, 23 Dec
 * 2026), shared by the banner that asks, the loader that acts on it and the
 * "Cookie choices" link that lets it be changed.
 *
 * The answer is kept in the browser's own storage under `KEY`, with the day
 * it was given. That is not a tracking cookie: it is what is needed to
 * remember the answer, which the rules allow without asking. An answer is
 * asked for again after `ASK_AGAIN_DAYS`.
 */
export type Choice = "yes" | "no";

const KEY = "aplify-consent";
const ASK_AGAIN_DAYS = 180;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface UseConsent {
  /** `undefined` until the browser's storage has been read. */
  choice: Choice | null | undefined;
  /** Whether the banner is showing. */
  asking: boolean;
  /** Reads the stored answer; asks if there is none, or it is old. */
  load: () => void;
  answer: (choice: Choice) => void;
  /** Opens the banner again, to change an answer. */
  ask: () => void;
}

const read = (): Choice | null => {
  try {
    const held = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as { choice?: string; at?: number } | null;
    if (!held || typeof held.at !== "number" || Date.now() - held.at > ASK_AGAIN_DAYS * DAY_MS) return null;
    return held.choice === "yes" || held.choice === "no" ? held.choice : null;
  } catch {
    return null;
  }
};

export const useConsent = create<UseConsent>((set) => ({
  choice: undefined,
  asking: false,
  load: () => {
    const choice = read();
    set({ choice, asking: choice === null });
  },
  answer: (choice) => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
    } catch {
      /* Storage is blocked: the answer holds for this page, and is asked again on the next. */
    }
    set({ choice, asking: false });
  },
  ask: () => set({ asking: true }),
}));
