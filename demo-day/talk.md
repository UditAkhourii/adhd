# Demo-day talk: "What if we gave LLMs ADHD?"

> Lossfunk demo day, 2026-12-18. Target length **6 minutes** (hard cap 7). Research presentation, not a pitch: no TAM, no round, no "venture-scale" on slides.
> About 130–150 spoken words per minute. The spoken script below is about 700 words (≈5 min) plus a 60–90 s demo.
> **TODO** marks numbers Udit must fill in from real data. If a TODO isn't filled in by the day, cut the line.

---

## Slide plan at a glance

| # | Slide | Arc | Time | Cumulative |
|---|---|---|---:|---:|
| 1 | Title: *What if we gave LLMs ADHD?* | (a) hypothesis | 0:30 | 0:30 |
| 2 | Premature convergence | (a) | 0:35 | 1:05 |
| 3 | The harness: diverge / focus | (b) build | 0:35 | 1:40 |
| 4 | **LIVE DEMO: harness** (or recorded) | (b) | 1:15 | 2:55 |
| 5 | Result: same model, different arrangement | (b) result | 0:45 | 3:40 |
| 6 | The bottleneck: data | (c) | 0:30 | 4:10 |
| 7 | Mores: the clinical data engine (+ optional 20 s live) | (d) | 0:50 | 5:00 |
| 8 | The diamond lattice thesis | (e) | 0:35 | 5:35 |
| 9 | Research questions, next experiments, asks | (e) | 0:35 | 6:10 |

Buffer: about 50 s. If you run long, cut the Mores live view first, then shorten the demo to the recorded clip.

---

## Slide 1: Title (0:30)

**On slide:** *What if we gave LLMs ADHD?* · Udit Akhouri · Lossfunk · one small line: *ADHD harness · Mores*

**Say:**
> A year ago I asked a slightly uncomfortable question: what if we gave a language model ADHD? Not as a joke, and not as a diagnosis, but as a *structure*. Many divergent streams of thought that don't shut each other down, followed by a separate act of focus. I wanted to know whether a different *arrangement* of thinking, holding the model fixed, would change what it can do.

## Slide 2: Premature convergence (0:35)

**On slide:** One prompt → one confident "textbook" answer. Caption: *Early tokens anchor late tokens. The output is the centroid.*

**Say:**
> Here's the failure I was targeting. Ask a frontier model an open-ended design question and it grabs the first plausible answer and polishes it. Chain-of-thought makes that one path longer. Tree-of-thought branches, but every branch shares one context, so the anchoring carries over. The model judges while it generates, so the critic strangles the generator. The answers are competent and forgettable.

## Slide 3: The harness (0:35)

**On slide:** Diagram: Problem → N isolated branches, each under a different cognitive frame (*inversion, 10-year-old, biology, remove-the-assumption…*) → wall → separate critic: score · trap-flag · cluster · deepen.

**Say:**
> So I built it as architecture, not as a prompt. Phase one: diverge. N completely isolated calls, each forced into a different cognitive frame, sharing zero context so none can anchor on another. Phase two: focus. A separate critic with the opposite instructions scores every idea, names the traps and *why* they're traps, and deepens the survivors. Hyper-divergence, then a deliberate executive-function step. It's open source and called ADHD.

## Slide 4: LIVE DEMO, harness (1:15)

**Setup (do before going on stage):**
- Terminal with large font, already authenticated, `adhd` CLI installed.
- **Pre-recorded full run as backup.** A full run is about 10 LLM calls and can take minutes. Don't wait on it live.
- Suggested live command (small and fast):
  ```bash
  adhd "name this function" --frames 3 --ideas 8 --top 2
  ```
  or use an audience-relevant prompt picked in advance, e.g. *"design a rate limiter that survives a leader election"*.

**Flow:**
1. Start the live run (10 s). While it runs, switch to the **pre-recorded output** of the `llm-hang-cli` example from `README.md`.
2. Point at three things only: **the frames** (how different the branches are), **the trap list** (named traps with reasons), and **the non-obvious pick** (*"the slow model might just be the wrong model for this prompt"*).
3. If the live run finishes in time, show its trap list. If not, leave it and move on. Don't apologise.

**Say (over the recording):**
> Same model on both sides. On the left, the single-shot answer: staged timeouts and a retry, the answer a senior engineer gives in thirty seconds. On the right, six isolated frames, thirty-plus ideas, twenty traps flagged with reasons, and a pick the baseline never considers: maybe the slow model is just the wrong model for this prompt.

## Slide 5: Result (0:45)

**On slide:**

| Same model, LLM-judged, 0–10 | ADHD | Single-shot |
|---|---:|---:|
| Trap detection | **9.5** | 1.8 |
| Novelty | **7.8** | 2.7 |
| Breadth | **9.0** | 4.8 |
| Head-to-head wins | **5 / 6** | 1 / 6 |

Footer (small, but on the slide): *6 open-ended engineering problems · LLM judge, A/B randomised · same-model judge (cross-model rerun: TODO) · external replication: Miya-Gadget, 2/2 · 17+ adopting projects*

**Say:**
> Across six open-ended engineering problems, judged blind by an LLM with a sceptical staff-engineer rubric, it won five of six. Trap detection went from under 2 to 9.5 out of 10, more than five times higher. Novelty roughly tripled. Same weights, same model. The only thing we changed was the arrangement. It's a small study, and I'll show you its limits in Q&A. But an independent tester replicated the direction, and more than seventeen projects have since shipped it.
>
> *(If cross-model / compute-matched rerun is done, replace with:)* We reran it with a judge from a different model family and against a baseline given the same compute: **TODO: result**.

## Slide 6: The bottleneck (0:30)

**On slide:** *Bolted on at inference → learned in the weights?* Below: *What data teaches a model to explore before it converges?*

**Say:**
> That result bothered me, in a good way. I'd bolted a different cognitive structure onto a model from the outside. The real question is whether a model can *learn* that structure, and if so, from what data. Internet text is mostly adults' finished thoughts. What I wanted was data on *how* minds that are arranged differently actually explore, get stuck, and recover. That data doesn't exist at quality. So the bottleneck wasn't compute or architecture. It was data.

## Slide 7: Mores, the clinical data engine (0:50)

**On slide:** Mores logo · three boxes: **Clinicians** (annotate in normal care) → **Mores** (clinical product for neurodivergent children) → **Consented, de-identified, longitudinal process data**.
Bottom row: *Institutes agreed to pilot: TODO · Clinical pilot: TODO · Annotated sessions: TODO · Ethics: TODO*
Optional: one **synthetic** example annotated record (no real child data).

**Optional live (≤ 20 s):** open Mores in a demo account with synthetic data and show one clinician annotation view. Skip if over time.

**Say:**
> So I built the instrument. Mores is a clinical product for neurodivergent children. It's used by clinicians in the course of real care, and it's useful to families whether or not any model ever gets trained. We're running a clinical pilot (**TODO: site / n**), and **TODO: number** institutes have agreed to pilot it, including a project director in Andhra Pradesh I met at the Pan-IIT Summit. Every session is clinically annotated by people trained to see these differences. Any research use is separately consented, ethics-reviewed, and de-identified. You can't buy this dataset. You earn it by being useful to clinicians and families first.

> ⚠️ Only say "separately consented, ethics-reviewed" if it's true on the day. Otherwise say: *"we're setting up separate research consent and ethics review before any data is used for training."*

## Slide 8: The diamond lattice thesis (0:35)

**On slide:** Two lattices side by side: graphite and diamond. *Same atoms. Different arrangement. Different properties.*

**Say:**
> Here's the thesis that ties it together. Diamond and graphite are the same carbon. The only difference is the lattice, and that difference makes one the hardest natural material we know. Neurodivergent minds aren't less. They're arranged differently, with real costs, which is why Mores exists, and real strengths, which is what the harness hinted at. Children are the most adaptive learners we know. My bet is that if we learn from how differently-arranged young minds explore and learn, we can build a model that learns and reasons more like they do.

## Slide 9: What comes next (0:35)

**On slide:**
**Open questions**
1. Which part of the structure does the work: isolation, frames, or the critic split?
2. Can a model *learn* to diverge then focus, without the scaffold?
3. Do clinically annotated child-process traces carry signal adult text lacks?

**Next experiments:** cross-model + compute-matched rerun · ablations · fine-tune a small open model on diverge→focus traces
**Asks:** developmental-cognition & comp-psych collaborators · clinical partners · ethics/data-governance advisors · compute for small-model experiments (**TODO: GPU-hours**)

**Say:**
> Three open questions, each with an experiment that could prove me wrong. Which part of the structure does the work? Can a model learn it without the scaffold? And does child-process data carry signal that adult text doesn't? I'm looking for collaborators in developmental cognition and computational psychiatry, more clinical partners, people who've built ethical child-data pipelines, and some compute. And honestly, the most useful thing you can give me today is the experiment you think would break this. Thank you.

---

## Delivery notes

- **Open with the question, not your bio.** Your backstory belongs in Q&A ("why are you doing this?"), where it lands harder.
- **Say "ADHD-inspired" at least once.** It shows the clinicians in the room that you know the harness isn't a clinical model.
- **Show the limitations footer on Slide 5.** Researchers trust a result more when the limits are on the slide.
- **Never show real child data.** Use synthetic examples only.
- **No pitch vocabulary:** no "TAM", "market", "raise", "venture-scale", "moat" on stage. ("You can't buy this dataset" says the same thing in research language.)
- **Demo failure plan:** if the terminal hangs, say "this is the 90-second-hang problem from the slide, live" and switch to the recording.

## TODO checklist for this script

- [ ] Cross-model-judge / compute-matched rerun result (Slide 5), or drop the alternate line
- [ ] Number of institutes agreed to pilot (Slide 7)
- [ ] Clinical pilot site / n children / n clinicians (Slide 7)
- [ ] Annotated sessions to date (Slide 7)
- [ ] Consent and ethics status (Slide 7): pick the true version of the line
- [ ] Permission to name the Andhra Pradesh project director / institute publicly
- [ ] Compute ask in GPU-hours (Slide 9)
- [ ] Pre-recorded harness run (Slide 4) and a synthetic Mores record (Slide 7)
