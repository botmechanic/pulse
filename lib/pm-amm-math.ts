/**
 * Binary pm-AMM math (Paradigm / Moallemi & Robinson 2024) as used by Pulse.
 *
 * Dynamic liquidity:  L_eff = L_0 · √(T − t)
 * YES price:          P = Φ((y − x) / L_eff)
 * Pool value:         V(P) = L_eff · φ(Φ⁻¹(P))
 *
 * Uniform LVR: LPs lose a constant fraction of pool value regardless of price
 * (and, in the dynamic form, regardless of time). Depth is highest near 50%
 * and thinner at the extremes — by design.
 *
 * Prefer `@pm-amm/sdk/math` + accrual-correct `marketState` from helpers.
 * Do not re-implement the curve; on-chain uses fixed-point + LUT CDF/PDF.
 *
 * @see docs/pm-amm-math.md
 * @see https://predict-pm-amm.dev/llms.txt
 */

import type { MarketAccount } from "@pm-amm/sdk";
import {
  expectedDailyLvr,
  fromRaw,
  poolValue,
  priceFromReserves,
} from "@pm-amm/sdk/math";
import { USDC_DECIMALS } from "@/lib/pm-amm-constants";
import { marketState, type MarketState } from "@/lib/pm-amm-helpers";
import type { PredictionMarketSummary } from "@/lib/types";

export interface BinaryMarketMath {
  /** Accrual-correct YES price in [0, 1]. */
  yesPrice: number;
  noPrice: number;
  /** Effective liquidity L_eff = L_0 · √(T − t) (raw micro units). */
  lEff: number;
  /** Mark-to-market pool value V(P) in human USDC. */
  poolValueUsdc: number;
  /** Expected daily LVR under the model (human USDC / day). */
  expectedDailyLvrUsdc: number;
  secondsLeft: number;
  /** Depth hint for traders: thicker near 50%, thinner at extremes. */
  depthBand: "thick" | "medium" | "thin";
  /** Source of the numbers. */
  source: "on-chain" | "summary";
  /** Underlying helper state when available. */
  state?: MarketState;
}

export function depthBandForPrice(yesPrice: number): BinaryMarketMath["depthBand"] {
  const dist = Math.abs(yesPrice - 0.5);
  if (dist < 0.12) return "thick";
  if (dist < 0.3) return "medium";
  return "thin";
}

/**
 * Live market: rescale reserves to `now` via `marketState`, then apply
 * `priceFromReserves` / `poolValue` / `expectedDailyLvr` from the SDK math module.
 */
export function mathFromAccount(
  account: MarketAccount,
  now = Math.floor(Date.now() / 1000),
): BinaryMarketMath {
  const state = marketState(account, now);
  const yesPrice = priceFromReserves(state.x, state.y, state.lEff);
  const v = poolValue(yesPrice, state.lEff);
  const dailyLvr = expectedDailyLvr(yesPrice, state.lEff, state.secondsLeft);

  return {
    yesPrice,
    noPrice: 1 - yesPrice,
    lEff: state.lEff,
    poolValueUsdc: fromRaw(Math.floor(v), USDC_DECIMALS),
    expectedDailyLvrUsdc: fromRaw(Math.floor(dailyLvr), USDC_DECIMALS),
    secondsLeft: state.secondsLeft,
    depthBand: depthBandForPrice(yesPrice),
    source: "on-chain",
    state,
  };
}

/**
 * Demo / summary-only fallback. Chooses L_eff so V(P) ≈ listed liquidityUsdc,
 * illustrating the V(P) shape without on-chain reserves.
 */
export function mathFromSummary(
  summary: PredictionMarketSummary,
  now = Math.floor(Date.now() / 1000),
): BinaryMarketMath {
  const yesPrice = summary.yesPrice;
  const secondsLeft = Math.max(summary.endTs - now, 0);
  const targetV = (summary.liquidityUsdc ?? 1_000) * 10 ** USDC_DECIMALS;
  // V(P) = L_eff · φ(Φ⁻¹(P)) ⇒ L_eff = V / poolValue(P, 1)
  const unitValue = poolValue(yesPrice, 1);
  const lEff = unitValue > 0 ? targetV / unitValue : targetV;
  const v = poolValue(yesPrice, lEff);
  const dailyLvr = expectedDailyLvr(yesPrice, lEff, secondsLeft);

  return {
    yesPrice,
    noPrice: 1 - yesPrice,
    lEff,
    poolValueUsdc: fromRaw(Math.floor(v), USDC_DECIMALS),
    expectedDailyLvrUsdc: fromRaw(Math.floor(dailyLvr), USDC_DECIMALS),
    secondsLeft,
    depthBand: depthBandForPrice(yesPrice),
    source: "summary",
  };
}

export function resolveMarketMath(
  summary: PredictionMarketSummary,
  account?: MarketAccount | null,
): BinaryMarketMath {
  if (account) return mathFromAccount(account);
  return mathFromSummary(summary);
}

export function depthBandLabel(band: BinaryMarketMath["depthBand"]): string {
  switch (band) {
    case "thick":
      return "Deep near 50%";
    case "medium":
      return "Moderate depth";
    case "thin":
      return "Thin at extremes";
  }
}
