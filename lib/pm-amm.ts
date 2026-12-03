import {
  decodeName,
  type MarketAccount,
  PmAmmClient,
} from "@pm-amm/sdk";
import { fromRaw } from "@pm-amm/sdk/math";
import { Connection, PublicKey } from "@solana/web3.js";
import { CLUSTER, COMMITMENT, getConnection } from "@/lib/solana";
import {
  DEMO_PREDICTION_MARKETS,
  FAUCET_URL,
  MARKET_ACCOUNT_SIZE,
  PM_AMM_PROGRAM_ID,
  USDC_DECIMALS,
  USDC_MINT,
} from "@/lib/pm-amm-constants";
import { marketState } from "@/lib/pm-amm-helpers";
import type { PredictionMarketSummary, SwapDirection } from "@/lib/types";

export {
  DEMO_PREDICTION_MARKETS,
  FAUCET_URL,
  MARKET_ACCOUNT_SIZE,
  PM_AMM_PROGRAM_ID,
  PM_AMM_SWAP_FEE_BPS,
  USDC_DECIMALS,
  USDC_MINT,
} from "@/lib/pm-amm-constants";

export type { CreateBinaryMarketInput } from "@/lib/pm-amm-signing";
export type { SwapDirection };
export type { MarketAccount };

/**
 * PREDICT pm-AMM — shared client factory + reads (browser-safe).
 *
 * Signing lives in `pm-amm-signing.ts` (Anchor provider).
 * Fee-aware quotes: `pm-amm-helpers.ts` (official hackathon helpers).
 *
 * @see https://predict-pm-amm.dev/llms.txt
 * @see https://predict-pm-amm.dev/hackathon.md
 */

export function createReadOnlyClient(
  connection: Connection = getConnection(),
): PmAmmClient {
  return PmAmmClient.readOnly(connection, PM_AMM_PROGRAM_ID, USDC_MINT, {
    commitment: COMMITMENT,
  });
}

export function mapMarketAccount(
  publicKey: PublicKey,
  account: MarketAccount,
): PredictionMarketSummary {
  const state = marketState(account);
  const name = decodeName(account.name) || "Untitled market";

  return {
    address: publicKey.toBase58(),
    marketId: Number(account.marketId.toString()),
    name,
    yesPrice: state.price,
    endTs: Number(account.endTs.toString()),
    resolved: account.resolved || state.winner != null,
    winningSide: state.winner,
    liquidityUsdc: fromRaw(
      Math.floor(state.x + state.y),
      USDC_DECIMALS,
    ),
  };
}

export async function fetchPredictionMarkets(): Promise<PredictionMarketSummary[]> {
  const client = createReadOnlyClient();
  try {
    const markets = await client.fetchAllMarkets(MARKET_ACCOUNT_SIZE);
    const now = Math.floor(Date.now() / 1000);
    return markets
      .map(({ publicKey, account }) => mapMarketAccount(publicKey, account))
      .filter((m) => !m.resolved && m.endTs > now - 86_400)
      .sort((a, b) => b.endTs - a.endTs);
  } catch (error) {
    console.error("[pm-amm] fetchAllMarkets failed", error);
    return DEMO_PREDICTION_MARKETS;
  }
}

export async function fetchPredictionMarket(
  address: string,
): Promise<PredictionMarketSummary | null> {
  if (address.startsWith("DemoPred")) {
    return DEMO_PREDICTION_MARKETS.find((m) => m.address === address) ?? null;
  }
  const raw = await fetchRawMarket(address);
  if (!raw) {
    return DEMO_PREDICTION_MARKETS.find((m) => m.address === address) ?? null;
  }
  return mapMarketAccount(new PublicKey(address), raw);
}

/** Full on-chain MarketAccount for fee-aware `quoteSwap`. */
export async function fetchRawMarket(
  address: string,
): Promise<MarketAccount | null> {
  if (address.startsWith("DemoPred")) return null;
  const client = createReadOnlyClient();
  try {
    return await client.fetchMarket(new PublicKey(address));
  } catch (error) {
    console.error("[pm-amm] fetchMarket failed", error);
    return null;
  }
}

export async function claimDevnetFaucet(wallet: string): Promise<{
  ok: boolean;
  amount?: number;
  sol?: number;
  error?: string;
}> {
  if (CLUSTER === "mainnet-beta") {
    return { ok: false, error: "Faucet is disabled on mainnet." };
  }
  const res = await fetch(FAUCET_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ wallet }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, error: data.error ?? res.statusText };
  }
  return { ok: true, amount: data.amount, sol: data.sol };
}
