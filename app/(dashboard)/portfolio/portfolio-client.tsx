"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { HedgeIdeas } from "@/components/portfolio/hedge-ideas";
import { PositionsTable } from "@/components/portfolio/positions-table";
import { usePerpPositions } from "@/hooks/use-phoenix-markets";

export function PortfolioClient() {
  const { publicKey } = useWallet();
  const positions = usePerpPositions(publicKey?.toBase58());

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Portfolio</h1>
        <p className="mt-2 text-sm leading-relaxed text-pulse-muted">
          Open perps (read-only) and suggested prediction hedges
        </p>
      </div>
      <PositionsTable
        positions={positions.data ?? []}
        isLoading={positions.isLoading}
      />
      <HedgeIdeas />
    </div>
  );
}
