import { Suspense } from "react";
import { MarketsClient } from "./markets-client";
import { Skeleton } from "@/components/ui/skeleton";

export default function MarketsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-64 w-full" />
        </div>
      }
    >
      <MarketsClient />
    </Suspense>
  );
}
