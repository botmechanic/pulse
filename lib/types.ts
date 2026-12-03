/**
 * Shared Pulse domain types.
 * Keep UI-facing shapes here; raw SDK account types stay behind lib adapters.
 */

export type MarketKind = "prediction" | "perp";

export type PredictionSide = "yes" | "no";

export type SwapDirection =
  | "usdcToYes"
  | "usdcToNo"
  | "yesToUsdc"
  | "noToUsdc"
  | "yesToNo"
  | "noToYes";

export interface PredictionMarketSummary {
  /** On-chain market PDA (base58). */
  address: string;
  /** Numeric market id used by pm-AMM PDAs / reference app URLs. */
  marketId: number;
  name: string;
  /** Implied YES probability in [0, 1]. */
  yesPrice: number;
  /** Unix seconds. */
  endTs: number;
  resolved: boolean;
  winningSide?: PredictionSide | null;
  volumeUsdc?: number;
  liquidityUsdc?: number;
}

export interface PhoenixMarketSummary {
  symbol: string;
  displayName: string;
  markPrice: number | null;
  fundingRate?: number | null;
  openInterest?: number | null;
  volume24h?: number | null;
  status: string;
  marketPubkey?: string;
  /** Suggested related prediction-market keywords for side-by-side views. */
  relatedKeywords?: string[];
}

export interface PerpPosition {
  symbol: string;
  side: "long" | "short";
  size: number;
  entryPrice: number;
  markPrice: number;
  unrealizedPnl: number;
  leverage: number;
  /** Write path is stubbed for hackathon MVP. */
  liquidationPrice?: number;
}

export interface SocialProfile {
  wallet: string;
  displayName: string;
  bio?: string;
  followers: number;
  following: number;
  /** Placeholder on-chain PnL until indexer lands. */
  pnlUsdc: number;
  winRate: number;
  tradeCount: number;
}

export interface LeaderboardEntry {
  rank: number;
  wallet: string;
  displayName: string;
  pnlUsdc: number;
  winRate: number;
  volumeUsdc: number;
}

export interface HedgeIdea {
  id: string;
  title: string;
  rationale: string;
  predictionMarketHint: string;
  relatedPerp: string;
  riskNote: string;
}

export interface AiMarketSummary {
  marketAddress: string;
  headline: string;
  body: string;
  edgeHint?: string;
  disclaimer: string;
}

export interface PulseWatcherConfig {
  enabled: boolean;
  /** Markets to watch (prediction PDAs and/or perp symbols). */
  markets: string[];
  /** Cron-like schedule label for UI; Grok Bot owns real scheduling. */
  schedule: "every_4h" | "daily" | "on_move";
  moveThresholdPct: number;
  includeHedgeIdeas: boolean;
}

export interface WatcherDigest {
  id: string;
  generatedAt: string;
  title: string;
  bullets: string[];
  /** Comment in UI: this payload would come from a Grok Bot routine. */
  source: "stub" | "grok-bot";
}
