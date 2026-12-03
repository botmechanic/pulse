# Binary pm-AMM math

Paradigm / Moallemi & Robinson (2024), as implemented by the Solana PREDICT program and exposed through `@pm-amm/sdk/math`.

## Why not Uniswap / LMSR?

Binary outcome tokens get more volatile near 50% and as expiry approaches. Constant-product and LMSR pools bleed unevenly and typically lose most of their value by settlement. The pm-AMM targets **uniform LVR** (loss-versus-rebalancing): LPs lose a constant fraction of pool value, independent of the current price.

## Dynamic liquidity

\[
L_{\text{eff}} = L_0 \sqrt{T - t}
\]

Liquidity decays as expiry approaches. That makes expected LVR constant in **time** as well as price. As \(L_{\text{eff}}\) shrinks, surplus YES+NO is continuously released to LPs (`dC_t` accrual).

## Price and value

\[
P_{\text{YES}} = \Phi\!\left(\frac{y - x}{L_{\text{eff}}}\right)
\qquad
V(P) = L_{\text{eff}} \cdot \phi\!\left(\Phi^{-1}(P)\right)
\]

- \(x\), \(y\) — virtual YES / NO reserves  
- \(\Phi\), \(\phi\) — standard normal CDF / PDF  
- \(V(P)\) peaks near 50% and falls toward the extremes (opposite of constant product)

## Practical notes

| Actor | Implication |
| --- | --- |
| Traders | More depth near 50%; thinner books at extremes. 2% fee on USDC legs; YES↔NO free. |
| LPs | Model expectation ≈ ½ initial capital at expiry (rest is LVR to arbs) — still far better than CPMM/LMSR on the same market. |
| Protocol | Every swap is solvency-checked so the vault can pay 1 USDC per outstanding winning token. |

## In Pulse

| Module | Role |
| --- | --- |
| `@pm-amm/sdk/math` | `priceFromReserves`, `poolValue`, `estimateSwapOutput`, `expectedDailyLvr` |
| `lib/pm-amm-helpers.ts` | Accrual-correct `marketState` + fee-aware `quoteSwap` |
| `lib/pm-amm-math.ts` | UI-facing \(L_{\text{eff}}\), \(V(P)\), depth band |
| `lib/pm-amm-quote.ts` | Trade previews with post-trade spot |

Do not re-implement the curve. On-chain uses fixed-point math with LUT CDF/PDF; the JS math module is for display and sizing only.
