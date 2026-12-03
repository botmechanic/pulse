import { Suspense } from "react";
import { PortfolioClient } from "./portfolio-client";
import { Skeleton } from "@/components/ui/skeleton";

export default function PortfolioPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-48 w-full" />
        </div>
      }
    >
      <PortfolioClient />
    </Suspense>
  );
}
