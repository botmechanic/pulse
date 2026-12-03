"use client";

import { useMemo } from "react";
import type { MarketAccount } from "@pm-amm/sdk";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  depthBandLabel,
  resolveMarketMath,
} from "@/lib/pm-amm-math";
import type { PredictionMarketSummary } from "@/lib/types";
import { formatCompact, formatPct, formatUsd } from "@/lib/utils";

/**
 * Surfaces dynamic pm-AMM quantities: P = Φ((y−x)/L_eff), V(P), L_eff, LVR.
 * Depth peaks near 50% — the opposite of constant-product.
 */
export function MarketMathCard({
  market,
  account,
}: {
  market: PredictionMarketSummary;
  account?: MarketAccount | null;
}) {
  const math = useMemo(
    () => resolveMarketMath(market, account),
    [market, account],
  );

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">Binary pm-AMM math</CardTitle>
            <CardDescription>
              Dynamic L_eff = L₀√(T−t) · uniform LVR · Paradigm 2024
            </CardDescription>
          </div>
          <Badge variant="outline">
            {math.source === "on-chain" ? "on-chain" : "illustrative"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="P_YES" value={formatPct(math.yesPrice)} />
          <Stat label="V(P)" value={formatUsd(math.poolValueUsdc, 0)} />
          <Stat label="L_eff" value={formatCompact(math.lEff)} />
          <Stat
            label="E[daily LVR]"
            value={formatUsd(math.expectedDailyLvrUsdc, 2)}
          />
        </div>

        <div className="rounded-xl border border-pulse-border bg-pulse-bg/80 p-4 text-sm text-pulse-muted">
          <p>
            <span className="text-pulse-fg">{depthBandLabel(math.depthBand)}.</span>{" "}
            Price impact is driven by how far the trade moves reserves along the
            invariant. Depth concentrates near 50% and thins at the extremes —
            the opposite of a Uniswap-style pool.
          </p>
          <p className="mt-2 text-xs">
            Under the model, LPs expect roughly half of initial capital at
            expiry (LVR to arbs). Solvency checks ensure the vault can always
            pay 1 USDC per winning token.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-pulse-border bg-pulse-bg/80 p-3.5">
      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-pulse-muted">
        {label}
      </div>
      <div className="mt-1.5 font-mono text-sm font-medium text-pulse-fg">
        {value}
      </div>
    </div>
  );
}
