"use client";

import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { PhoenixMarketSummary } from "@/lib/types";
import { formatCompact, formatUsd } from "@/lib/utils";

export function PerpMarketTable({
  markets,
  isLoading,
}: {
  markets: PhoenixMarketSummary[];
  isLoading?: boolean;
}) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (!markets.length) {
    return (
      <div className="rounded-lg border border-dashed border-pulse-border px-6 py-12 text-center text-sm text-pulse-muted">
        Phoenix markets unavailable. Showing empty state — check API URL / CORS.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-pulse-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-pulse-bg text-xs uppercase tracking-wide text-pulse-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Perp</th>
            <th className="px-4 py-3 font-medium">Mark</th>
            <th className="hidden px-4 py-3 font-medium sm:table-cell">OI</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {markets.map((m) => (
            <tr
              key={m.symbol}
              className="border-t border-pulse-border hover:bg-pulse-panel-hover/60"
            >
              <td className="px-4 py-3">
                <div className="font-medium text-pulse-fg">{m.symbol}</div>
                <div className="text-xs text-pulse-muted">{m.displayName}</div>
              </td>
              <td className="px-4 py-3 font-mono text-pulse-fg">
                {m.markPrice != null ? formatUsd(m.markPrice) : "—"}
              </td>
              <td className="hidden px-4 py-3 text-pulse-muted sm:table-cell">
                {m.openInterest != null ? formatCompact(m.openInterest) : "—"}
              </td>
              <td className="px-4 py-3">
                <Badge variant="secondary">{m.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
