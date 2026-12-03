"use client";

import { CreateMarketForm } from "@/components/markets/create-market-form";
import { PredictionMarketTable } from "@/components/markets/market-table";
import { PerpMarketTable } from "@/components/markets/perp-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePredictionMarkets } from "@/hooks/use-prediction-markets";
import { usePhoenixMarkets } from "@/hooks/use-phoenix-markets";

export function MarketsClient() {
  const predictions = usePredictionMarkets();
  const perps = usePhoenixMarkets();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-2xl tracking-tight text-pulse-fg">
          Markets
        </h1>
        <p className="mt-1 text-sm text-pulse-muted">
          Prediction markets via pm-AMM · perpetuals via Phoenix Trade
        </p>
      </div>

      <Tabs defaultValue="prediction">
        <TabsList>
          <TabsTrigger value="prediction">Prediction</TabsTrigger>
          <TabsTrigger value="perps">Perps</TabsTrigger>
          <TabsTrigger value="create">Create</TabsTrigger>
        </TabsList>
        <TabsContent value="prediction">
          <PredictionMarketTable
            markets={predictions.data ?? []}
            isLoading={predictions.isLoading}
          />
        </TabsContent>
        <TabsContent value="perps">
          <PerpMarketTable
            markets={perps.data ?? []}
            isLoading={perps.isLoading}
          />
        </TabsContent>
        <TabsContent value="create">
          <div className="max-w-xl">
            <CreateMarketForm />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
