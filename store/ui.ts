"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PulseWatcherConfig } from "@/lib/types";

interface UiState {
  askAiOpen: boolean;
  setAskAiOpen: (open: boolean) => void;
  watcher: PulseWatcherConfig;
  setWatcher: (patch: Partial<PulseWatcherConfig>) => void;
}

const defaultWatcher: PulseWatcherConfig = {
  enabled: false,
  markets: ["SOL-PERP", "BTC-PERP"],
  schedule: "daily",
  moveThresholdPct: 3,
  includeHedgeIdeas: true,
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      askAiOpen: false,
      setAskAiOpen: (open) => set({ askAiOpen: open }),
      watcher: defaultWatcher,
      setWatcher: (patch) =>
        set((state) => ({ watcher: { ...state.watcher, ...patch } })),
    }),
    { name: "pulse-ui" },
  ),
);
