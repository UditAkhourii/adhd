import assert from "node:assert/strict";
import test from "node:test";

import { renderText } from "../src/render.ts";
import type { RunResult } from "../src/types.ts";

const idea = {
  id: "a",
  frameId: "f",
  text: "cache at the edge",
  depth: 0,
  score: { novelty: 7, viability: 6, fit: 8, total: 7, trap: "stale reads" },
};

const result: RunResult = {
  problem: "design a cache",
  branches: [{ frameId: "f", ideas: [idea] }],
  clusters: [],
  shortlist: [idea],
  nonObviousPick: idea,
  traps: [idea],
  deepened: [],
  provocation: "what if there is no cache?",
  failedFrames: [{ frameId: "g", error: "timeout" }],
};

function renderWith(isTTY: boolean, noColor: string | undefined): string {
  const tty = Object.getOwnPropertyDescriptor(process.stdout, "isTTY");
  const saved = process.env.NO_COLOR;
  Object.defineProperty(process.stdout, "isTTY", { value: isTTY, configurable: true });
  if (noColor === undefined) delete process.env.NO_COLOR;
  else process.env.NO_COLOR = noColor;
  try {
    return renderText(result);
  } finally {
    if (tty) Object.defineProperty(process.stdout, "isTTY", tty);
    else delete (process.stdout as { isTTY?: boolean }).isTTY;
    if (saved === undefined) delete process.env.NO_COLOR;
    else process.env.NO_COLOR = saved;
  }
}

test("renderText emits no ANSI escapes when stdout is not a terminal", () => {
  const out = renderWith(false, undefined);
  assert.equal(out.includes("\x1b["), false);
  assert.match(out, /Problem: design a cache/);
  assert.match(out, /\[N7 V6 F8\]/);
});

test("renderText honours NO_COLOR on a terminal", () => {
  assert.equal(renderWith(true, "1").includes("\x1b["), false);
});

test("renderText keeps colors on a terminal", () => {
  assert.match(renderWith(true, undefined), /\x1b\[1mProblem: \x1b\[0m/);
  // no-color.org: an empty NO_COLOR does not disable color.
  assert.match(renderWith(true, ""), /\x1b\[1mProblem: \x1b\[0m/);
});
