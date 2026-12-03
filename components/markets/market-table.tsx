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
          <Skeleton key={i} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!markets.length) {
    return (
      <div className="rounded-2xl border border-dashed border-pulse-border bg-pulse-panel/60 px-6 py-16 text-center">
        <p className="font-display text-2xl text-pulse-fg">No live markets yet</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-pulse-muted">
          Create a binary market to seed the board, or check your RPC / cluster.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-pulse-border bg-pulse-panel shadow-pulse">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-pulse-border text-[11px] font-semibold uppercase tracking-[0.12em] text-pulse-muted">
          <tr>
            <th className="px-5 py-3.5">Market</th>
            <th className="px-5 py-3.5">YES</th>
            <th className="hidden px-5 py-3.5 sm:table-cell">Ends</th>
            <th className="hidden px-5 py-3.5 md:table-cell">Volume</th>
            <th className="px-5 py-3.5" />
          </tr>
        </thead>
        <tbody>
          {markets.map((m) => (
            <tr
              key={m.address}
              className="border-t border-pulse-border/80 transition-colors hover:bg-pulse-panel-hover"
            >
              <td className="max-w-[280px] px-5 py-4">
                <div className="truncate font-semibold tracking-tight text-pulse-fg">
                  {m.name}
                </div>
                <div className="mt-0.5 font-mono text-xs text-pulse-muted">
                  #{m.marketId}
                </div>
              </td>
              <td className="px-5 py-4">
                <Badge variant={m.yesPrice >= 0.5 ? "up" : "down"}>
                  {formatPct(m.yesPrice)}
                </Badge>
              </td>
              <td className="hidden px-5 py-4 text-pulse-muted sm:table-cell">
                <RelativeTime unixSeconds={m.endTs} />
              </td>
              <td className="hidden px-5 py-4 font-mono text-pulse-muted md:table-cell">
                {m.volumeUsdc != null ? formatUsd(m.volumeUsdc, 0) : "—"}
              </td>
              <td className="px-5 py-4 text-right">
                <Link
                  href={`/trade/${m.address}`}
                  className="text-sm font-semibold text-pulse-accent hover:text-pulse-fg"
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
