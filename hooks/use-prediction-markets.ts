"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useWallet } from "@solana/wallet-adapter-react";
import type { Wallet } from "@anchor-lang/core";
import {
  DEMO_PREDICTION_MARKETS,
  fetchPredictionMarket,
  fetchPredictionMarkets,
  fetchRawMarket,
} from "@/lib/pm-amm";
import {
  createBinaryMarket,
  createSigningClient,
  explorerTx,
  formatTxError,
  type CreateBinaryMarketInput,
  swapOutcome,
} from "@/lib/pm-amm-signing";
import type { SwapDirection } from "@/lib/types";

export function usePredictionMarkets() {
  return useQuery({
    queryKey: ["prediction-markets"],
    queryFn: fetchPredictionMarkets,
    placeholderData: DEMO_PREDICTION_MARKETS,
    refetchInterval: 30_000,
  });
}

export function usePredictionMarket(marketId: string) {
  return useQuery({
    queryKey: ["prediction-market", marketId],
    queryFn: () => fetchPredictionMarket(marketId),
    enabled: Boolean(marketId),
    placeholderData: () =>
      DEMO_PREDICTION_MARKETS.find((m) => m.address === marketId) ??
      DEMO_PREDICTION_MARKETS[0],
  });
}

/** Full MarketAccount for fee-aware quoteSwap / minOutput. */
export function useRawMarket(address: string) {
  return useQuery({
    queryKey: ["pm-amm-raw-market", address],
    queryFn: () => fetchRawMarket(address),
    enabled: Boolean(address) && !address.startsWith("DemoPred"),
    staleTime: 10_000,
    refetchInterval: 15_000,
  });
}

export function useCreateMarket() {
  const wallet = useWallet();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateBinaryMarketInput) => {
      if (!wallet.connected || !wallet.publicKey || !wallet.signTransaction) {
        throw new Error("Connect a signing wallet");
      }
      const client = createSigningClient(wallet as unknown as Wallet);
      return createBinaryMarket(client, input);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["prediction-markets"] });
    },
  });
}

export function useSwap() {
  const wallet = useWallet();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (args: {
      market: string;
      direction: SwapDirection;
      amountInMicro: number;
      minOutputMicro: number;
    }) => {
      if (!wallet.connected || !wallet.publicKey || !wallet.signTransaction) {
        throw new Error("Connect a signing wallet");
      }
      const client = createSigningClient(wallet as unknown as Wallet);
      const signature = await swapOutcome(
        client,
        args.market,
        args.direction,
        args.amountInMicro,
        args.minOutputMicro,
      );
      return { signature, url: explorerTx(signature) };
    },
    onSuccess: (_data, vars) => {
      void qc.invalidateQueries({ queryKey: ["prediction-markets"] });
      void qc.invalidateQueries({
        queryKey: ["prediction-market", vars.market],
      });
      void qc.invalidateQueries({
        queryKey: ["pm-amm-raw-market", vars.market],
      });
    },
  });
}

export { formatTxError };
