import { create } from "zustand";

export interface UseAskPanel {
  isOpen: boolean;
  /** A question to ask as soon as the panel is open, set by `openWith`. */
  pending: string | null;
  open: () => void;
  /** Opens the panel and asks this question straight away, as if it had been typed. */
  openWith: (question: string) => void;
  /** Called by the panel once it has taken the pending question. */
  taken: () => void;
  close: () => void;
}

/** Open and close state for "Ask Aplify", so the header button and the
 *  panel (mounted once in the CRISP shell) share it. */
export const useAskPanel = create<UseAskPanel>((set) => ({
  isOpen: false,
  pending: null,
  open: () => set({ isOpen: true }),
  openWith: (question) => set({ isOpen: true, pending: question }),
  taken: () => set({ pending: null }),
  close: () => set({ isOpen: false, pending: null }),
}));
