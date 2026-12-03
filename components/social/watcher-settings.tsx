"use client";

import { toast } from "sonner";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUiStore } from "@/store/ui";
import type { WatcherDigest } from "@/lib/types";

const EXAMPLE_DIGEST: WatcherDigest = {
  id: "digest-demo-1",
  generatedAt: "2026-12-02T12:00:00.000Z",
  title: "Pulse Watcher · morning digest",
  bullets: [
    "SOL-PERP mark +2.1% since last digest; funding flipped positive.",
    "Prediction “SOL weekly close > $220?” YES moved 57% → 61%.",
    "Hedge idea: trim long via NO if you want defined risk into Friday.",
  ],
  source: "stub",
};

/**
 * Bonus: Grok Bot “Pulse Watcher” configuration.
 *
 * Integration point — when wiring the real bot:
 * 1. Persist `watcher` config to your Grok Bot routine settings.
 * 2. Schedule via Grok Bot (daily / every_4h / price move event).
 * 3. On trigger, call /api/grok which proxies the digest back to the user.
 * // GROK_BOT_TRIGGER: scheduleRoutine("pulse-watcher", watcher)
 */
export function WatcherSettings() {
  const watcher = useUiStore((s) => s.watcher);
  const setWatcher = useUiStore((s) => s.setWatcher);

  async function save() {
    // GROK_BOT_TRIGGER: scheduleRoutine("pulse-watcher", watcher)
    await fetch("/api/grok", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "upsert_watcher", watcher }),
    });
    toast.success("Pulse Watcher saved", {
      description: "Stubbed — hook this to a Grok Bot routine.",
    });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-pulse-accent" />
            Pulse Watcher
          </CardTitle>
          <CardDescription>
            Always-on market digests via Grok Bot (advisory only — never signs txs).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="enabled">Enabled</Label>
            <Switch
              id="enabled"
              checked={watcher.enabled}
              onCheckedChange={(enabled) => setWatcher({ enabled })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="markets">Markets (comma-separated)</Label>
            <Input
              id="markets"
              value={watcher.markets.join(", ")}
              onChange={(e) =>
                setWatcher({
                  markets: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="schedule">Schedule</Label>
            <select
              id="schedule"
              className="flex h-11 w-full rounded-xl border border-pulse-border bg-pulse-panel px-3.5 text-sm text-pulse-fg shadow-sm"
              value={watcher.schedule}
              onChange={(e) =>
                setWatcher({
                  schedule: e.target.value as typeof watcher.schedule,
                })
              }
            >
              <option value="daily">Daily digest</option>
              <option value="every_4h">Every 4 hours</option>
              <option value="on_move">On price move</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="move">Move threshold (%)</Label>
            <Input
              id="move"
              type="number"
              value={watcher.moveThresholdPct}
              onChange={(e) =>
                setWatcher({ moveThresholdPct: Number(e.target.value) })
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="hedge">Include hedge ideas</Label>
            <Switch
              id="hedge"
              checked={watcher.includeHedgeIdeas}
              onCheckedChange={(includeHedgeIdeas) =>
                setWatcher({ includeHedgeIdeas })
              }
            />
          </div>
          <Button onClick={save}>Save watcher</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Example digest</CardTitle>
          <CardDescription>
            Preview of what the bot would deliver while you are away.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border border-pulse-border bg-pulse-bg/80 p-4">
            <div className="mb-2 text-sm font-semibold text-pulse-fg">
              {EXAMPLE_DIGEST.title}
            </div>
            <ul className="list-disc space-y-2 pl-4 text-sm text-pulse-muted">
              {EXAMPLE_DIGEST.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-pulse-muted/70">
              source: {EXAMPLE_DIGEST.source} · {EXAMPLE_DIGEST.generatedAt}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
