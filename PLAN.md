# PLAN.md — 15 Days, 3 Hours a Day, 45 Hours Total

> **Version 1 = end of Day 5.** A working mini-Polymarket on the learner's computer.
> **Final version = end of Day 15.** The real Polymarket shape: signed orders, conditional tokens, on-chain settlement, oracle, real-time feed, testnet deploy.
>
> Teacher: follow the session template in `TEACHING.md` for every day. Tick boxes in `TODO.md`. Each day below has the same parts:
> **Goal · Story · Concepts · Imagine · Build (YOU write / AI may write) · Done when · Interview · Cut if behind `[LOW]`**
>
> Rule: for each new concept, the teacher decides **try first** (design ideas) or **example first** (new syntax/tools) — see `TEACHING.md` §4.1. New syntax uses the PRIMM build cycle (§5.5).
> Rule: **YOU write** = the learner types this code. The teacher gives questions, hints and skeletons only. **AI may write** = the teacher can generate it, but the learner must read it and explain one part.

---

## The big picture (show the learner on Day 1)

```
Day:   1     2     3     4     5   │  6     7     8     9    10    11    12    13    14    15
      Web   API  Match  Chain  V1  │ Sign  CTF  Exch  Oracle Live  Sec   AMM  Scale Polish FINAL
      ───────── VERSION 1 ─────────│──────────────── FINAL VERSION ───────────────────────────
                         🏁 Boss 1 │                                                  🏆 Boss 2
```

Skill tracks that run every day:

| Track | Share of time | How |
|---|---|---|
| Imagination (see the system in the head) | ~15% | "Imagine" block: draw before code |
| Core building (backend, engine, contracts) | ~50% | "Build" block |
| Problem solving + debugging | inside Build | Hint ladder, debugging method |
| Interview | ~15% | Daily drill + 2 boss interviews |
| Frontend, styling, config | ~5% | AI generates it; learner reads it |
| **Terminal + Git + GitHub** | ~10 min a day | The learner types every command. See "Git & GitHub track" below. |

---

## Git & GitHub track (runs every day)

> The learner types **every** terminal and Git command. The AI never runs Git commands for the learner. Explain each command before it is typed, using the stories in `TEACHING.md` §16.
> **One repo for the whole `polymarket/` folder** (course files + `app/` + `notes/`). This backs up the progress files too. The repo starts **private**. On Day 14 the learner decides to make it public for the portfolio.

| Day | Git / terminal skill | Commands the learner types |
|---|---|---|
| 1 | Terminal basics | `pwd`, `ls`, `ls -la`, `cd`, `cd ..`, `mkdir`, `touch`, `cat`, `clear`, Tab completion, ↑ arrow history, Ctrl+C to stop a program |
| 2 | First repo + first push | `git --version`, `git config --global user.name/user.email`, `git init`, `.gitignore` (`node_modules`, `.env`), `git status`, `git add`, `git commit -m`, `git log --oneline`; GitHub account; install `gh`; `gh auth login`; `gh repo create polymarket --private --source=. --push` (also learn the manual way: `git remote add origin` + `git push -u origin main`) |
| 3 | Daily habit + good messages | `git diff`, `git add -p` (pick parts), commit message style (`feat: add order book`, `test: ...`, `fix: ...`), `git push` |
| 4 | Secrets safety | `.env` + `.env.example`; check with `git status` before every commit; what to do if a secret is pushed (rotate the key; history keeps it) |
| 5 | Tags and releases | `git tag v1.0`, `git push --tags`, `gh release create v1.0` → **Version 1 is published** 🏁 |
| 6 | Branches | `git switch -c feat/signed-orders`, `git branch`, `git switch main`, `git merge` |
| 7 | Pull requests | push a branch, `gh pr create`, read the diff on GitHub, `gh pr merge` |
| 8 | Undo safely | `git restore`, `git restore --staged`, `git commit --amend`, `git revert`; why not `git reset --hard` on shared work |
| 9 | Merge conflict | the teacher creates a small conflict on purpose; the learner reads the `<<<<<<<` markers and fixes it |
| 10 | Pull and clone | `git pull`, `git clone` the repo into a temp folder to prove the backup works; `git fetch` vs `git pull` |
| 11 | Stash + history search | `git stash`, `git stash pop`, `git log -p`, `git blame` (find who changed a line and why) |
| 12 | Issues | `gh issue create` for 2 known bugs; close one with a commit message `fixes #1` |
| 13 | CI basics | A GitHub Actions workflow that runs `npm test` and `forge test` on each push (AI may write the YAML; learner explains each step) |
| 14 | Portfolio repo | Repo description, topics, README, make it public (`gh repo edit --visibility public`) — only after a secret check |
| 15 | Final release | `git tag v2.0`, `gh release create v2.0` with release notes written by the learner 🏆 |

**End of every session:** the learner commits and pushes (see `AGENTS.md` §6). From Day 2 on, no session ends with uncommitted work.

---

# VERSION 1 (Days 1–5)

## Day 1 — How the web and prediction markets work

**Goal:** Understand what we build and why. Run the first server.

**Story:** *The village betting board.* Villagers bet on "Will the river flood this year?" A chit for YES pays ₹100 if it floods. If people pay ₹70 for a YES chit, the village thinks the chance is 70%. Then: *the restaurant.* The browser is the customer. The server is the kitchen. The menu is the API. HTTP is the waiter. JSON is the order slip.

**Concepts**
- Prediction market, YES/NO share, price = probability, 1 YES + 1 NO = $1.
- Client, server, HTTP request/response, method (GET/POST), URL, status code, JSON.
- Node.js, npm, TypeScript (types = labels on boxes).

**Imagine:** The learner draws: browser → server → database, with one request "show me all markets". Ask: "What happens if the server is off?"

**Build**
- YOU write: Node + TypeScript project setup (`npm init`, `tsconfig`, run with `tsx`); an HTTP server with `GET /health` and `GET /markets` (hard-coded list in memory); one `POST /markets` that adds a market to the list.
- YOU type: terminal basics (`pwd`, `ls`, `cd`, `mkdir`, …) — create `app/backend/` from the terminal, not from the file explorer.
- AI may write: the editor setup, install commands (the learner types them).
- Test with `curl`. Learner reads the status code and the JSON.

**Done when:** `curl localhost:3000/markets` returns the list. The learner explains "price = probability" with their own example.

**Interview:** "What happens when you type a URL in a browser?" (short version) · "Why is YES + NO = $1?"

**Cut if behind `[LOW]`:** the `POST /markets` route (do it at the start of Day 2). Never cut terminal basics.

---

## Day 2 — REST API + database

**Goal:** A real backend that saves users, markets and balances.

**Story:** *The bank ledger.* The in-memory list is a whiteboard: it is lost when the lights go off. A database is the bank's ledger book in a safe. Prisma is the clerk who reads and writes the ledger for us.

**Concepts**
- REST design (resources, nouns, verbs), routes, request body, validation.
- SQL tables, rows, primary key, relations; Prisma schema and migrations.
- Money as **integer cents** (show `0.1 + 0.2` in Node; let the learner be surprised).
- Git = save points; GitHub = the cloud locker for the save points. Commit early, commit often.

**Git first (20 min, at the start of Build):** configure Git, `git init` in `polymarket/`, write `.gitignore`, first commit, create a **private** GitHub repo with `gh`, push. See "Git & GitHub track" above.

**Imagine:** Learner designs the tables `User`, `Market`, `Order` on paper first (see `ARCHITECTURE.md` §6). Ask: "Which fields can never be negative?"

**Build**
- YOU write: Prisma schema (User, Market); routes `POST /users`, `GET /users/:id`, `POST /markets`, `GET /markets/:id`; input validation (zod or manual); error responses (400, 404).
- AI may write: Express/Fastify boilerplate wiring, Prisma install steps.

**Done when:** Data survives a server restart. Bad input returns 400 with a clear message.

**Interview:** "Design the REST API for a todo app in 5 minutes." · "Why integer cents and not floats?"

**Cut if behind `[LOW]`:** zod (use manual checks).

---

## Day 3 — The order book and matching engine ⭐ (interview gold)

**Goal:** Write the heart of the exchange: our own matching engine with tests.

**Story:** *The vegetable market.* Sellers shout prices: "Tomatoes ₹40!", "₹38!". Buyers shout: "I pay ₹35!". A deal happens only when a buyer's price ≥ a seller's price. The cheapest seller sells first. If two sellers have the same price, the one who came first sells first. That is **price-time priority**.

**Concepts**
- Bid, ask, spread, limit order, maker, taker, partial fill.
- Data structures: sorted arrays vs. priority queue (heap); FIFO queue per price level; hash map for order lookup by id (for cancel).
- Big-O of insert, match and cancel.
- Unit tests with Vitest. Write the test **before** the code for at least one case.
- Prediction-market twist: BUY YES @70 can match BUY NO @30 (complementary match; see `ARCHITECTURE.md` §7). Teach V1 with YES-only book first; add the twist as a challenge.

**Imagine:** The learner plays the engine by hand with 6 paper orders. They write the result trades before any code.

**Build**
- YOU write: `OrderBook` class (`addOrder`, `cancelOrder`, `bestBid`, `bestAsk`), `match()` with price-time priority and partial fills, 6+ unit tests (empty book, exact fill, partial fill, same-price FIFO, cancel, no cross).
- YOU write: connect `POST /orders` to the engine; save trades to the DB; lock balance when an order is placed.
- AI may write: test file boilerplate, a pretty-print of the book for the console.

**Done when:** All tests pass. The learner explains why the engine picks a specific order first.

**Interview:** "Design a data structure for an order book. What is the cost of each operation?" · LeetCode-style: "K closest / top-K with a heap" · "How do you handle cancel in O(1) or O(log n)?"

**Cut if behind `[LOW]`:** complementary YES/NO match (move to Day 8).

---

## Day 4 — Blockchain basics + first smart contract

**Goal:** Understand wallets, transactions and gas. Write and test a Solidity contract.

**Story:** *The village notebook.* Every house has a copy of the same notebook. To add a line, you sign it with your seal (private key). Everybody checks the seal and copies the line. Nobody can erase a line. A **smart contract** is a vending machine inside the notebook: put in a coin, get exactly the item, no shopkeeper needed. **Gas** is the postage stamp you pay to send your letter.

**Concepts**
- Private key, public key, address, wallet; transaction; block; gas; testnet vs mainnet.
- Solidity basics: `contract`, state variables, `mapping`, `function`, `msg.sender`, `msg.value`, `require`, `event`, `modifier`.
- Foundry: `forge init`, `forge build`, `forge test`, `anvil`, `cast`.

**Imagine:** Learner draws money flow: user deposits → contract holds → resolve → winner redeems. Ask: "Who can call resolve? What if anyone can?"

**Build**
- YOU write: `BinaryMarket.sol` with `deposit()`, `buy(outcome, amount)` (simple 1:1 position for V1), `resolve(outcome)` (only owner), `redeem()`; events for each action.
- YOU write: Foundry tests: happy path, non-owner cannot resolve, cannot redeem twice, cannot buy after resolve.
- AI may write: `foundry.toml`, deploy script skeleton.
- Deploy to local `anvil` with a script. Call one function with `cast`.

**Done when:** `forge test` is green. The learner explains what `msg.sender` is and why `require` matters.

**Interview:** "What is a smart contract? Explain to a 10-year-old." · "What is gas and why does it exist?" · "What happens if two people call redeem at the same time?"

**Cut if behind `[LOW]`:** `cast` exploration.

---

## Day 5 — Connect everything → VERSION 1 🏁 (Boss level 1)

**Goal:** Backend talks to the chain. Simple UI. Full demo. First mock interview.

**Story:** *The shop and the bank vault.* The shop counter (backend) is fast and handles customers. The vault (blockchain) is slow but nobody can rob it. Today we build the door between them.

**Concepts**
- viem: public client (read) vs wallet client (write), ABI, contract address, chain id.
- Environment variables, secrets (never commit a private key).
- End-to-end flow; the full V1 architecture (`ARCHITECTURE.md` §3).

**Build (first 1h45m)**
- YOU write: `chain/client.ts` that reads market state from `BinaryMarket` and calls `resolve` from the backend admin route.
- AI may write: **the whole minimal UI** (`web/`, list markets, place order form, show order book). Learner reads one component and explains the data flow.
- Demo script: create market → two users place matching orders → trade appears → resolve → redeem.

**Cold solve (30 min, inside the Build time — the UI is `[LOW]`, so cut it first if time is short):** the learner writes `addOrder` + `match()` again from an empty file. No AI, no notes. See `TEACHING.md` §18.

**Boss level 1 (last 1h15m)**
1. Learner demos V1 end to end (no teacher help).
2. Learner draws the V1 architecture from memory and explains each box.
3. 25-min mock interview: 1 concept, 1 order-book design question, 1 "what would you improve?".
4. Retro: what was hard, what was fun, update `LEARNER.md` weak topics.

**Done when:** Demo works and the learner passes the architecture explanation. Tick **V1 GATE** in `TODO.md`.

**Cut if behind `[LOW]`:** UI (demo with curl). Never cut the boss interview.

---

# FINAL VERSION (Days 6–15)

## Day 6 — Wallet sign-in + EIP-712 signed orders

**Goal:** Users prove identity and orders with signatures, like real Polymarket.

**Story:** *The wax seal.* A king seals a letter. Anyone can check the seal is real, but only the king can make it. A signed order is a sealed letter: "I, address 0xABC, buy 10 YES at 70¢, nonce 5". The server cannot change it without breaking the seal.

**Concepts**
- Hash, signature, `ecrecover`; personal_sign vs EIP-712 typed data; domain separator (name, version, chainId, verifyingContract).
- Nonce and replay attacks. Expiry.
- Sign-In With Ethereum (SIWE) flow → session/JWT.

**Imagine:** Learner draws the order path: wallet signs → server verifies → book. Ask: "What can an attacker do with an old signed order?"

**Build**
- YOU write: EIP-712 `Order` type; server-side verification with viem `verifyTypedData`; nonce tracking per user; reject expired/replayed orders.
- YOU write: SIWE login route (nonce → sign → verify → session).
- AI may write: the frontend wallet connect button (wagmi).

**Done when:** A forged or replayed order is rejected. The learner explains why chainId is in the domain.

**Interview:** "How does a signature prove ownership without revealing the private key?" · "What is a replay attack and three ways to stop it?"

**Cut if behind `[LOW]`:** SIWE (keep only signed orders).

---

## Day 7 — Conditional tokens (ERC-1155): split, merge, redeem

**Goal:** Replace the V1 position mapping with real outcome tokens.

**Story:** *Cutting a coin.* You give the machine ₹1. It gives you two half-coupons: a YES coupon and a NO coupon. Together they are always worth ₹1, so you can glue them back (merge). After the result, the winning coupon becomes ₹1 and the losing one becomes paper.

**Concepts**
- ERC-20 vs ERC-1155; token id = (market, outcome); approvals.
- Collateral invariant: `total USDC locked == total YES supply == total NO supply` (before resolution).
- Why split/merge makes complementary matching possible.

**Imagine:** Learner writes the invariant in their own words, then lists every function that could break it.

**Build**
- YOU write: `MockUSDC.sol` (ERC-20, use OpenZeppelin), `ConditionalTokens.sol` with `split`, `merge`, `reportPayout` (only oracle address), `redeem`.
- YOU write: tests for each function + one test that checks the invariant after many actions.
- AI may write: OpenZeppelin import setup, deploy script updates.

**Done when:** Tests green; the learner can say the invariant without notes.

**Interview:** "ERC-20 vs ERC-721 vs ERC-1155?" · "Why are YES + NO always worth $1 before resolution?"

**Cut if behind `[LOW]`:** multi-outcome markets (only binary).

---

## Day 8 — The exchange contract: settle matched orders on-chain

**Goal:** Matched trades from the off-chain engine settle on-chain with user signatures.

**Story:** *The notary.* Two people sign a deal at home (off-chain). The notary (Exchange contract) checks both signatures and swaps the goods in one go. The broker (operator) brings the papers but cannot change them.

**Concepts**
- Hybrid exchange: off-chain match, on-chain settle. Why not match on-chain?
- `fillOrder` / `matchOrders`; three match types (normal, mint, merge — `ARCHITECTURE.md` §7).
- Operator / relayer role; order status on-chain (filled amount, cancelled); atomicity.

**Imagine:** Learner traces one trade from "user clicks buy" to "token in wallet" through every box.

**Build**
- YOU write: `CTFExchange.sol` with signature check (EIP-712 same as Day 6), nonce/filled tracking, `matchOrders` for the normal swap case; then the mint case.
- YOU write: backend `relayer.ts` that sends matched trades to the contract and stores `txHash`.
- YOU write: tests: valid match, bad signature, overfill, cancelled order.
- AI may write: ABI export script.

**Done when:** One trade from the engine appears on the local chain, and the token balances are correct.

**Interview:** "Why does Polymarket match off-chain but settle on-chain? What do users trust and not trust?" · "What happens if the relayer goes down?"

**Cut if behind `[LOW]`:** merge match type.

---

## Day 9 — The oracle: who decides the truth?

**Goal:** Replace the admin `resolve` with a mini optimistic oracle.

**Story:** *The referee with a deposit.* Anyone can shout "YES won!", but they must put ₹1000 on the table. For 2 hours anybody can say "That is wrong!" and also put ₹1000. If nobody objects, the shouter gets the deposit back and the answer is final. If somebody objects, a jury decides, and the liar loses their deposit.

**Concepts**
- Oracle problem; trusted vs optimistic oracles; bond, liveness/challenge window, dispute, escalation.
- Game theory: why honest behavior pays. Attack: bribe the oracle; cost vs reward.
- How UMA does it (DVM vote). Time in contracts: `block.timestamp`, `vm.warp` in tests.

**Imagine:** Learner draws the state machine: `NONE → PROPOSED → (DISPUTED → SETTLED) | SETTLED`.

**Build**
- YOU write: `OptimisticOracle.sol`: `propose(marketId, answer)` with bond, `dispute`, `settle` after window, admin as the "jury" for disputes (simplification); it calls `reportPayout` on ConditionalTokens.
- YOU write: tests with `vm.warp`: settle too early fails; dispute flow; bond paid to the right person.

**Done when:** A market resolves through the oracle; tests cover all state transitions.

**Interview:** "Design a system to decide the result of real-world events in a trustless way." · "What is a state machine? Draw one for an order."

**Cut if behind `[LOW]`:** bond rewards math (just return bonds).

---

## Day 10 — Real-time: WebSockets + chain indexer

**Goal:** Live order book updates. Backend learns chain events automatically.

**Story:** *The radio vs. the phone call.* Polling is calling the shop every second: "Any new price?" A WebSocket is a radio: the shop announces each new price to all listeners. The **indexer** is a clerk who reads the village notebook every minute and copies new lines into our fast ledger.

**Concepts**
- Polling vs long polling vs WebSocket vs SSE; pub/sub; channels per market.
- Events and logs on-chain; block confirmations; reorgs (short).
- Keeping DB and chain in sync; "last processed block" checkpoint.

**Imagine:** Learner draws who talks to whom and in which direction. Ask: "What if the indexer crashes at block 100 and restarts?"

**Build**
- YOU write: WebSocket server; broadcast `book` and `trade` messages per market.
- YOU write: `indexer.ts` that watches contract events (viem `watchContractEvent` or polling `getLogs`) and updates DB, with a saved checkpoint.
- AI may write: the frontend live order-book component.

**Cold solve (30 min, replaces the AI UI work):** one Solidity function + its test (`split` or `redeem`) from an empty file. No AI, no notes.

**Done when:** Two browser tabs see the same trade at once. Restarting the indexer does not double-count events.

**Interview:** "Design a live price feed for 1 million users." · "How do you make the indexer safe to restart?" (idempotency preview)

**Cut if behind `[LOW]`:** reorg handling (just wait N confirmations).

---

## Day 11 — Security: think like an attacker

**Goal:** Find and fix bugs before an attacker does. Learn fuzz and invariant testing.

**Story:** *The bank robber's checklist.* Today the learner is the robber. For each contract they ask: "How can I take money I do not own?"

**Concepts**
- Reentrancy (The DAO story), checks-effects-interactions, `ReentrancyGuard`.
- Access control; signature replay (cross-chain, cross-contract); front-running / MEV; rounding; unchecked return values.
- Fuzz testing; invariant testing in Foundry; backend: SQL injection, input validation, rate limiting, secret handling.

**Imagine:** Learner writes an "attack list" for each contract before reading any checklist. Then compare with `ARCHITECTURE.md` §8.

**Build**
- YOU write: one deliberately vulnerable function + an attack contract that drains it; then fix it.
- YOU write: fuzz tests for `split`/`merge`; invariant test "collateral == supply".
- YOU write: rate limiting + input checks on API routes.

**Done when:** Attack works on the bad version and fails on the fixed version. Invariant test runs 1000+ runs green.

**Interview:** "Explain reentrancy and how to prevent it." · "What is front-running? Does our design have it?" · "Audit this 15-line contract." (teacher gives one)

**Cut if behind `[LOW]`:** backend rate limiting.

---

## Day 12 — AMM vs order book: two ways to make a price

**Goal:** Understand and build an automated market maker. Compare it with the CLOB.

**Story:** *The robot shopkeeper.* In a new village nobody wants to sell. A robot shopkeeper always sells and buys, and moves its price after each sale using a formula. The more YES people buy, the more expensive YES becomes.

**Concepts**
- Liquidity problem for new markets; market maker.
- CPMM (x·y = k) and LMSR (Hanson): cost function, price = derivative, liquidity parameter `b`, max loss of the market maker.
- Trade-offs: CLOB (needs traders, tight spreads) vs AMM (always available, slippage).

**Imagine:** Learner simulates 5 trades on paper with x·y=k and sees the price move.

**Build**
- YOU write: an LMSR or CPMM pricing module in TypeScript (`priceOf`, `costToBuy(shares)`), with tests.
- YOU write: an "AMM mode" route that quotes a price for a new market.
- AI may write: a small chart of price vs shares bought `[LOW]`.

**Done when:** Learner explains slippage with a number from their own code.

**Interview:** "Design a market for a question nobody has traded yet." · "Order book vs AMM: when do you pick which?"

**Cut if behind `[LOW]`:** on-chain AMM (keep it in TypeScript).

---

## Day 13 — Scaling, reliability, and testnet deploy

**Goal:** Make the system survive crashes and growth. Deploy contracts to Polygon Amoy.

**Story:** *The busy railway station.* One ticket window works for 10 people. For 10 000 people you need queues, many windows, and a rule that one ticket is never sold twice even if the printer jams.

**Concepts**
- Single-threaded matching per market (why order matters); sharding by market.
- Queues (BullMQ/Redis) between engine and relayer; retries; **idempotency keys**; at-least-once vs exactly-once.
- Off-chain vs on-chain consistency: what if the DB says "filled" but the tx failed? Reconciliation job.
- Caching; horizontal scaling of API servers; observability (logs, metrics).
- Testnet: faucet, RPC provider, deploy script, verify contract on explorer.

**Imagine:** Learner draws the system for 100× traffic and marks every single point of failure in red.

**Build**
- YOU write: settlement queue with retry + idempotency key per trade; reconciliation script that compares DB trades with chain events.
- YOU write: deploy all contracts to Polygon Amoy with a Foundry script; update backend config.
- AI may write: Redis/Docker setup, logger setup.

**Done when:** Kill the relayer mid-trade, restart it, and no trade is lost or doubled. Contracts are live on Amoy.

**Interview:** "Design Polymarket for 1 million users — where are the bottlenecks?" · "What is idempotency? Give an example from our project."

**Cut if behind `[LOW]`:** Redis (use an in-DB job table), contract verification on explorer.

---

## Day 14 — Polish, end-to-end test, portfolio

**Goal:** Make the project demo-ready and interview-ready.

**Story:** *The shop opening day.* The machines work. Now clean the windows, write the sign, and practice what you say to customers.

**Build**
- YOU write: one end-to-end test script: create market → signed orders → match → settle on chain → oracle resolve → redeem.
- YOU write: `README.md` for the project: problem, architecture diagram, trade-offs, how to run, what you learned. (The learner writes the words; AI may fix grammar.)
- AI may write: UI polish, loading states, styling `[LOW]`; frontend connect to testnet.
- Record a 3-minute demo video or GIF `[LOW]`.

**Interview:** "Walk me through your project in 2 minutes." (practice 3 times; teacher times it) · STAR story: "Tell me about a hard bug you fixed."

**Done when:** A stranger can run the project from the README. The 2-minute pitch is smooth.

---

## Day 15 — FINAL VERSION 🏆 (Boss level 2)

**Goal:** Prove mastery. Plan the future.

1. **Full demo (30 min):** Learner runs the full flow on testnet without help.
2. **Whiteboard from memory (20 min):** Draw the final architecture; explain each box and each arrow.
3. **Mock system-design interview (45 min):** "Design Polymarket." Teacher acts as a strict interviewer (see `INTERVIEW.md` → Final boss rubric).
4. **Mock coding interview (30 min):** One order-book / heap / hash map problem.
5. **Code review of own code (25 min):** Learner finds 3 things to improve.
6. **Retro + roadmap (30 min):** What next (multi-outcome markets, negative risk, mainnet audit, Rust/Go matching engine, MEV protection). Update `LEARNER.md` with the final scores.

**Done when:** All five parts complete. Tick **FINAL GATE** in `TODO.md`. Celebrate. 🎉

---

## If the learner is behind schedule

1. Cut `[LOW]` items first (move them to the "Deferred" list in `TODO.md`).
2. Never cut: recall, the matching engine, signatures, conditional tokens, the exchange contract, the oracle, the boss interviews.
3. If a day takes 2 sessions, compress Day 12 (AMM theory only) and Day 14 (README only).
4. If the learner is ahead: add the "Stretch" items — complementary matching on Day 3, multi-outcome markets, negative-risk markets, a Go/Rust rewrite of the matching engine.
