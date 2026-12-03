import { PublicKey } from "@solana/web3.js";
import { SWAP_FEE_BPS } from "@pm-amm/sdk";
import { CLUSTER } from "@/lib/solana";
import type { PredictionMarketSummary } from "@/lib/types";

/**
 * PREDICT pm-AMM deployments — same PROGRAM_ID on both clusters.
 * @see https://predict-pm-amm.dev/hackathon.md
 */

export const PM_AMM_PROGRAM_ID = new PublicKey(
  process.env.NEXT_PUBLIC_PM_AMM_PROGRAM_ID ??
    "GV1FMGHRYBjQLaghE5fnGuYCuCcpdt3GD5xEX3TwN16y",
);

/** Devnet mock USDC (6 dp). Mainnet = Circle USDC. */
export const USDC_MINT = new PublicKey(
  process.env.NEXT_PUBLIC_USDC_MINT ??
    (CLUSTER === "mainnet-beta"
      ? "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
      : "3WQ8hCqTNwjrh8WzE2XyoZoUrd1miPcwWfMkmFPUMEWZ"),
);

export const FAUCET_URL =
  process.env.NEXT_PUBLIC_PM_AMM_FAUCET_URL ??
  "https://pm-amm-devnet.vercel.app/api/faucet";

/** Pass to `fetchAllMarkets(443)` to skip legacy Market account layouts. */
export const MARKET_ACCOUNT_SIZE = 443;

/** Matches on-chain / SDK — 2% on the USDC leg. */
export const PM_AMM_SWAP_FEE_BPS = SWAP_FEE_BPS;

export const USDC_DECIMALS = 6;

/** Fixed demo timestamps so prerender stays deterministic. */
const DEMO_BASE_TS = 1_764_720_000; // ~2025-12-03

export const DEMO_PREDICTION_MARKETS: PredictionMarketSummary[] = [
  {
    address: "DemoPred111111111111111111111111111111111",
    marketId: 101,
    name: "Will BTC close above $120k by month end?",
    yesPrice: 0.42,
    endTs: DEMO_BASE_TS + 14 * 86_400,
    resolved: false,
    volumeUsdc: 18_420,
    liquidityUsdc: 2_500,
  },
  {
    address: "DemoPred222222222222222222222222222222222",
    marketId: 102,
    name: "SOL weekly close > $220?",
    yesPrice: 0.57,
    endTs: DEMO_BASE_TS + 5 * 86_400,
    resolved: false,
    volumeUsdc: 9_110,
    liquidityUsdc: 1_200,
  },
  {
    address: "DemoPred333333333333333333333333333333333",
    marketId: 103,
    name: "Fed holds rates at next FOMC?",
    yesPrice: 0.71,
    endTs: DEMO_BASE_TS + 21 * 86_400,
    resolved: false,
    volumeUsdc: 42_800,
    liquidityUsdc: 8_000,
  },
];
