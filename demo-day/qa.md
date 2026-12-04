# Hard questions: research audience and VCs

> 15 questions you should expect, each with a short answer (30–45 s spoken), the longer reasoning, and **evidence still missing**. Repo-sourced numbers are from `EVALS.md` / `documentation/evals.md`. **TODO** = fill in or don't claim.
>
> General rule: **concede the true part of the question first, then answer.** Research audiences trust people who name their own limitations.

---

## A. The harness result

### 1. "Your benchmark is six problems judged by the same model family that generated them. Why should I believe any of it?"

**Short answer:** "You shouldn't treat it as proof. It's a small, honest signal, and I've written its limits in the docs myself. Two things make me take it seriously. The effect is big on one specific dimension, trap detection, 1.8 to 9.5, and not spread evenly. And an independent tester got the same direction blind. The cross-model rerun is **[TODO: done, result X / in progress]**."

**Reasoning:** Same-model judging (issue #6), n = 6, engineering-only problems, and no human raters are all listed in `documentation/evals.md`. Miya-Gadget's independent benchmark (2 problems, positions swapped) found novelty 4.5 → 9.0 and trap detection 5.0 → 9.0.

**Missing evidence:** cross-model judge rerun; human rater study (even 3 engineers on 6 problems); more problems; the model ID used in the 2026-05-25 run.

### 2. "ADHD makes about 10 calls and the baseline makes 1. Isn't this just 'more compute wins'?"

**Short answer:** "That's the right question, and it's the experiment I care about most. My bet is that it's not *just* compute, because tree-of-thought and self-consistency also spend more compute but keep a shared context or converge by voting. The isolation and the separate critic are the claimed ingredients. But I haven't run the compute-matched baseline yet. **[TODO: result if run.]**"

**Reasoning:** The harness design argues that shared context causes anchoring (see `documentation/vs-cot-and-tot.md`). Compute-matched arms to run: best-of-N single-shot with a judge selecting; one long context told to "list 30 ideas, then critique"; ToT at equal token budget.

**Missing evidence:** compute-matched baseline; ablations (isolation on/off, frames on/off, critic merged/separate).

### 3. "Calling it 'ADHD' is a metaphor. Isn't this just prompt engineering with a provocative name?"

**Short answer:** "The name is a metaphor, and I'm careful to say it's ADHD-*inspired*, not a simulation of ADHD. But it isn't a prompt. It's an architecture: isolated processes, a hard wall between generating and judging, and a separate critic. The point isn't that LLMs have ADHD. The point is that **changing how reasoning is arranged, with the same weights, changed what it could do.** That's the finding I'm building on."

**Reasoning:** `SOURCE-SPEC.md` says it "does not change how the model reasons at a low level". Own that. The research move is from *bolted-on* structure (harness) to *learned* structure (model).

**Missing evidence:** a cognitive-science link between specific harness components and specific ADHD traits (e.g. divergent thinking, reduced latent inhibition). This needs a collaborator, not a slide.

### 4. "You lost one problem 4 to 9 on usefulness. Doesn't divergence just make answers less shippable?"

**Short answer:** "Yes, sometimes. That loss is real and in the published results. Breadth has a cost, which mirrors the cognitive analogy: divergence without enough executive control is a cost, not a strength. That's why the critic exists, and why 'how much to diverge for which problem' is one of my open questions."

**Missing evidence:** a per-problem-type analysis of when divergence helps or hurts.

## B. From harness to foundation model

### 5. "There's no empirical link between a prompting harness and training on children's data. Isn't that a leap?"

**Short answer:** "It's a hypothesis, not a result, and I present it that way. The harness showed arrangement matters. The open question is whether a model can *learn* an arrangement from data, and children are the best learners we have data on. The first step doesn't need child data at all: fine-tune a small open model on the harness's own diverge-then-focus traces and see if the behaviour survives without the scaffold. If it doesn't, that tells me a lot cheaply."

**Missing evidence:** everything in stages 1–3 of the plan in `positioning.md` §6. Be explicit that this is a programme, not a finding.

### 6. "Why would this generalise beyond ADHD, or beyond engineering problems?"

**Short answer:** "Two separate questions. On problems: the evals are engineering-shaped, which is a real limitation, and I'm adding non-engineering problems. On neurotypes: the thesis isn't about ADHD specifically. ADHD was the first structural difference I modelled because divergence is easy to operationalise. Autism (detail focus, systematising), dyslexia (holistic/spatial reasoning claims), and others suggest other arrangements. Mores covers neurodivergent children broadly, so the data isn't limited to ADHD. **[TODO: confirm which conditions Mores currently serves.]**"

**Missing evidence:** non-engineering evals; any second "arrangement" implemented and tested; the evidence on neurodivergent strengths is mixed, so cite carefully and don't overclaim.

### 7. "Why not just scale existing models? Frontier labs will fix premature convergence with RL."

**Short answer:** "They may improve it, and if they do, the harness gets less useful. The research question survives, though: scale gives you a better average; it doesn't give you a different *arrangement*. My own baseline outputs at frontier scale were repeatedly judged 'textbook'. And labs don't have clinically annotated, longitudinal process data on how neurodivergent children learn. That data has to be earned through clinical work, and that's what I'm building."

**Missing evidence:** results on a newer frontier model to show the gap persists (TODO: rerun on the current model).

### 8. "How much data do you actually need? A few pilots won't train a foundation model."

**Short answer:** "Correct, and I'm not going to pretend a pilot trains a foundation model. Near term, the data is for *small* models and for *fine-tuning and evaluation*. The question is whether child-process data carries signal at all, and small, high-quality, clinically labelled datasets can answer that. Scale comes after signal. If there's no signal at small scale, I'll know before I spend anything."

**Missing evidence:** current data volume (TODO: sessions, hours, children); annotation agreement between clinicians (TODO: inter-rater reliability); a power estimate for Stage 3.

### 9. "What does 'learning like a child' even mean operationally? What's your eval?"

**Short answer:** "Three measurable things: sample efficiency (how much a model can learn from few examples), exploration before exploitation (does it test hypotheses broadly before committing), and recovery (how it updates after being wrong). Each has existing tasks in the developmental and ML literature that I'd adapt. I haven't picked the final suite. That's a place I want collaborators."

**Missing evidence:** a named eval suite (TODO). Don't name specific benchmarks on stage until you've checked they fit.

## C. Data, ethics, and clinical validity

### 10. "You're training AI on data from neurodivergent children. How is that ethical?"

**Short answer:** "It's only ethical if care comes first and consent is real, so those are the rules. Mores is a clinical product that helps families whether or not a model is ever trained. Research use requires separate, explicit parental consent plus the child's assent, and opting out doesn't affect care. Data is de-identified before it leaves the clinical context, under ethics-committee oversight. **[TODO: true current status: consent flow live / IEC approved / in progress.]**"

**Reasoning:** In India, the DPDP Act 2023 requires verifiable parental consent for children's data and restricts behavioural tracking of children. ICMR's national ethical guidelines require ethics-committee approval and child assent for research. Confirm specifics with counsel and an IEC.

**Missing evidence:** written consent form covering training use; IEC approval; de-identification protocol; data-retention and withdrawal policy; whether consent covers *model training* specifically, not just "research". **Don't claim any of these until they exist.**

### 11. "Can you even de-identify behavioural data from children? Models memorise."

**Short answer:** "It's harder than for tabular data, and I won't claim it's solved. The mitigations are: train on derived process features rather than raw recordings where possible, keep raw data inside the clinical environment, avoid releasing model weights trained on it until memorisation testing is done, and allow withdrawal. I'd like a privacy researcher to pressure-test this."

**Missing evidence:** a written data-governance design; memorisation/extraction testing plan; decision on what modality (text / interaction logs / audio / video) is actually collected. **TODO.**

### 12. "Are clinician annotations valid ground truth? Diagnosis is noisy and culturally variable."

**Short answer:** "They're noisy, and that's measurable. I'll report inter-rater agreement between clinicians rather than assume the labels are truth. Labels are also mostly about *process* (what the child attempted, where they got stuck, what helped), which tends to be more reliable than diagnostic categories. And the cultural point is real: Indian clinical contexts differ from the Western datasets most research uses. That's a limitation and also something new this data adds."

**Missing evidence:** annotation schema (TODO); inter-rater reliability (TODO); clinical validation of Mores itself (TODO: pilot outcomes, if any).

## D. Team, compute, timeline, business

### 13. "This sounds like a services business: custom deployments per institute. Isn't it?"

**Short answer:** "It would be if every institute needed custom work. They shouldn't. The consent flow, annotation schema, and clinician workflow are the same at every site, and each institute adds data in the same format. But the critique is fair: a clinical product alone has a long-tail shape. That's exactly why it isn't the end goal. Mores is the instrument; the model is the research goal."

**Missing evidence:** onboarding effort per institute (TODO: days/people per site); what's standardised vs bespoke today.

### 14. "Who's on the team? A foundation model needs more than one founder."

**Short answer:** "Today: **[TODO: team, clinical lead, advisors]**. I'm not going to train a foundation model alone, and the near-term experiments don't need a big team: they're small-model studies. The roles I'm hiring for or looking to collaborate with first are a developmental-cognition researcher, an ML research engineer, and a clinical research lead who owns ethics and consent."

**Missing evidence:** named team members, advisors, clinical lead. If it's you alone, say so plainly and name the first hires.

### 15. "What's the compute plan and timeline? When will we see the model?"

**Short answer:** "Staged and falsifiable, not a date for 'the model'. Next: harden the harness result (weeks). Then ablations and fine-tuning a small open model on diverge→focus traces (a few months, modest compute). Then a first study on consented Mores-derived data once ethics approval is in place. Each stage either earns the next one or tells me to stop. **[TODO: GPU-hour estimate per stage; target dates.]**"

**Missing evidence:** compute estimate for Stages 1–3; any compute credits or partnerships secured (TODO); dates.

---

## Backup questions (if time)

- **"Why you?"** Use your backstory here (the personal reason for Mores, the clinical access, the shipped open-source track record). Keep it under 30 s. This is where "sell the founder" belongs.
- **"What if the model never works?"** "Then Mores is still a clinical product helping children, and the harness is still a widely used open tool. Neither depends on the bet paying off, and that's deliberate."
- **"Why not use existing datasets (e.g. ADHD-200, ABCD)?"** "Those are mostly neuroimaging and population-level, from adults or Western cohorts, and not process-level annotations of how a child learns a task in a clinical session. They're useful for comparison but not a substitute. **[TODO: verify dataset characteristics before saying this on stage.]**"

---

## Evidence gaps: consolidated list

| # | Gap | Where it's used | Fixable before 2026-12-18? |
|---|---|---|---|
| 1 | Cross-model judge rerun | Q1, talk Slide 5 | Yes |
| 2 | Compute-matched baseline | Q2 | Yes |
| 3 | Model ID for 2026-05-25 run | Q1 | Yes (check run logs) |
| 4 | Human rater mini-study | Q1 | Maybe |
| 5 | Non-engineering eval problems | Q6 | Maybe |
| 6 | Ablations (isolation / frames / critic) | Q2, Q3 | Maybe |
| 7 | Mores: institutes, pilot site, n children, n clinicians | Q8, talk Slide 7 | Yes (facts you have) |
| 8 | Mores: annotated sessions, annotation schema, inter-rater reliability | Q8, Q12 | Partly |
| 9 | Consent covering training use; IEC status; de-identification protocol | Q10, Q11 | Status yes; completion probably not |
| 10 | Conditions Mores serves | Q6 | Yes |
| 11 | Team / advisors / clinical lead | Q14 | Yes |
| 12 | Compute estimate per stage; dates | Q15, talk Slide 9 | Yes |
| 13 | Per-institute onboarding effort | Q13 | Yes |
| 14 | Eval suite for "learns like a child" | Q9 | No (needs collaborators) |
