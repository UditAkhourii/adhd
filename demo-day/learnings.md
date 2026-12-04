# Learnings from the Lossfunk VC conversation

> Private prep notes for Udit. Source: Udit's own notes from a 2-hour offline conversation with a VC at Lossfunk (no transcript). Everything attributed to the VC below is a paraphrase from those notes, not a quote.

---

## TL;DR

1. **The VC backed the founder and the mission, not the product.** Mores as a mental-health app was compared against existing products and treated as replicable. What excited him was the *reason* Mores exists: a clinically grounded data pipeline for a model that learns the way children learn.
2. **Mores alone is a good business but not a venture-scale one. The foundation model is.** That is a statement about *outcome shape*, not quality. Don't take it as an insult to Mores. Take it as a reason to say out loud what Mores is for.
3. **"Your intensity exceeds your visible output" is both a compliment and a gap to close.** People can see what you have shipped, but the depth of thinking behind it is invisible unless you narrate it. Demo day is where you close that gap.
4. **You need one narrative that links ADHD → Mores → the model.** Without it, these look like three unrelated projects. With it, they look like one research programme carried out in sequence.
5. **The new framing raises the bar for evidence.** "Foundation model" is the biggest claim you can make in AI right now. The evidence you have today supports a smaller, sharper claim. Say the smaller claim confidently and the bigger one as a *hypothesis with a plan*. See [Where the framing is risky](#where-the-new-framing-is-risky).

---

## 1. Founder vs. product

**What he said (paraphrased):** "As a VC I'd fund you as a founder, not the product." When raising venture money, sell yourself, not the product.

**What it means in practice:**

- A product pitch invites comparison: *"I've seen three apps like this."* He did exactly that when he showed you similar products. You can lose a comparison game even with a better product.
- A founder pitch invites a different question: *"Is this the person who will find the right product, even if this one isn't it?"* The evidence for that is your **rate of learning and the quality of your hypotheses**, not feature lists.
- Your strongest founder evidence is that you **formed a non-obvious hypothesis (give LLMs ADHD-like cognition), built it, measured it, put it in the open, and other people adopted it.** That is the research-founder loop compressed into one artefact. Lead with the loop, not the app.

**Concrete evidence you already have for the "founder" story** (from this repo, all verifiable):

| Signal | Evidence |
|---|---|
| Hypothesis → shipped system | `adhd-agent` on npm; installable as an agent skill; preprint at adhdstack.github.io |
| Measured, not just claimed | Reproducible eval suite (`npm run evals`); results in `EVALS.md` and `bench/results.json` |
| Honest about limits | `documentation/evals.md` lists same-model judging, a small problem set, and counter-evidence (CHI 2025 study) up front |
| External pull | 17+ projects ship or integrate it (`ADOPTERS.md`); merged into repowire's default orchestrator template; The New Stack feature; independent benchmark by Miya-Gadget; independent research review (testdouble/han) |
| Domain access others don't have | Clinical pilot + institutes agreed to pilot Mores (e.g. the Andhra Pradesh project director from the Pan-IIT Summit) |

**Watch out:** "sell yourself" does not mean "talk about yourself more". It means making your *judgement* visible: why you chose this problem, what you tried that failed, what you'd kill if the evidence said so.

---

## 2. VC-scale vs. long-tail / services businesses

**What he said (paraphrased):** His LP once told him that some long-tail businesses make money on their own, while others need VC backing. The mental-health product alone is not venture-scale; the foundation model is. Services businesses have already built what you're building, and you are bigger than that.

**How to read this honestly:**

- **Mores as a clinical product** competes with therapy-adjacent apps and clinic software. Those markets are real but fragmented, sales-heavy, and often turn into services (custom deployments per institute). That is the "long-tail" shape: it can be profitable, but it rarely returns a venture fund.
- **A model that learns and reasons like a young child** is the shape VCs are built for: low chance of success, very large payoff, and a defensible asset (data + method) if it works.
- **The bridge between the two is the dataset.** Clinically annotated, consented, longitudinal data on neurodivergent children is hard to get. Clinician partnerships, institutional pilots, and ethics approvals take years and cannot be copied with money alone. *That* is the moat, and Mores is how you earn it.

**What this means for Mores:** nothing about the product changes. What changes is how you describe it: **Mores is the data engine and clinical pipeline.** Its success metric for the research programme is *quality-annotated, consented data per month*, alongside the clinical outcomes it already tracks.

**The services trap, stated plainly:** if each new institute needs custom work to onboard, you are building a services business by accident. Before demo day, be ready to say what is *standardised* across pilots (the annotation schema, the consent flow, the clinician workflow) and what is bespoke.

---

## 3. "Your knowledge and intensity far exceed the output you're showing"

This is the most useful sentence in the notes. It has two halves.

**The compliment:** in conversation you show depth (developmental cognition, clinical workflows, LLM reasoning failure modes, eval methodology) that most founders at your stage don't have.

**The gap:** a reviewer who only sees the artefacts sees *a prompt-orchestration library* and *a mental-health app*. Neither shows the depth. Three ways to close it:

1. **Write the thesis down.** A 2–4 page research note ("Structural differences as strengths: toward a child-like learning model") does more for credibility than another feature. `positioning.md` is the skeleton for it.
2. **Make the eval do more work.** The current eval is small (6 problems, same-model judge). Two weeks is enough to run a cross-model judge and a compute-matched baseline (see below). A rerun that still holds up is worth more on stage than any new feature.
3. **Show the pipeline, not the app.** On stage, the interesting part of Mores is *what an annotated session looks like as data* (schema, clinician labels, consent state). It is not the UI. Prepare one synthetic or fully de-identified example record.

---

## 4. Having a narrative

The VC suggested this arc:

> brilliant technical founder → built a neurodivergence harness that got Y× better than a benchmark → wanted a foundation model but training data was the constraint → built a data pipeline that gets clinically annotated data → hence the clinician partnerships now.

**It's a good arc. Three edits make it true to the evidence and safe in front of researchers:**

| VC's phrasing | Use instead | Why |
|---|---|---|
| "neurodivergence harness" | "an **ADHD-inspired reasoning architecture**" | The harness does not simulate clinical ADHD. It borrows a *structural* idea (many isolated divergent streams first, a separate critic later). `SOURCE-SPEC.md` itself says it "does not change how the model reasons at a low level." A clinician in the audience will catch an over-claim. |
| "Y× better than a benchmark" | "**at the same model**, trap detection went from 1.83 to 9.50 out of 10, and it won 5 of 6 problems against a single-shot baseline" | There is no public benchmark. The comparison is against a single-shot baseline, judged by an LLM. Lead with absolute scores and win rate. Ratios of 0–10 judge scores (the "5.2×") are easy for researchers to pick apart. Use the ratio once, with the scale shown. |
| "wanted a foundation model" | "the result suggested that **structure, not scale**, was doing the work, and the next question is whether a model can *learn* that structure rather than have it bolted on" | This turns the leap into a research question that follows from the result, instead of an ambition. |

The single sentence to memorise:

> **"Same model, different arrangement, different properties. That's what we saw in the harness, it's what makes carbon a diamond, and it's the bet behind everything I'm building."**

---

## Where the new framing is risky

Be honest with yourself about these before someone else points them out on stage.

### Risk 1: The evidence gap between "harness" and "foundation model" is large
- **What you have:** a prompt-level architecture that improves LLM-judged ideation quality on 6 engineering problems.
- **What the framing implies:** a trained model that learns and reasons differently because of neurodivergent child data.
- **Nothing in hand links the two empirically yet.** The harness uses no neurodivergent data, and no model has been trained on Mores data.
- **Mitigation:** present the link as a *hypothesis with a staged experiment plan* (see `positioning.md` §6). Say the gap out loud: "here is what we know, here is what we're betting, here is the cheapest experiment that could prove me wrong."

### Risk 2: The headline number is fragile
- Judge and generator are the same model family (known limitation, issue #6).
- n = 6 problems, all engineering-shaped.
- **There is no compute-matched baseline.** ADHD makes ≈10 LLM calls per run, while the baseline makes 1. A sceptic will ask: "what if the baseline gets 10 samples, or is told to list 30 ideas and then critique them?"
- The model and version used for the 2026-05-25 run aren't recorded in `EVALS.md`.
- The one loss (`llm-hang-cli`) was on **builder usefulness, 4 vs 9**. ADHD's breadth can cost shippability. Say so before someone else does.
- **Mitigation, doable before 2026-12-18:** (a) rerun with a cross-model judge; (b) add a compute-matched baseline arm; (c) record the model ID. If the numbers drop, present the new numbers. A smaller effect that survives scrutiny is a stronger result than a big one that doesn't.

### Risk 3: Children's data
- Repurposing clinical data from children to train models is the most sensitive thing in this whole plan. Expect hostile questions, and they're legitimate.
- **Consent given for clinical care is not consent for model training.** If Mores' current consent flow doesn't cover research and training use separately, you need a separate opt-in. That's a consent and process addition, not a product rebuild, but it has to exist *before* you claim the data pipeline.
- In India, the DPDP Act 2023 requires verifiable parental consent for processing children's data and restricts behavioural tracking of children. Clinical research needs ethics-committee approval (ICMR national ethical guidelines; child assent as well as parental consent). Get a lawyer and an IEC to confirm the specifics. Don't rely on these notes.
- **Mitigation:** on stage, say "consented, ethics-approved, de-identified" only if it's true. Otherwise say what's in progress.

### Risk 4: "Neurodivergence as strength" can read as romanticising or exploiting
- Parents and clinicians may hear "we harvest data from your child to build an AI". Disability advocates may hear "ADHD is a superpower", which many find dismissive of real impairment.
- **Mitigation:** frame it as *difference with costs and strengths*. The harness *also* includes a critic, which is the "executive function" that ADHD cognition often struggles with. You are not saying ADHD is better. You are saying **some structural differences produce capabilities that typical architectures lack**, and that the children's care comes first (Mores keeps working as a clinical product whether or not the model works).

### Risk 5: Mixing a startup pitch into a research demo
- Lossfunk asked for research framing. If "venture-scale" or "TAM" shows up on a slide, you've broken the brief.
- **Mitigation:** keep the VC logic for VC meetings. On stage: hypothesis → result → bottleneck → instrument → thesis → open questions → asks. Asks can include collaborators, compute, and clinical partners. Don't ask for a round.

### Risk 6: Team and focus
- Two projects (an OSS library and a clinical product) plus a foundation-model ambition can look scattered if you don't tie them together explicitly.
- **Mitigation:** one slide, one arrow: *harness (hypothesis test) → Mores (data instrument) → model (the research goal)*. Have an answer ready for "who else is working on this?" (TODO: team, advisors, clinical leads).

---

## Two-week action list (before 2026-12-18)

- [ ] Rerun `npm run evals` with a **cross-model judge** and record model IDs. (TODO: results)
- [ ] Add a **compute-matched baseline** arm (e.g. best of N single-shot, or "list 30 ideas, then critique" in a single context). (TODO: results)
- [ ] Optional: expand beyond 6 engineering problems (e.g. add 4–6 non-engineering open-ended problems) to address "is this just for code?".
- [ ] Get the real Mores numbers: institutes signed, clinicians involved, children enrolled, sessions annotated, annotation schema, consent/IEC status. (All TODO in `talk.md` / `qa.md`.)
- [ ] Confirm the Mores consent flow covers research/training use separately, or say clearly on stage that it's in progress.
- [ ] Prepare one **synthetic** example of a Mores annotated record to show on a slide (no real child data on stage).
- [ ] Pre-record a full harness run as a backup for the live demo.
- [ ] Rehearse the talk to 6 minutes, leaving one minute of buffer.
