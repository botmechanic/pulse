import type { HedgeIdea, LeaderboardEntry, SocialProfile } from "@/lib/types";
import { shortAddress } from "@/lib/utils";

/**
 * Social layer stubs.
 * TODO: Replace with on-chain PnL indexer + follow graph (or lightweight backend).
 */

export function profileFromWallet(wallet: string): SocialProfile {
  const seed = wallet.slice(0, 8);
  return {
    wallet,
    displayName: `trader_${seed.toLowerCase()}`,
    bio: "On-chain verified Pulse trader. PnL placeholders until indexer lands.",
    followers: 12 + (seed.charCodeAt(0) % 40),
    following: 5 + (seed.charCodeAt(1) % 20),
    pnlUsdc: 1_200 + (seed.charCodeAt(2) % 50) * 37,
    winRate: 0.48 + (seed.charCodeAt(3) % 20) / 100,
    tradeCount: 20 + (seed.charCodeAt(4) % 80),
  };
}

export const DEMO_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    wallet: "PulseLead1111111111111111111111111111111",
    displayName: "edgefinder",
    pnlUsdc: 18_420,
    winRate: 0.62,
    volumeUsdc: 420_000,
  },
  {
    rank: 2,
    wallet: "PulseLead2222222222222222222222222222222",
    displayName: "funding_arb",
    pnlUsdc: 12_105,
    winRate: 0.58,
    volumeUsdc: 310_000,
  },
  {
    rank: 3,
    wallet: "PulseLead3333333333333333333333333333333",
    displayName: "yes_no_ninja",
    pnlUsdc: 8_990,
    winRate: 0.55,
    volumeUsdc: 190_000,
  },
  {
    rank: 4,
    wallet: "PulseLead4444444444444444444444444444444",
    displayName: "sol_scout",
    pnlUsdc: 6_440,
    winRate: 0.51,
    volumeUsdc: 150_000,
  },
  {
    rank: 5,
    wallet: "PulseLead5555555555555555555555555555555",
    displayName: "macro_moth",
    pnlUsdc: 4_210,
    winRate: 0.49,
    volumeUsdc: 98_000,
  },
];

export function displayHandle(entry: Pick<LeaderboardEntry, "wallet" | "displayName">) {
  return entry.displayName || shortAddress(entry.wallet);
}

/**
 * One-click copy trade — UI confirms via toast; tx submission is stubbed.
 * TODO: Mirror source position size % into pm-AMM swap and/or Phoenix order builder.
 */
export async function copyTradeStub(params: {
  fromWallet: string;
  marketHint: string;
  sizePct: number;
}): Promise<{ ok: true; message: string }> {
  await new Promise((r) => setTimeout(r, 400));
  return {
    ok: true,
    message: `Queued copy of ${params.sizePct}% from ${shortAddress(params.fromWallet)} on ${params.marketHint} (stub).`,
  };
}

export const DEMO_HEDGE_IDEAS: HedgeIdea[] = [
  {
    id: "hedge-1",
    title: "Offset long SOL perp with NO on SOL rally",
    rationale:
      "If you are long SOL-PERP, a defined-risk NO on “SOL weekly close > $220” caps downside without closing the perp.",
    predictionMarketHint: "SOL weekly close > $220?",
    relatedPerp: "SOL-PERP",
    riskNote: "Non-advice. Prediction markets resolve manually via market authority.",
  },
  {
    id: "hedge-2",
    title: "Hedge BTC short with YES on rate hold",
    rationale:
      "Macro spillover: a Fed hold often supports risk assets. Pair a BTC short with YES on “Fed holds rates”.",
    predictionMarketHint: "Fed holds rates at next FOMC?",
    relatedPerp: "BTC-PERP",
    riskNote: "Correlation hedges can fail; size small.",
  },
];
