"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { copyTradeStub, DEMO_LEADERBOARD, displayHandle } from "@/lib/social";
import { formatPct, formatUsd, shortAddress } from "@/lib/utils";

export function Leaderboard() {
  async function onFollow(wallet: string) {
    toast.success(`Following ${shortAddress(wallet)}`, {
      description: "Follow graph is local/stub until backend lands.",
    });
  }

  async function onCopy(wallet: string) {
    const result = await copyTradeStub({
      fromWallet: wallet,
      marketHint: "top position",
      sizePct: 25,
    });
    toast.success(result.message);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leaderboard</CardTitle>
        <CardDescription>
          On-chain PnL placeholders — replace with indexed fills.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {DEMO_LEADERBOARD.map((entry) => (
          <div
            key={entry.wallet}
            className="flex flex-col gap-3 rounded-xl border border-pulse-border bg-pulse-bg/40 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-pulse-muted">
                  #{entry.rank}
                </span>
                <span className="font-medium text-pulse-fg">
                  {displayHandle(entry)}
                </span>
              </div>
              <div className="mt-1 text-xs text-pulse-muted">
                PnL {formatUsd(entry.pnlUsdc, 0)} · WR {formatPct(entry.winRate)} ·
                Vol {formatUsd(entry.volumeUsdc, 0)}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onFollow(entry.wallet)}
              >
                Follow
              </Button>
              <Button size="sm" onClick={() => onCopy(entry.wallet)}>
                Copy trade
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
