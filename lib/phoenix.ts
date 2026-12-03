import type { PerpPosition, PhoenixMarketSummary } from "@/lib/types";

/**
 * Phoenix Trade (perpetuals) client helpers.
 * REST: https://perp-api.phoenix.trade
 * WS:   wss://perp-api.phoenix.trade/v1/ws
 * Docs: https://docs.phoenix.trade/api
 *
 * Read paths are wired; order placement / auth remains stubbed for MVP.
 */

export const PHOENIX_REST_URL =
  process.env.NEXT_PUBLIC_PHOENIX_API_URL ?? "https://perp-api.phoenix.trade";

export const PHOENIX_WS_URL =
  process.env.NEXT_PUBLIC_PHOENIX_WS_URL ?? "wss://perp-api.phoenix.trade/v1/ws";

interface ExchangeMarketConfig {
  symbol: string;
  displayName?: string | null;
  marketStatus: string;
  marketPubkey?: string;
  metadata?: { name?: string | null } | null;
  statsSnapshot?: {
    openInterestBaseLots?: string;
  } | null;
}

export async function listPhoenixMarkets(): Promise<PhoenixMarketSummary[]> {
  try {
    const res = await fetch(`${PHOENIX_REST_URL}/v1/view/exchange/markets`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) throw new Error(`Phoenix markets ${res.status}`);
    const data = (await res.json()) as ExchangeMarketConfig[];
    return data
      .filter((m) => m.marketStatus === "active" || m.marketStatus === "postOnly")
      .map((m) => ({
        symbol: m.symbol,
        displayName: m.displayName ?? m.metadata?.name ?? m.symbol,
        markPrice: null,
        openInterest: m.statsSnapshot?.openInterestBaseLots
          ? Number(m.statsSnapshot.openInterestBaseLots)
          : null,
        status: m.marketStatus,
        marketPubkey: m.marketPubkey,
        relatedKeywords: relatedKeywordsFor(m.symbol),
      }));
  } catch (error) {
    console.error("[phoenix] list markets failed", error);
    return DEMO_PERP_MARKETS;
  }
}

export async function getMarkPrice(symbol: string): Promise<number | null> {
  try {
    const res = await fetch(
      `${PHOENIX_REST_URL}/v1/market/${encodeURIComponent(symbol)}/mark-price`,
      { next: { revalidate: 5 } },
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data?.markPrice?.price ?? data?.markPrice ?? null;
  } catch {
    return null;
  }
}

export async function listPhoenixMarketsWithMarks(): Promise<PhoenixMarketSummary[]> {
  const markets = await listPhoenixMarkets();
  // Cap concurrent mark fetches for public RPC politeness.
  const top = markets.slice(0, 12);
  const withMarks = await Promise.all(
    top.map(async (m) => {
      const markPrice = await getMarkPrice(m.symbol);
      return { ...m, markPrice };
    }),
  );
  return [...withMarks, ...markets.slice(12)];
}

/**
 * Find a related perp for a prediction market question (naive keyword match).
 * Used by the side-by-side hedge view.
 */
export function findRelatedPerp(
  question: string,
  perps: PhoenixMarketSummary[],
): PhoenixMarketSummary | null {
  const q = question.toLowerCase();
  const order = ["btc", "bitcoin", "eth", "ethereum", "sol", "solana"];
  for (const key of order) {
    if (!q.includes(key)) continue;
    const hit = perps.find((p) =>
      p.symbol.toLowerCase().includes(key.slice(0, 3)),
    );
    if (hit) return hit;
  }
  return perps[0] ?? null;
}

/**
 * TODO: Authenticated trader state via Phoenix /v1 trader endpoints.
 * For now return demo positions so Portfolio UI is reviewable.
 */
export async function fetchPerpPositions(
  _wallet?: string,
): Promise<PerpPosition[]> {
  return DEMO_PERP_POSITIONS;
}

function relatedKeywordsFor(symbol: string): string[] {
  const base = symbol.split("-")[0]?.toLowerCase() ?? symbol.toLowerCase();
  if (base.includes("btc") || base === "bitcoin") return ["btc", "bitcoin"];
  if (base.includes("eth")) return ["eth", "ethereum"];
  if (base.includes("sol")) return ["sol", "solana"];
  return [base];
}

/**
 * WebSocket subscribe payload for live marks.
 * Wire this in a client hook when live streaming is needed:
 *
 *   ws.send(JSON.stringify({
 *     type: "subscribe",
 *     subscription: { channel: "marketStatsV2", symbols: ["SOL", "BTC"] },
 *   }));
 */
export function marketStatsSubscribeMessage(symbols: string[]) {
  return {
    type: "subscribe" as const,
    subscription: {
      channel: "marketStatsV2" as const,
      symbols,
    },
  };
}

export const DEMO_PERP_MARKETS: PhoenixMarketSummary[] = [
  {
    symbol: "BTC-PERP",
    displayName: "Bitcoin",
    markPrice: 97_420,
    fundingRate: 0.00012,
    openInterest: 1_240_000,
    volume24h: 420_000_000,
    status: "active",
    relatedKeywords: ["btc", "bitcoin"],
  },
  {
    symbol: "ETH-PERP",
    displayName: "Ethereum",
    markPrice: 3_540,
    fundingRate: -0.00005,
    openInterest: 890_000,
    volume24h: 210_000_000,
    status: "active",
    relatedKeywords: ["eth", "ethereum"],
  },
  {
    symbol: "SOL-PERP",
    displayName: "Solana",
    markPrice: 198.4,
    fundingRate: 0.0002,
    openInterest: 640_000,
    volume24h: 95_000_000,
    status: "active",
    relatedKeywords: ["sol", "solana"],
  },
];

export const DEMO_PERP_POSITIONS: PerpPosition[] = [
  {
    symbol: "SOL-PERP",
    side: "long",
    size: 25,
    entryPrice: 186.2,
    markPrice: 198.4,
    unrealizedPnl: 305,
    leverage: 5,
    liquidationPrice: 152.1,
  },
  {
    symbol: "BTC-PERP",
    side: "short",
    size: 0.15,
    entryPrice: 99_100,
    markPrice: 97_420,
    unrealizedPnl: 252,
    leverage: 3,
    liquidationPrice: 108_200,
  },
];
