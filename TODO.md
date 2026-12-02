# TODO.md — Progress Tracker (the teacher's memory)

> **Teacher rules for this file**
> 1. The **first unchecked box** from the top of the day list is the current position.
> 2. Tick a box (`- [x]`) only when the learner **shows it works** or **explains it in their own words**.
> 3. Update the "Current position" block and the progress bar at the end of each session.
> 4. If you cut an item, move it to the "Deferred" list. Do not delete it.
> 5. Write the date next to each finished day: `## Day 1 ... ✅ 2026-11-11`.

---

## Current position

```
Day: 2
Next item: Concept: REST design + status codes → Git setup + first push → Prisma
Last session: 2026-11-30 (Day 2, in progress; returned after a 14-day break)
Status: IN PROGRESS — Day 2: 6/14 boxes done; Express added; GET /markets/:id works (return bug fixed)
```

Progress: `[■□□□□□□□□□□□□□□] 1/15 days`  ·  V1 gate: ⬜  ·  Final gate: ⬜

---

# VERSION 1

## Day 1 — How the web and prediction markets work ✅ 2026-11-13
- [x] Recall / baseline check (first day: ask 5 baseline questions from `INTERVIEW.md` → Day 0)
- [x] Show the big picture (15-day map in `PLAN.md`)
- [x] Explain the rules for using AI outside sessions (`TEACHING.md` §20) ✔ done at Day 2 start
- [x] Story: the village betting board → price = probability, YES + NO = $1
- [x] Story: the restaurant → client, server, HTTP, JSON
- [x] Imagine: draw browser → server → database for "show me all markets"
- [x] Git/terminal: terminal basics (pwd, ls, cd, mkdir, touch, cat, Tab, ↑, Ctrl+C); create `app/backend/` from the terminal
- [x] Build: Node + TypeScript project setup, run a "hello" file
- [x] Build: HTTP server with `GET /health` and `GET /markets`
- [ ] Build: `POST /markets` (in-memory list), test with curl → MOVED to start of Day 2 (time; allowed by PLAN [LOW])
- [x] Interview drill (Day 1 questions)
- [x] Teach-back + update LEARNER.md

## Day 2 — REST API + database
- [x] Recall
- [x] Carry-over from Day 1: AI rules — learner explains rule 5 in own words ✔ 2026-11-13
- [x] Carry-over from Day 1: `POST /markets` (in-memory list), test with curl ✔ 2026-11-15 (201 + body, 400 on bad JSON)
- [x] Story: the bank ledger (memory vs database) ✔ 2026-11-15 (learner explained RAM vs DB + Prisma as middle man)
- [x] Concept: REST design + status codes ✔ 2026-11-30 (designed /markets routes; found nesting alone; status codes 201/400/404 already used in code)
- [x] Concept: money as integer cents (0.1 + 0.2 surprise) ✔ 2026-11-15 (ran it in node, proposed cents alone)
- [x] Imagine: design User / Market / Order tables on paper ✔ 2026-11-15 (User + Market drawn; status/outcome values given by teacher; Order table → design it at Day 3 start)
- [x] Git: configure name/email, `git init`, `.gitignore`, first commit ✔ 2026-11-30
- [x] Git: create private GitHub repo (`gh auth login`, `gh repo create`), first push ✔ 2026-11-30 (manual way: web + `git remote add` + `push -u`; learned -u = upstream)
- [x] Build: Prisma schema (User, Market) + migration ✔ 2026-12-01 (migration `init` ran, dev.db created)
- [ ] Build: routes for users and markets
- [ ] Build: validation + 400/404 errors
- [ ] Interview drill (Day 2 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 3 — Order book + matching engine ⭐
- [ ] Recall
- [ ] Story: the vegetable market → bid, ask, spread, price-time priority
- [ ] Imagine: play the engine by hand with 6 paper orders
- [ ] Concept: data structures for the book (sorted list vs heap, FIFO per price, hash map for cancel) + Big-O
- [ ] Build: write tests first (empty book, exact fill)
- [ ] Build: `OrderBook` class (add, cancel, bestBid, bestAsk)
- [ ] Build: `match()` with price-time priority + partial fills (all tests green)
- [ ] Build: connect `POST /orders` to the engine; save trades; lock balance
- [ ] Stretch: complementary match (BUY YES @p ↔ BUY NO @1−p) `[LOW]`
- [ ] Git: `git diff`, `git add -p`, good commit messages, push
- [ ] Interview drill (Day 3 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 4 — Blockchain basics + first smart contract
- [ ] Recall
- [ ] Story: the village notebook (blockchain), vending machine (contract), postage stamp (gas)
- [ ] Concept: keys, address, transaction, block, gas
- [ ] Imagine: draw money flow deposit → hold → resolve → redeem; "who can resolve?"
- [ ] Build: install Foundry, `forge init`
- [ ] Build: `BinaryMarket.sol` (deposit, buy, resolve onlyOwner, redeem, events)
- [ ] Build: Foundry tests (happy path, non-owner resolve, double redeem, buy after resolve)
- [ ] Build: deploy to anvil with a script; call with `cast` `[LOW]`
- [ ] Git: `.env` + `.env.example`, secret check before commit, push
- [ ] Interview drill (Day 4 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 5 — Connect everything → VERSION 1 🏁
- [ ] Recall
- [ ] Story: the shop and the bank vault
- [ ] Concept: viem public vs wallet client, ABI, env vars, secrets
- [ ] Build: `chain/client.ts` reads market state + admin resolve route
- [ ] Build: AI generates minimal UI; learner explains one component `[LOW]`
- [ ] Build: run the demo script end to end
- [ ] Git: `git tag v1.0` + `gh release create v1.0` 🏁
- [ ] Cold solve: order book `addOrder` + `match()` from an empty file, no AI, 30 min (`TEACHING.md` §18)
- [ ] Boss 1: learner demos V1 alone
- [ ] Boss 1: learner draws V1 architecture from memory
- [ ] Boss 1: 25-min mock interview (score in LEARNER.md)
- [ ] Boss 1: retro

### 🏁 V1 GATE
- [ ] V1 demo works end to end
- [ ] Learner explains the V1 architecture without notes
- [ ] Mock interview score ≥ 2/4 average (see `INTERVIEW.md` rubric)

---

# FINAL VERSION

## Day 6 — Wallet sign-in + EIP-712 signed orders
- [ ] Recall
- [ ] Story: the wax seal
- [ ] Concept: hash, signature, ecrecover, EIP-712 domain, nonce, replay
- [ ] Imagine: draw wallet → sign → server verify → book; "what can an old signed order do?"
- [ ] Build: EIP-712 Order type + server verification
- [ ] Build: nonce tracking + expiry; reject replay and forgery (tests)
- [ ] Build: SIWE login `[LOW]`
- [ ] Build: AI generates wallet connect button `[LOW]`
- [ ] Git: work on a branch (`git switch -c`), merge to main, push
- [ ] Interview drill (Day 6 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 7 — Conditional tokens: split, merge, redeem
- [ ] Recall
- [ ] Story: cutting a coin into YES and NO coupons
- [ ] Concept: ERC-20 vs ERC-1155, token ids, approvals, collateral invariant
- [ ] Imagine: write the invariant; list functions that could break it
- [ ] Build: `MockUSDC.sol`
- [ ] Build: `ConditionalTokens.sol` split + merge
- [ ] Build: reportPayout (only oracle) + redeem
- [ ] Build: tests + invariant check after many actions
- [ ] Git: first pull request with `gh pr create` → review diff → merge
- [ ] Interview drill (Day 7 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 8 — Exchange contract: on-chain settlement
- [ ] Recall
- [ ] Story: the notary and the broker
- [ ] Concept: hybrid exchange, three match types, operator role, atomicity
- [ ] Imagine: trace one trade from click to token in wallet
- [ ] Build: `CTFExchange.sol` signature check + filled/nonce tracking
- [ ] Build: matchOrders normal swap, then mint case
- [ ] Build: tests (valid, bad sig, overfill, cancelled)
- [ ] Build: backend `relayer.ts` sends matched trades, saves txHash
- [ ] Git: undo safely (`restore`, `--amend`, `revert`)
- [ ] Interview drill (Day 8 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 9 — Oracle
- [ ] Recall
- [ ] Story: the referee with a deposit
- [ ] Concept: oracle problem, bond, challenge window, dispute, game theory, UMA
- [ ] Imagine: draw the oracle state machine
- [ ] Build: `OptimisticOracle.sol` propose / dispute / settle → reportPayout
- [ ] Build: tests with `vm.warp` for every transition
- [ ] Git: fix a merge conflict (teacher creates it)
- [ ] Interview drill (Day 9 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 10 — Real-time + indexer
- [ ] Recall
- [ ] Story: the radio vs the phone call; the clerk who copies the notebook
- [ ] Concept: polling vs WebSocket vs SSE, pub/sub, events/logs, checkpoints
- [ ] Imagine: "indexer crashes at block 100" scenario
- [ ] Build: WebSocket server broadcasts book + trades per market
- [ ] Build: `indexer.ts` with saved checkpoint (no double count on restart)
- [ ] Build: AI generates live order-book UI `[LOW]`
- [ ] Git: `git pull`, `git clone` the repo to a temp folder to prove the backup
- [ ] Cold solve: one Solidity function + test (`split` or `redeem`), no AI, 30 min
- [ ] Interview drill (Day 10 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 11 — Security
- [ ] Recall
- [ ] Story: the bank robber's checklist
- [ ] Imagine: learner writes an attack list for each contract first
- [ ] Concept: reentrancy, access control, replay, front-running, rounding
- [ ] Build: vulnerable function + attack contract → fix it
- [ ] Build: fuzz tests for split/merge
- [ ] Build: invariant test (collateral == supply), 1000+ runs
- [ ] Build: API rate limit + input checks `[LOW]`
- [ ] Git: `git stash`, `git log -p`, `git blame`
- [ ] Interview drill (Day 11 questions, includes mini audit)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 12 — AMM vs order book
- [ ] Recall
- [ ] Story: the robot shopkeeper
- [ ] Imagine: simulate 5 trades on paper with x·y = k
- [ ] Concept: CPMM, LMSR, liquidity parameter b, slippage, max loss
- [ ] Build: pricing module (priceOf, costToBuy) + tests
- [ ] Build: AMM quote route
- [ ] Build: price chart `[LOW]`
- [ ] Git: create 2 GitHub issues; close one with `fixes #1`
- [ ] Interview drill (Day 12 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 13 — Scaling, reliability, testnet
- [ ] Recall
- [ ] Story: the busy railway station
- [ ] Imagine: draw 100× traffic system, mark single points of failure
- [ ] Concept: queues, retries, idempotency, consistency, reconciliation, sharding
- [ ] Build: settlement queue with retry + idempotency key
- [ ] Build: reconciliation script (DB vs chain)
- [ ] Build: kill-relayer test (no lost or double trade)
- [ ] Build: deploy contracts to Polygon Amoy
- [ ] Git: GitHub Actions CI runs `npm test` + `forge test` on push
- [ ] Interview drill (Day 13 questions)
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 14 — Polish + portfolio
- [ ] Recall
- [ ] Build: end-to-end test script (market → signed orders → settle → oracle → redeem)
- [ ] Build: project README written by the learner
- [ ] Build: AI UI polish + testnet connect `[LOW]`
- [ ] Build: demo video/GIF `[LOW]`
- [ ] Git: repo description + topics; secret check; make repo public
- [ ] Interview: 2-minute project pitch × 3 (timed)
- [ ] Interview: STAR story "hard bug I fixed"
- [ ] Teach-back + update LEARNER.md + commit & push

## Day 15 — FINAL VERSION 🏆
- [ ] Final 1: full testnet demo alone (30 min)
- [ ] Final 2: final architecture from memory (20 min)
- [ ] Final 3: 45-min mock system design "Design Polymarket"
- [ ] Final 4: 30-min mock coding interview
- [ ] Final 5: self code review — 3 improvements
- [ ] Git: `git tag v2.0` + release notes written by the learner 🏆
- [ ] Final 6: retro + roadmap, final scores in LEARNER.md

### 🏆 FINAL GATE
- [ ] Full flow works on testnet
- [ ] Learner explains final architecture and all trade-offs without notes
- [ ] System design mock score ≥ 3/4 average
- [ ] README lets a stranger run the project

---

## Deferred (cut items — do them later or in stretch time)
- (empty)

## Stretch (only if ahead)
- [ ] Multi-outcome markets
- [ ] Negative-risk markets
- [ ] Matching engine rewrite in Go or Rust
- [ ] MEV protection ideas (commit-reveal, batch auctions)
