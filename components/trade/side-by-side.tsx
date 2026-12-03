"use client";

import { ArrowLeftRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PhoenixMarketSummary, PredictionMarketSummary } from "@/lib/types";
import { formatPct, formatUsd } from "@/lib/utils";

/** Unified prediction + related Phoenix perp view for light hedging. */
export function SideBySideView({
  prediction,
  perp,
}: {
  prediction: PredictionMarketSummary;
  perp: PhoenixMarketSummary | null;
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <ArrowLeftRight className="h-4 w-4 text-pulse-accent" />
          Side-by-side
        </CardTitle>
        <CardDescription>
          Pair a defined-risk prediction with the related Phoenix perpetual.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2">
          <Panel
            eyebrow="Prediction · pm-AMM"
            title={prediction.name}
            rows={[
              ["YES", formatPct(prediction.yesPrice)],
              ["NO", formatPct(1 - prediction.yesPrice)],
              ["Market ID", `#${prediction.marketId}`],
            ]}
          />
          <Panel
            eyebrow="Perp · Phoenix"
            title={perp?.symbol ?? "No related perp"}
            rows={
              perp
                ? [
                    ["Mark", perp.markPrice != null ? formatUsd(perp.markPrice) : "—"],
                    [
                      "Funding",
                      perp.fundingRate != null
                        ? formatPct(perp.fundingRate)
                        : "—",
                    ],
                    ["Status", perp.status],
                  ]
                : [["Hint", "Ask AI for a hedge idea"]]
            }
            accent={!perp}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Panel({
  eyebrow,
  title,
  rows,
  accent,
}: {
  eyebrow: string;
  title: string;
  rows: [string, string][];
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "rounded-xl border border-dashed border-pulse-border p-4"
          : "rounded-xl border border-pulse-border bg-pulse-bg/80 p-4"
      }
    >
      <Badge variant="outline" className="mb-2">
        {eyebrow}
      </Badge>
      <h4 className="mb-3 text-sm font-semibold leading-snug text-pulse-fg">
        {title}
      </h4>
      <dl className="space-y-1.5 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <dt className="text-pulse-muted">{k}</dt>
            <dd className="font-mono text-pulse-fg">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
