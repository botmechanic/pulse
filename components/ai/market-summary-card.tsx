"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PredictionMarketSummary } from "@/lib/types";
import { formatPct } from "@/lib/utils";

export function MarketSummaryCard({ market }: { market: PredictionMarketSummary }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mode: "market_summary",
          market: {
            name: market.name,
            yesPrice: market.yesPrice,
            endTs: market.endTs,
          },
        }),
      });
      const data = await res.json();
      setSummary(data.summary ?? data.message);
    } catch {
      toast.error("AI summary failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-pulse-accent" />
            AI market summary
          </CardTitle>
          <CardDescription>
            Implied YES {formatPct(market.yesPrice)} · non-advice
          </CardDescription>
        </div>
        <Button size="sm" variant="secondary" disabled={loading} onClick={refresh}>
          {loading ? "…" : "Refresh"}
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-pulse-muted">
          {summary ??
            "Generate a short read on implied probability vs. time remaining. Clearly labeled as non-advice."}
        </p>
      </CardContent>
    </Card>
  );
}
