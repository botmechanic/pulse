"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  formatTxError,
  useRawMarket,
  useSwap,
} from "@/hooks/use-prediction-markets";
import { depthBandLabel } from "@/lib/pm-amm-math";
import { previewBuy } from "@/lib/pm-amm-quote";
import type { PredictionMarketSummary, PredictionSide } from "@/lib/types";
import { formatPct, formatUsd } from "@/lib/utils";

/**
 * YES/NO trade panel with fee-aware price impact.
 * Live: official `quoteSwap` / `minOutput` helpers.
 * Demo: `@pm-amm/sdk/math` estimate + manual 2% fee.
 */
export function TradePanel({ market }: { market: PredictionMarketSummary }) {
  const [side, setSide] = useState<PredictionSide>("yes");
  const [amount, setAmount] = useState("10");
  const raw = useRawMarket(market.address);
  const swap = useSwap();

  const preview = useMemo(
    () =>
      previewBuy({
        side,
        amountUsdc: Number(amount) || 0,
        summary: market,
        raw: raw.data,
      }),
    [amount, market, raw.data, side],
  );

  async function onTrade() {
    if (market.address.startsWith("DemoPred")) {
      toast.message("Demo market — open a live pm-AMM market to swap on-chain");
      return;
    }

    try {
      const result = await swap.mutateAsync({
        market: market.address,
        direction: preview.direction,
        amountInMicro: preview.amountInMicro,
        minOutputMicro: preview.minOutMicro,
      });
      toast.success("Swap submitted", {
        description: result.signature.slice(0, 24) + "…",
        action: {
          label: "Explorer",
          onClick: () => window.open(result.url, "_blank"),
        },
      });
    } catch (err) {
      console.error(err);
      toast.error(formatTxError(err));
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle>Trade</CardTitle>
            <CardDescription>
              Buy YES or NO with USDC. 2% fee on the USDC leg (pm-AMM).
            </CardDescription>
          </div>
          <Badge variant="outline">
            {preview.source === "helpers" ? "exact quote" : "math est."}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={side} onValueChange={(v) => setSide(v as PredictionSide)}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="yes">YES · {formatPct(market.yesPrice)}</TabsTrigger>
            <TabsTrigger value="no">
              NO · {formatPct(1 - market.yesPrice)}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-2">
          <Label htmlFor="amt">Amount (USDC)</Label>
          <Input
            id="amt"
            type="number"
            min={0.01}
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="space-y-1 rounded-xl border border-pulse-border bg-pulse-bg/80 p-4 text-sm">
          <Row label="Est. fee (2%)" value={formatUsd(preview.feeUsdc)} />
          <Row label="Depth" value={depthBandLabel(preview.depthBand)} />
          <Row label="Mid" value={formatPct(preview.mid)} />
          <Row label="After" value={formatPct(preview.priceAfter)} />
          <Row
            label="Price impact"
            value={`${(preview.priceImpact * 10_000).toFixed(0)} bps`}
          />
          <Row label="Est. out" value={preview.outHuman.toFixed(4)} />
          <Row label="Max payout" value={formatUsd(preview.outHuman)} />
          <Row
            label="minOut (1% slip)"
            value={`${preview.minOutMicro.toLocaleString()} µ`}
          />
        </div>

        <Button
          className="w-full"
          variant={side === "yes" ? "success" : "destructive"}
          disabled={swap.isPending || !amount || Number(amount) <= 0}
          onClick={onTrade}
        >
          {swap.isPending ? "Signing…" : `Buy ${side.toUpperCase()}`}
        </Button>
      </CardContent>
    </Card>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-pulse-muted">
      <span>{label}</span>
      <span className="font-mono text-pulse-fg">{value}</span>
    </div>
  );
}
