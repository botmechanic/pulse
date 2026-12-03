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
          <Skeleton key={i} className="h-14 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!markets.length) {
    return (
      <div className="rounded-2xl border border-dashed border-pulse-border bg-pulse-panel/60 px-6 py-12 text-center text-sm text-pulse-muted">
        Phoenix markets unavailable — check API URL / CORS.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-pulse-border bg-pulse-panel shadow-pulse">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-pulse-border text-[11px] font-semibold uppercase tracking-[0.12em] text-pulse-muted">
          <tr>
            <th className="px-5 py-3.5">Perp</th>
            <th className="px-5 py-3.5">Mark</th>
            <th className="hidden px-5 py-3.5 sm:table-cell">OI</th>
            <th className="px-5 py-3.5">Status</th>
          </tr>
        </thead>
        <tbody>
          {markets.map((m) => (
            <tr
              key={m.symbol}
              className="border-t border-pulse-border/80 hover:bg-pulse-panel-hover"
            >
              <td className="px-5 py-4">
                <div className="font-semibold tracking-tight text-pulse-fg">
                  {m.symbol}
                </div>
                <div className="text-xs text-pulse-muted">{m.displayName}</div>
              </td>
              <td className="px-5 py-4 font-mono text-pulse-fg">
                {m.markPrice != null ? formatUsd(m.markPrice) : "—"}
              </td>
              <td className="hidden px-5 py-4 font-mono text-pulse-muted sm:table-cell">
                {m.openInterest != null ? formatCompact(m.openInterest) : "—"}
              </td>
              <td className="px-5 py-4">
                <Badge variant="secondary">{m.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
