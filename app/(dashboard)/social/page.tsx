import { Suspense } from "react";
import { Leaderboard } from "@/components/social/leaderboard";
import { ProfileCard } from "@/components/social/profile-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SocialPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Social</h1>
        <p className="mt-2 text-sm leading-relaxed text-pulse-muted">
          Wallet profiles, leaderboard, follow & copy-trade stubs
        </p>
      </div>
      <Suspense
        fallback={<Skeleton className="h-64 w-full" />}
      >
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <ProfileCard />
          <Leaderboard />
        </div>
      </Suspense>
    </div>
  );
}
