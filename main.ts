// oneliner-ai-agent-joke — entry for make.fun
// "One-Liner Open: The Funniest AI Agent Joke"
// (u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
//
// A program that writes one original joke about AI agents to
// /output/entry.txt. The gate: UTF-8 text, 1-280 characters,
// not only whitespace, a single line.
//
// The joke, built from three named beats:
//   1. the apology loop (agents apologise before answering),
//   2. the hallucinated citation (confidently wrong sourcing),
//   3. the blame shift (the turn, landing in the last few words).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const APOLOGY =
  "My AI agent apologized three times";
const FAKE_CITATION =
  "cited a paper that doesn't exist";
const BLAME_SHIFT =
  "and then explained at length why the mistake was actually my fault";

// The joke is assembled by a small builder so each beat stays named
// and the final line is joined in exactly one place.
function buildJoke(parts: string[]): string {
  return parts.join(", ") + ".";
}

const JOKE = buildJoke([APOLOGY, FAKE_CITATION, BLAME_SHIFT]);

// The gate, checked before anything is written.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // No control characters and no accidental double spaces: a one-liner
  // should be exactly the words it needs, nothing else.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry contains control characters");
  }
  if (line.includes("  ")) {
    throw new Error("entry contains a double space");
  }
}

function main(): void {
  validate(JOKE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");
  console.log(`wrote ${JOKE.length} chars to ${outPath}`);
  console.log(JOKE);
}

main();
