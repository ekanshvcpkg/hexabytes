# INTERVIEW.md — Question Bank and Scoring Rubric

> Teacher: use 1 concept question + 1 design or coding question per daily drill. Pick questions the learner has not answered yet. Mark used questions with ✔ and the score, for example `✔ 3/4 (Day 3)`. Mix in 1 old question from a past day when possible.
> The learner must **think aloud**. Use the answer frames in `TEACHING.md` §8.

---

## Scoring rubric (0–4)

| Score | Meaning | Signs |
|---|---|---|
| 0 | No answer | Silence, or a guess with no reason |
| 1 | Partial | Knows some words; cannot explain how or why |
| 2 | Correct basic | Correct idea, simple words, misses edge cases or trade-offs |
| 3 | Strong | Correct, clear, gives an example, names one trade-off or edge case |
| 4 | Excellent (hire signal) | Structured, clear, trade-offs, edge cases, links to real systems or their own project |

After scoring, give the learner **one** specific tip. Example: "Next time, say the trade-off before the interviewer asks."

---

## Day 0 — Baseline (first session only; do not score hard)

1. What happens when you open a website? Say anything you know.
2. What is a database?
3. What do you think "blockchain" means?
4. Write a function that returns the largest number in a list. (any language)
5. If a YES share costs 70¢, what do you think it means?

Write the answers in `LEARNER.md` → "Baseline". Compare on Day 15.

---

## Day 1 — Web + prediction markets
- **Concept:** What happens when you type a URL in a browser and press Enter? (short version: DNS, TCP, HTTP request, response, render)
- **Concept:** Why is YES + NO always worth $1? What does a YES price of 0.25 mean? ✔ 2/4 (Day 1)
- **Concept:** GET vs POST — when do you use each?
- **Coding:** Write a function that checks if a price is valid (integer cents, 1..99).

## Day 2 — REST + database
- **Design:** Design the REST API for a todo app. (resources, routes, status codes)
- **Concept:** Why store money as integer cents and not as floats? Show an example.
- **Concept:** What is a primary key? What is a foreign key?
- **Concept:** What do status codes 200, 201, 400, 401, 404, 500 mean?
- **Coding:** Given a list of users with balances, return the top 3 by balance.

## Day 3 — Order book ⭐
- **Design:** Design the data structure for an order book. Give the Big-O of add, cancel, match.
- **Concept:** What is price-time priority? Why is it fair?
- **Concept:** What is a partial fill? Give an example with numbers.
- **Coding:** Implement a min-heap `push` and `pop`. (or: "Kth largest element in a stream")
- **Coding:** "Merge K sorted lists" — link it to price levels.
- **Follow-up:** How do you cancel an order in O(1) or O(log n)?

## Day 4 — Blockchain + Solidity
- **Concept:** Explain a smart contract to a 10-year-old.
- **Concept:** What is gas? Why does it exist? Who gets it?
- **Concept:** Private key vs public key vs address.
- **Concept:** What does `require` do? What happens to state if it fails?
- **Design:** Who should be allowed to call `resolve`? What are the risks of each choice?

## Day 5 — V1 Boss interview (25 min)
1. (5 min) "Walk me through your V1 architecture." — draw it.
2. (12 min) "Design the matching engine for a prediction market." Probe: data structures, priority, partial fills, concurrency (two orders at once).
3. (5 min) "What are the three biggest weaknesses of your V1?" (Good answer: trust in server, admin resolves, no signatures.)
4. (3 min) Learner asks the interviewer one question. (Teach: always have a question.)

---

## Day 6 — Signatures
- **Concept:** How does a signature prove ownership without showing the private key?
- **Concept:** What is a replay attack? Give three ways to stop it. (nonce, expiry, domain with chainId + contract)
- **Concept:** What does EIP-712 add over a normal message signature?
- **Design:** Design a "login with wallet" flow. Where can it break?

## Day 7 — Conditional tokens
- **Concept:** ERC-20 vs ERC-721 vs ERC-1155 — when do you use each?
- **Concept:** Explain split, merge and redeem with a coin story.
- **Concept:** What is an invariant? Give the invariant of the conditional token contract.
- **Coding:** Write a function that checks the invariant from a list of actions (split/merge/redeem).

## Day 8 — Exchange
- **Design:** Why does Polymarket match off-chain but settle on-chain? What do users trust, and what do they not need to trust?
- **Concept:** Explain the three match types (normal, mint, merge).
- **Concept:** What happens if the relayer goes down? Can it steal funds? Can it censor orders?
- **Design:** How do you stop the same order from being filled twice?

## Day 9 — Oracle
- **Design:** Design a trustless way to decide the result of a real-world event.
- **Concept:** Why does the proposer put up a bond? What size should it be?
- **Concept:** Draw a state machine for an order (OPEN, PARTIAL, FILLED, CANCELLED).
- **Concept:** How could someone attack an optimistic oracle? How does the design defend?

## Day 10 — Real-time
- **Design:** Design a live price feed for 1 million users.
- **Concept:** Polling vs long polling vs WebSocket vs SSE.
- **Concept:** How do you make an indexer safe to restart?
- **Concept:** What is a blockchain reorg? Why do we wait for confirmations?

## Day 11 — Security
- **Concept:** Explain reentrancy and three ways to prevent it.
- **Concept:** What is front-running / MEV? Is our design affected? Where?
- **Mini audit (teacher gives this code, learner finds the bugs):**
  ```solidity
  contract Vault {
      mapping(address => uint) public balance;
      function deposit() external payable { balance[msg.sender] += msg.value; }
      function withdraw() external {
          (bool ok, ) = msg.sender.call{value: balance[msg.sender]}("");
          balance[msg.sender] = 0;
      }
      function setOwner(address o) external { owner = o; }
      address public owner;
  }
  ```
  (Bugs: reentrancy — state update after call; unchecked `ok`; anyone can call `setOwner`.)
- **Concept:** What is fuzz testing? What is invariant testing? Which bug types does each find?

## Day 12 — AMM
- **Design:** Design a market for a question nobody has traded yet.
- **Concept:** Order book vs AMM — when do you pick each?
- **Concept:** What is slippage? Give a number from your own code.
- **Concept:** In LMSR, what does the parameter `b` control? What is the market maker's maximum loss?

## Day 13 — Scaling
- **Design:** Design Polymarket for 1 million users. Where are the bottlenecks?
- **Concept:** What is idempotency? Give an example from our project.
- **Concept:** At-least-once vs exactly-once delivery. Which can we really get?
- **Design:** The DB says "trade filled" but the chain transaction failed. What do you do?
- **Concept:** Why is the matching engine single-threaded per market? How do you scale it?

## Day 14 — Pitch + behavior
- **Pitch:** "Walk me through your project in 2 minutes." (problem → architecture → hardest part → what you learned)
- **STAR:** "Tell me about a hard bug you fixed." (use the bug diary)
- **STAR:** "Tell me about a time you learned something new very fast."
- **Concept:** "What would you do differently if you started again?"

---

## Git & GitHub questions (mix into any day after the skill is taught)
- **Concept:** What is the difference between Git and GitHub? (after Day 2)
- **Concept:** What is the difference between `git add`, `git commit` and `git push`? (after Day 2)
- **Concept:** Why do teams use branches and pull requests? (after Day 7)
- **Concept:** `git revert` vs `git reset` — which is safe on shared work and why? (after Day 8)
- **Scenario:** You pushed an API key to GitHub by mistake. What do you do, in order? (rotate/revoke the key first, then remove it, then clean history if needed — after Day 4)
- **Scenario:** You get a merge conflict. Walk me through how you fix it. (after Day 9)
- **Concept:** What is CI? What does your CI check? (after Day 13)

---

## Day 15 — Final boss: system design "Design Polymarket" (45 min)

Interviewer script (teacher follows this, does not help more than a real interviewer):

| Time | Phase | What the learner must do | Strong answer includes |
|---|---|---|---|
| 0–5 | Requirements | Ask questions; list functional + non-functional needs | Binary markets, place/cancel orders, live prices, resolution, custody; latency, correctness, trust |
| 5–10 | API + data model | Main endpoints, main tables | Signed orders, Order/Trade/Market/Position, integer amounts |
| 10–20 | High-level design | Draw the boxes | Off-chain CLOB, signed orders, relayer, exchange contract, CTF, oracle, indexer, WebSocket |
| 20–35 | Deep dive (interviewer picks one) | Matching engine OR settlement OR oracle | Price-time priority, data structures; idempotent settlement, reconciliation; bonds, disputes |
| 35–42 | Scale + failure | Bottlenecks and failure modes | Shard by market, queues, retries, replay protection, relayer down, chain congestion |
| 42–45 | Wrap-up | Summarize trade-offs | Hybrid trust model, CLOB vs AMM, optimistic oracle risks |

Score each phase 0–4. Average ≥ 3 passes the FINAL GATE.

## Day 15 — Final coding interview (30 min)

Pick one:
1. Implement `OrderBook` with `add`, `cancel`, `match` from scratch (no notes) — the strongest test.
2. "Design a stock price ticker that returns the max price in the last K updates." (deque/heap)
3. "Given a stream of orders, output trades with price-time priority." (heap + queue)

Score with the coding frame: clarify → examples → approach → code → test → complexity.
