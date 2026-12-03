# Pulse

Social trading terminal for **Solana perpetuals** (Phoenix Trade) and **prediction markets** (PREDICT [pm-AMM](https://predict-pm-amm.dev/)). Built for the Solana Perps & Prediction Markets Hackathon (Dec 2–8, 2026).

> PRD: `docs/Pulse_PRD_v1.2.docx` · Roadmap: `docs/HACKATHON_ROADMAP.md`

## What ships in this scaffold

| Area | Status |
| --- | --- |
| Wallet connect (Phantom, Solflare) | Working |
| pm-AMM market list / create / swap | Real SDK hooks + demo fallback |
| Phoenix markets + marks | REST read path + demo fallback |
| Side-by-side prediction ↔ perp | Working UI |
| Portfolio positions | Read-only stub |
| Social profile / leaderboard / copy | UI + toast stubs |
| Ask AI + market summary | `/api/ai` stub |
| Pulse Watcher (Grok Bot) | Settings + `/api/grok` stub |

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- shadcn-style Radix UI primitives
- `@solana/wallet-adapter-react` + `@solana/web3.js`
- `@pm-amm/sdk` + `@anchor-lang/core` + `@solana/spl-token`
- TanStack Query · Zustand · Lucide · Sonner

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Devnet funds (pm-AMM)

1. Switch Phantom / Solflare to **Solana Devnet**.
2. Connect on Markets → Create → **Claim mUSDC faucet**.
3. Or: `POST https://pm-amm-devnet.vercel.app/api/faucet` with `{ "wallet": "<pubkey>" }`.

Constants (also in `.env.example`):

| Key | Value |
| --- | --- |
| Program ID | `GV1FMGHRYBjQLaghE5fnGuYCuCcpdt3GD5xEX3TwN16y` |
| Devnet mUSDC | `3WQ8hCqTNwjrh8WzE2XyoZoUrd1miPcwWfMkmFPUMEWZ` |
| Hackathon kit | https://predict-pm-amm.dev/hackathon.md |

Use a dedicated RPC if public `api.devnet.solana.com` rate-limits you.

## Project map

```
app/
  (dashboard)/markets|trade|social|portfolio|settings
  api/ai · api/grok · api/phoenix/markets
components/   markets · trade · social · portfolio · ai · ui · providers
lib/          solana · pm-amm · phoenix · social · types
hooks/        TanStack Query wrappers
store/        Zustand UI + watcher config
docs/         PRD
```

## Hackathon notes (judges)

**Demo path:** connect wallet → claim faucet → create binary market → trade YES/NO → open side-by-side with Phoenix → social follow/copy → optional Watcher digest.

**Bounty alignment:** pm-AMM is a first-class path (`createMarket`, `swap`, `fetchAllMarkets`). Phoenix is the unified perps read view. Social + AI + Grok Watcher differentiate the product story without expanding on-chain scope.

**Non-goals (MVP):** full Phoenix order write path, autonomous trading agents, mobile native apps.

## pm-AMM integration map

| File | Role |
| --- | --- |
| `lib/pm-amm-constants.ts` | Program ID, mints, `SWAP_FEE_BPS`, demo seeds |
| `lib/pm-amm.ts` | `createReadOnlyClient`, `fetchAllMarkets(443)`, mapping via `marketState` + `decodeName` |
| `lib/pm-amm-signing.ts` | `fromProvider` client, `createMarket`, `swap`, liquidity / claim / resolve |
| `lib/pm-amm-helpers.ts` | Official hackathon helpers: `quoteSwap`, `minOutput`, `marketState` |
| `lib/pm-amm-math.ts` | \(L_{\text{eff}}\), \(V(P)\), depth band, expected daily LVR |
| `lib/pm-amm-quote.ts` | UI previews (helpers for live, `@pm-amm/sdk/math` for demo) |
| `hooks/use-prediction-markets.ts` | `usePredictionMarkets`, `useRawMarket`, `useCreateMarket`, `useSwap` |
| `docs/pm-amm-math.md` | Binary pm-AMM math reference (Paradigm 2024) |

Amounts: most `send.*` use **human USDC**; `swap` / `redeemPair` use **raw micro-units**.

## Next follow-ups

1. Authenticated Phoenix trader state + order builders.
2. On-chain PnL indexer for leaderboard.
3. Real LLM behind `/api/ai` and a live Grok Bot routine on `/api/grok`.
4. Commitment vault UI (`createVault` → `vaultCommit` → `launchVaultMarket`).

## Scripts

```bash
npm run dev      # Turbopack dev server
npm run build    # Production build
npm run start    # Serve build
npm run lint     # ESLint
```

## License

MIT — scaffold for hackathon use. pm-AMM and Phoenix remain under their respective licenses.
