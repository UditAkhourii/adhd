# Research positioning: structural differences as strengths

> Research-first positioning for the Lossfunk demo day (2026-12-18). This is a research programme, not a startup pitch. Numbers come from this repo (`EVALS.md`, `documentation/evals.md`). Anything not in the repo is marked **TODO** and must be filled in by Udit or dropped. Don't present a TODO as fact.

---

## 1. One-line thesis

> **Intelligence depends on how cognition is arranged, not just how much of it there is. Neurodivergent minds are differently arranged, and some of those arrangements produce strengths that typical architectures miss. We want to learn those arrangements from the most adaptive learners we know, children, and build a model that learns and reasons the way they do.**

## 2. The diamond analogy (and its limits)

Diamond and graphite are both pure carbon. The atoms are identical. What differs is the **lattice**: how the atoms bond and arrange. That structural difference makes one the hardest natural material and the other soft enough to write with.

The research claim, by analogy:

- **Same substrate, different arrangement, different properties.** Neurodivergent cognition (ADHD, autism, dyslexia, …) is not "less" cognition. It's cognition with structural differences in attention allocation, inhibition, salience, and how exploration and exploitation are scheduled.
- Some of those differences carry **real costs** (that's why Mores exists as a clinical product). Some carry **distinctive strengths**, such as divergent idea generation, pattern noticing, and hyperfocus.
- Current LLMs mostly have one arrangement: a single autoregressive stream that anchors on its own early tokens and converges early. **We think arrangement is under-explored compared with scale.**

**Where the analogy breaks (say this yourself, before someone else does):** a lattice is fixed and fully known. Cognition is dynamic, context-dependent, and only partly understood. The analogy motivates the question. It doesn't answer it.

## 3. Evidence so far: the ADHD harness

**Hypothesis (2026):** *What if we gave an LLM an ADHD-like cognitive structure, with many divergent streams that don't inhibit each other, followed by a separate focusing pass?*

**What was built:** [`adhd-agent`](../README.md), an open-source reasoning architecture.
- **Diverge:** N isolated LLM calls, each under a deliberately distorted cognitive frame (15 built-in frames, e.g. *inversion*, *10-year-old*, *biology*, *remove the load-bearing assumption*). Branches share **zero context**, so they can't anchor on each other.
- **Focus:** a separate critic call scores (novelty / viability / fit), flags traps with reasons, clusters, and deepens the top-K.
- The split is **mechanical** (separate calls, opposite system prompts), not a single prompt asking the model to "think divergently".

**Result** (`EVALS.md`, run 2026-05-25): 6 open-ended engineering problems, ADHD vs a **single-shot baseline at the same model**, scored 0–10 by an LLM judge with a skeptical-staff-engineer rubric, A/B order randomised.

| Dimension | ADHD | Baseline | Δ | Ratio |
|---|---:|---:|---:|---:|
| Breadth | 9.00 | 4.83 | +4.17 | 1.9× |
| Novelty | 7.83 | 2.67 | +5.17 | 2.9× |
| **Trap detection** | **9.50** | **1.83** | **+7.67** | **5.2×** |
| Actionability | 9.50 | 6.50 | +3.00 | 1.5× |
| Builder usefulness | 7.67 | 6.83 | +0.83 | 1.1× |

**Head-to-head: ADHD wins 5 of 6.** The loss (`llm-hang-cli`) was on builder usefulness (4 vs 9): breadth can cost shippability.

**Independent replication (external, small):** a blind-scored benchmark by Miya-Gadget (2 problems, LLM judge, positions swapped) found ADHD won both, with novelty 4.5 → 9.0 and trap detection 5.0 → 9.0, at about 2.3× time and about 1.9× output.

**Adoption:** 17+ projects ship or integrate it (`ADOPTERS.md`), including repowire's default orchestrator template.

**What this shows and what it doesn't:**

| Shows | Doesn't show (yet) |
|---|---|
| A *structural* change, holding the model fixed, moved judged quality, most of all on trap detection | That the gain survives a **cross-model judge** (TODO, issue #6) |
| The gain comes from arrangement (isolation + generator/critic split), not a bigger model | That it beats a **compute-matched** baseline (ADHD uses ≈10 calls vs 1) (TODO) |
| External practitioners find it useful enough to adopt | Generalisation beyond engineering-shaped problems (n = 6) |
| | Anything about *clinical* ADHD. The harness is **ADHD-inspired**, not a simulation of ADHD |

**The honest takeaway, and the bridge to the next step:** *the harness bolts a different cognitive arrangement onto a model from the outside, at inference time.* The natural next question is whether a model can **learn** such arrangements from data, and which data would teach them.

## 4. Why children, and why neurodivergent children

- **Children are the most adaptive learners we know.** Developmental research (e.g. Gopnik's work on childhood as an extended period of *exploration* before *exploitation*) suggests young children explore more broadly, generalise from very little data, and update beliefs fast. Today's models do the opposite: they need huge amounts of data and they converge early. *(Verify specific citations before putting them on a slide.)*
- **Neurodivergent children make the structural variation visible.** Differences in attention, inhibition, and salience are *observable and clinically annotated* in this population, with labels from trained clinicians, collected over time. That's rare: most human-behaviour data is unlabelled, adult, and gathered incidentally.
- **The research bet:** a model trained to predict and reproduce *how* these children explore, attend, get stuck, and recover (process, not just outcomes) can learn arrangements that a model trained on adult internet text never sees.

## 5. Mores: the data engine and clinical pipeline (unchanged product)

**Mores stays exactly as built.** It's a clinical product for neurodivergent children, with a clinical pilot and institutes that have agreed to pilot it. Nothing in this positioning requires rebuilding it.

What changes is **how we describe its role in the research programme:**

| Mores as a product | Mores in the research programme |
|---|---|
| Helps neurodivergent children and their clinicians | The **instrument** that generates clinically grounded, longitudinal data |
| Clinician partnerships for care delivery | **Annotation source**: trained clinicians label sessions in the course of normal care |
| Institutional pilots | **Data-collection sites** under ethics oversight |
| Clinical outcomes | Also **ground truth** for whether the learned representations mean anything |

**Why this is the bottleneck we're solving first:** you can't buy this dataset. It takes clinician trust, institutional agreements, ethics approvals, and a product children and clinicians actually use. Foundation-model work is mostly limited by data. **Mores is how we get data nobody else has, in a way that helps the children who provide it.**

**Current state (fill in, don't estimate):**
- Institutes agreed to pilot: **TODO** (number + names you're allowed to say publicly; e.g. the Andhra Pradesh project director from the Pan-IIT Summit, if they're happy to be named)
- Clinical pilot status: **TODO** (site, start date, n children, n clinicians)
- Sessions recorded / annotated to date: **TODO**
- Annotation schema (what clinicians label): **TODO**
- Consent covers research/training use: **TODO** (yes / in progress / no)
- Ethics committee (IEC) approval: **TODO** (status)

**Non-negotiables that go on the slide:**
1. Care comes first. Mores is useful to families whether or not the model works.
2. Separate, explicit parental consent (and child assent) for any research or training use. Opt-out has no effect on care.
3. De-identification before any data leaves the clinical context. No raw child data on stage, ever.
4. Ethics-committee oversight. Compliance with India's DPDP Act 2023 provisions on children's data (confirm with counsel).

## 6. Research programme: questions and staged experiments

Each stage has a falsifiable question and a cheap way to be wrong.

| Stage | Question | Experiment | What would falsify it | Status |
|---|---|---|---|---|
| **0. Harden the harness result** | Does the structural gain survive scrutiny? | Cross-model judge; compute-matched baseline; +non-engineering problems; small human eval | Gain disappears under a compute-matched baseline or a cross-model judge | **TODO**: run before demo day if possible |
| **1. Arrangement ablations** | *Which* structural element does the work: isolation, frames, or the generator/critic split? | Ablate each component in the harness | No single component matters (then it's just "more samples") | Planned |
| **2. Learned vs bolted-on** | Can a model *learn* to diverge and then focus, without the scaffold? | Fine-tune a small open model on harness traces (diverge → critique → deepen) and compare with scaffolded inference | The fine-tuned model collapses back to early convergence | Planned |
| **3. Child-process data** | Do clinically annotated traces of how children explore and recover carry signal that adult text lacks? | Train small models with and without Mores-derived, de-identified process features; test on exploration and few-shot learning tasks | No measurable difference vs matched adult or synthetic data | Needs Stage-5 data + ethics approval |
| **4. Structural profiles** | Do different neurodivergent profiles correspond to distinct, useful "arrangements"? | Cluster learned representations by clinical profile; test whether profile-conditioned models differ in exploration/inhibition behaviour | Representations don't separate by profile, or the separation isn't useful | Long-term |
| **5. Data engine (ongoing)** | Can Mores produce consented, high-quality annotated data at research scale? | Track consented, annotated sessions/month; inter-annotator agreement between clinicians | Agreement too low, or volume too small to train on | **TODO**: baseline numbers |

## 7. Why this matters, and why the goal is bigger than the product

**Why it matters now:**
- Scaling is showing diminishing returns on reasoning *diversity*. Models converge on the centroid answer. Our own baseline outputs were repeatedly judged "textbook". Arrangement is a cheaper lever than scale, and we have a concrete instance of it working.
- Children learn far more efficiently than models. Even a small step toward child-like sample efficiency or exploration would matter beyond any one product.
- Neurodivergent people are usually studied for deficits. A research programme that **measures strengths** (and keeps clinical care first) is also a different stance towards that community.

**Why the core goal is bigger than Mores:**
- Mores is a clinical product with a bounded market. It's worth building on its own merits, and it keeps running regardless.
- The research goal is a **learning and reasoning model** whose architecture or training is informed by how differently-arranged young minds actually learn. If that works, it applies to reasoning, planning, and learning-from-little-data in general, not only to mental health.
- The harness → Mores → model sequence is one programme: **test the idea cheaply → build the instrument → train on what only the instrument can produce.**

## 8. What we're not claiming

- We are **not** claiming the harness simulates ADHD, or that LLMs "have" ADHD.
- We are **not** claiming ADHD is a superpower. It has real costs, which is why Mores is a clinical product.
- We are **not** claiming a foundation model exists or is imminent. It's a research goal with staged, falsifiable steps.
- We are **not** proposing to rebuild Mores, change its clinical purpose, or use any child's data without separate consent and ethics approval.

## 9. Asks (research framing)

- **Research collaborators:** developmental cognition, computational psychiatry, ML on small and process data.
- **Clinical partners:** more institutes and clinicians willing to annotate under an ethics protocol.
- **Compute:** for Stage 1–2 experiments on small open models. **TODO**: estimate GPU-hours.
- **Ethics and data-governance advisors:** an IEC partner and someone who has built child-data consent flows before.
- **Critique:** the most useful thing a research audience can give is the experiment that would prove this wrong.
