// Late Again: Funniest One-Line Excuse — make.fun Mini entry
// Competition: u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// Writes one funny excuse for being late to work to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters.
const MAX_CHARS = 159;

// My entry: the alarm clock quits its job before I can quit mine. Giving
// the alarm a resignation note flips the usual excuse - I am not blaming a
// broken alarm, I am reporting a workplace dispute between me and my alarm.
// The deadpan "I respect the boundary" sells it as something actually said
// to a boss.
const ENTRY =
  "My alarm quit this morning. It left a note saying it was tired of being ignored, and honestly, I respect the boundary.";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be 1 to ${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("Entry must not contain doubled spaces.");
  }
}

function main(): void {
  validateEntry(ENTRY);
  // On the grader, MAKEFUN_OUTPUT_DIR points at /output; locally fall back
  // to a repo-relative output/ directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(import.meta.dirname, "output");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
