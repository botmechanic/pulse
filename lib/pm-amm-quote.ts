import type { MarketAccount, SwapDirection } from "@pm-amm/sdk";
import { estimateSwapOutput, fromRaw, toRaw } from "@pm-amm/sdk/math";
import { PM_AMM_SWAP_FEE_BPS, USDC_DECIMALS } from "@/lib/pm-amm-constants";
import { marketState, minOutput, quoteSwap, type SwapQuote } from "@/lib/pm-amm-helpers";
import { depthBandForPrice } from "@/lib/pm-amm-math";
import type { PredictionMarketSummary, PredictionSide } from "@/lib/types";

export interface TradePreview {
  /** Human USDC fee on the USDC leg. */
  feeUsdc: number;
  /** Estimated tokens / USDC out (human). */
  outHuman: number;
  /** Avg fill (raw out / raw in). */
  avgPrice: number;
  /** Mid before trade (YES or NO depending on side). */
  mid: number;
  /** Spot after trade on the traded side. */
  priceAfter: number;
  /** |priceAfter − mid| / mid when mid > 0. */
  priceImpact: number;
  /** Raw minOutput for send.swap (1% slippage default). */
  minOutMicro: number;
  amountInMicro: number;
  direction: SwapDirection;
  source: "helpers" | "math-estimate";
  depthBand: "thick" | "medium" | "thin";
}

/**
 * Fee-aware buy quote.
 * Live: official `quoteSwap` (accrual-correct, 2% fee) + `estimateSwapOutput` for post-trade spot.
 * Demo: `@pm-amm/sdk/math` estimateSwapOutput + manual 2% fee.
 *
 * Price impact is larger near the extremes because V(P) (and depth) peak at 50%.
 */
export function previewBuy(params: {
  side: PredictionSide;
  amountUsdc: number;
  summary: PredictionMarketSummary;
  raw?: MarketAccount | null;
  slippageBps?: number;
}): TradePreview {
  const { side, amountUsdc, summary, raw, slippageBps = 100 } = params;
  const direction: SwapDirection =
    side === "yes" ? "usdcToYes" : "usdcToNo";
  const amountInMicro = toRaw(Math.max(amountUsdc, 0), USDC_DECIMALS);
  const mid = side === "yes" ? summary.yesPrice : 1 - summary.yesPrice;

  if (raw) {
    const s = marketState(raw);
    const q: SwapQuote = quoteSwap(raw, direction, amountInMicro);
    const feeIn = Math.floor((amountInMicro * PM_AMM_SWAP_FEE_BPS) / 10_000);
    const traded = amountInMicro - feeIn;
    // estimateSwapOutput is fee-unaware; feed the post-fee notional for priceAfter.
    const est = estimateSwapOutput(s.x, s.y, s.lEff, traded, side);
    const priceAfter = side === "yes" ? est.priceAfter : 1 - est.priceAfter;
    const priceImpact =
      mid > 0 ? Math.abs(priceAfter - mid) / mid : est.priceImpact;

    return {
      feeUsdc: fromRaw(q.fee, USDC_DECIMALS),
      outHuman: fromRaw(Math.floor(q.out), USDC_DECIMALS),
      avgPrice: q.avgPrice,
      mid,
      priceAfter,
      priceImpact,
      minOutMicro: minOutput(q, slippageBps),
      amountInMicro,
      direction,
      source: "helpers",
      depthBand: depthBandForPrice(summary.yesPrice),
    };
  }

  // Demo / offline: synthetic reserves around mid, fee applied manually.
  const feeMicro = Math.floor((amountInMicro * PM_AMM_SWAP_FEE_BPS) / 10_000);
  const tradedMicro = amountInMicro - feeMicro;
  const lEff = 50_000_000;
  // z ≈ Φ⁻¹(P); rough linear map is fine for demo reserves.
  const z = 4 * summary.yesPrice - 2;
  const reserveYes = lEff * 0.5 - (z * lEff) / 2;
  const reserveNo = lEff * 0.5 + (z * lEff) / 2;
  const est = estimateSwapOutput(
    Math.max(reserveYes, 1),
    Math.max(reserveNo, 1),
    lEff,
    tradedMicro,
    side,
  );
  const priceAfter = side === "yes" ? est.priceAfter : 1 - est.priceAfter;

  return {
    feeUsdc: fromRaw(feeMicro, USDC_DECIMALS),
    outHuman: fromRaw(Math.floor(est.output), USDC_DECIMALS),
    avgPrice: amountInMicro > 0 ? est.output / amountInMicro : 0,
    mid,
    priceAfter,
    priceImpact: est.priceImpact,
    minOutMicro: Math.floor((est.output * (10_000 - slippageBps)) / 10_000),
    amountInMicro,
    direction,
    source: "math-estimate",
    depthBand: depthBandForPrice(summary.yesPrice),
  };
}
