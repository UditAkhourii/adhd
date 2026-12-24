// Terminal renderer. Matches the output shape the original skill prescribes:
// brief → wide set (clustered) → converge (shortlist + non-obvious + traps)
// → deepened sketches → one provocation.
//
// Walls of equally-weighted prose hide the good ideas — so we use indentation,
// emphasis on the non-obvious pick, and small score chips.

import type { Idea, RunResult } from "./types.js";

// Color only on a terminal, and not when NO_COLOR is set (https://no-color.org).
// Piped or redirected output (a file, another tool, an agent reading stdout)
// would otherwise carry raw escape codes.
const useColor = () => Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
const paint = (code: string) => (s: string) => (useColor() ? `\x1b[${code}m${s}\x1b[0m` : s);

const dim = paint("2");
const bold = paint("1");
const cyan = paint("36");
const yellow = paint("33");
const red = paint("31");
const green = paint("32");

function chip(i: Idea): string {
  if (!i.score) return "";
  const { novelty, viability, fit } = i.score;
  return dim(`[N${novelty} V${viability} F${fit}]`);
}

export function renderText(r: RunResult): string {
  const out: string[] = [];

  out.push(bold("Problem: ") + r.problem);
  if (r.reframe) {
    out.push(dim(`Reframed for divergence: ${r.reframe}`));
  }
  out.push("");

  // Wide set, by cluster.
  out.push(bold("Wide set"));
  const byCluster = new Map<string, Idea[]>();
  for (const b of r.branches) {
    for (const idea of b.ideas) {
      const key = idea.cluster ?? "(unclustered)";
      if (!byCluster.has(key)) byCluster.set(key, []);
      byCluster.get(key)!.push(idea);
    }
  }
  for (const [label, ideas] of byCluster) {
    out.push("  " + cyan(label));
    for (const i of ideas) {
      out.push(`    - ${i.text} ${chip(i)}`);
    }
  }
  out.push("");

  // Converge.
  out.push(bold("Converge — shortlist"));
  for (const i of r.shortlist) {
    const mark = r.nonObviousPick?.id === i.id ? green("★ non-obvious pick → ") : "  ";
    out.push(`  ${mark}${i.text} ${chip(i)}`);
    if (i.rationale) out.push(`    ${dim(i.rationale)}`);
    if (i.score?.strength) out.push(`    ${green("+")} ${dim(i.score.strength)}`);
  }
  out.push("");

  if (r.traps.length > 0) {
    out.push(bold("Traps (watch-outs, not verdicts)"));
    for (const t of r.traps) {
      out.push(`  ${red("⚠")} ${t.text}`);
      out.push(`    ${dim(t.score?.trap ?? "")}`);
      if (t.score?.strength) out.push(`    ${green("+")} ${dim(t.score.strength)}`);
    }
    out.push("");
  }

  // Deepened — the "focus" / connecting-the-dots passes.
  out.push(bold("Focus — deepened branches"));
  for (const d of r.deepened) {
    const parent = r.branches.flatMap((b) => b.ideas).find((i) => i.id === d.ideaId);
    out.push("  " + cyan("→ " + (parent?.text ?? d.ideaId)));
    out.push("    " + d.sketch.split("\n").join("\n    "));
    if (d.childIdeas.length > 0) {
      out.push("    " + dim("branches off:"));
      for (const c of d.childIdeas) {
        out.push(`      · ${c.text}${c.rationale ? dim(" — " + c.rationale) : ""}`);
      }
    }
    out.push("");
  }

  out.push(bold("Provocation"));
  out.push("  " + yellow(r.provocation));

  if (r.failedFrames.length > 0) {
    out.push("");
    out.push(bold("Partial failures"));
    for (const f of r.failedFrames) {
      out.push(`  ${red("✗")} ${f.frameId}: ${dim(f.error)}`);
    }
  }

  return out.join("\n");
}
