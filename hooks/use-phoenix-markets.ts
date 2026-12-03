"use client";

import { useQuery } from "@tanstack/react-query";
import {
  DEMO_PERP_MARKETS,
  DEMO_PERP_POSITIONS,
  fetchPerpPositions,
  listPhoenixMarketsWithMarks,
} from "@/lib/phoenix";

export function usePhoenixMarkets() {
  return useQuery({
    queryKey: ["phoenix-markets"],
    queryFn: listPhoenixMarketsWithMarks,
    placeholderData: DEMO_PERP_MARKETS,
  });
}

export function usePerpPositions(wallet?: string) {
  return useQuery({
    queryKey: ["perp-positions", wallet ?? "demo"],
    queryFn: () => fetchPerpPositions(wallet),
    placeholderData: DEMO_PERP_POSITIONS,
  });
}
