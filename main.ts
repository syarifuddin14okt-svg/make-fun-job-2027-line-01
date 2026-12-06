// Your Job in 2027: The Sharpest Line — entry program.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output):
// a prediction/roast about what AI does to programming work by 2027.
// Node 22, standard library only; deterministic, no network, no model
// call, no randomness.
//
// Drafts considered:
//  1. "By 2027, programmers won't write code; we'll hold the pager
//     for code nobody wrote, at 3 a.m., in production."
//  2. "In 2027, the hardest part of programming will be proving to
//     the AI that the bug it shipped is, in fact, a bug."
//  3. "By 2027 my job is approving AI's work at 3 a.m., then
//     apologizing for it at 9 like I wrote it."
//  4. The babysitter draft below — picked for now: it names a
//     specific job ladder (junior dev, senior dev, HR) instead of
//     generic doom, and ends on the accounting euphemism.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision after first test (114 chars, valid): the future-tense
// "will be / will call" read like a forecast summary, and "call us
// both" blurred who gets saved. Tightened to present-tense parallel
// beats ("is an AI / is its babysitter") and swapped in the accounting
// verb "books ... as", so HR's euphemism lands as the punchline.
const ENTRY =
  "By 2027: the junior dev is an AI, the senior dev is its babysitter, and HR books us both as 'headcount savings.'";

// The bounty gate: entry.txt must be UTF-8 text of 1-140 characters,
// not only white space, as a single sentence. Fail loudly instead of
// shipping an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || !ENTRY.trim()) {
  throw new Error(
    `entry is ${chars} characters; gate requires 1-140 non-blank characters`,
  );
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line / single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
