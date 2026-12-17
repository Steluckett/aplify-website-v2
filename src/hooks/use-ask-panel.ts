import { create } from "zustand";

export interface UseAskPanel {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

/** Open and close state for "Ask Aplify", so the header button and the
 *  panel (mounted once in the CRISP shell) share it. */
export const useAskPanel = create<UseAskPanel>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
