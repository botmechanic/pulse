"use client";

import { use, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { RelativeTime } from "@/components/ui/relative-time";
import { TradePanel } from "@/components/trade/trade-panel";
import { SideBySideView } from "@/components/trade/side-by-side";
import { MarketMathCard } from "@/components/markets/market-math-card";
import { MarketSummaryCard } from "@/components/ai/market-summary-card";
import {
  usePredictionMarket,
  useRawMarket,
} from "@/hooks/use-prediction-markets";
import { usePhoenixMarkets } from "@/hooks/use-phoenix-markets";
import { findRelatedPerp } from "@/lib/phoenix";
import { formatPct } from "@/lib/utils";

export function TradeClient({
  params,
}: {
  params: Promise<{ marketId: string }>;
}) {
  const { marketId: rawId } = use(params);
  const marketId = decodeURIComponent(rawId);
  const { data: market, isLoading } = usePredictionMarket(marketId);
  const raw = useRawMarket(marketId);
  const { data: perps } = usePhoenixMarkets();

  const related = useMemo(() => {
    if (!market || !perps) return null;
    return findRelatedPerp(market.name, perps);
  }, [market, perps]);

  if (isLoading && !market) {
    return (
      <div className="mx-auto max-w-6xl space-y-4">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!market) {
    return (
      <div className="mx-auto max-w-6xl rounded-2xl border border-dashed border-pulse-border bg-pulse-panel/60 px-6 py-16 text-center">
        <p className="font-display text-2xl">Market not found</p>
        <p className="mt-2 text-sm text-pulse-muted">
          Check the PDA / demo id, or create a new market on the Markets page.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            <Badge>pm-AMM</Badge>
            <Badge variant="secondary">#{market.marketId}</Badge>
            {market.resolved && <Badge variant="down">Resolved</Badge>}
          </div>
          <h1 className="max-w-2xl font-display text-3xl tracking-tight text-pulse-fg md:text-4xl">
            {market.name}
          </h1>
          <p className="mt-2 text-sm text-pulse-muted">
            YES {formatPct(market.yesPrice)} · ends{" "}
            <RelativeTime unixSeconds={market.endTs} />
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <SideBySideView prediction={market} perp={related} />
          <MarketMathCard market={market} account={raw.data} />
          <MarketSummaryCard market={market} />
        </div>
        <TradePanel market={market} />
      </div>
    </div>
  );
}
