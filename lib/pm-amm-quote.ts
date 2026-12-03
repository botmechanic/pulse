import type { MarketAccount, SwapDirection } from "@pm-amm/sdk";
import { estimateSwapOutput, fromRaw, toRaw } from "@pm-amm/sdk/math";
import { PM_AMM_SWAP_FEE_BPS, USDC_DECIMALS } from "@/lib/pm-amm-constants";
import { minOutput, quoteSwap, type SwapQuote } from "@/lib/pm-amm-helpers";
import type { PredictionMarketSummary, PredictionSide } from "@/lib/types";

export interface TradePreview {
  /** Human USDC fee on the USDC leg. */
  feeUsdc: number;
  /** Estimated tokens / USDC out (human). */
  outHuman: number;
  /** Avg fill price (out/in in raw terms — for buys ≈ tokens per USDC). */
  avgPrice: number;
  /** Mid before trade (YES or NO depending on side). */
  mid: number;
  /** Approx price after (buys only when using math estimate). */
  priceAfter: number;
  /** Price impact in [0, 1]. */
  priceImpact: number;
  /** Raw minOutput for send.swap (1% slippage default). */
  minOutMicro: number;
  amountInMicro: number;
  direction: SwapDirection;
  source: "helpers" | "math-estimate";
}

/**
 * Fee-aware buy quote.
 * Live markets: official `quoteSwap` (accrual-correct, 2% fee included).
 * Demo markets: `@pm-amm/sdk/math` estimateSwapOutput + manual 2% fee.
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
    const q: SwapQuote = quoteSwap(raw, direction, amountInMicro);
    return {
      feeUsdc: fromRaw(q.fee, USDC_DECIMALS),
      outHuman: fromRaw(Math.floor(q.out), USDC_DECIMALS),
      avgPrice: q.avgPrice,
      mid,
      priceAfter: mid, // helpers expose avg; post-trade spot needs re-state
      priceImpact: mid > 0 ? Math.max(0, (q.avgPrice - mid) / mid) : 0,
      minOutMicro: minOutput(q, slippageBps),
      amountInMicro,
      direction,
      source: "helpers",
    };
  }

  // Demo / offline: synthetic reserves around mid, fee applied manually.
  // estimateSwapOutput is fee-unaware → trade 98% of notional on the curve.
  const feeMicro = Math.floor((amountInMicro * PM_AMM_SWAP_FEE_BPS) / 10_000);
  const tradedMicro = amountInMicro - feeMicro;
  const lEff = 50_000_000; // toy L_eff for UI
  // Rough inverse: at price p, set y-x so Phi((y-x)/L) ≈ p via z≈Phi^-1(p)≈4p-2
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

  return {
    feeUsdc: fromRaw(feeMicro, USDC_DECIMALS),
    outHuman: fromRaw(Math.floor(est.output), USDC_DECIMALS),
    avgPrice: tradedMicro > 0 ? est.output / amountInMicro : 0,
    mid,
    priceAfter: side === "yes" ? est.priceAfter : 1 - est.priceAfter,
    priceImpact: est.priceImpact,
    minOutMicro: Math.floor((est.output * (10_000 - slippageBps)) / 10_000),
    amountInMicro,
    direction,
    source: "math-estimate",
  };
}
