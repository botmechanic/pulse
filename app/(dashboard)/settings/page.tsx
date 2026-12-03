import { Suspense } from "react";
import { WatcherSettings } from "@/components/social/watcher-settings";
import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Pulse Watcher</h1>
        <p className="mt-2 text-sm leading-relaxed text-pulse-muted">
          Bonus Grok Bot integration — scheduled digests while you are away
        </p>
      </div>
      <Suspense fallback={<Skeleton className="h-64 w-full" />}>
        <WatcherSettings />
      </Suspense>
    </div>
  );
}
