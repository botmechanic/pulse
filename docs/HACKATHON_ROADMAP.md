# Pulse — One-Week Hackathon Roadmap

**Event:** Solana Perps & Prediction Markets Hackathon  
**Window:** December 2–8, 2026 (submissions close Dec 8)  
**Repo:** https://github.com/botmechanic/pulse  
**PRD:** `docs/Pulse_PRD_v1.2.docx`

**North star for judges:** *Could this be a real product people would actually use?*  
Ship one polished end-to-end path over many half-finished features.

---

## Current baseline (end of Day 0 / Dec 2)

| Area | Status |
| --- | --- |
| App shell + neobank UI | Done |
| Wallet connect (Phantom / Solflare) | Done |
| pm-AMM list / create / swap + fee-aware quotes | Done (devnet) |
| Binary math panel (`L_eff`, `V(P)`, impact) | Done |
| Phoenix markets read + side-by-side view | Done (read path) |
| Portfolio / social / AI / Grok Watcher | Scaffolded stubs |
| Deployed public URL + demo video | Not started |

**Demo spine to protect all week:**  
Connect → faucet → create market → trade YES/NO → side-by-side perp → social follow/copy → (optional) Watcher digest.

---

## Day-by-day plan

### Day 1 — Tue Dec 2 *(scaffold day — largely complete)*

**Focus:** Core shell + pm-AMM create/trade path.

- [x] Next.js app, wallet adapter, dark→neobank UI
- [x] `PmAmmClient` read + signing factories
- [x] Markets list, create form, trade panel with `quoteSwap` / `minOutput`
- [x] README, `.env.example`, PRD in `docs/`

**Exit criteria:** Local demo of create + swap on demo data; real SDK wiring ready for live markets.

---

### Day 2 — Wed Dec 3

**Focus:** Harden pm-AMM on **devnet** (PREDICT Spark bounty core).

| Priority | Task | Owner hint |
| --- | --- | --- |
| P0 | Dedicated RPC in `.env.local` (avoid public 429s) | Infra |
| P0 | End-to-end on-chain: faucet → `createMarket` → `swap` → claim path if resolved | pm-AMM |
| P0 | Seed 2–3 real binary markets for judges | pm-AMM |
| P1 | Show wallet YES/NO/USDC balances on trade page | Frontend |
| P1 | Burner wallet option for one-tap judge trials | Frontend |
| P2 | LP deposit / withdraw UI (optional) | pm-AMM |

**Exit criteria:** Video-ready clip of a real create + buy YES on Solscan (devnet).

---

### Day 3 — Thu Dec 4

**Focus:** Phoenix read path + hedge narrative.

| Priority | Task |
| --- | --- |
| P0 | Reliable Phoenix market list + marks (proxy if CORS fails) |
| P0 | Polish side-by-side: prediction ↔ related perp (BTC/SOL/ETH keywords) |
| P1 | Live marks via `marketStatsV2` WebSocket (or fast poll) |
| P1 | Portfolio positions: better demo data or authenticated read if time |
| P2 | Stub “Open hedge” CTA that deep-links into trade with size hint |

**Exit criteria:** Trade page clearly answers “how do I hedge this perp with a prediction market?”

**Cut if needed:** Phoenix **write** / order placement — stay read-only.

---

### Day 4 — Fri Dec 5

**Focus:** Social layer + copy-trade story.

| Priority | Task |
| --- | --- |
| P0 | Profile from connected wallet (display name, short bio) |
| P0 | Leaderboard with believable mock on-chain PnL (clearly labeled) |
| P0 | Follow + Copy Trade → toast + queued stub that feels intentional |
| P1 | Copy flow opens trade panel with suggested size % |
| P2 | Persist follows in `localStorage` for demo continuity |

**Exit criteria:** Social page supports the narrative “follow verified performance, copy in one click.”

---

### Day 5 — Sat Dec 6

**Focus:** AI + polish + optional Grok Bot.

| Priority | Task |
| --- | --- |
| P0 | Wire `/api/ai` to a real LLM with market context; keep **non-advice** labeling |
| P0 | Hedge idea cards driven by open perps + live prediction mids |
| P1 | UX pass: empty states, loading, errors (`mapAnchorError`), mobile |
| P1 | **Bonus:** One Pulse Watcher routine (daily digest) via Grok Bot → `/api/grok` |
| P2 | Commitment vault create/commit UI (stretch for bounty depth) |

**Exit criteria:** AI summaries feel useful; Watcher is demoable or explicitly deferred in README.

---

### Day 6 — Sun Dec 7

**Focus:** End-to-end testing + demo packaging.

| Priority | Task |
| --- | --- |
| P0 | Full dry-run of judge path on a clean wallet |
| P0 | Deploy public URL (Vercel) + env vars documented |
| P0 | Record ≤3 min walkthrough video |
| P1 | README “Try it” + mapping to judging criteria / Spark bounty |
| P1 | Seed markets + sample trades still live on-chain |
| P2 | Repo cleanup: remove dead TODOs, screenshot in README |

**Exit criteria:** Anyone with the link can open the app and complete the core loop without asking you.

---

### Day 7 — Mon Dec 8 *(submission day)*

**Focus:** Submit and freeze.

- [ ] Final smoke test on deployed URL
- [ ] Submit repo + video + try-it link before deadline
- [ ] Freeze `main`; only hotfix blockers
- [ ] Short judging notes: pm-AMM usage, Phoenix unification, social/AI/Watcher differentiators

**Exit criteria:** Submission accepted; no unfinished “critical path” items.

---

## Priority if time runs short

Protect in this order:

1. **pm-AMM create + trade on devnet** (bounty + core product)
2. **Side-by-side Phoenix + prediction** (hackathon theme)
3. **Deployed URL + short video** (judges must evaluate quickly)
4. Social copy stubs (polish, not depth)
5. AI summaries
6. Grok Watcher (high leverage bonus, cut first if core slips)

---

## Risk register

| Risk | Mitigation |
| --- | --- |
| Public RPC rate limits | Paid/devnet RPC day 2 morning |
| pm-AMM slippage / quote bugs | Always use `pm-amm-helpers` `quoteSwap` + `minOutput` |
| Phoenix auth / write friction | Keep positions read-only; message clearly |
| Scope creep | One polished flow > many stubs; cut AI/Grok first |
| Judges can’t try the app | Burner wallet or clear faucet steps + seeded markets |

---

## Daily standup checklist (5 min)

1. Did yesterday’s **exit criteria** ship?
2. Is the **demo spine** still unbroken?
3. What is today’s single **P0**?
4. What gets **cut** if blocked by 4pm?

---

## Definition of done (hackathon)

- [ ] Public deploy with wallet connect on **devnet**
- [ ] Live create + trade against pm-AMM program `GV1FM…N16y`
- [ ] Side-by-side prediction + Phoenix perp on trade view
- [ ] Social + AI (or Watcher) visible in demo video
- [ ] README maps features → PRD / bounty criteria
- [ ] ≤3 min video: create → trade → hedge view → social → (optional) digest

---

## References

- Hackathon kit: https://predict-pm-amm.dev/hackathon.md  
- SDK agent docs: https://predict-pm-amm.dev/llms.txt  
- Math notes: `docs/pm-amm-math.md`  
- Phoenix API: https://docs.phoenix.trade/api  

*This roadmap is intentionally ruthless about scope. Execution quality and a working demo beat feature completeness.*
