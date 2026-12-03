"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { RelativeTime } from "@/components/ui/relative-time";
import type { PredictionMarketSummary } from "@/lib/types";
import { formatPct, formatUsd } from "@/lib/utils";

export function PredictionMarketTable({
  markets,
  isLoading,
}: {
  markets: PredictionMarketSummary[];
  isLoading?: boolean;
}) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </div>
    );
  }

  if (!markets.length) {
    return (
      <div className="rounded-lg border border-dashed border-pulse-border px-6 py-16 text-center">
        <p className="font-display text-lg text-pulse-fg">No live markets yet</p>
        <p className="mt-2 text-sm text-pulse-muted">
          Create a binary market to seed the board, or check your RPC / cluster.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-pulse-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-pulse-bg text-xs uppercase tracking-wide text-pulse-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Market</th>
            <th className="px-4 py-3 font-medium">YES</th>
            <th className="hidden px-4 py-3 font-medium sm:table-cell">Ends</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">Volume</th>
            <th className="px-4 py-3 font-medium" />
          </tr>
        </thead>
        <tbody>
          {markets.map((m) => (
            <tr
              key={m.address}
              className="border-t border-pulse-border transition-colors hover:bg-pulse-panel-hover/60"
            >
              <td className="max-w-[280px] px-4 py-3">
                <div className="truncate font-medium text-pulse-fg">{m.name}</div>
                <div className="mt-0.5 text-xs text-pulse-muted">#{m.marketId}</div>
              </td>
              <td className="px-4 py-3">
                <Badge variant={m.yesPrice >= 0.5 ? "up" : "down"}>
                  {formatPct(m.yesPrice)}
                </Badge>
              </td>
              <td className="hidden px-4 py-3 text-pulse-muted sm:table-cell">
                <RelativeTime unixSeconds={m.endTs} />
              </td>
              <td className="hidden px-4 py-3 text-pulse-muted md:table-cell">
                {m.volumeUsdc != null ? formatUsd(m.volumeUsdc, 0) : "—"}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/trade/${m.address}`}
                  className="text-sm font-medium text-pulse-accent hover:underline"
                >
                  Trade
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
