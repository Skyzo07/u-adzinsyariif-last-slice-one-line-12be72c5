// Last Slice, One Line — u-adzinsyariif-last-slice-one-line-12be72c5
// Writes one line, in the voice of the last slice of pizza left in the box
// that nobody took, to <output>/entry.txt (1-140 chars, UTF-8, no newline).
// Node 22, stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "They closed the lid like I was a crime scene \u2014 and after what happened to the other seven, I am.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${chars}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
