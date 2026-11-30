# ARCHITECTURE.md — The Project: Build Our Own Polymarket

> Teacher note: This file describes WHAT we build. `PLAN.md` describes WHEN. `TEACHING.md` describes HOW to teach it.
> Show the learner only the part of this file that matches the current day. Do not show the final design on Day 1. Let the learner discover it.

---

## 1. What is Polymarket? (the idea in simple words)

Polymarket is a **prediction market**. People buy and sell shares on a question about the future.

Example question: **"Will it rain in Mumbai on 1 July?"**

- Each question has two outcomes: **YES** and **NO**.
- One YES share pays **$1** if the answer is YES. It pays **$0** if the answer is NO.
- One NO share pays **$1** if the answer is NO.
- So **1 YES + 1 NO = always $1**.
- If YES costs **$0.70**, the crowd thinks the chance of rain is **70%**.

**Price = the crowd's probability.** This is the most important idea of the whole project.

Why it is interesting for engineers:

| Problem | Engineering topic |
|---|---|
| Match buyers and sellers fast | Order book, matching engine, data structures (heaps, queues) |
| Keep money safe without trusting one company | Blockchain, smart contracts |
| Prove that a user really sent an order | Cryptographic signatures (EIP-712) |
| Decide the true answer of the question | Oracle, game theory (bonds and disputes) |
| Show live prices to many users | WebSockets, real-time systems |
| Stay correct when servers crash | Idempotency, queues, consistency |

---

## 2. How the real Polymarket works (the target shape)

Polymarket is a **hybrid** system:

1. **Off-chain order book (CLOB).** A server (the "operator") keeps the order book and matches orders. This is fast (milliseconds) and free.
2. **Signed orders.** A user does not send a blockchain transaction to place an order. The user **signs** an order message with their wallet (EIP-712). The signature proves "I agree to this trade".
3. **On-chain settlement.** When two orders match, the operator sends them to the **Exchange contract** on Polygon. The contract checks both signatures and moves the tokens. Nobody can steal funds, because the contract only does what the users signed.
4. **Conditional Token Framework (CTF).** Outcome shares are tokens (ERC-1155).
   - **Split:** 1 USDC → 1 YES + 1 NO.
   - **Merge:** 1 YES + 1 NO → 1 USDC.
   - **Redeem:** after the result is known, 1 winning token → 1 USDC.
5. **Oracle (UMA Optimistic Oracle).** Someone **proposes** the answer and locks a bond. During a **challenge window**, anyone can **dispute** it. If nobody disputes, the answer becomes final. If somebody disputes, a vote decides.

```
                 ┌──────────────────────────── OFF-CHAIN (fast, free) ─────────────────────────┐
  User wallet    │                                                                              │
  signs order ──►│  API server ──► Order book + Matching engine ──► Matched trades queue        │
                 │       │                                              │                       │
                 │       ▼                                              ▼                       │
                 │   Database (users, orders, trades)          Operator / Relayer               │
                 │       ▲                                              │                       │
                 │   Indexer (reads chain events)                       │                       │
                 └───────┼──────────────────────────────────────────────┼───────────────────────┘
                         │                                              │ sends tx
                 ┌───────┴────────────────────── ON-CHAIN (Polygon) ────▼───────────────────────┐
                 │  Exchange contract ──► Conditional Tokens (ERC-1155 YES/NO) ◄── USDC          │
                 │                                   ▲                                          │
                 │                       Oracle (propose → challenge → resolve)                 │
                 └──────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Version 1 (end of Day 5) — "Mini-Polymarket, local"

Goal: a working system on the learner's own computer. Simple, but every part is real.

```
 Browser (simple UI, AI-made) ──HTTP/JSON──► Backend (Node + TypeScript)
                                                ├── REST API (markets, users, orders)
                                                ├── Matching engine (in memory, our own code)
                                                ├── Database (SQLite via Prisma)
                                                └── viem client ──► Local chain (Anvil)
                                                                       └── BinaryMarket.sol
```

**V1 features**

- Create a market ("Will X happen?").
- Users have a fake balance (in the database).
- Users place **limit orders** to buy YES or NO at a price between $0.01 and $0.99.
- The matching engine matches orders with **price-time priority** and supports **partial fills**.
- A simple smart contract `BinaryMarket.sol` holds deposits, records YES/NO positions, lets an admin resolve, and lets winners redeem.
- The backend reads the contract with viem.

**V1 simplifications (we fix them later)**

| V1 shortcut | Final version fix | Day |
|---|---|---|
| Users log in with a name only | Wallet sign-in + signed orders | 6 |
| Positions are numbers in a mapping | Real ERC-1155 conditional tokens | 7 |
| Trades are only in the database | Exchange contract settles trades on-chain | 8 |
| Admin decides the result | Optimistic oracle with bond and dispute | 9 |
| UI polls the server | WebSocket push + chain indexer | 10 |
| No security review | Fuzz tests, invariant tests, attack review | 11 |
| Only an order book | Compare with an AMM (LMSR / CPMM) | 12 |
| One process, local only | Queue, idempotency, testnet deploy | 13 |

---

## 4. Final version (end of Day 15) — "Real Polymarket shape"

```
 Wallet (MetaMask) ──sign EIP-712 order──► API server ──► Matching engine ──► Settlement queue
        │                                     │                                    │
        │◄──── WebSocket: book + trades ──────┤                                    ▼
        │                                     ▼                              Operator (relayer)
        │                                 Postgres/SQLite ◄── Indexer ◄── chain events
        │                                                                          │
        └──── split / merge / redeem tx ──────────────────────► Polygon Amoy testnet
                                                                 ├── CTFExchange.sol
                                                                 ├── ConditionalTokens.sol (ERC-1155)
                                                                 ├── MockUSDC.sol (ERC-20)
                                                                 └── OptimisticOracle.sol
```

---

## 5. Folder layout (the learner creates it step by step)

```
polymarket/
├── AGENTS.md  CLAUDE.md  GEMINI.md        ← teacher instructions
├── PLAN.md  TODO.md  TEACHING.md          ← course
├── ARCHITECTURE.md  LEARNER.md  INTERVIEW.md
├── notes/                                 ← learner drawings, teach-back notes (optional)
└── app/
    ├── backend/      Node + TypeScript (API, matching engine, indexer, relayer)
    │   ├── src/
    │   │   ├── server.ts
    │   │   ├── routes/          markets.ts, orders.ts, users.ts
    │   │   ├── engine/          orderbook.ts, matcher.ts   (+ tests)
    │   │   ├── chain/           client.ts, indexer.ts, relayer.ts
    │   │   └── auth/            siwe.ts, eip712.ts
    │   └── prisma/schema.prisma
    ├── contracts/    Foundry project
    │   ├── src/         BinaryMarket.sol → ConditionalTokens.sol, CTFExchange.sol, OptimisticOracle.sol, MockUSDC.sol
    │   ├── test/        *.t.sol (unit, fuzz, invariant)
    │   └── script/      Deploy.s.sol
    └── web/          Next.js (AI may generate most of this)
```

---

## 6. Data model (V1, grows later)

```
User      { id, name, walletAddress?, balance (cents), createdAt }
Market    { id, question, description, status: OPEN|CLOSED|RESOLVED, outcome?: YES|NO, closesAt, chainMarketId? }
Order     { id, userId, marketId, side: BUY|SELL, outcome: YES|NO, price (cents 1..99), size, filled, status: OPEN|PARTIAL|FILLED|CANCELLED, createdAt, signature?, nonce? }
Trade     { id, marketId, makerOrderId, takerOrderId, price, size, createdAt, txHash?, settled: bool }
Position  { userId, marketId, outcome, shares }
```

Rules the learner must discover (do not tell them first — ask):

- Why store money as **integer cents** and not floats? (0.1 + 0.2 ≠ 0.3)
- Why does a BUY YES at 70¢ match a BUY NO at 30¢? (Together they pay $1 → mint a new pair. This is the CTF "split" idea.)
- Why do we need `filled` and not only `size`? (Partial fills.)

---

## 7. Order lifecycle (the core story)

```
1. User creates order   → validate (price 1..99, size > 0, enough balance)
2. Lock funds           → balance -= price × size  (reserved)
3. Matching engine      → look at the opposite side of the book
      best price first; if same price, oldest first (price-time priority)
4. Match found?
      yes → create Trade, update both orders (filled), update positions
            partial? → rest of the order stays in the book
      no  → order rests in the book
5. (Final version) Trade goes to settlement queue → relayer → Exchange contract
6. Market resolves      → winners redeem 1 token → $1
```

Three ways two orders can match (a key insight for Day 3 and Day 8):

| Taker | Maker | What happens on-chain (final version) |
|---|---|---|
| BUY YES | SELL YES | Normal swap: YES token moves, USDC moves |
| BUY YES @p | BUY NO @(1−p) | **Mint**: split $1 into YES + NO, each buyer gets one |
| SELL YES @p | SELL NO @(1−p) | **Merge**: YES + NO become $1, each seller gets their part |

---

## 8. Smart contracts (final)

| Contract | Job | Key functions |
|---|---|---|
| `MockUSDC.sol` | Test dollar token (ERC-20) | `mint`, `transfer`, `approve` |
| `ConditionalTokens.sol` | YES/NO tokens (ERC-1155) | `split`, `merge`, `redeem`, `reportPayout` (only oracle) |
| `CTFExchange.sol` | Settle signed orders | `fillOrder`, `matchOrders`, `cancelOrder`, nonce + signature checks |
| `OptimisticOracle.sol` | Decide the answer | `propose(answer)` + bond, `dispute`, `settle` after challenge window |

Security list (Day 11): reentrancy, access control, signature replay (nonce, chainId, contract address in EIP-712 domain), integer rounding, front-running, oracle manipulation.

---

## 9. Main trade-offs (interview material)

| Choice | Option A | Option B | Our choice and why |
|---|---|---|---|
| Matching place | On-chain (slow, expensive, transparent) | Off-chain (fast, free, needs trust) | Hybrid: off-chain match, on-chain settle (users keep custody) |
| Pricing | Order book (CLOB) | AMM (LMSR/CPMM) | CLOB for deep markets; AMM for new markets with no traders (Day 12) |
| Result | Admin decides | Optimistic oracle | Oracle: no single trusted person |
| Real-time | Polling | WebSocket | WebSocket: less load, faster |
| Money type | float | integer (cents / wei) | Integer: no rounding errors |

---

## 10. Tech stack

| Layer | Tool | Why |
|---|---|---|
| Language | TypeScript | One language for backend + frontend; types catch bugs |
| Runtime | Node.js (LTS) | Standard for web backends |
| Web framework | Express or Fastify | Small and easy to read |
| Database | SQLite + Prisma (Postgres later optional) | No install pain on Day 2 |
| Tests (TS) | Vitest | Fast, simple |
| Contracts | Solidity + Foundry (forge, anvil, cast) | Fast tests in Solidity, fuzzing built in |
| Chain client | viem | Modern, typed |
| Testnet | Polygon Amoy | Same chain family as real Polymarket |
| Frontend | Next.js + wagmi (AI-assisted) | Low priority in this course |

---

## 11. References (research used for this design)

- Polymarket docs — prices and order book: https://docs.polymarket.com/concepts/prices-orderbook
- Hybrid CLOB + CTF deep dive: https://dev.to/fatherson/polymarket-architecture-deep-dive-2026-hybrid-clob-ctf-design-every-trading-bot-must-understand-3aka
- How Polymarket works: https://rocknblock.io/blog/how-polymarket-works-the-tech-behind-prediction-markets
- Gnosis Conditional Tokens: https://docs.gnosis.io/conditionaltokens/
- UMA Optimistic Oracle: https://docs.uma.xyz/
- EIP-712 typed data signing: https://eips.ethereum.org/EIPS/eip-712
- Foundry book: https://book.getfoundry.sh/
- LMSR (Hanson): https://mason.gmu.edu/~rhanson/mktscore.pdf
