import { Suspense } from "react";
import { TradeClient } from "./trade-client";
import { Skeleton } from "@/components/ui/skeleton";

export default function TradePage({
  params,
}: {
  params: Promise<{ marketId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-64 w-full" />
        </div>
      }
    >
      <TradeClient params={params} />
    </Suspense>
  );
}
