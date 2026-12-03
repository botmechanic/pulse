"use client";

import { AnchorProvider, type Wallet } from "@anchor-lang/core";
import { mapAnchorError, PmAmmClient, solscanTxUrl } from "@pm-amm/sdk";
import { Connection, PublicKey } from "@solana/web3.js";
import { CLUSTER, COMMITMENT, getConnection } from "@/lib/solana";
import { PM_AMM_PROGRAM_ID, USDC_MINT } from "@/lib/pm-amm-constants";
import type { PredictionSide, SwapDirection } from "@/lib/types";

export interface CreateBinaryMarketInput {
  name: string;
  /** Seconds until resolution. On-chain minimum is 300. */
  durationSecs: number;
  /** YES seed in bps (100–9900). Default 5000 = 50%. */
  initialPriceBps?: number;
  /** Human USDC units of starting liquidity (send.* uses human units). */
  depositUsdc: number;
}

/**
 * Wallet-adapter → AnchorProvider → signing PmAmmClient.
 * @see https://predict-pm-amm.dev/hackathon.md §3
 */
export function createSigningClient(
  wallet: Wallet,
  connection: Connection = getConnection(),
): PmAmmClient {
  const provider = new AnchorProvider(connection, wallet, {
    commitment: COMMITMENT,
    preflightCommitment: COMMITMENT,
  });
  return PmAmmClient.fromProvider(provider, PM_AMM_PROGRAM_ID, USDC_MINT, {
    commitment: COMMITMENT,
  });
}

export async function createBinaryMarket(
  client: PmAmmClient,
  input: CreateBinaryMarketInput,
) {
  return client.send.createMarket({
    name: input.name.slice(0, 64),
    durationSecs: Math.max(300, input.durationSecs),
    initialPriceBps: input.initialPriceBps ?? 5000,
    depositUsdc: input.depositUsdc,
  });
}

/**
 * Swap — amounts are RAW micro-units (6 decimals).
 * Prefer `quoteSwap` + `minOutput` from `pm-amm-helpers` for minOutputMicro.
 */
export async function swapOutcome(
  client: PmAmmClient,
  market: PublicKey | string,
  direction: SwapDirection,
  amountInMicro: number,
  minOutputMicro: number,
) {
  const marketKey =
    typeof market === "string" ? new PublicKey(market) : market;
  return client.send.swap(marketKey, direction, amountInMicro, minOutputMicro);
}

/** Human USDC → deposit liquidity. */
export async function depositLiquidity(
  client: PmAmmClient,
  market: PublicKey | string,
  amountUsdc: number,
) {
  const marketKey =
    typeof market === "string" ? new PublicKey(market) : market;
  return client.send.depositLiquidity(marketKey, amountUsdc);
}

export async function claimWinnings(
  client: PmAmmClient,
  market: PublicKey | string,
) {
  const marketKey =
    typeof market === "string" ? new PublicKey(market) : market;
  return client.send.claimWinnings(marketKey);
}

export async function resolveMarket(
  client: PmAmmClient,
  market: PublicKey | string,
  side: PredictionSide,
) {
  const marketKey =
    typeof market === "string" ? new PublicKey(market) : market;
  return client.send.resolveMarket(marketKey, side);
}

export function formatTxError(err: unknown): string {
  const mapped = mapAnchorError(err);
  if (mapped) {
    return `${mapped.name}${mapped.msg ? `: ${mapped.msg}` : ""} (${mapped.code})`;
  }
  return err instanceof Error ? err.message : "Transaction failed";
}

export function explorerTx(signature: string): string {
  return solscanTxUrl(signature, CLUSTER === "mainnet-beta" ? "mainnet-beta" : "devnet");
}
