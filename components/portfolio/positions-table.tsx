"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { PerpPosition } from "@/lib/types";
import { formatUsd } from "@/lib/utils";

export function PositionsTable({
  positions,
  isLoading,
}: {
  positions: PerpPosition[];
  isLoading?: boolean;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Phoenix positions</CardTitle>
        <CardDescription>
          Read-only display. Order placement / auth is stubbed for MVP.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : !positions.length ? (
          <div className="rounded-xl border border-dashed border-pulse-border px-4 py-10 text-center text-sm text-pulse-muted">
            No open perps. Demo data appears when the API stub is enabled.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-pulse-border">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-pulse-border text-[11px] font-semibold uppercase tracking-[0.12em] text-pulse-muted">
                <tr>
                  <th className="px-4 py-3">Symbol</th>
                  <th className="px-4 py-3">Side</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Entry</th>
                  <th className="px-4 py-3">uPnL</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((p) => (
                  <tr key={p.symbol} className="border-t border-pulse-border/80">
                    <td className="px-4 py-3.5 font-semibold tracking-tight">
                      {p.symbol}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={p.side === "long" ? "up" : "down"}>
                        {p.side}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 font-mono">{p.size}</td>
                    <td className="hidden px-4 py-3.5 font-mono sm:table-cell">
                      {formatUsd(p.entryPrice)}
                    </td>
                    <td
                      className={`px-4 py-3.5 font-mono ${
                        p.unrealizedPnl >= 0 ? "text-pulse-up" : "text-pulse-down"
                      }`}
                    >
                      {formatUsd(p.unrealizedPnl)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
