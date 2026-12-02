# LEARNER.md — The Learner's Profile and Learning Memory

> Teacher: read this file FIRST at every `startteaching`. Update it at every `endsession`.
> Keep entries short (STE style). Newest session log entry goes at the bottom of its section.

---

## Profile

| Field | Value |
|---|---|
| Coding level at start | Basic programming (variables, loops, functions in one language). New to web dev. New to crypto. |
| Stack for this course | TypeScript (Node) + Solidity (Foundry), viem, SQLite/Prisma, Next.js (AI-assisted) |
| Main goals | 1. **Deep understanding** of how a prediction market works. 2. **Get a job / crack interviews.** |
| Interests | Prefers low-level "under the hood" first, then the abstraction (liked node:http before Express). Very curious about networking (bytes, TCP/IP, protocols). |
| Best learning style | **Story + analogy first**, then picture, then code (see `TEACHING.md` §4) |
| Pace note | Day 1: learner said "too many new things at once, I can forget" when given ~10 terms in one message. Max 3–4 new terms per message. Introduce a term only when it is needed. Let the learner write terms in own words. Day 2: learner said "you didn't let me debug it" after I gave 3 problems with big hints at once. When the learner is debugging: say only that a bug exists (or hint step 1), one problem at a time. Wait for `hint`. **Day 2 (2026-11-15): learner said "too many questions, I get bored and leave… I don't feel fun." → MOVE FASTER: recall max 2–3 quick questions, no follow-up chains, at most 1 question per message, get to coding within ~5 min, short messages, more building, less talk.** **2026-12-01: learner said "no big paragraphs — small small paragraphs, easy English." → 1–2 short lines per paragraph, bullets, very simple words.** |
| Work blocks (2026-12-02) | Learner works in **1-hour timer blocks** and says when each hour ends. Plan each block with a clear goal. Learner is frustrated by re-asking old things: read the session log, do NOT ask what was done before. Goal: finish a full course day per sitting. |
| Language | Teach in ASD-STE100 Simplified Technical English |
| Time | 3 hours per day, 15 days (45 hours). V1 at Day 5, Final at Day 15. |
| Start date | 2026-11-10 |
| Machine / OS | macOS · Node.js installed · Git installed · Editor: Zed |
| GitHub repo | https://github.com/ekanshvcpkg/hexabytes (private, project name "HEXABYTES", created 2026-11-30) |

---

## Baseline (Day 0 answers — fill in the first session)

1. Website flow: Browser asks the server for data (HTML/JS/CSS, data); new data is pulled when the user acts. Knows client→server request idea. No DNS/HTTP/status-code words yet.
2. Database: Place to store data (name, age) in tables or other formats; knows MySQL, MongoDB. Good basic idea.
3. Blockchain: "Chain of ledgers, not central; to hack you must edit all blocks." Has the decentralization + tamper-resistance idea. Missing: signatures, consensus, who adds blocks.
4. Largest number function: Correct JS loop (start with array[0], compare, keep larger). Small points: loop can start at i=1; empty array returns undefined (no edge-case check).
5. YES at 70¢: "The cost you pay to take YES." Correct as price; did NOT yet link price to probability (70% chance) or to the $1 payout.

---

## Interview score trend

| Day | Question | Score (0–4) | Tip given |
|---|---|---|---|
| 1 | Why is YES + NO always $1? What does YES at $0.25 mean? | 2 | Say "because…" and give the reason (exactly one outcome wins). Use one unit only (cents). |

Average V1 boss: —  ·  Average final boss: —

---

## Weak topics (review these more)

| Topic | Since | Notes |
|---|---|---|
| Explaining the "why" (says "principal amount" instead of "exactly one outcome pays $1") | Day 1 | Interview + teach-back |
| Payout vs price vs profit (mixed them in the YES+NO=₹90 exercise) | Day 1 | Payout is fixed by rules; price is what you pay; profit = payout − price |
| Code placement / braces (put 404 inside the if, listen inside handler) | Day 1 | Fixed with a skeleton (hint step 5) |
| "Price low = don't buy" (Delhi snow 3¢) | Day 1 | Must compare own belief with the price |

## Strong topics

- Price = probability (got it fast with Ramu's 10-year table)
- Asks "why" about every tool (Express vs node:http, curl vs Postman, TS vs JS, JSON.stringify) — strong curiosity
- Uses TypeScript ideas on own initiative (template strings, interface Market)

---

## Review queue (spaced repetition)

> Format: `- [due: Day N] question  (from Day M, step 1/2/3, last confidence C)`
> Spacing: step 1 = next session → step 2 = +3 days → step 3 = +7 days → step 4 = "after the course" (weekly list). Wrong answer → back to step 1.
> At recall, ask every item with due ≤ current day (max 5; oldest first). Start with the last muddiest point.
> Questions must make the learner produce an answer (explain, draw, code), not choose.

- [due: Day 2] Explain AI rule 5 in your own words: why does "judging AI output" make you valuable at a job?  (from Day 1, step 1, not answered yet)
- [due: Day 2] Why is YES + NO always worth $1? Start with "because…".  (from Day 1, step 1, last score 2/4)
- [due: Day 2] The server is switched off. What does the browser show, and why not a 500?  (from Day 1, step 1, wrong first → corrected)
- [due: Day 2] Why do we need `return` after `res.end(...)` inside an `if`? What breaks without it?  (from Day 1, step 1)
- [due: Day 2] YES = 70¢, NO = 20¢. What does a smart trader do, and what happens to the prices?  (from Day 1, step 1)
- [due: Day 4] What does `JSON.stringify` do, and why can't we send a JS object directly?  (from Day 1, step 1)

---

## Confidence log (calibration)

> Format: `Day · question · confidence 1–5 · correct? (✔/✘)` — highlight "✘ with 4–5" (hypercorrection moments).

- (Day 1: confidence ratings not collected — no recall block on first day. Start at Day 2 recall.)
- Day 2 (2026-11-30, after 14-day break) · YES+NO=$1 · no conf · partial (had 100% idea, missed "exactly one outcome pays $1")
- Day 2 (2026-11-30) · server off → curl? not 500? · no conf · ✔ (fixed Day 1 mistake; said "request" for "response")
- Day 2 (2026-11-30) · why `return` after 404 send · no conf · ✔ (one request = one response; headers error)
- Note: learner skips confidence numbers. Do not push; ask once lightly.

---

## Cold solves (no AI, no notes, empty file)

| Day | Task | Time | Result (pass / partial / fail) | Notes |
|---|---|---|---|---|
| 5 | Order book `addOrder` + `match()` | 30 min | | |
| 10 | One Solidity function + test (`split` or `redeem`) | 30 min | | |
| 15 | Final coding interview | 30 min | | |

---

## Muddiest points (least clear part of each session)

- Day 1: "I get the overall idea of APIs and routes, but only base level. I want to go deeper." (Also: how JSON travels as bytes on the network; what other protocols exist.)

## My questions (learner's own curiosity — answer them in later sessions)

- Day 1: How does data really travel on the network? Bytes in undersea cables → how does the server turn them back into a request? (networking: TCP/IP layers) — give a short answer at Day 2; deeper in Day 10 (real-time).
- Day 1: What other protocols can carry data besides HTTP? (WebSocket on Day 10)

---

## Glossary (the learner's own words)

> Add each new term. The learner writes the meaning in their own words; the teacher fixes errors.

| Term | Meaning (learner's words) | Day |
|---|---|---|
| prediction market | People buy YES/NO shares on a question about the future | 1 |
| price = probability | YES at 70¢ → crowd thinks 70% chance | 1 |
| arbitrage | Free profit from a price mistake (YES+NO ≠ $1); traders fix it | 1 |
| client / server | Browser asks / program answers (customer / kitchen) | 1 |
| request / response | The ask / the answer (order / plate) | 1 |
| GET / POST | Give me data / save this new thing | 1 |
| status code | 200 OK, 404 not found, 500 server broke; 4xx client mistake, 5xx server mistake | 1 |
| header | Label on the parcel (status, content-type); body = the thing inside | 1 |
| port / listen / handler | Door number / wait at the door / function that runs per request | 1 |
| JSON.stringify | Object → JSON text, because the network carries only bytes | 1 |
| interface | A type that says which fields an object must have | 1 |
| single source of truth | Store a value once, calculate the rest (no = 100 - yes) | 1 |

---

## Wins 🎉

- Day 1: Found "price = probability" alone with Ramu's 10-year table.
- Day 1: Built a TypeScript HTTP server from zero with GET /health, GET /markets, and 404 — tested with curl.
- Day 1: Used an `interface Market` on own initiative.

---

## Bug diary (future interview stories)

> Format: Day · What broke · Why · How I found it · What I learned

- Day 1 · `hello.txt` was created in `app/` not `app/backend/` · ran `touch` in the wrong folder · teacher listed the folders · always run `pwd` before making a file.
- Day 1 · Editor auto-added unused imports (`node:stream/consumers`, `node:console`) · Zed auto-import when typing `json`/`error` · code review · read every line a tool adds.
- Day 1 · `/markets` returned `{"status":"OK"}` but "it works" · copied the /health body · checked the response body, not only the 200 · "it runs" ≠ "it is correct".
- Day 2 · `GET /markets/:id` sent 404, then kept running and called `res.send` again · no `return` after the 404 · added a console.log after the if and saw it print · after you send a response, `return`. One request = one response.

---

## Attendance and pace (learner asked to track this — "am I slacking off or not")

> One row per calendar date. Planned pace = 1 course day per date, 3 h. Be honest and kind.

| Date | Course day | Time | What was done | Pace |
|---|---|---|---|---|
| 2026-11-10 | Day 1 (start) | ~10 min | Welcome, setup questions, baseline | Start |
| 2026-11-11 | Day 1 | ~3 h | Stories (market, restaurant), drawing, terminal, TS setup, HTTP server (GET /health, GET /markets), interview 2/4, teach-back + notes | ✅ On track. 1 small carry-over (AI rule 5) + POST /markets moved to Day 2 (allowed) |
| 2026-11-12 | — | 0 | No session | ⚠️ 1 day behind plan |
| 2026-11-13 | Day 2 | short | Recall, AI rule 5 ✔, started POST /markets (body read with req.on) | Catching up |
| 2026-11-14 | — | 0 | No session | ⚠️ ~2 days behind plan |
| 2026-11-15 | Day 2 | ~3 h | POST /markets ✔, Express + GET /markets/:id (return bug fixed), bank ledger ✔, cents ✔, User/Market tables on paper ✔ | Catching up |
| 2026-11-16 → 11-29 | — | 0 | No sessions (14 days) — learner had exams | ⚠️ Long break (good reason). Course needs ~13 more sessions |
| 2026-11-30 | Day 2 | ~3 h | Recap, REST design, Git + GitHub first push | Restart |
| 2026-12-01 | Day 2 | ~2–3 h | Prisma schema review, migration, db.ts, started POST /users | Day 2 nearly done (~10 days behind plan) |
| 2026-12-02 | Day 2 | 2 h planned | Finish users/markets routes + validation | (in progress) |


> Format:
> ```
> ### Day N · Session date · duration
> Done: …
> Hint steps needed (core items): …
> Struggled with: …
> Muddiest point: …
> Mood/energy: …
> Next: …
> ```

### Day 1 · 2026-11-10 → 2026-11-11 · ~3h
Done: baseline; 15-day map; village betting board (price = probability, YES+NO=$1, arbitrage); restaurant (client/server, request/response, GET/POST, status codes); system drawing (browser→server→DB, server-off case); terminal basics; Node+TS setup (`src/main.ts`, tsconfig by teacher); node:http server with GET /health, GET /markets, 404 on port 3001; interview drill 2/4.
Hint steps needed (core items): server route structure → step 5 (skeleton) for placing 404 and listen; GET /markets → step 1–2 (pointed at wrong body). Wrote interface + markets route alone.
Struggled with: payout vs price vs profit; "who sends 500 when server is off"; code placement inside/outside braces; too many new terms in one message (learner said so — see Pace note).
Muddiest point: wants deeper understanding of APIs/routes; how JSON travels as bytes.
Mood/energy: curious, asks many good "why" questions; a bit impatient with exercises that feel pointless (hello.txt, rule 5) — explain the "why" of each exercise up front.
Not done: AI rule 5 teach-back (asked 3×, skipped); POST /markets (moved to Day 2, allowed). Teach-back saved to notes/day01.md + drawing notes/day01-system.png ✔.
Next: Day 2 recall → rule 5 → POST /markets (feel the pain of reading a body in node:http) → switch to Express → bank ledger story → Git setup.

### Day 2 · 2026-11-13, 11-15, 11-30 · RECONSTRUCTED (chat lost, no log written then)
Done (from TODO + attendance): AI rule 5 ✔; POST /markets with req.on body (201, 400) ✔; Express + GET /markets/:id (return bug) ✔; bank ledger story ✔; cents ✔; User/Market tables on paper ✔; REST route design ✔; Git config, git init, .gitignore, first commit ✔; GitHub repo "hexabytes" (private), manual way: `git remote add` + `git push -u` ✔ (learned -u = upstream).
Unknown: exact teacher instructions at the end of 11-30 (learner says teacher told them to push). Ask the learner if something is missing.
At home (11-30 → 12-01, alone): installed Prisma 7 + better-sqlite3 adapter + dotenv; `prisma init` (it also added AI skill folders .agents/.claude/.windsurf); wrote schema.prisma (User, Market, 3 enums). Not migrated yet.

### Day 2 · 2026-12-01 · (in progress)
Teacher reviewed home work: rename `prisma7.config.ts` → `prisma.config.ts`; gitignore AI skill folders + `*.db`; schema praised; question asked: what does `payOutStatus` add over `status` + `outcome`, and which status after the answer is known? Learner was upset: teacher did not remember last session → added `today is done` trigger + mandatory chat summary to AGENTS.md §3/§6.
Next: answer the schema question → `npx prisma migrate dev --name init` → routes POST /users, GET /users/:id.
End state (reconstructed 2026-12-02 from code + TODO; no end log was written): migration `init` ran → `dev.db` ✔. Teacher wrote `src/db.ts` (adapter + PrismaClient). Learner started `POST /users` with `prisma.user.create` + try/catch; an empty `if ()` in the catch (was handling "duplicate mail/userName"). Status 202 used. Schema question about `payOutStatus` — answer not recorded. Not committed yet.
