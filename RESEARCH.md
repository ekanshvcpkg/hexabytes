# RESEARCH.md — Is Our Teaching Method the Best? (Evidence Audit)

> Date: 2026-11-10 · Scope: the teaching method in `TEACHING.md` and `AGENTS.md`, for one adult novice who learns web dev + crypto in 15 × 3h sessions with an AI tutor.
> Method: each part of the method was checked against learning-science research (meta-analyses and controlled studies first). Then gaps were fixed in `TEACHING.md`, `AGENTS.md`, `PLAN.md`, `TODO.md` and `LEARNER.md`.
> AI disclosure: an AI assistant did this research and these changes. It used web search and did not read the full papers. Where a claim depends on one study, this file says so.

---

## 1. Short answer

**The first version was good, but not the best.** About 70% of it already matched strong research: recall without notes, spaced review, stories with a "where the story breaks" step, the hint ladder, teach-back, and "the AI does not write core code". But it had **six gaps**. Research says these gaps matter for a **novice programmer**:

| # | Gap in version 1 | Why it matters | Fix (where) |
|---|---|---|---|
| 1 | **"Try first" for everything** | Trying first helps with *concepts* (productive failure). Novices learn *new syntax and procedures* better from worked examples. Struggling with syntax wastes time and effort. | Knowledge-type rule: try first for design ideas, example first for syntax (`TEACHING.md` §4.1) |
| 2 | **Writing code before reading it** | Novices must trace and read code before they write it. PRIMM and Parsons problems help with this. | PRIMM build cycle + Parsons problems (§5.5) |
| 3 | **No structure inside the build** | An 85-minute open block is too much for working memory. Subgoal labels and self-explanation questions have good evidence. | 2 × 40-min cycles, subgoal labels, self-explanation questions (§3, §5.5) |
| 4 | **No proof of independence** | The goal is "build it **alone**". Help can hide weak skills. Unguarded AI help raised practice scores but lowered later test scores. | Cold solves on Day 5, 10, 15 with no AI (§18), and AI-use rules (§20) |
| 5 | **Interview practice under full pressure too early** | Being watched lowers performance through stress. Skill must come before pressure. | Pressure ladder (§8.1) |
| 6 | **Weak memory and metacognition tools** | Confidence ratings (hypercorrection), pre-questions (pretesting), better spacing gaps, "muddiest point". | §10, §10.1, §17, §19 |

---

## 2. What the research says (findings)

### Finding 1 — Practice testing and spacing are the strongest general methods
A large review of 10 study techniques rated **practice testing** and **distributed practice** as the only "high utility" ones. Re-reading, highlighting and summarizing were rated low [1]. For spacing, the best gap depends on how long you want to remember: about 20% of the retention time for a few weeks [2]. The learner needs the knowledge for interviews 1–2 months later, so review gaps of 3–7 days are better than gaps of 1–2 days.
**Status:** Kept recall. **Changed** spacing from +2/+5 days to +3/+7 days plus a weekly review after the course. Added "produce, do not choose" for review questions.

### Finding 2 — Try first or teach first depends on the knowledge type
A meta-analysis of 53 studies found that **problem solving before instruction** gives better conceptual understanding than instruction first (g ≈ 0.36; up to 0.58 when designed well) [3]. But the same analysis found the opposite for some learner groups and for domain-general skills [3]. Cognitive load research shows that **novices** learn new procedures better from worked examples, and that guidance should **fade** as skill grows (expertise reversal, fading) [4].
**Status:** **Changed.** Version 1 said "the learner tries first" for all build work. Now: try first for design and concepts; worked example first, then fading, for syntax and tools (§4.1). The hint ladder now jumps faster when the problem is only syntax.

### Finding 3 — Analogies work, but only with the "breaks down" step
The Teaching-With-Analogies model has six steps. One step names where the analogy **breaks down**, because stretched analogies create misconceptions [5]. **Concreteness fading** (concrete → bridge picture → abstract) helps transfer more than concrete-only or abstract-only teaching [6].
**Status:** Version 1 already had a "Break it" step. **Improved:** a 6-step loop that follows the TWA model, the picture used as an explicit bridge, the learner filling half of the mapping table, and **two stories** for hard concepts.

### Finding 4 — Novice programmers should read before they write
A theory of instruction for programming, tested in a study, orders the skills as **tracing → reading → writing** ("read before write") and showed fewer errors and better understanding [7]. **PRIMM** (Predict-Run-Investigate-Modify-Make) improved post-test results against a control group in 13 schools [8]. **Parsons problems** (put mixed-up correct lines in order) gave the same learning gains as writing code, in less time [9]. **Subgoal labels** helped intro-programming learners, mostly the ones who struggle [10].
**Status:** **Added** the PRIMM cycle, Parsons problems for the first contact with TypeScript and Solidity, and subgoal labels written as code comments (§5.5).

### Finding 5 — Self-explanation and learning by teaching
A meta-analysis of 64 reports found a medium effect for prompts that make learners explain to themselves (g ≈ 0.55). Question prompts worked better than orders [11]. Expecting to teach improved immediate learning, and actually teaching improved delayed learning [12].
**Status:** Version 1 had teach-back only at the end. **Added:** self-explanation questions after each sub-goal, "you will teach this" announced at the start, a transfer question in the teach-back, and notes saved in `notes/`.

### Finding 6 — Confidence and pre-questions
Confident errors are corrected **more** strongly than low-confidence errors after feedback (hypercorrection) [13]. Trying to answer questions **before** studying improves later learning, even when the first answers are wrong (pretesting) [14].
**Status:** **Added** confidence ratings 1–5 in recall, a confidence log, and 1–2 pre-questions before each story (§10.1, §17).

### Finding 7 — Mastery and AI tutors
Mastery learning (move on only after you show mastery) has an average effect of about +0.5 SD [15]. (Bloom's famous "2 sigma" for tutoring is likely too high. Later meta-analyses found about 0.33–0.37 SD [15].) A field experiment with about 1,000 students found that an unguarded GPT-4 raised practice scores but **lowered** exam scores by 17% after access was removed. A tutor version with guardrails mostly removed this harm [16]. A Harvard RCT found that an AI tutor **designed with good teaching methods** gave about twice the learning gains of an active-learning class. It tested only 2 physics topics [17].
**Status:** "Tick only with proof" and "AI does not write core code" were already in. **Added:** cold solves without AI (§18), and rules for how the learner uses AI outside the sessions (§20).

### Finding 8 — Interview stress
In a controlled study, candidates who solved problems while an interviewer watched had higher stress and cognitive load and **lower scores** than candidates who solved alone in a private room [18].
**Status:** **Added** a pressure ladder: calm → observed → real → boss (§8.1), plus a safe sentence for "I do not know yet".

### Finding 9 — Interest and motivation
Interest grows in four phases: triggered → maintained → emerging individual → well-developed individual [19]. Motivation needs **competence, autonomy and relatedness** [20].
**Status:** Version 1 had wins, hooks and choices. **Added:** teacher actions for each phase, and a learner question log. From Day 6, curiosity hooks come from the learner's own questions when possible.

---

## 3. A correction about "learning styles"

The profile says the learner "learns best with story + analogy first". Research does **not** support the idea that matching teaching to a person's preferred "learning style" improves results (Pashler et al. 2008 [21]). We **keep** story-first, but for a different reason: analogies with a "breaks down" step and concreteness fading help **all** novices [5][6]. Practical effect: the teacher must still move from the story to code and notation every time (step 6 of the loop). The teacher must not stay in stories because "this learner is a story learner".

---

## 4. Limits and caveats

- Most studies used school or university students in classrooms, not one adult with an AI tutor. The effects show a direction, not exact sizes.
- The productive-failure effect is moderate and depends on good design. Its larger "corrected" estimate has a wide uncertainty.
- The Kestin AI-tutor result comes from one course and two topics.
- "Feynman technique" itself has little direct research. Its support comes from self-explanation and learning-by-teaching research.
- 45 hours is very short for this scope. The method cannot remove that limit. The `[LOW]` cut rules in `PLAN.md` stay important.
- Sources were found with web search. The summaries come from abstracts and secondary reports, not from reading full papers.

---

## 5. What changed (file by file)

| File | Change |
|---|---|
| `TEACHING.md` | New session template (pre-question, 2 build cycles, load rule); 6-step analogy loop; §4.1 knowledge-type rule; §5.4 teach-back upgrade; §5.5 PRIMM + Parsons + subgoals + self-explanation; hint ladder syntax exception; §8.1 pressure ladder; §9 interest phases + question log; §10 spacing + §10.1 confidence; §12 new "do not" rules; §15 evidence map; §17 pre-questions; §18 cold solves; §19 metacognition; §20 AI-use rules; §21 references |
| `AGENTS.md` | Boot steps: muddiest point first, confidence ratings, pre-question + "you will teach this". End steps: transfer question, notes file, muddiest point, question log. Added `RESEARCH.md` to the file table |
| `PLAN.md` | Try-first / example-first note; cold-solve slots on Day 5 and Day 10 |
| `TODO.md` | AI-use rules on Day 1; cold-solve boxes on Day 5 and Day 10 |
| `LEARNER.md` | New spacing rule; confidence log; cold-solve table; muddiest points; my questions; hint steps and muddiest point in the session log |

---

## 6. References

1. Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1). https://www.sciencedaily.com/releases/2013/01/130110111734.htm
2. Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. *Psychological Science, 19*(11), 1095–1102. https://pubmed.ncbi.nlm.nih.gov/19076480/
3. Sinha, T., & Kapur, M. (2021). When problem solving followed by instruction works: Evidence for productive failure. *Review of Educational Research.* https://phys.org/news/2021-09-productively-wiser.html
4. Kalyuga, S. — expertise reversal effect; Renkl & Atkinson (2003) — fading worked examples. Overview: https://en.wikipedia.org/wiki/Expertise_reversal_effect
5. Glynn, S. M. — Teaching-With-Analogies model (six steps). https://www.eduhk.hk/apfslt/v13_issue1/yener/page2.htm
6. Fyfe, E. R., McNeil, N. M., Son, J. Y., & Goldstone, R. L. (2014). Concreteness fading in mathematics and science instruction: A systematic review. *Educational Psychology Review, 26*, 9–25. https://www.doi.org/10.1007/S10648-014-9249-3
7. Xie, B., Loksa, D., Nelson, G. L., Davidson, M. J., Dong, D., Kwik, H., Tan, A. H., Hwa, L., Li, M., & Ko, A. J. (2019). A theory of instruction for introductory programming skills. *Computer Science Education, 29*(2–3). https://faculty.washington.edu/ajko/papers/Xie2019IntroCSTheoryOfInstruction.pdf
8. Sentance, S., Waite, J., & Kallia, M. (2019). Teaching computer programming with PRIMM: A sociocultural perspective. *Computer Science Education.* https://eprints.gla.ac.uk/229013
9. Ericson, B. — Parsons problems vs. fixing and writing code. https://hg.gatech.edu/node/603172
10. Margulieux, L., Morrison, B., & Guzdial, M. — subgoal labels in programming. https://www.raspberrypi.org/app/uploads/2020/07/Using-subgoal-labels-to-reduce-cognitive-load-in-introductory-programming.pdf
11. Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). Inducing self-explanation: A meta-analysis. *Educational Psychology Review.* https://bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies
12. Fiorella, L., & Mayer, R. E. (2013). The relative benefits of learning by teaching and teaching expectancy. *Contemporary Educational Psychology.* https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-learning-by-teaching-fiorella.pdf
13. Butterfield, B., & Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415
14. Richland, L. E., Kornell, N., & Kao, L. S. (2009). The pretesting effect: Do unsuccessful retrieval attempts enhance learning? *Journal of Experimental Psychology: Applied.* https://learninglab.uchicago.edu/Pre-Testing_files/RichlandKornellKao.pdf
15. Kulik, C.-L. C., Kulik, J. A., & Bangert-Drowns, R. L. (1990). Effectiveness of mastery learning programs: A meta-analysis. https://www.academia.edu/81783373/Effectiveness_of_Mastery_Learning_Programs_A_Meta_Analysis · Tutoring effect sizes: https://www.educationnext.org/?p=49717814
16. Bastani, H., Bastani, O., et al. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. *PNAS, 122*(26). https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education
17. Kestin, G., Miller, K., et al. (2025). AI tutoring outperforms in-class active learning. *Scientific Reports.* https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/
18. Behroozi, M., Shirolkar, S., Barik, T., & Parnin, C. (2020). Does stress impact technical interview performance? *ESEC/FSE 2020.* https://2020.esec-fse.org/details/fse-2020-papers/140/Does-Stress-Impact-Technical-Interview-Performance-
19. Hidi, S., & Renninger, K. A. (2006). The four-phase model of interest development. *Educational Psychologist, 41*(2). https://www.informalscience.org/four-phase-model-interest-development
20. Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation. *American Psychologist.* https://www.structural-learning.com/post/self-determination-theory
21. Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R. (2008). Learning styles: Concepts and evidence. *Psychological Science in the Public Interest, 9*(3). https://doi.org/10.1111/j.1539-6053.2009.01038.x
